import { ArrowUpRight, Check, Copy, Play, Share2 } from 'lucide-react';
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';

import { Segmented } from '@/components/ui/Segmented';
import { Select } from '@/components/ui/Select';
import { useCopied } from '@/hooks/useCopied';
import { useI18n } from '@/i18n';
import {
  cloneStorage,
  createEmptyStorage,
  decodeSandboxShareHash,
  DEFAULT_SANDBOX_CONTEXT,
  encodeSandboxShareHash,
  runComponentScript,
  runTagScript,
  SANDBOX_LIMIT_DEFAULTS,
  stringArguments,
  TAGSCRIPT_PRESETS,
  type SandboxContext,
  type SandboxMocks,
  type SandboxResult,
  type SandboxStorage,
} from '@/lib/tagscript';
import { cn } from '@/lib/utils';
import { Routes } from '@/routes';

import { DiscordPreview } from './DiscordPreview';
import { EnvironmentPanel, RawOutputPanel, TraceAndLimitsPanel, VariablesPanel } from './InspectorPanels';
import { SandboxEditor } from './SandboxEditor';

const EMPTY_RESULT: SandboxResult = {
  text: '',
  embeds: [],
  components: null,
  pages: [],
  files: [],
  variables: {},
  storage: createEmptyStorage(),
  trace: [],
  notices: [],
  usage: {
    iterationsUsed: 0,
    iterationsMax: SANDBOX_LIMIT_DEFAULTS.maxIterations,
    functionCalls: 0,
    functionCallsMax: SANDBOX_LIMIT_DEFAULTS.maxFunctionCalls,
    variableCount: 0,
    variableMax: SANDBOX_LIMIT_DEFAULTS.maxVariables,
    embedCount: 0,
    embedMax: SANDBOX_LIMIT_DEFAULTS.maxEmbeds,
    attachmentCount: 0,
    attachmentMax: SANDBOX_LIMIT_DEFAULTS.maxAttachments,
    pageCount: 0,
    pageMax: SANDBOX_LIMIT_DEFAULTS.maxPages,
    networkRequests: 0,
    durationMs: 0,
  },
  error: null,
  exited: false,
  exitedSilent: false,
};

export const SANDBOX_DRAFT_STORAGE_KEY = 'notsobot_tag_sandbox_draft';

function readInitialState(): {script: string, args: string, presetId: string, storage: SandboxStorage} {
  if (typeof window !== 'undefined') {
    const fromHash = decodeSandboxShareHash(window.location.hash);
    if (fromHash && fromHash.code !== undefined) {
      return {
        script: fromHash.code,
        args: fromHash.args ?? '',
        presetId: '',
        storage: createEmptyStorage(),
      };
    }
    const params = new URLSearchParams(window.location.search);
    if (params.get('draft') === '1') {
      try {
        const raw = window.sessionStorage.getItem(SANDBOX_DRAFT_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as {code?: string, args?: string};
          if (typeof parsed.code === 'string') {
            return {
              script: parsed.code,
              args: typeof parsed.args === 'string' ? parsed.args : '',
              presetId: '',
              storage: createEmptyStorage(),
            };
          }
        }
      } catch {
        // ignore storage errors
      }
    }
  }
  const first = TAGSCRIPT_PRESETS[0];
  return {
    script: first.script,
    args: first.args,
    presetId: first.id,
    storage: createEmptyStorage(),
  };
}

export function TagSandboxPage() {
  const { t } = useI18n();
  const location = useLocation();
  const autoRunId = useId();

  const initial = useMemo(() => readInitialState(), []);
  const [ script, setScript ] = useState(initial.script);
  const [ args, setArgs ] = useState(initial.args);
  const [ presetId, setPresetId ] = useState(initial.presetId);
  const [ autoRun, setAutoRun ] = useState(true);
  const [ context, setContext ] = useState<SandboxContext>(DEFAULT_SANDBOX_CONTEXT);
  const [ storage, setStorage ] = useState<SandboxStorage>(initial.storage);
  const [ mocks, setMocks ] = useState<SandboxMocks>({});
  const [ result, setResult ] = useState<SandboxResult>(EMPTY_RESULT);
  const [ hasRun, setHasRun ] = useState(false);
  const [ hasInteraction, setHasInteraction ] = useState(false);

  const [ outputTab, setOutputTab ] = useState<'preview' | 'raw' | 'vars' | 'trace'>('preview');
  const [ envTab, setEnvTab ] = useState<'context' | 'storage' | 'mocks'>('context');
  const envSectionRef = useRef<HTMLDivElement>(null);

  const shareCopy = useCopied();
  const createCopy = useCopied();
  const runIdRef = useRef(0);
  const storageRef = useRef(storage);
  storageRef.current = storage;
  const skipNextAutoRunRef = useRef(true);

  useEffect(() => {
    const fromHash = decodeSandboxShareHash(location.hash);
    if (fromHash && fromHash.code !== undefined) {
      setScript(fromHash.code);
      if (fromHash.args !== undefined) {
        setArgs(fromHash.args);
      }
      setPresetId('');
    }
  }, [location.hash]);

  const execute = useCallback(async (commitStorage: boolean, overrideStorage?: SandboxStorage) => {
    const id = ++runIdRef.current;
    const activeStorage = overrideStorage ?? storageRef.current;
    const next = await runTagScript(script, {
      args,
      context,
      storage: activeStorage,
      mocks,
    });
    if (runIdRef.current !== id) {
      return;
    }
    setResult(next);
    setHasRun(true);
    setHasInteraction(false);
    if (commitStorage) {
      const committed = cloneStorage(next.storage);
      storageRef.current = committed;
      setStorage(committed);
    }
  }, [script, args, context, mocks]);

  useEffect(() => {
    if (skipNextAutoRunRef.current) {
      skipNextAutoRunRef.current = false;
      return;
    }
    if (!autoRun) {
      return;
    }
    const timer = window.setTimeout(() => {
      void execute(false);
    }, 150);
    return () => window.clearTimeout(timer);
  }, [autoRun, execute]);

  const didInitialRunRef = useRef(false);
  useEffect(() => {
    if (!didInitialRunRef.current) {
      didInitialRunRef.current = true;
      void execute(true);
    }
  }, [execute]);

  const parsedArgs = useMemo(() => stringArguments(args), [args]);

  const handlePresetChange = (nextId: string) => {
    const preset = TAGSCRIPT_PRESETS.find((p) => p.id === nextId);
    if (!preset) {
      return;
    }
    skipNextAutoRunRef.current = true;
    setPresetId(preset.id);
    setScript(preset.script);
    setArgs(preset.args);
    const nextStorage = createEmptyStorage();
    if (preset.initialStorage?.user) {
      nextStorage.user = {...preset.initialStorage.user};
    }
    storageRef.current = nextStorage;
    setStorage(nextStorage);
    const id = ++runIdRef.current;
    void runTagScript(preset.script, {
      args: preset.args,
      context,
      storage: nextStorage,
      mocks,
    }).then((res) => {
      if (runIdRef.current !== id) {
        return;
      }
      setResult(res);
      setHasRun(true);
      setHasInteraction(false);
      const committed = cloneStorage(res.storage);
      storageRef.current = committed;
      setStorage(committed);
    });
  };

  const handleRunComponent = async (runCode: string, values?: Array<string>) => {
    const next = await runComponentScript(runCode, result, {
      args,
      context,
      mocks,
      rawScript: script,
      componentValues: values,
    });
    setResult(next);
    setHasInteraction(true);
    setStorage(cloneStorage(next.storage));
  };

  const handleSimulateTimeout = async (timeoutCode: string) => {
    const next = await runComponentScript(timeoutCode, result, {
      args,
      context,
      mocks,
      rawScript: script,
    });
    setResult(next);
    setHasInteraction(true);
    setStorage(cloneStorage(next.storage));
  };

  const handleShare = () => {
    if (typeof window === 'undefined') {
      return;
    }
    const hash = encodeSandboxShareHash({code: script, args});
    const url = `${window.location.origin}${window.location.pathname}${hash}`;
    window.history.replaceState(window.history.state, '', `${window.location.pathname}${hash}`);
    shareCopy.copy(url);
  };

  const handleCopyCreate = () => {
    const tagName = context.tag.name.includes(' ') ? `"${context.tag.name}"` : context.tag.name;
    createCopy.copy(`${context.prefix}tag create ${tagName} ${script}`);
  };

  const openMocks = () => {
    setEnvTab('mocks');
    envSectionRef.current?.scrollIntoView({behavior: 'smooth', block: 'nearest'});
  };

  const outputOptions: Array<{value: 'preview' | 'raw' | 'vars' | 'trace', label: string}> = [
    {value: 'preview', label: t('sandbox.tab_preview')},
    {value: 'raw', label: t('sandbox.tab_raw')},
    {value: 'vars', label: t('sandbox.tab_vars')},
    {value: 'trace', label: t('sandbox.tab_trace')},
  ];

  const presetOptions = useMemo(() => {
    const items = TAGSCRIPT_PRESETS.map((preset) => ({value: preset.id, label: preset.name}));
    return presetId ? items : [{value: '', label: t('sandbox.preset_custom')}, ...items];
  }, [presetId, t]);

  return (
    <div className='[font-variant-ligatures:none]'>
      {/* Operate-mode Studio Bench Header */}
      <div className='border-b border-line bg-surface'>
        <div className='container-page flex flex-col gap-3 py-4 sm:py-5 md:flex-row md:items-end md:justify-between'>
          <div>
            <h1 className='text-2xl font-semibold text-white sm:text-3xl'>{t('sandbox.title')}</h1>
            <p className='mt-1 max-w-prose text-sm text-muted'>{t('sandbox.description')}</p>
          </div>
          <nav aria-label={t('sandbox.docs_link')} className='flex flex-wrap items-center gap-3 text-sm'>
            <Link to={Routes.TAG_DOCS} className='inline-flex items-center gap-1 text-muted transition-colors hover:text-white'>
              {t('sandbox.docs_link')}
              <ArrowUpRight aria-hidden className='size-3.5 text-subtle'/>
            </Link>
            <span aria-hidden className='text-subtle'>·</span>
            <Link to={Routes.TAG_DIRECTORY} className='inline-flex items-center gap-1 text-muted transition-colors hover:text-white'>
              {t('sandbox.directory_link')}
              <ArrowUpRight aria-hidden className='size-3.5 text-subtle'/>
            </Link>
          </nav>
        </div>

        {/* Integrated Workbench Toolbar */}
        <div className='border-t border-line bg-bg/60'>
          <div className='container-page grid gap-2 py-2.5 lg:flex lg:items-center lg:justify-between lg:gap-3'>
            <div className='flex min-w-0 items-center gap-2'>
              <span className='shrink-0 text-xs font-medium text-muted sm:text-sm'>{t('sandbox.presets_label')}</span>
              <Select
                ariaLabel={t('sandbox.presets_label')}
                value={presetId}
                options={presetOptions}
                onChange={handlePresetChange}
                size='sm'
                className='min-w-0 flex-1 lg:w-56 lg:flex-none'
              />
            </div>

            <div className='grid gap-2 sm:flex sm:flex-wrap sm:items-center sm:justify-between lg:justify-end'>
              <div className='grid grid-cols-2 gap-2 sm:order-3 sm:flex sm:items-center'>
                <button
                  type='button'
                  onClick={() => void execute(true)}
                  title={t('sandbox.run_shortcut')}
                  className='btn btn-primary h-9 px-4 text-sm sm:order-2'
                >
                  <Play aria-hidden className='size-4 shrink-0'/>
                  <span>{t('sandbox.run')}</span>
                </button>

                <button
                  id={autoRunId}
                  type='button'
                  role='switch'
                  aria-checked={autoRun}
                  title={t('sandbox.auto_run_hint')}
                  onClick={() => setAutoRun((v) => !v)}
                  className={cn(
                    'inline-flex h-9 cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 text-xs font-medium transition-colors select-none sm:order-1',
                    autoRun
                      ? 'border-success/40 bg-success/10 text-success-text hover:bg-success/15'
                      : 'border-line-strong bg-surface text-muted hover:bg-surface-2 hover:text-fg',
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      'size-2 shrink-0 rounded-full transition-colors',
                      autoRun ? 'bg-success' : 'bg-subtle/60',
                    )}
                  />
                  <span className='truncate'>{t('sandbox.auto_run')}</span>
                </button>
              </div>

              <span aria-hidden className='hidden h-5 w-px bg-line-strong sm:order-2 lg:block'/>

              <div className='grid grid-cols-2 gap-2 sm:order-1 sm:flex sm:items-center'>
                <button
                  type='button'
                  onClick={handleShare}
                  className='inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-line-strong bg-surface px-3 text-xs font-medium text-fg transition-colors hover:bg-surface-2 sm:min-w-[8rem]'
                >
                  {(shareCopy.copied) ? <Check aria-hidden className='size-3.5 shrink-0 text-success-text'/> : <Share2 aria-hidden className='size-3.5 shrink-0 text-muted'/>}
                  <span className='truncate'>{t(shareCopy.copied ? 'sandbox.share_copied' : 'sandbox.share')}</span>
                </button>

                <button
                  type='button'
                  onClick={handleCopyCreate}
                  className='inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-line-strong bg-surface px-3 text-xs font-medium text-fg transition-colors hover:bg-surface-2 sm:min-w-[9.75rem]'
                >
                  {(createCopy.copied) ? <Check aria-hidden className='size-3.5 shrink-0 text-success-text'/> : <Copy aria-hidden className='size-3.5 shrink-0 text-muted'/>}
                  <span className='truncate'>{t(createCopy.copied ? 'sandbox.create_copied' : 'sandbox.copy_create')}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className='container-page py-6'>
        <div className='grid items-start gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]'>
          {/* Left workbench column: Command Invocation + Highlighted Editor + Environment */}
          <div className='min-w-0 space-y-5'>
            <div className='space-y-2.5 rounded-xl border border-line-strong bg-surface p-3'>
              <div className='flex items-center overflow-hidden rounded-lg border border-line bg-deep transition-colors focus-within:border-brand'>
                <span className='shrink-0 border-r border-line bg-surface-2/60 px-3 py-2 font-mono text-xs text-muted select-none'>
                  {context.prefix}tag {context.tag.name}
                </span>
                <input
                  id='sandbox-args-input'
                  aria-label={t('sandbox.args_label')}
                  type='text'
                  value={args}
                  onChange={(e) => {
                    setArgs(e.target.value);
                    setPresetId('');
                  }}
                  placeholder={t('sandbox.args_placeholder')}
                  className='min-w-0 flex-1 bg-transparent px-3 py-2 font-mono text-base text-fg outline-none placeholder:text-subtle sm:text-sm'
                />
              </div>
              <div className='flex flex-wrap items-center gap-1.5 text-xs'>
                {(!parsedArgs.length) ? (
                  <span className='text-subtle'>{t('sandbox.parsed_args_empty')}</span>
                ) : (
                  parsedArgs.map((arg, index) => (
                    <span key={`${index}-${arg}`} className='inline-flex items-center gap-1 rounded border border-line bg-deep px-2 py-0.5 font-mono'>
                      <span className='text-subtle'>[{index}]</span>
                      <span className='max-w-[14rem] truncate text-code'>{arg}</span>
                    </span>
                  ))
                )}
              </div>
            </div>

            <SandboxEditor
              value={script}
              onChange={(next) => {
                setScript(next);
                setPresetId('');
              }}
              onRun={() => void execute(true)}
              canClear={Boolean(script || args)}
              onClear={() => {
                setScript('');
                setArgs('');
                setPresetId('');
              }}
            />

            <div ref={envSectionRef}>
              <EnvironmentPanel
                activeTab={envTab}
                onTabChange={setEnvTab}
                context={context}
                onContextChange={setContext}
                storage={storage}
                onStorageChange={setStorage}
                mocks={mocks}
                onMocksChange={setMocks}
              />
            </div>
          </div>

          {/* Right output workbench frame */}
          <div className='min-w-0 overflow-hidden rounded-xl border border-line-strong bg-surface lg:sticky lg:top-20'>
            <div className='flex flex-wrap items-center justify-between gap-2 border-b border-line px-3.5 py-2'>
              <Segmented
                label='Sandbox output view'
                value={outputTab}
                options={outputOptions}
                onChange={(value) => setOutputTab(value as typeof outputTab)}
              />
              <span className='font-mono text-xs text-subtle tabular-nums'>
                {result.usage.functionCalls} fn · {result.usage.durationMs.toFixed(1)} ms
              </span>
            </div>

            <div className='p-3.5'>
              {(outputTab === 'preview') ? (
                <DiscordPreview
                  result={result}
                  ready={hasRun}
                  context={context}
                  argsString={args}
                  hasInteraction={hasInteraction}
                  onRunComponent={(runCode, values) => void handleRunComponent(runCode, values)}
                  onSimulateTimeout={(timeoutCode) => void handleSimulateTimeout(timeoutCode)}
                  onResetInteraction={() => void execute(false)}
                  onOpenMocks={openMocks}
                />
              ) : null}

              {(outputTab === 'raw') ? <RawOutputPanel result={result}/> : null}
              {(outputTab === 'vars') ? <VariablesPanel result={result}/> : null}
              {(outputTab === 'trace') ? <TraceAndLimitsPanel result={result}/> : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
