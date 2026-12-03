import { Plus, Upload } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router';

import { Modal } from '@/components/ui/Modal';
import { SearchInput } from '@/components/ui/SearchInput';
import { Spinner } from '@/components/ui/Spinner';
import { useToast } from '@/components/ui/Toast';
import { Routes } from '@/config';
import { useI18n } from '@/i18n';
import {
  type CharacterData,
  useCreateCharacterMutation,
  useImportCharacterMutation,
  useMeCharactersQuery,
  useMeHomebrewQuery,
  useSrdCompendiumQuery,
} from '@/lib/api/characters';
import { cn } from '@/lib/utils';

import { DashboardHeader } from '../ui';
import { CHARACTER_VAULT_PUBLIC } from './access';
import { CharacterBuilderModal } from './CharacterBuilderModal';
import { CharacterSheetView } from './CharacterSheetView';
import { HeroMedallion } from './HeroMedallion';


export function CharactersPage() {
  const { t } = useI18n();
  const showToast = useToast();
  const navigate = useNavigate();
  const { characterId } = useParams<{characterId?: string}>();

  const compendium = useSrdCompendiumQuery();
  const characters = useMeCharactersQuery();
  const homebrew = useMeHomebrewQuery();
  const createChar = useCreateCharacterMutation();
  const importChar = useImportCharacterMutation();

  const [ query, setQuery ] = useState('');
  const [ builderOpen, setBuilderOpen ] = useState(false);
  const [ importOpen, setImportOpen ] = useState(false);
  const [ importText, setImportText ] = useState('');

  const items = characters.data?.items ?? [];
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return items;
    }
    return items.filter((item) =>
      item.name.toLowerCase().includes(q)
      || item.class_id.toLowerCase().includes(q)
      || item.ancestry_id.toLowerCase().includes(q));
  }, [items, query]);

  const activeCharacter = useMemo(
    () => items.find((item) => item.id === characterId) ?? filtered[0] ?? items[0] ?? null,
    [items, filtered, characterId],
  );

  useEffect(() => {
    if (!characterId && activeCharacter) {
      navigate(Routes.DASHBOARD_CHARACTER.replace(':characterId', activeCharacter.id), {replace: true});
    }
  }, [characterId, activeCharacter, navigate]);

  async function handleCreateStarter(classId: string, name?: string) {
    try {
      const created = await createChar.mutateAsync({starter_class_id: classId, name});
      setBuilderOpen(false);
      navigate(Routes.DASHBOARD_CHARACTER.replace(':characterId', created.id));
      showToast(`${created.name} forged and ready.`, 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to create character', 'error');
    }
  }

  async function handleCreateCustom(data: CharacterData) {
    try {
      const created = await createChar.mutateAsync({
        name: data.name,
        class_id: data.class_id,
        ancestry_id: data.ancestry_id,
        dice_theme: data.dice_theme,
        data,
      });
      setBuilderOpen(false);
      navigate(Routes.DASHBOARD_CHARACTER.replace(':characterId', created.id));
      showToast(`${created.name} forged.`, 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to create character', 'error');
    }
  }

  async function handleImportJson() {
    try {
      const parsed = JSON.parse(importText) as Record<string, unknown>;
      const imported = await importChar.mutateAsync(parsed);
      setImportOpen(false);
      setImportText('');
      navigate(Routes.DASHBOARD_CHARACTER.replace(':characterId', imported.id));
      showToast(`Imported ${imported.name}.`, 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Invalid character JSON', 'error');
    }
  }

  if (compendium.isPending || characters.isPending) {
    return (
      <div className='flex items-center justify-center py-20'>
        <Spinner/>
      </div>
    );
  }

  if (compendium.error || characters.error || !compendium.data) {
    return (
      <div className='card p-6 text-center text-danger-text'>
        {t('chars.load_error')}
      </div>
    );
  }

  return (
    <div className='space-y-6'>
      <div className='print-hidden'>
        <DashboardHeader
          title={(
            <span className='inline-flex items-center gap-2.5'>
              <span>{t('chars.title')}</span>
              {!CHARACTER_VAULT_PUBLIC && (
                <span className='rounded border border-[#cfb172]/45 bg-[#cfb172]/15 px-2 py-0.5 text-xs font-medium text-[#cfb172]'>
                  Owner beta
                </span>
              )}
            </span>
          )}
          description={t('chars.description')}
        >
          <button
            type='button'
            onClick={() => setImportOpen(true)}
            className='btn btn-secondary btn-sm'
          >
            <Upload aria-hidden className='size-4'/>
            {t('chars.import_json')}
          </button>
          <button
            type='button'
            onClick={() => setBuilderOpen(true)}
            className='btn btn-primary btn-sm'
          >
            <Plus aria-hidden className='size-4'/>
            {t('chars.new_hero')}
          </button>
        </DashboardHeader>
      </div>

      {items.length === 0 ? (
        <section className='card p-8 text-center'>
          <h2 className='font-display text-xl font-semibold text-white'>{t('chars.empty_title')}</h2>
          <p className='mx-auto mt-2 max-w-md text-sm text-muted'>{t('chars.empty_desc')}</p>
          <button
            type='button'
            onClick={() => setBuilderOpen(true)}
            className='btn btn-primary mt-5'
          >
            <Plus aria-hidden className='size-4'/>
            {t('chars.new_hero')}
          </button>
        </section>
      ) : (
        <div className='grid grid-cols-1 gap-5 xl:grid-cols-[17rem_minmax(0,1fr)] xl:items-start'>
          {/* Left Hero Roster Rail */}
          <aside className='print-hidden space-y-3'>
            <SearchInput
              value={query}
              onValueChange={setQuery}
              size='sm'
              placeholder={t('chars.search_placeholder')}
            />
            <div className='grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-1'>
              {filtered.map((hero) => {
                const selected = activeCharacter?.id === hero.id;
                const clsName = compendium.data.classes.find((c) => c.id === hero.class_id)?.name ?? hero.class_id;
                return (
                  <button
                    key={hero.id}
                    type='button'
                    onClick={() => navigate(Routes.DASHBOARD_CHARACTER.replace(':characterId', hero.id))}
                    className={cn(
                      'flex w-full items-center gap-3 rounded-lg border p-3 text-left transition-colors cursor-pointer',
                      selected ? 'border-brand bg-surface-2' : 'border-line bg-surface hover:border-line-strong',
                    )}
                  >
                    <HeroMedallion
                      classId={hero.class_id}
                      level={hero.derived.level}
                      diceTheme={hero.dice_theme}
                      hpRatio={hero.derived.hp_current / Math.max(1, hero.derived.hp_max)}
                      size={44}
                      active={selected}
                    />
                    <div className='min-w-0 flex-1'>
                      <div className='truncate font-medium text-white'>{hero.name}</div>
                      <div className='mt-0.5 flex items-center justify-between text-xs text-muted tabular-nums'>
                        <span className='truncate'>{clsName}</span>
                        <span className='font-mono'>AC {hero.derived.armor_class} · {hero.derived.hp_current}/{hero.derived.hp_max}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Main Character Sheet */}
          <div className='min-w-0'>
            {activeCharacter ? (
              <CharacterSheetView
                key={activeCharacter.id}
                character={activeCharacter}
                compendium={compendium.data}
                homebrewEntries={homebrew.data?.items ?? []}
                onDeleted={() => navigate(Routes.DASHBOARD_CHARACTERS)}
              />
            ) : null}
          </div>
        </div>
      )}

      {builderOpen ? (
        <CharacterBuilderModal
          compendium={compendium.data}
          saving={createChar.isPending}
          onClose={() => setBuilderOpen(false)}
          onCreateStarter={handleCreateStarter}
          onCreateCustom={handleCreateCustom}
        />
      ) : null}

      {importOpen ? (
        <Modal labelledBy='import-char-title' anchor='top' onClose={() => setImportOpen(false)} className='max-w-lg'>
          <div className='space-y-4'>
            <h3 id='import-char-title' className='font-display text-lg font-semibold text-white'>
              {t('chars.import_json')}
            </h3>
            <p className='text-xs text-muted'>
              Paste an exported Realm Table character JSON payload to add it to your vault.
            </p>
            <textarea
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              rows={8}
              placeholder='{"schema": "realm_table_character_v1", "character": {...}}'
              className='input font-mono text-xs'
            />
            <div className='flex justify-end gap-2'>
              <button type='button' onClick={() => setImportOpen(false)} className='btn btn-secondary btn-sm'>
                Cancel
              </button>
              <button
                type='button'
                disabled={importChar.isPending || !importText.trim()}
                onClick={handleImportJson}
                className='btn btn-primary btn-sm'
              >
                Import Hero
              </button>
            </div>
          </div>
        </Modal>
      ) : null}
    </div>
  );
}
