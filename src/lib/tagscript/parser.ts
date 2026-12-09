import { executeTagFunction, RAW_ARGUMENT_NAMES, type SandboxRuntimeState } from './functions';
import {
  PrivateVariables,
  REGEX_BRACKET_OR_SPLITTER_ESCAPE_REPLACEMENT,
  REGEX_NEWLINE_SENTINEL,
  stringArguments,
  TagError,
  TagExitError,
  TagSymbols,
  TagTimeoutError,
} from './helpers';
import {
  cloneStorage,
  createEmptyStorage,
  DEFAULT_SANDBOX_CONTEXT,
  type SandboxContext,
  type SandboxLimits,
  type SandboxResult,
  type SandboxRunOptions,
  type SandboxTraceEntry,
} from './types';

export const SANDBOX_LIMIT_DEFAULTS: SandboxLimits = Object.freeze({
  maxIterations: 450,
  maxFunctionCalls: 10_000,
  maxVariables: 100,
  maxVariableKeyLength: 64,
  maxVariableLength: 1_048_576,
  maxStorageKeys: 5,
  maxStorageKeyLength: 128,
  maxStorageValueLength: 16_384,
  maxEmbeds: 10,
  maxAttachments: 10,
  maxPages: 1000,
  maxTextLength: 524_288,
  maxSyncTimeMs: 2000,
  maxTimeMs: 2500,
  maxTimeRegexMs: 25,
  maxComponents: 40,
});

const REGEX_SCRIPT_SYMBOL = /[{}\\]/g;
const MAX_TRACE_ENTRIES = 250;
const YIELD_EVERY_STEPS = 500;

function mergeContext(partial?: Partial<SandboxContext>): SandboxContext {
  if (!partial) {
    return {
      ...DEFAULT_SANDBOX_CONTEXT,
      user: {...DEFAULT_SANDBOX_CONTEXT.user},
      server: {...DEFAULT_SANDBOX_CONTEXT.server},
      channel: {...DEFAULT_SANDBOX_CONTEXT.channel},
      message: {...DEFAULT_SANDBOX_CONTEXT.message},
      tag: {...DEFAULT_SANDBOX_CONTEXT.tag},
    };
  }
  return {
    ...DEFAULT_SANDBOX_CONTEXT,
    ...partial,
    user: {...DEFAULT_SANDBOX_CONTEXT.user, ...partial.user},
    server: {...DEFAULT_SANDBOX_CONTEXT.server, ...partial.server},
    channel: {...DEFAULT_SANDBOX_CONTEXT.channel, ...partial.channel},
    message: {...DEFAULT_SANDBOX_CONTEXT.message, ...partial.message},
    tag: {...DEFAULT_SANDBOX_CONTEXT.tag, ...partial.tag},
  };
}

function parseInnerScript(value: string): [string, string] {
  const inner = value.slice(1, -1).trim();
  const colonIdx = inner.indexOf(TagSymbols.SPLITTER_FUNCTION);
  if (colonIdx === -1) {
    return [inner.toLowerCase(), ''];
  }
  return [inner.slice(0, colonIdx).toLowerCase(), inner.slice(colonIdx + 1)];
}

function truncatePreview(value: string, max = 140): string {
  const clean = value.replace(/\n/g, '\\n');
  return (clean.length <= max) ? clean : `${clean.slice(0, max - 1)}…`;
}

function clonePublicVariables(vars: Record<string, any>): Record<string, any> {
  const out: Record<string, any> = Object.create(null);
  for (const key of Object.keys(vars)) {
    out[key] = vars[key];
  }
  return out;
}

interface ParseLoopEnv {
  trace: Array<SandboxTraceEntry>,
  traceCounter: number,
  iterationsUsed: number,
}

async function parseLoop(
  value: string,
  state: SandboxRuntimeState,
  env: ParseLoopEnv,
  options: {unescapesText: boolean, isFirstParse: boolean},
): Promise<string> {
  const startLength = state.text.length;
  state.variables[PrivateVariables.ITERATIONS_REMAINING]--;
  env.iterationsUsed++;

  let depth = 0;
  let scriptBuffer = '';
  let position = 0;
  let steps = 0;

  const parseSub = async (subValue: string, subState: SandboxRuntimeState): Promise<string> => {
    if (!subValue.includes(TagSymbols.BRACKET_LEFT)) {
      return subValue.trim();
    }
    const childTextBefore = subState.text;
    subState.text = '';
    try {
      await parseLoop(subValue, subState, env, {unescapesText: false, isFirstParse: false});
      return subState.text;
    } finally {
      subState.text = childTextBefore;
    }
  };

  const parseUntrusted = async (subValue: string, subState: SandboxRuntimeState): Promise<string> => {
    if (!subValue.includes(TagSymbols.BRACKET_LEFT)) {
      return subValue.trim();
    }
    const childTextBefore = subState.text;
    subState.text = '';
    try {
      await parseLoop(subValue, subState, env, {unescapesText: subState.unescapesText, isFirstParse: false});
      return subState.text;
    } finally {
      subState.text = childTextBefore;
    }
  };

  const delegate = {parseSub, parseUntrusted};

  while (position < value.length) {
    if (state.limits.maxTextLength < state.text.length) {
      throw new TagError(`Tag output exceeded max length of ${state.limits.maxTextLength.toLocaleString()} characters`);
    }
    if (state.deadline < Date.now()) {
      throw new TagTimeoutError(`Tag execution exceeded ${state.limits.maxTimeMs}ms limit`);
    }
    if (++steps % YIELD_EVERY_STEPS === 0) {
      await Promise.resolve();
      if (state.deadline < Date.now()) {
        throw new TagTimeoutError(`Tag execution exceeded ${state.limits.maxTimeMs}ms limit`);
      }
    }

    if (state.variables[PrivateVariables.ITERATIONS_REMAINING] <= 0) {
      state.text += value.slice(position);
      position = value.length;
      continue;
    }

    if (depth === 0) {
      let nextLeftBracket = value.indexOf(TagSymbols.BRACKET_LEFT, position);
      if (options.unescapesText) {
        while (nextLeftBracket !== -1 && position < nextLeftBracket && value[nextLeftBracket - 1] === TagSymbols.IGNORE) {
          nextLeftBracket = value.indexOf(TagSymbols.BRACKET_LEFT, nextLeftBracket + 1);
        }
      }

      let chunk = (nextLeftBracket === -1) ? value.slice(position) : value.slice(position, nextLeftBracket);
      if (options.unescapesText && chunk.includes(TagSymbols.IGNORE)) {
        chunk = chunk.replace(REGEX_BRACKET_OR_SPLITTER_ESCAPE_REPLACEMENT, '$1');
      }
      state.text += chunk;

      if (nextLeftBracket === -1) {
        position = value.length;
        continue;
      }
      position = nextLeftBracket;
    } else {
      REGEX_SCRIPT_SYMBOL.lastIndex = position;
      const nextSymbol = (REGEX_SCRIPT_SYMBOL.exec(value) || {index: value.length}).index;
      if (position < nextSymbol) {
        scriptBuffer += value.slice(position, nextSymbol);
        position = nextSymbol;
        if (position === value.length) {
          continue;
        }
      }
    }

    const ch = value.slice(position, ++position);
    scriptBuffer += ch;
    if (ch === TagSymbols.IGNORE) {
      const nextVal = value.slice(position, position + 1);
      if (nextVal === TagSymbols.BRACKET_LEFT) {
        depth--;
      } else if (nextVal === TagSymbols.BRACKET_RIGHT) {
        depth++;
      }
    } else if (ch === TagSymbols.BRACKET_LEFT) {
      depth++;
    } else if (ch === TagSymbols.BRACKET_RIGHT) {
      depth--;
      if (depth <= 0) {
        state.variables[PrivateVariables.FUNCTION_CALLS]++;
        if (state.limits.maxFunctionCalls < state.variables[PrivateVariables.FUNCTION_CALLS]) {
          throw new TagError(`Tag exceeded max function calls (${state.limits.maxFunctionCalls.toLocaleString()})`);
        }

        const [ rawName, rawArg ] = parseInnerScript(scriptBuffer);
        let arg = rawArg;
        const callStart = performance.now();
        const textBeforeCall = state.text.length;

        let status: SandboxTraceEntry['status'] = 'ok';
        let note: string | undefined;

        try {
          if (RAW_ARGUMENT_NAMES.has(rawName)) {
            const outcome = await executeTagFunction(rawName, arg, state, delegate);
            if (!outcome.handled) {
              state.text += scriptBuffer;
              status = 'passthrough';
            } else {
              status = outcome.status ?? 'ok';
              note = outcome.note;
            }
          } else {
            const evaluatedArg = await parseSub(arg, state);
            if (evaluatedArg !== arg) {
              arg = evaluatedArg;
              const splitter = scriptBuffer.indexOf(TagSymbols.SPLITTER_FUNCTION);
              if (splitter !== -1) {
                scriptBuffer = scriptBuffer.slice(0, splitter) + TagSymbols.SPLITTER_FUNCTION + arg + TagSymbols.BRACKET_RIGHT;
              }
            }
            const outcome = await executeTagFunction(rawName, arg, state, delegate);
            if (!outcome.handled) {
              state.text += scriptBuffer;
              status = 'passthrough';
            } else {
              status = outcome.status ?? 'ok';
              note = outcome.note;
            }
          }
        } catch (err) {
          if (env.trace.length < MAX_TRACE_ENTRIES) {
            env.trace.push({
              id: ++env.traceCounter,
              name: rawName,
              rawName,
              argPreview: truncatePreview(arg),
              outputPreview: err instanceof Error ? err.message : String(err),
              status: 'error',
              durationMs: Math.round((performance.now() - callStart) * 100) / 100,
            });
          }
          if (options.isFirstParse && err instanceof TagExitError) {
            throw err;
          }
          throw err;
        }

        if (env.trace.length < MAX_TRACE_ENTRIES) {
          const produced = state.text.slice(textBeforeCall);
          env.trace.push({
            id: ++env.traceCounter,
            name: rawName,
            rawName,
            argPreview: truncatePreview(arg),
            outputPreview: truncatePreview(produced),
            status,
            durationMs: Math.round((performance.now() - callStart) * 100) / 100,
            note,
          });
        }

        scriptBuffer = '';
      }
    }
  }

  state.text += scriptBuffer;
  if (state.limits.maxTextLength < state.text.length) {
    throw new TagError(`Tag output exceeded max length of ${state.limits.maxTextLength.toLocaleString()} characters`);
  }
  return state.text.slice(startLength);
}

export async function runTagScript(script: string, options: SandboxRunOptions = {}): Promise<SandboxResult> {
  const startTime = performance.now();
  const limits: SandboxLimits = {...SANDBOX_LIMIT_DEFAULTS, ...options.limits};
  const context = mergeContext(options.context);
  const storage = options.storage ? cloneStorage(options.storage) : createEmptyStorage();
  const mocks = options.mocks ? {...options.mocks} : {};
  const argsString = options.args ?? '';

  // Null-prototype object so `{get:constructor}` never reads Object.prototype
  const variables: Record<string, any> = Object.create(null);
  if (options.variables) {
    for (const key of Object.keys(options.variables)) {
      variables[key] = options.variables[key];
    }
  }
  variables[PrivateVariables.ITERATIONS_REMAINING] = limits.maxIterations;
  variables[PrivateVariables.ARGS_STRING] = argsString;
  variables[PrivateVariables.ARGS] = stringArguments(argsString);
  variables[PrivateVariables.FUNCTION_CALLS] = 0;
  variables[PrivateVariables.IS_FROM_AI] = options.isFromAI ? 1 : 0;
  variables[PrivateVariables.IS_FROM_COMPONENT] = options.isComponentRun ? 1 : 0;
  variables[PrivateVariables.IS_FROM_CHILD_PARSING] = 0;
  variables[PrivateVariables.PARENT_TAG_ID] = '';
  variables[PrivateVariables.SETTINGS] = variables[PrivateVariables.SETTINGS] ?? {};
  if (options.componentValues) {
    variables[PrivateVariables.VALUES] = JSON.stringify(options.componentValues);
    variables[PrivateVariables.COMPONENT_VALUES] = options.componentValues;
  }

  const state: SandboxRuntimeState = {
    text: '',
    embeds: [],
    components: null,
    pages: [],
    files: [],
    variables,
    storage,
    context,
    mocks,
    limits,
    deadline: Date.now() + limits.maxTimeMs,
    rawScript: options.rawScript ?? script,
    unescapesText: true,
    isFirstParse: true,
    networkRequests: 0,
    notices: [],
    seenNotices: new Set<string>(),
  };

  const env: ParseLoopEnv = {
    trace: [],
    traceCounter: 0,
    iterationsUsed: 0,
  };

  let error: string | null = null;
  let exited = false;
  let exitedSilent = false;

  try {
    await parseLoop(script, state, env, {unescapesText: true, isFirstParse: true});
  } catch (err) {
    if (err instanceof TagExitError) {
      exited = true;
      exitedSilent = err.isSilent;
      if (err.isSilent) {
        state.text += err.message;
      } else {
        state.components = null;
        state.embeds = [];
        state.files = [];
        state.pages = [];
        state.text = err.message || 'Tag Exited';
      }
    } else if (err instanceof TagError || err instanceof TagTimeoutError) {
      error = err.message || 'Tag execution failed';
    } else {
      error = err instanceof Error ? err.message : String(err);
    }
  }

  state.text = state.text.replace(REGEX_NEWLINE_SENTINEL, '\n');

  const userVarCount = Object.keys(state.variables).filter((k) => !k.startsWith('__')).length;
  const durationMs = Math.round((performance.now() - startTime) * 100) / 100;

  return {
    text: state.text,
    embeds: state.embeds,
    components: state.components,
    pages: state.pages,
    files: state.files,
    variables: clonePublicVariables(state.variables),
    storage: state.storage,
    trace: env.trace,
    notices: state.notices,
    usage: {
      iterationsUsed: env.iterationsUsed,
      iterationsMax: limits.maxIterations,
      functionCalls: state.variables[PrivateVariables.FUNCTION_CALLS] ?? 0,
      functionCallsMax: limits.maxFunctionCalls,
      variableCount: userVarCount,
      variableMax: limits.maxVariables,
      embedCount: state.embeds.length,
      embedMax: limits.maxEmbeds,
      attachmentCount: state.files.length,
      attachmentMax: limits.maxAttachments,
      pageCount: state.pages.length,
      pageMax: limits.maxPages,
      networkRequests: state.networkRequests,
      durationMs,
    },
    error,
    exited,
    exitedSilent,
  };
}

export async function runComponentScript(
  runCode: string,
  previousResult: SandboxResult,
  options: Omit<SandboxRunOptions, 'variables' | 'storage' | 'isComponentRun'> & {
    componentValues?: Array<string>,
  } = {},
): Promise<SandboxResult> {
  return runTagScript(runCode, {
    ...options,
    storage: previousResult.storage,
    variables: previousResult.variables,
    isComponentRun: true,
    componentValues: options.componentValues,
  });
}
