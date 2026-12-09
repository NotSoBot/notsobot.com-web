import { Check, Copy, Plus, Trash2 } from 'lucide-react';
import { useId, useMemo, useState } from 'react';

import { useCopied } from '@/hooks/useCopied';
import { useI18n } from '@/i18n';
import {
  DEFAULT_SANDBOX_CONTEXT,
  type SandboxContext,
  type SandboxMocks,
  type SandboxResult,
  type SandboxStorage,
  type StorageScope,
} from '@/lib/tagscript';
import { cn, formatNumber } from '@/lib/utils';

function CompactSwitch({
  checked,
  onChange,
  label,
}: {
  checked: boolean,
  onChange: (next: boolean) => void,
  label: string,
}) {
  const id = useId();
  return (
    <div className='flex items-center gap-2'>
      <button
        id={id}
        type='button'
        role='switch'
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full transition-colors',
          checked ? 'bg-success' : 'bg-surface-3',
        )}
      >
        <span
          className={cn(
            'inline-block size-3.5 rounded-full bg-white transition-transform',
            checked ? 'translate-x-[1.125rem]' : 'translate-x-[0.1875rem]',
          )}
        />
      </button>
      <label htmlFor={id} className='cursor-pointer text-xs text-muted select-none'>
        {label}
      </label>
    </div>
  );
}

export function RawOutputPanel({ result }: {result: SandboxResult}) {
  const { t } = useI18n();
  const { copied, copy } = useCopied();
  const textLen = result.text.length;
  const overDiscordLimit = 2000 < textLen;
  const hasStructured = Boolean(
    result.embeds.length || result.components?.components.length || result.pages.length || result.files.length,
  );

  return (
    <div className='space-y-4'>
      <div>
        <div className='mb-2 flex flex-wrap items-center justify-between gap-2'>
          <span className='section-label'>{t('sandbox.raw_text')}</span>
          <div className='flex items-center gap-3'>
            <span className={cn('text-xs tabular-nums', overDiscordLimit ? 'text-warning-text' : 'text-subtle')}>
              {t('sandbox.raw_discord_limit', {count: formatNumber(textLen)})}
            </span>
            <button
              type='button'
              onClick={() => copy(result.text)}
              className='inline-flex h-8 min-w-[6.75rem] cursor-pointer items-center justify-center gap-1.5 rounded-md border border-line-strong bg-surface-2 px-2.5 text-xs font-medium text-fg transition-colors hover:bg-surface-3'
            >
              {(copied) ? <Check aria-hidden className='size-3.5 text-success-text'/> : <Copy aria-hidden className='size-3.5 text-muted'/>}
              <span>{t(copied ? 'sandbox.raw_copied' : 'sandbox.raw_copy')}</span>
            </button>
          </div>
        </div>
        {(overDiscordLimit) ? (
          <p className='mb-2 text-xs text-warning-text'>{t('sandbox.raw_discord_over')}</p>
        ) : null}
        <pre className='max-h-72 overflow-auto rounded-md border border-line bg-deep p-3 font-mono text-xs leading-relaxed whitespace-pre-wrap break-words text-fg'>
          {result.text || '(empty)'}
        </pre>
      </div>

      {(hasStructured) ? (
        <div className='border-t border-line pt-4'>
          <h3 className='section-label mb-2'>{t('sandbox.raw_structured')}</h3>
          <pre className='max-h-80 overflow-auto rounded-md border border-line bg-deep p-3 font-mono text-xs whitespace-pre-wrap break-words text-code'>
            {JSON.stringify(
              {
                embeds: result.embeds.length ? result.embeds : undefined,
                components: result.components ?? undefined,
                pages: result.pages.length ? result.pages : undefined,
                files: result.files.length ? result.files : undefined,
              },
              null,
              2,
            )}
          </pre>
        </div>
      ) : null}
    </div>
  );
}

export function VariablesPanel({ result }: {result: SandboxResult}) {
  const { t } = useI18n();
  const [ showPrivate, setShowPrivate ] = useState(false);

  const entries = useMemo(() => {
    return Object.entries(result.variables)
      .filter(([key]) => showPrivate || !key.startsWith('__'))
      .sort(([a], [b]) => a.localeCompare(b));
  }, [result.variables, showPrivate]);

  const storageEntries = useMemo(() => {
    const rows: Array<{scope: StorageScope, key: string, value: string}> = [];
    for (const scope of ['user', 'channel', 'server', 'global'] as const) {
      for (const [key, value] of Object.entries(result.storage[scope])) {
        rows.push({scope, key, value});
      }
    }
    return rows;
  }, [result.storage]);

  return (
    <div className='space-y-4'>
      <div>
        <div className='mb-3 flex flex-wrap items-center justify-between gap-2'>
          <h3 className='section-label'>{t('sandbox.vars_runtime')}</h3>
          <CompactSwitch
            checked={showPrivate}
            onChange={setShowPrivate}
            label={t('sandbox.vars_show_private')}
          />
        </div>

        {(!entries.length) ? (
          <p className='text-sm text-muted'>{t('sandbox.vars_empty')}</p>
        ) : (
          <div className='overflow-x-auto rounded-md border border-line'>
            <table className='w-full text-left text-xs'>
              <tbody className='divide-y divide-line bg-deep'>
                {entries.map(([key, value]) => (
                  <tr key={key} className='align-top'>
                    <td className='px-3 py-2 font-mono font-medium whitespace-nowrap text-code'>{key}</td>
                    <td className='px-3 py-2 font-mono break-all text-fg'>
                      {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className='border-t border-line pt-4'>
        <h3 className='section-label mb-3'>{t('sandbox.vars_storage')}</h3>
        {(!storageEntries.length) ? (
          <p className='text-sm text-muted'>{t('sandbox.storage_empty')}</p>
        ) : (
          <div className='overflow-x-auto rounded-md border border-line'>
            <table className='w-full text-left text-xs'>
              <tbody className='divide-y divide-line bg-deep'>
                {storageEntries.map((row) => (
                  <tr key={`${row.scope}:${row.key}`} className='align-top'>
                    <td className='px-3 py-2 font-mono whitespace-nowrap text-brand-text'>{row.scope}</td>
                    <td className='px-3 py-2 font-mono whitespace-nowrap text-code'>{row.key}</td>
                    <td className='px-3 py-2 font-mono break-all text-fg'>{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export function TraceAndLimitsPanel({ result }: {result: SandboxResult}) {
  const { t } = useI18n();
  const [ filter, setFilter ] = useState('');
  const needle = filter.trim().toLowerCase();

  const filteredTrace = useMemo(() => {
    if (!needle) {
      return result.trace;
    }
    return result.trace.filter((entry) => entry.name.includes(needle) || entry.argPreview.toLowerCase().includes(needle));
  }, [result.trace, needle]);

  const { usage } = result;
  const metrics = [
    {label: t('sandbox.limits_iterations'), value: `${usage.iterationsUsed} / ${usage.iterationsMax}`},
    {label: t('sandbox.limits_calls'), value: `${formatNumber(usage.functionCalls)} / ${formatNumber(usage.functionCallsMax)}`},
    {label: t('sandbox.limits_vars'), value: `${usage.variableCount} / ${usage.variableMax}`},
    {label: t('sandbox.limits_embeds'), value: `${usage.embedCount} / ${usage.embedMax}`},
    {label: t('sandbox.limits_files'), value: `${usage.attachmentCount} / ${usage.attachmentMax}`},
    {label: t('sandbox.limits_duration'), value: `${usage.durationMs.toFixed(2)} ms`},
  ];

  return (
    <div className='space-y-4'>
      <div>
        <h3 className='section-label mb-3'>{t('sandbox.limits_title')}</h3>
        <div className='grid grid-cols-2 gap-2.5 sm:grid-cols-3'>
          {metrics.map((metric) => (
            <div key={metric.label} className='rounded-md border border-line bg-deep px-3 py-2'>
              <div className='text-xs text-subtle'>{metric.label}</div>
              <div className='mt-0.5 font-mono text-sm font-semibold text-white tabular-nums'>{metric.value}</div>
            </div>
          ))}
        </div>
      </div>

      <div className='border-t border-line pt-4'>
        <div className='mb-3 flex flex-wrap items-center justify-between gap-2'>
          <h3 className='section-label'>{t('sandbox.trace_title')}</h3>
          <input
            type='search'
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder={t('sandbox.trace_filter')}
            className='input w-full sm:w-64'
          />
        </div>

        {(!filteredTrace.length) ? (
          <p className='text-sm text-muted'>{t('sandbox.trace_empty')}</p>
        ) : (
          <div className='max-h-96 space-y-1.5 overflow-y-auto pr-1'>
            {filteredTrace.map((entry) => (
              <div key={entry.id} className='rounded-md border border-line bg-deep px-3 py-2 font-mono text-xs'>
                <div className='flex flex-wrap items-center justify-between gap-2'>
                  <div className='flex items-center gap-2'>
                    <span className='text-subtle tabular-nums'>#{entry.id}</span>
                    <span className='font-semibold text-code'>{'{'}{entry.rawName}{'}'}</span>
                    <StatusBadge status={entry.status}/>
                  </div>
                  <span className='text-xs text-subtle tabular-nums'>{entry.durationMs.toFixed(2)} ms</span>
                </div>
                {(entry.argPreview) ? (
                  <div className='mt-1 truncate text-xs text-muted'>
                    <span className='text-subtle'>arg:</span> {entry.argPreview}
                  </div>
                ) : null}
                {(entry.outputPreview) ? (
                  <div className='mt-0.5 truncate text-xs text-fg'>
                    <span className='text-subtle'>out:</span> {entry.outputPreview}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function StatusBadge({ status }: {status: SandboxResult['trace'][number]['status']}) {
  const styles: Record<string, string> = {
    ok: 'bg-success/20 text-success-text',
    mocked: 'bg-brand/20 text-brand-text',
    simulated: 'bg-warning/20 text-warning-text',
    passthrough: 'bg-surface-3 text-muted',
    error: 'bg-danger/20 text-danger-text',
  };
  return (
    <span className={cn('rounded px-1.5 py-0.5 text-xs font-medium', styles[status] ?? styles.ok)}>
      {status}
    </span>
  );
}

export function EnvironmentPanel({
  activeTab,
  onTabChange,
  context,
  onContextChange,
  storage,
  onStorageChange,
  mocks,
  onMocksChange,
}: {
  activeTab: 'context' | 'storage' | 'mocks',
  onTabChange: (tab: 'context' | 'storage' | 'mocks') => void,
  context: SandboxContext,
  onContextChange: (next: SandboxContext) => void,
  storage: SandboxStorage,
  onStorageChange: (next: SandboxStorage) => void,
  mocks: SandboxMocks,
  onMocksChange: (next: SandboxMocks) => void,
}) {
  const { t } = useI18n();
  const [ scope, setScope ] = useState<StorageScope>('user');
  const [ newStorageKey, setNewStorageKey ] = useState('');
  const [ newStorageValue, setNewStorageValue ] = useState('');
  const [ newMockFn, setNewMockFn ] = useState('request');
  const [ newMockValue, setNewMockValue ] = useState('{"ok":true}');

  const tabs: Array<{id: 'context' | 'storage' | 'mocks', label: string}> = [
    {id: 'context', label: t('sandbox.env_context')},
    {id: 'storage', label: t('sandbox.env_storage')},
    {id: 'mocks', label: t('sandbox.env_mocks')},
  ];

  const scopeBucket = storage[scope];

  return (
    <div className='overflow-hidden rounded-xl border border-line-strong bg-surface'>
      <div role='tablist' className='flex border-b border-line px-3.5'>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type='button'
            role='tab'
            aria-selected={activeTab === tab.id}
            onClick={() => onTabChange(tab.id)}
            className={cn(
              '-mb-px cursor-pointer border-b-2 px-3 py-2.5 text-sm font-medium whitespace-nowrap transition-colors',
              (activeTab === tab.id) ? 'border-brand text-white' : 'border-transparent text-muted hover:text-white',
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className='p-4'>
        {(activeTab === 'context') ? (
          <div className='space-y-3.5'>
            <div className='grid gap-3 sm:grid-cols-2 lg:grid-cols-3'>
              <EnvField
                label={t('sandbox.ctx_user_name')}
                value={context.user.username}
                onChange={(username) => onContextChange({...context, user: {...context.user, username}})}
              />
              <EnvField
                label={t('sandbox.ctx_user_nick')}
                value={context.user.nick}
                onChange={(nick) => onContextChange({...context, user: {...context.user, nick}})}
              />
              <EnvField
                label={t('sandbox.ctx_user_id')}
                value={context.user.id}
                mono
                onChange={(id) => onContextChange({...context, user: {...context.user, id}})}
              />
              <EnvField
                label={t('sandbox.ctx_server_name')}
                value={context.server.name}
                onChange={(name) => onContextChange({...context, server: {...context.server, name}})}
              />
              <EnvField
                label={t('sandbox.ctx_channel_name')}
                value={context.channel.name}
                onChange={(name) => onContextChange({...context, channel: {...context.channel, name}})}
              />
              <EnvField
                label={t('sandbox.ctx_prefix')}
                value={context.prefix}
                mono
                onChange={(prefix) => onContextChange({...context, prefix: prefix || '.'})}
              />
              <EnvField
                label={t('sandbox.ctx_tag_name')}
                value={context.tag.name}
                mono
                onChange={(name) => onContextChange({...context, tag: {...context.tag, name: name || 'sandbox-tag'}})}
              />
              <EnvField
                label={t('sandbox.ctx_media_url')}
                value={context.mediaUrl}
                mono
                onChange={(mediaUrl) => onContextChange({...context, mediaUrl})}
              />
              <EnvField
                label={t('sandbox.ctx_reply_content')}
                value={context.message.replyContent}
                onChange={(replyContent) => onContextChange({...context, message: {...context.message, replyContent}})}
              />
            </div>

            <div className='flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3'>
              <div className='flex flex-wrap items-center gap-4'>
                <CompactSwitch
                  checked={context.channel.nsfw}
                  onChange={(nsfw) => onContextChange({...context, channel: {...context.channel, nsfw}})}
                  label={t('sandbox.ctx_channel_nsfw')}
                />
                <CompactSwitch
                  checked={context.server.isDm}
                  onChange={(isDm) => onContextChange({...context, server: {...context.server, isDm}})}
                  label={t('sandbox.ctx_server_dm')}
                />
              </div>
              <button
                type='button'
                onClick={() => onContextChange(DEFAULT_SANDBOX_CONTEXT)}
                className='cursor-pointer text-xs font-medium text-muted transition-colors hover:text-white'
              >
                {t('sandbox.ctx_reset')}
              </button>
            </div>
          </div>
        ) : null}

        {(activeTab === 'storage') ? (
          <div className='space-y-3'>
            <p className='text-xs text-muted'>{t('sandbox.storage_help')}</p>

            <div className='flex flex-wrap items-center justify-between gap-2'>
              <div className='inline-flex flex-wrap rounded-lg border border-line bg-deep p-0.5'>
                {(['user', 'channel', 'server', 'global'] as const).map((s) => (
                  <button
                    key={s}
                    type='button'
                    onClick={() => setScope(s)}
                    className={cn(
                      'cursor-pointer rounded-md px-2.5 py-1 font-mono text-xs transition-colors',
                      scope === s ? 'bg-surface-3 text-white' : 'text-muted hover:text-white',
                    )}
                  >
                    {s} ({Object.keys(storage[s]).length}/5)
                  </button>
                ))}
              </div>
              <div className='flex items-center gap-3 text-xs'>
                <button
                  type='button'
                  onClick={() => onStorageChange({...storage, [scope]: {}})}
                  className='cursor-pointer font-medium text-muted transition-colors hover:text-white'
                >
                  {t('sandbox.storage_clear_scope')}
                </button>
                <button
                  type='button'
                  onClick={() => onStorageChange({user: {}, channel: {}, server: {}, global: {}})}
                  className='cursor-pointer font-medium text-danger-text transition-colors hover:underline'
                >
                  {t('sandbox.storage_clear_all')}
                </button>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const k = newStorageKey.trim();
                if (!k) return;
                const nextBucket = {...scopeBucket};
                if (newStorageValue) {
                  nextBucket[k] = newStorageValue;
                } else {
                  delete nextBucket[k];
                }
                onStorageChange({...storage, [scope]: nextBucket});
                setNewStorageKey('');
                setNewStorageValue('');
              }}
              className='grid gap-2 sm:grid-cols-[1fr_1.4fr_auto]'
            >
              <input
                type='text'
                value={newStorageKey}
                onChange={(e) => setNewStorageKey(e.target.value)}
                placeholder={t('sandbox.storage_key')}
                className='input font-mono'
              />
              <input
                type='text'
                value={newStorageValue}
                onChange={(e) => setNewStorageValue(e.target.value)}
                placeholder={t('sandbox.storage_value')}
                className='input font-mono'
              />
              <button
                type='submit'
                className='inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-line-strong bg-surface-2 px-3 text-xs font-medium text-fg transition-colors hover:bg-surface-3'
              >
                <Plus aria-hidden className='size-3.5'/>
                {t('sandbox.storage_add')}
              </button>
            </form>

            {(!Object.keys(scopeBucket).length) ? (
              <p className='text-xs text-muted'>{t('sandbox.storage_empty')}</p>
            ) : (
              <div className='divide-y divide-line overflow-hidden rounded-md border border-line bg-deep'>
                {Object.entries(scopeBucket).map(([k, v]) => (
                  <div key={k} className='flex items-center justify-between gap-3 px-3 py-2 font-mono text-xs'>
                    <div className='min-w-0 flex-1 truncate'>
                      <span className='text-code'>{k}</span>
                      <span className='mx-2 text-subtle'>=</span>
                      <span className='text-fg'>{v}</span>
                    </div>
                    <button
                      type='button'
                      aria-label={`Delete ${k}`}
                      onClick={() => {
                        const next = {...scopeBucket};
                        delete next[k];
                        onStorageChange({...storage, [scope]: next});
                      }}
                      className='cursor-pointer rounded p-1 text-subtle hover:bg-surface-2 hover:text-danger-text'
                    >
                      <Trash2 aria-hidden className='size-3.5'/>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : null}

        {(activeTab === 'mocks') ? (
          <div className='space-y-3'>
            <p className='text-xs text-muted'>{t('sandbox.mocks_help')}</p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const fn = newMockFn.trim().replace(/^[{}]+|[{}]+$/g, '').toLowerCase();
                if (!fn) return;
                onMocksChange({...mocks, [fn]: newMockValue});
              }}
              className='grid gap-2 sm:grid-cols-[0.9fr_1.6fr_auto]'
            >
              <input
                type='text'
                value={newMockFn}
                onChange={(e) => setNewMockFn(e.target.value)}
                placeholder={t('sandbox.mocks_fn_placeholder')}
                className='input font-mono'
              />
              <input
                type='text'
                value={newMockValue}
                onChange={(e) => setNewMockValue(e.target.value)}
                placeholder={t('sandbox.mocks_value_placeholder')}
                className='input font-mono'
              />
              <button
                type='submit'
                className='inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-line-strong bg-surface-2 px-3 text-xs font-medium text-fg transition-colors hover:bg-surface-3'
              >
                <Plus aria-hidden className='size-3.5'/>
                {t('sandbox.mocks_add')}
              </button>
            </form>

            {(!Object.keys(mocks).length) ? (
              <p className='text-xs text-muted'>{t('sandbox.mocks_empty')}</p>
            ) : (
              <div className='divide-y divide-line overflow-hidden rounded-md border border-line bg-deep'>
                {Object.entries(mocks).map(([fn, val]) => (
                  <div key={fn} className='flex items-center justify-between gap-3 px-3 py-2 font-mono text-xs'>
                    <div className='min-w-0 flex-1 truncate'>
                      <span className='text-brand-text'>{'{'}{fn}{'}'}</span>
                      <span className='mx-2 text-subtle'>→</span>
                      <span className='text-fg'>{val}</span>
                    </div>
                    <button
                      type='button'
                      aria-label={`Remove mock ${fn}`}
                      onClick={() => {
                        const next = {...mocks};
                        delete next[fn];
                        onMocksChange(next);
                      }}
                      className='cursor-pointer rounded p-1 text-subtle hover:bg-surface-2 hover:text-danger-text'
                    >
                      <Trash2 aria-hidden className='size-3.5'/>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}

function EnvField({
  label,
  value,
  onChange,
  mono,
}: {
  label: string,
  value: string,
  onChange: (next: string) => void,
  mono?: boolean,
}) {
  return (
    <label className='block space-y-1'>
      <span className='block text-xs text-muted'>{label}</span>
      <input
        type='text'
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn('input', mono && 'font-mono')}
      />
    </label>
  );
}
