import {
  ArrowUpCircle,
  BookOpen,
  Check,
  Copy,
  Dices,
  Download,
  ExternalLink,
  Flame,
  Heart,
  Link2,
  Moon,
  PawPrint,
  Plus,
  Printer,
  RotateCcw,
  Shield,
  Sparkles,
  Sun,
  Swords,
  Trash2,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';

import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { Modal } from '@/components/ui/Modal';
import { useToast } from '@/components/ui/Toast';
import { Routes } from '@/config';
import { useI18n } from '@/i18n';
import {
  type CharacterActionRollPayload,
  type CharacterActionType,
  type CharacterData,
  type CharacterRecord,
  type DiceTheme,
  type HomebrewEntry,
  type HomebrewKind,
  type RollMode,
  type SrdCompendiumBundle,
  type SrdMonster,
  useCharacterRollMutation,
  useCreateHomebrewMutation,
  useDeleteCharacterMutation,
  useDeleteHomebrewMutation,
  useLevelUpMutation,
  useLongRestMutation,
  usePatchCharacterMutation,
  useShortRestMutation,
  useUndoLevelMutation,
} from '@/lib/api/characters';
import { ApiEndpoints, apiRequest } from '@/lib/api';
import { cn } from '@/lib/utils';

import {
  ABILITY_KEYS,
  ABILITY_LABELS,
  DICE_THEMES,
  formatMod,
  wildShapeFormAllowed,
  wildShapeMaxCr,
} from './characterClientRules';
import { HeroMedallion } from './HeroMedallion';


type SheetTab = 'overview' | 'gear' | 'spells' | 'homebrew';

const MAGIC_RARITY_ORDER = ['common', 'uncommon', 'rare', 'very rare', 'legendary', 'artifact'] as const;


export function CharacterSheetView({
  character,
  compendium,
  homebrewEntries,
  onDeleted,
}: {
  character: CharacterRecord,
  compendium: SrdCompendiumBundle,
  homebrewEntries: Array<HomebrewEntry>,
  onDeleted: () => void,
}) {
  const { t } = useI18n();
  const showToast = useToast();
  const [ tab, setTab ] = useState<SheetTab>('overview');
  const [ rollMode, setRollMode ] = useState<RollMode>('normal');
  const [ lastRoll, setLastRoll ] = useState<CharacterActionRollPayload | null>(null);
  const [ expandedRuleId, setExpandedRuleId ] = useState<string | null>(null);
  const [ copiedLink, setCopiedLink ] = useState(false);

  // Modals
  const [ shortRestOpen, setShortRestOpen ] = useState(false);
  const [ songOfRest, setSongOfRest ] = useState(false);
  const [ restHitDiceCount, setRestHitDiceCount ] = useState(1);

  const [ levelUpOpen, setLevelUpOpen ] = useState(false);
  const [ levelHpMode, setLevelHpMode ] = useState<'average' | 'rolled'>('average');
  const [ levelSubclassId, setLevelSubclassId ] = useState<string>(character.data.subclass_id ?? '');
  const [ levelFeatId, setLevelFeatId ] = useState<string>('');
  const [ deleteOpen, setDeleteOpen ] = useState(false);

  // New loadout & homebrew form
  const [ newLoadoutName, setNewLoadoutName ] = useState('');
  const [ hbKind, setHbKind ] = useState<HomebrewKind>('spell');
  const [ hbName, setHbName ] = useState('');
  const [ hbSummary, setHbSummary ] = useState('');

  const patchChar = usePatchCharacterMutation();
  const deleteChar = useDeleteCharacterMutation();
  const shortRest = useShortRestMutation();
  const longRest = useLongRestMutation();
  const levelUp = useLevelUpMutation();
  const undoLevel = useUndoLevelMutation();
  const rollAction = useCharacterRollMutation();
  const createHomebrew = useCreateHomebrewMutation();
  const deleteHomebrew = useDeleteHomebrewMutation();

  const { data, derived } = character;
  const cls = compendium.classes.find((c) => c.id === character.class_id);
  const ancestry = compendium.ancestries.find((a) => a.id === character.ancestry_id);
  const subclass = cls?.subclasses.find((s) => s.id === data.subclass_id);
  const showcasePath = Routes.CHARACTER_SHOWCASE.replace(':characterId', character.id);
  const showcaseFullUrl = `${window.location.origin}${showcasePath}`;

  async function triggerRoll(actionType: CharacterActionType, targetId?: string, slotLevel?: number) {
    try {
      const res = await rollAction.mutateAsync({
        characterId: character.id,
        action_type: actionType,
        target_id: targetId,
        mode: rollMode,
        slot_level: slotLevel,
      });
      setLastRoll(res.result);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Roll failed', 'error');
    }
  }

  function updateHp(delta: number) {
    const nextHp = Math.max(0, Math.min(derived.hp_max, derived.hp_current + delta));
    patchChar.mutate({
      characterId: character.id,
      data: {hp_current: nextHp},
    });
  }

  function swapWeaponSet(index: number) {
    if (index === derived.active_weapon_set) {
      return;
    }
    patchChar.mutate({
      characterId: character.id,
      data: {active_weapon_set: index},
    });
  }

  function toggleBuff(key: keyof CharacterData['active_buffs']) {
    patchChar.mutate({
      characterId: character.id,
      data: {
        active_buffs: {...data.active_buffs, [key]: !data.active_buffs[key]},
      },
    });
  }

  function toggleCondition(condId: string) {
    const safeConditions = Array.isArray(data.conditions) ? data.conditions : [];
    const exists = safeConditions.includes(condId);
    const next = exists ? safeConditions.filter((c) => c !== condId) : [...safeConditions, condId];
    patchChar.mutate({
      characterId: character.id,
      data: {conditions: next},
    });
  }

  async function toggleAttunement(itemId: string) {
    const attuned = Array.isArray(data.attuned_items) ? data.attuned_items : [];
    const exists = attuned.includes(itemId);
    if (!exists && attuned.length >= 3) {
      showToast('All 3/3 attunement slots are filled. Unattune an item first.', 'error');
      return;
    }
    const next = exists ? attuned.filter((x) => x !== itemId) : [...attuned, itemId];
    try {
      await patchChar.mutateAsync({characterId: character.id, data: {attuned_items: next}});
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Attunement update failed', 'error');
    }
  }

  function adjustGearQty(itemId: string, delta: number) {
    const nextGear = (data.gear ?? []).map((entry) =>
      entry.id === itemId ? {...entry, qty: Math.max(0, entry.qty + delta)} : entry);
    patchChar.mutate({characterId: character.id, data: {gear: nextGear}});
  }

  function addMagicItemToPack(itemId: string) {
    if (!itemId) {
      return;
    }
    const exists = data.gear.some((g) => g.id === itemId);
    const nextGear = exists ? data.gear : [...data.gear, {id: itemId, qty: 1}];
    patchChar.mutate({characterId: character.id, data: {gear: nextGear}});
  }

  function toggleWildShape(monsterId: string | null) {
    const monster = monsterId ? compendium.monsters.find((m) => m.id === monsterId) : null;
    patchChar.mutate({
      characterId: character.id,
      data: {
        active_wild_shape: monster ? monster.id : null,
        wild_shape_hp: monster ? monster.hp_max : null,
      },
    });
  }

  function toggleSpellSlotUsed(levelKey: string, maxSlots: number) {
    const cur = data.spell_slots_used?.[levelKey] ?? 0;
    const next = (cur < maxSlots) ? cur + 1 : 0;
    patchChar.mutate({
      characterId: character.id,
      data: {spell_slots_used: {...data.spell_slots_used, [levelKey]: next}},
    });
  }

  function saveCurrentSpellLoadout() {
    const trimmed = newLoadoutName.trim();
    if (!trimmed) {
      return;
    }
    const nextLoadouts = {...(data.spell_loadouts ?? {}), [trimmed]: [...data.spells_prepared]};
    patchChar.mutate({
      characterId: character.id,
      data: {spell_loadouts: nextLoadouts, active_spell_loadout: trimmed},
    });
    setNewLoadoutName('');
  }

  function copyShowcaseUrl() {
    void navigator.clipboard?.writeText(showcaseFullUrl);
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 1800);
  }

  async function handleExportJson() {
    try {
      const payload = await apiRequest<Record<string, unknown>>(ApiEndpoints.USER_ME_CHARACTER_EXPORT(character.id), {method: 'POST', body: {}});
      const blob = new Blob([JSON.stringify(payload, null, 2)], {type: 'application/json'});
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${character.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      const fallback = new Blob([JSON.stringify({schema: 'realm_table_character_v1', character}, null, 2)], {type: 'application/json'});
      const url = URL.createObjectURL(fallback);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${character.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.json`;
      a.click();
      URL.revokeObjectURL(url);
    }
  }

  // forms the druid's level allows, grouped by CR (low to high) for the picker
  const wildShapeGroups = new Map<string, Array<SrdMonster>>();
  for (const beast of compendium.monsters) {
    if (wildShapeFormAllowed(beast, derived.level)) {
      wildShapeGroups.set(beast.cr, [...(wildShapeGroups.get(beast.cr) ?? []), beast]);
    }
  }
  const wildShapeLimit = [
    t('chars.wild_shape_limit', {level: derived.level, cr: ({1: '1', 0.5: '1/2', 0.25: '1/4'} as Record<number, string>)[wildShapeMaxCr(derived.level)]}),
    (derived.level < 8) ? t('chars.wild_shape_no_fly') : null,
    (derived.level < 4) ? t('chars.wild_shape_no_swim') : null,
  ].filter(Boolean).join(' · ');
  const magicItemsByRarity = MAGIC_RARITY_ORDER
    .map((rarity) => [rarity, compendium.equipment.magic_items.filter((m) => m.rarity === rarity)] as const)
    .filter(([ , items ]) => items.length > 0);
  const attunedSet = new Set(data.attuned_items ?? []);
  const ownedMagicItems = data.gear
    .map((g) => compendium.equipment.magic_items.find((m) => m.id === g.id))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));

  const nextLevel = Math.min(20, derived.level + 1);
  const unlocksSubclass = Boolean(cls && cls.subclasses.length > 0 && !data.subclass_id && nextLevel >= cls.subclass_level);
  const isAsiLevel = [4, 8, 12, 16, 19].includes(nextLevel) || (cls?.id === 'fighter' && [6, 14].includes(nextLevel)) || (cls?.id === 'rogue' && nextLevel === 10);

  return (
    <div className='print-sheet space-y-5'>
      {/* Hero Header Card */}
      <section className='card p-5'>
        <div className='flex flex-col gap-4 2xl:flex-row 2xl:items-center 2xl:justify-between'>
          <div className='flex items-center gap-4'>
            <HeroMedallion
              classId={character.class_id}
              level={derived.level}
              diceTheme={character.dice_theme}
              hpRatio={derived.hp_current / Math.max(1, derived.hp_max)}
              size={64}
              active
            />
            <div className='min-w-0'>
              <div className='flex flex-wrap items-center gap-2'>
                <h2 className='font-display text-2xl font-semibold text-white truncate'>
                  {character.name}
                </h2>
                {derived.wild_shape.active && derived.wild_shape.monster ? (
                  <span className='inline-flex items-center gap-1 rounded-full border border-brand bg-surface-2 px-2.5 py-0.5 text-xs font-medium text-brand-text'>
                    <PawPrint aria-hidden className='size-3.5'/>
                    {derived.wild_shape.monster.name}
                  </span>
                ) : null}
              </div>
              <p className='mt-0.5 text-sm text-muted'>
                Level {derived.level} {ancestry?.name} {cls?.name}
                {subclass ? ` · ${subclass.name}` : ''}
              </p>
            </div>
          </div>

          <div className='print-hidden flex flex-wrap items-center gap-2'>
            <button
              type='button'
              onClick={() => triggerRoll('initiative')}
              className='btn btn-primary btn-sm'
            >
              <Dices aria-hidden className='size-4'/>
              {t('chars.roll_initiative')} ({formatMod(derived.initiative_bonus)})
            </button>
            <button
              type='button'
              onClick={() => setShortRestOpen(true)}
              className='btn btn-secondary btn-sm'
            >
              <Sun aria-hidden className='size-4'/>
              {t('chars.short_rest')}
            </button>
            <button
              type='button'
              disabled={longRest.isPending}
              onClick={async () => {
                await longRest.mutateAsync({characterId: character.id});
                showToast('Long rest complete: HP & spell slots restored.', 'success');
              }}
              className='btn btn-secondary btn-sm'
            >
              <Moon aria-hidden className='size-4'/>
              {t('chars.long_rest')}
            </button>
            <button
              type='button'
              disabled={derived.level >= 20}
              onClick={() => setLevelUpOpen(true)}
              className='btn btn-secondary btn-sm'
            >
              <ArrowUpCircle aria-hidden className='size-4'/>
              {t('chars.level_up')}
            </button>
            {derived.can_undo_level ? (
              <button
                type='button'
                disabled={undoLevel.isPending}
                onClick={async () => {
                  await undoLevel.mutateAsync(character.id);
                  showToast('Reverted to previous level.', 'success');
                }}
                className='btn btn-ghost btn-sm'
              >
                <RotateCcw aria-hidden className='size-4'/>
                {t('chars.undo_level')}
              </button>
            ) : null}
          </div>
        </div>

        {/* Combat Vitals Strip */}
        <div className='mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5'>
          <div className='rounded-lg border border-line bg-deep p-3'>
            <div className='flex items-center justify-between text-xs text-muted'>
              <span>{t('chars.ac')}</span>
              <Shield aria-hidden className='size-3.5 text-brand-text'/>
            </div>
            <div className='mt-1 font-mono text-2xl font-semibold text-white tabular-nums'>
              {derived.armor_class}
            </div>
            <div className='mt-0.5 truncate text-xs text-subtle' title={derived.ac_source}>
              {derived.ac_source}
            </div>
          </div>

          <div className='rounded-lg border border-line bg-deep p-3'>
            <div className='text-xs text-muted'>{t('chars.speed')} &amp; Prof</div>
            <div className='mt-1 font-mono text-lg font-semibold text-white tabular-nums whitespace-nowrap'>
              {derived.speed_label}
            </div>
            <div className='mt-0.5 font-mono text-xs text-brand-text tabular-nums'>
              Prof +{derived.proficiency_bonus}
            </div>
          </div>

          <div className='col-span-2 rounded-lg border border-line bg-deep p-3 sm:col-span-3 xl:col-span-2'>
            <div className='flex items-center justify-between text-xs text-muted'>
              <span className='flex items-center gap-1'>
                <Heart aria-hidden className='size-3.5 text-success-text'/>
                {t('chars.hp')}
              </span>
              <span className='font-mono tabular-nums text-fg'>
                {derived.hp_current} / {derived.hp_max}
                {derived.temp_hp > 0 ? ` (+${derived.temp_hp})` : ''}
              </span>
            </div>
            <div className='mt-2 h-2 overflow-hidden rounded-full bg-surface-2'>
              <div
                className={cn('h-full rounded-full transition-all', derived.hp_current / Math.max(1, derived.hp_max) > 0.35 ? 'bg-success' : 'bg-danger')}
                style={{width: `${Math.round((derived.hp_current / Math.max(1, derived.hp_max)) * 100)}%`}}
              />
            </div>
            <div className='print-hidden mt-2 flex flex-wrap items-center gap-1.5'>
              {[-5, -1, +1, +5].map((delta) => (
                <button
                  key={delta}
                  type='button'
                  onClick={() => updateHp(delta)}
                  className='rounded border border-line-strong bg-surface px-2 py-0.5 font-mono text-xs text-fg hover:bg-surface-3 cursor-pointer tabular-nums'
                >
                  {delta > 0 ? `+${delta}` : delta}
                </button>
              ))}
              <span className='ml-auto font-mono text-xs text-subtle tabular-nums whitespace-nowrap'>
                HD {derived.hit_dice_remaining}/{derived.hit_dice_total} (d{derived.hit_die})
              </span>
            </div>
          </div>

          <div className='col-span-2 rounded-lg border border-line bg-deep p-3 sm:col-span-1'>
            <div className='text-xs text-muted'>{t('chars.passives')}</div>
            <div className='mt-1 space-y-0.5 font-mono text-xs text-fg tabular-nums'>
              <div className='flex justify-between'><span>Percept</span><span>{derived.passive_perception}</span></div>
              <div className='flex justify-between'><span>Insight</span><span>{derived.passive_insight}</span></div>
              <div className='flex justify-between'><span>Invest</span><span>{derived.passive_investigation}</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Stationary 4-Tab Bar + Roll Mode Controls */}
      <div className='print-hidden flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-surface p-2'>
        <div role='tablist' aria-label='Character sheet tabs' className='flex flex-wrap gap-1'>
          {([
            ['overview', t('chars.tab.overview')],
            ['gear', t('chars.tab.gear')],
            ['spells', t('chars.tab.spells')],
            ['homebrew', t('chars.tab.homebrew')],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type='button'
              role='tab'
              aria-selected={tab === key}
              onClick={() => setTab(key)}
              className={cn(
                'whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors cursor-pointer',
                tab === key ? 'bg-surface-3 text-brand-text' : 'text-muted hover:bg-surface-2 hover:text-fg',
              )}
            >
              {label}
            </button>
          ))}
        </div>

        <div className='ml-auto flex items-center gap-1 rounded-md bg-deep p-1'>
          {(['normal', 'adv', 'dis'] as const).map((m) => (
            <button
              key={m}
              type='button'
              onClick={() => setRollMode(m)}
              className={cn(
                'min-w-14 rounded px-2.5 py-1 text-xs font-medium capitalize cursor-pointer',
                rollMode === m ? 'bg-cta text-cta-ink font-semibold' : 'text-muted hover:text-fg',
              )}
            >
              {m === 'adv' ? 'Adv' : m === 'dis' ? 'Dis' : 'Normal'}
            </button>
          ))}
        </div>
      </div>

      {/* Persistent Last Roll Result Tray */}
      {lastRoll ? (
        <section aria-live='polite' className='print-hidden rounded-lg border border-brand/60 bg-surface-2 px-4 py-3'>
          <div className='flex flex-wrap items-center justify-between gap-2'>
            <div className='flex items-center gap-2'>
              <Dices aria-hidden className='size-4 text-brand-text'/>
              <span className='font-medium text-white'>{lastRoll.label}</span>
              {lastRoll.crit ? (
                <span className='rounded bg-brand px-2 py-0.5 text-xs font-semibold text-brand-ink'>Critical Hit</span>
              ) : null}
            </div>
            <div className='flex flex-wrap items-center gap-3 font-mono text-sm tabular-nums'>
              {lastRoll.roll ? (
                <span>
                  <span className='text-muted'>{lastRoll.roll.summary_text}</span>
                  {' = '}
                  <strong className='text-lg text-white'>{lastRoll.roll.total}</strong>
                </span>
              ) : null}
              {lastRoll.attack ? (
                <span>
                  Attack <strong className='text-white'>{lastRoll.attack.total}</strong>
                  {' '}
                  <span className='text-xs text-subtle'>({lastRoll.attack.summary_text})</span>
                </span>
              ) : null}
              {lastRoll.damage ? (
                <span>
                  Damage <strong className='text-brand-text'>{lastRoll.damage.total}</strong>
                  {' '}
                  <span className='text-xs text-subtle'>({lastRoll.damage.summary_text})</span>
                </span>
              ) : null}
              {lastRoll.heal ? (
                <span>
                  Heal <strong className='text-success-text'>+{lastRoll.heal.total}</strong>
                </span>
              ) : null}
              {typeof lastRoll.ammo_remaining === 'number' ? (
                <span className='text-xs text-muted'>Ammo left: {lastRoll.ammo_remaining}</span>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      {/* TAB 1: OVERVIEW */}
      {tab === 'overview' && (
        <div className='grid grid-cols-1 gap-4 xl:grid-cols-12'>
          {/* Left column: 6 Abilities + Saves + Skills */}
          <div className='space-y-4 xl:col-span-7'>
            {/* Ability Scores */}
            <div className='grid grid-cols-3 gap-2.5 sm:grid-cols-6'>
              {ABILITY_KEYS.map((ab) => (
                <button
                  key={ab}
                  type='button'
                  onClick={() => triggerRoll('ability', ab)}
                  className='card card-hover p-3 text-center cursor-pointer'
                >
                  <div className='text-xs font-medium text-muted'>{ABILITY_LABELS[ab]}</div>
                  <div className='mt-1 font-mono text-xl font-semibold text-white tabular-nums'>
                    {formatMod(derived.modifiers[ab])}
                  </div>
                  <div className='mt-0.5 font-mono text-xs text-subtle tabular-nums'>
                    {derived.effective_abilities[ab]}
                  </div>
                </button>
              ))}
            </div>

            {/* Saving Throws */}
            <section className='card p-4'>
              <h3 className='mb-3 text-sm font-semibold text-white'>{t('chars.saving_throws')}</h3>
              <div className='grid grid-cols-2 gap-2 sm:grid-cols-3'>
                {ABILITY_KEYS.map((ab) => {
                  const sv = derived.saving_throws[ab];
                  return (
                    <button
                      key={ab}
                      type='button'
                      onClick={() => triggerRoll('save', ab)}
                      className='flex items-center justify-between rounded-md border border-line bg-deep px-3 py-2 text-sm hover:border-line-strong cursor-pointer'
                    >
                      <span className='flex items-center gap-2 text-fg'>
                        <span className={cn('size-2 rounded-full', sv.proficient ? 'bg-brand' : 'bg-surface-3')}/>
                        {ABILITY_LABELS[ab]}
                      </span>
                      <span className='font-mono font-medium text-white tabular-nums'>{formatMod(sv.bonus)}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Skills Ledger */}
            <section className='card p-4'>
              <h3 className='mb-3 text-sm font-semibold text-white'>{t('chars.skills')}</h3>
              <div className='grid grid-cols-1 gap-1.5 sm:grid-cols-2'>
                {Object.entries(derived.skills).map(([skillId, sk]) => (
                  <button
                    key={skillId}
                    type='button'
                    onClick={() => triggerRoll('skill', skillId)}
                    className='flex items-center justify-between rounded px-2.5 py-1.5 text-sm hover:bg-surface-2 cursor-pointer'
                  >
                    <span className='flex items-center gap-2 text-fg truncate'>
                      <span className={cn(
                        'size-2 shrink-0 rounded-full',
                        sk.expertise ? 'bg-brand ring-2 ring-brand/40' : sk.proficient ? 'bg-brand' : 'bg-surface-3',
                      )}/>
                      <span className='truncate'>{sk.label}</span>
                      <span className='font-mono text-xs text-subtle'>{sk.ability.toUpperCase()}</span>
                    </span>
                    <span className='font-mono font-medium text-white tabular-nums'>{formatMod(sk.bonus)}</span>
                  </button>
                ))}
              </div>
            </section>
          </div>

          {/* Right column: Active Weapons Quick-Roll, Buffs, Conditions Rule Chips & Wild Shape */}
          <div className='space-y-4 xl:col-span-5'>
            <section className='card p-4'>
              <div className='mb-3 flex flex-wrap items-center justify-between gap-2'>
                <h3 className='flex items-center gap-2 text-sm font-semibold text-white'>
                  <Swords aria-hidden className='size-4 text-brand-text'/>
                  {t('chars.active_weapons')}
                </h3>
                <div className='print-hidden flex gap-1'>
                  {data.weapon_sets.map((ws, idx) => (
                    <button
                      key={ws.label}
                      type='button'
                      onClick={() => swapWeaponSet(idx)}
                      className={cn(
                        'rounded border px-2.5 py-1 text-xs font-medium cursor-pointer',
                        derived.active_weapon_set === idx
                          ? 'border-brand bg-surface-2 text-brand-text'
                          : 'border-line bg-deep text-muted hover:text-fg',
                      )}
                    >
                      Set {idx + 1}
                    </button>
                  ))}
                </div>
              </div>

              <div className='space-y-2'>
                {derived.active_weapons.map((wp) => (
                  <button
                    key={`${wp.slot}-${wp.id}`}
                    type='button'
                    onClick={() => triggerRoll('weapon', wp.id)}
                    className='flex w-full items-center justify-between gap-2 rounded-md border border-line bg-deep px-3 py-2.5 text-left hover:border-brand cursor-pointer'
                  >
                    <div>
                      <div className='text-sm font-medium text-white'>{wp.name}</div>
                      <div className='text-xs text-subtle'>{wp.range} · {wp.damage_type}</div>
                    </div>
                    <div className='text-right font-mono tabular-nums'>
                      <div className='text-sm font-semibold text-brand-text'>{formatMod(wp.attack_bonus)}</div>
                      <div className='text-xs text-fg'>{wp.damage_expr}</div>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Active Buffs */}
            <section className='card p-4'>
              <h3 className='mb-2.5 text-sm font-semibold text-white'>{t('chars.buffs')}</h3>
              <div className='flex flex-wrap gap-2'>
                {([
                  ['bless', 'Bless (+1d4 atk/save)'],
                  ['haste', 'Haste (+2 AC)'],
                  ['aid', 'Aid (+5 Max HP)'],
                  ['mage_armor', 'Mage Armor (13+DEX)'],
                  ['shield_spell', 'Shield Spell (+5 AC)'],
                ] as const).map(([key, label]) => {
                  const active = Boolean(data.active_buffs?.[key]);
                  return (
                    <button
                      key={key}
                      type='button'
                      onClick={() => toggleBuff(key)}
                      className={cn(
                        'rounded-md border px-2.5 py-1 text-xs font-medium cursor-pointer',
                        active ? 'border-brand bg-surface-2 text-brand-text' : 'border-line bg-deep text-muted hover:text-fg',
                      )}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Druid Wild Shape Panel */}
            {character.class_id === 'druid' && derived.level >= 2 ? (
              <section className='card p-4'>
                {/* reverting is the select's first option, so the header never grows a button (and never wraps) */}
                <h3 className='mb-2.5 flex items-center gap-2 text-sm font-semibold text-white'>
                  <PawPrint aria-hidden className='size-4 text-brand-text'/>
                  {t('chars.wild_shape')}
                </h3>
                <select
                  value={data.active_wild_shape ?? ''}
                  onChange={(e) => toggleWildShape(e.target.value || null)}
                  aria-label={t('chars.wild_shape')}
                  className='input'
                >
                  <option value=''>{t('chars.wild_shape_own_form')}</option>
                  {[...wildShapeGroups.entries()].map(([ cr, beasts ]) => (
                    <optgroup key={cr} label={`CR ${cr}`}>
                      {beasts.map((beast) => (
                        <option key={beast.id} value={beast.id}>{beast.name}</option>
                      ))}
                    </optgroup>
                  ))}
                </select>
                <p className='mt-1.5 text-xs text-subtle'>{wildShapeLimit}</p>
              </section>
            ) : null}

            {/* Tap-to-Read Conditions & Inline Rule Chips */}
            <section className='card p-4'>
              <h3 className='mb-2.5 text-sm font-semibold text-white'>{t('chars.conditions')}</h3>
              <div className='flex flex-wrap gap-1.5'>
                {compendium.conditions.map((cond) => {
                  const applied = data.conditions.includes(cond.id);
                  const inspecting = expandedRuleId === cond.id;
                  return (
                    <button
                      key={cond.id}
                      type='button'
                      onClick={() => setExpandedRuleId(inspecting ? null : cond.id)}
                      onDoubleClick={() => toggleCondition(cond.id)}
                      className={cn(
                        'rounded-md border px-2.5 py-1 text-xs font-medium cursor-pointer',
                        applied
                          ? 'border-danger bg-danger/15 text-danger-text'
                          : inspecting
                            ? 'border-brand bg-surface-2 text-brand-text'
                            : 'border-line bg-deep text-muted hover:text-fg',
                      )}
                    >
                      {cond.name}
                    </button>
                  );
                })}
              </div>
              {expandedRuleId ? (() => {
                const cond = compendium.conditions.find((c) => c.id === expandedRuleId);
                if (!cond) {
                  return null;
                }
                const applied = data.conditions.includes(cond.id);
                return (
                  <div className='mt-3 rounded-md border border-line-strong bg-deep p-3 text-xs'>
                    <div className='flex items-center justify-between gap-2'>
                      <strong className='text-sm text-white'>{cond.name}</strong>
                      <button
                        type='button'
                        onClick={() => toggleCondition(cond.id)}
                        className='btn btn-secondary btn-sm'
                      >
                        {applied ? 'Clear condition' : 'Apply to hero'}
                      </button>
                    </div>
                    <p className='mt-1.5 text-muted'>{cond.summary}</p>
                    {cond.effects.length > 0 ? (
                      <ul className='mt-1.5 list-disc space-y-0.5 pl-4 text-subtle'>
                        {cond.effects.map((ef) => <li key={ef}>{ef}</li>)}
                      </ul>
                    ) : null}
                  </div>
                );
              })() : null}
            </section>
          </div>
        </div>
      )}

      {/* TAB 2: GEAR & LOADOUTS */}
      {tab === 'gear' && (
        <div className='grid grid-cols-1 gap-4 lg:grid-cols-2'>
          {/* 1-Tap Weapon Sets + Armor */}
          <section className='card p-4 space-y-4'>
            <div className='flex items-center justify-between'>
              <h3 className='text-sm font-semibold text-white'>1-Tap Weapon Sets</h3>
              <span className='text-xs text-subtle'>Swapping updates AC automatically</span>
            </div>
            <div className='grid grid-cols-1 gap-2.5 sm:grid-cols-2'>
              {data.weapon_sets.map((ws, idx) => {
                const active = derived.active_weapon_set === idx;
                return (
                  <button
                    key={ws.label}
                    type='button'
                    onClick={() => swapWeaponSet(idx)}
                    className={cn(
                      'rounded-lg border p-3.5 text-left transition-colors cursor-pointer',
                      active ? 'border-brand bg-surface-2' : 'border-line bg-deep hover:border-line-strong',
                    )}
                  >
                    <div className='flex items-center justify-between'>
                      <span className='font-medium text-white'>{ws.label}</span>
                      {active ? <span className='text-xs font-medium text-brand-text'>Active</span> : null}
                    </div>
                    <div className='mt-1 text-xs text-muted'>
                      Main: {ws.main_hand ?? 'None'} · {ws.shield ? 'Shield (+2 AC)' : 'No Shield'}
                    </div>
                  </button>
                );
              })}
            </div>

            <div>
              <label className='mb-1.5 block text-xs font-medium text-muted'>Equipped Armor</label>
              <select
                value={data.armor_id ?? ''}
                onChange={(e) => patchChar.mutate({characterId: character.id, data: {armor_id: e.target.value || null}})}
                className='input'
              >
                <option value=''>Unarmored</option>
                {compendium.equipment.armor.filter((a) => a.armor_type !== 'shield').map((a) => (
                  <option key={a.id} value={a.id}>{a.name} (Base AC {a.base_ac})</option>
                ))}
              </select>
            </div>
          </section>

          {/* 3/3 Attunement Sockets & Carry Capacity */}
          <section className='card p-4 space-y-4'>
            <div className='flex items-center justify-between'>
              <h3 className='text-sm font-semibold text-white'>{t('chars.attunement')} ({derived.attuned_count}/3)</h3>
              <span className='font-mono text-xs text-muted tabular-nums'>
                {t('chars.carrying')}: {derived.carrying.weight_lb} / {derived.carrying.capacity_lb} lb
              </span>
            </div>

            {/* 3 Visual Sockets */}
            <div className='grid grid-cols-3 gap-2'>
              {[0, 1, 2].map((slotIdx) => {
                const itemId = data.attuned_items?.[slotIdx];
                const item = itemId ? compendium.equipment.magic_items.find((m) => m.id === itemId) : null;
                return (
                  <div
                    key={slotIdx}
                    className={cn(
                      'rounded-md border p-2.5 text-xs',
                      item ? 'border-brand bg-surface-2' : 'border-dashed border-line-strong bg-deep',
                    )}
                  >
                    {item ? (
                      <div className='space-y-1'>
                        <div className='font-medium text-white truncate' title={item.name}>{item.name}</div>
                        <button
                          type='button'
                          onClick={() => void toggleAttunement(item.id)}
                          className='text-xs text-brand-text hover:underline cursor-pointer'
                        >
                          Unattune
                        </button>
                      </div>
                    ) : (
                      <span className='text-subtle'>Empty Socket</span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Add magic item & attune list */}
            <div className='space-y-2'>
              <select
                value=''
                onChange={(e) => addMagicItemToPack(e.target.value)}
                aria-label='Add magic item to backpack'
                className='input'
              >
                <option value=''>+ Add SRD magic item to pack…</option>
                {magicItemsByRarity.map(([ rarity, items ]) => (
                  <optgroup key={rarity} label={rarity.charAt(0).toUpperCase() + rarity.slice(1)}>
                    {items.map((m) => (
                      <option key={m.id} value={m.id}>{m.name}{m.requires_attunement ? ' (attunement)' : ''}</option>
                    ))}
                  </optgroup>
                ))}
              </select>

              {ownedMagicItems.length > 0 ? (
                <div className='space-y-1.5'>
                  {ownedMagicItems.map((m) => {
                    const isAttuned = attunedSet.has(m.id);
                    return (
                      <div key={m.id} className='flex items-center justify-between gap-2 rounded border border-line bg-deep px-3 py-2 text-xs'>
                        <div>
                          <div className='font-medium text-fg'>{m.name}</div>
                          <div className='text-subtle'>{m.summary}</div>
                        </div>
                        {m.requires_attunement ? (
                          <button
                            type='button'
                            onClick={() => void toggleAttunement(m.id)}
                            className={cn('btn btn-sm shrink-0', isAttuned ? 'btn-outline-brand' : 'btn-secondary')}
                          >
                            {isAttuned ? 'Attuned' : 'Attune'}
                          </button>
                        ) : <span className='text-subtle shrink-0'>Passive</span>}
                      </div>
                    );
                  })}
                </div>
              ) : null}
            </div>

            {/* Pack Items & Ammo Stepper */}
            <div className='space-y-1.5'>
              <div className='text-xs font-medium text-muted'>Consumables &amp; Ammo</div>
              {data.gear.filter((g) => !compendium.equipment.magic_items.some((m) => m.id === g.id)).map((entry) => {
                const gItem = compendium.equipment.gear.find((x) => x.id === entry.id);
                return (
                  <div key={entry.id} className='flex items-center justify-between rounded border border-line bg-deep px-3 py-1.5 text-sm'>
                    <span className='text-fg'>{gItem?.name ?? entry.id}</span>
                    <div className='flex items-center gap-2 font-mono tabular-nums'>
                      <button
                        type='button'
                        onClick={() => adjustGearQty(entry.id, -1)}
                        className='rounded bg-surface-2 px-2 py-0.5 text-xs hover:bg-surface-3 cursor-pointer'
                      >
                        -
                      </button>
                      <span className='w-7 text-center text-white'>{entry.qty}</span>
                      <button
                        type='button'
                        onClick={() => adjustGearQty(entry.id, +1)}
                        className='rounded bg-surface-2 px-2 py-0.5 text-xs hover:bg-surface-3 cursor-pointer'
                      >
                        +
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: SPELLS */}
      {tab === 'spells' && (
        <div className='space-y-4'>
          {derived.spellcasting.ability ? (
            <>
              <div className='grid grid-cols-2 gap-3 sm:grid-cols-4'>
                <div className='card p-3'>
                  <div className='text-xs text-muted'>Casting Ability</div>
                  <div className='mt-1 font-mono text-lg font-semibold text-white'>
                    {derived.spellcasting.ability.toUpperCase()}
                  </div>
                </div>
                <div className='card p-3'>
                  <div className='text-xs text-muted'>{t('chars.spell_dc')}</div>
                  <div className='mt-1 font-mono text-lg font-semibold text-brand-text tabular-nums'>
                    {derived.spellcasting.spell_save_dc}
                  </div>
                </div>
                <div className='card p-3'>
                  <div className='text-xs text-muted'>{t('chars.spell_atk')}</div>
                  <div className='mt-1 font-mono text-lg font-semibold text-white tabular-nums'>
                    {formatMod(derived.spellcasting.spell_attack_bonus ?? 0)}
                  </div>
                </div>
                <div className='card p-3'>
                  <div className='text-xs text-muted'>{t('chars.spell_slots')}</div>
                  <div className='mt-1 flex flex-wrap gap-1.5'>
                    {Object.entries(derived.spellcasting.slots).map(([lvl, s]) => (
                      <button
                        key={lvl}
                        type='button'
                        onClick={() => toggleSpellSlotUsed(lvl, s.max)}
                        className='rounded border border-line-strong bg-deep px-2 py-0.5 font-mono text-xs text-fg hover:border-brand cursor-pointer tabular-nums'
                        title='Click to spend or reset slot'
                      >
                        L{lvl}: {s.remaining}/{s.max}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Prepared Spell Loadouts */}
              <section className='card p-4'>
                <div className='flex flex-wrap items-center justify-between gap-3'>
                  <div>
                    <h3 className='text-sm font-semibold text-white'>{t('chars.spell_loadouts')}</h3>
                    <p className='text-xs text-subtle'>Swap active loadout during downtime or on a Long Rest.</p>
                  </div>
                  <div className='flex flex-wrap items-center gap-2'>
                    {Object.keys(data.spell_loadouts ?? {}).map((name) => (
                      <button
                        key={name}
                        type='button'
                        onClick={() => patchChar.mutate({
                          characterId: character.id,
                          data: {active_spell_loadout: name, spells_prepared: [...data.spell_loadouts[name]]},
                        })}
                        className={cn(
                          'rounded-md border px-3 py-1 text-xs font-medium cursor-pointer',
                          data.active_spell_loadout === name ? 'border-brand bg-surface-2 text-brand-text' : 'border-line bg-deep text-muted',
                        )}
                      >
                        {name}
                      </button>
                    ))}
                    <div className='flex gap-1.5'>
                      <input
                        type='text'
                        value={newLoadoutName}
                        onChange={(e) => setNewLoadoutName(e.target.value)}
                        placeholder='Save preset…'
                        className='input w-36 py-1 text-xs'
                      />
                      <button type='button' onClick={saveCurrentSpellLoadout} className='btn btn-secondary btn-sm'>
                        Save
                      </button>
                    </div>
                  </div>
                </div>
              </section>

              {/* Prepared Spells & Cantrips */}
              <section className='card p-4'>
                <h3 className='mb-3 text-sm font-semibold text-white'>{t('chars.prepared_spells')}</h3>
                <div className='grid grid-cols-1 gap-2.5 md:grid-cols-2'>
                  {[...(Array.isArray(data.cantrips) ? data.cantrips : []), ...(Array.isArray(data.spells_prepared) ? data.spells_prepared : [])].map((spellId) => {
                    const sp = compendium.spells.find((s) => s.id === spellId);
                    if (!sp) {
                      return null;
                    }
                    return (
                      <div key={sp.id} className='flex flex-col justify-between gap-2 rounded-lg border border-line bg-deep p-3'>
                        <div>
                          <div className='flex items-center justify-between gap-2'>
                            <strong className='text-sm text-white'>{sp.name}</strong>
                            <span className='font-mono text-xs text-muted'>
                              {sp.level === 0 ? 'Cantrip' : `Level ${sp.level}`}
                              {sp.aoe ? ` · ${sp.aoe.size_ft}ft ${sp.aoe.shape}` : ''}
                            </span>
                          </div>
                          <p className='mt-1 text-xs text-subtle'>{sp.summary}</p>
                        </div>
                        <div className='flex items-center justify-between border-t border-line pt-2 text-xs text-muted'>
                          <span>{sp.casting_time} · {sp.range}</span>
                          <button
                            type='button'
                            onClick={() => triggerRoll('spell', sp.id, sp.level || undefined)}
                            className='btn btn-secondary btn-sm'
                          >
                            <Flame aria-hidden className='size-3.5'/>
                            Cast
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            </>
          ) : (
            <section className='card p-6 text-center text-sm text-muted'>
              <BookOpen aria-hidden className='mx-auto mb-2 size-6 text-subtle'/>
              {cls?.name} relies on martial discipline and class features rather than spell slots.
            </section>
          )}
        </div>
      )}

      {/* TAB 4: HOMEBREW & SHARE */}
      {tab === 'homebrew' && (
        <div className='grid grid-cols-1 gap-4 lg:grid-cols-2'>
          {/* Dice Theme, Public Showcase & Export */}
          <section className='card p-4 space-y-4'>
            <h3 className='text-sm font-semibold text-white'>{t('chars.dice_theme')}</h3>
            <div className='grid grid-cols-2 gap-2 sm:grid-cols-3'>
              {DICE_THEMES.map((theme) => {
                const active = character.dice_theme === theme.id;
                return (
                  <button
                    key={theme.id}
                    type='button'
                    onClick={() => patchChar.mutate({characterId: character.id, dice_theme: theme.id as DiceTheme})}
                    className={cn(
                      'flex items-center gap-2.5 rounded-lg border p-2.5 text-left text-xs cursor-pointer',
                      active ? 'border-brand bg-surface-2 text-brand-text' : 'border-line bg-deep text-fg',
                    )}
                  >
                    <span
                      className='inline-flex size-6 shrink-0 items-center justify-center rounded border font-mono text-xs font-bold'
                      style={{backgroundColor: theme.fill, color: theme.ink, borderColor: theme.rim}}
                    >
                      20
                    </span>
                    <span className='truncate font-medium'>{theme.label}</span>
                  </button>
                );
              })}
            </div>

            <div className='border-t border-line pt-4 space-y-3'>
              <div className='flex items-center justify-between gap-2'>
                <div>
                  <div className='text-sm font-medium text-white'>{t('chars.public_showcase')}</div>
                  <div className='text-xs text-subtle'>Share a clean read-only sheet link (notes stay private).</div>
                </div>
                <label className='inline-flex items-center gap-2 text-xs text-fg cursor-pointer'>
                  <input
                    type='checkbox'
                    checked={character.is_public}
                    onChange={(e) => patchChar.mutate({characterId: character.id, is_public: e.target.checked})}
                    className='accent-brand'
                  />
                  Public
                </label>
              </div>

              {character.is_public ? (
                <div className='flex flex-wrap items-center gap-2'>
                  <button
                    type='button'
                    onClick={copyShowcaseUrl}
                    className='btn btn-secondary btn-sm min-w-[10.5rem]'
                  >
                    {copiedLink ? <Check aria-hidden className='size-4 text-success-text'/> : <Copy aria-hidden className='size-4'/>}
                    {copiedLink ? t('chars.copied') : t('chars.copy_link')}
                  </button>
                  <Link to={showcasePath} className='btn btn-secondary btn-sm'>
                    <ExternalLink aria-hidden className='size-4'/>
                    Open showcase
                  </Link>
                </div>
              ) : (
                <p className='flex items-center gap-1.5 text-xs text-subtle'>
                  <Link2 aria-hidden className='size-3.5'/>
                  Toggle Public to activate your showcase URL.
                </p>
              )}
            </div>

            <div className='flex flex-wrap items-center gap-2 border-t border-line pt-4'>
              <button type='button' onClick={handleExportJson} className='btn btn-secondary btn-sm'>
                <Download aria-hidden className='size-4'/>
                {t('chars.export_json')}
              </button>
              <button type='button' onClick={() => window.print()} className='btn btn-secondary btn-sm'>
                <Printer aria-hidden className='size-4'/>
                {t('chars.print_sheet')}
              </button>
              <button
                type='button'
                onClick={() => setDeleteOpen(true)}
                className='btn btn-danger btn-sm ml-auto'
              >
                <Trash2 aria-hidden className='size-4'/>
                {t('chars.delete_hero')}
              </button>
            </div>
          </section>

          {/* Personal Homebrew Library */}
          <section className='card p-4 space-y-4'>
            <h3 className='text-sm font-semibold text-white'>{t('chars.homebrew.title')}</h3>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!hbName.trim()) {
                  return;
                }
                await createHomebrew.mutateAsync({
                  kind: hbKind,
                  name: hbName.trim(),
                  data: {summary: hbSummary.trim() || 'Custom campaign rule.'},
                });
                setHbName('');
                setHbSummary('');
                showToast('Added homebrew entry.', 'success');
              }}
              className='space-y-2.5 rounded-lg border border-line bg-deep p-3'
            >
              <div className='grid grid-cols-1 gap-2 sm:grid-cols-3'>
                <select value={hbKind} onChange={(e) => setHbKind(e.target.value as HomebrewKind)} className='input'>
                  <option value='spell'>Spell</option>
                  <option value='item'>Magic Item</option>
                  <option value='monster'>Monster</option>
                  <option value='feat'>Feat</option>
                  <option value='ancestry'>Ancestry</option>
                </select>
                <input
                  type='text'
                  value={hbName}
                  onChange={(e) => setHbName(e.target.value)}
                  placeholder='Name (e.g. Ember Blade)'
                  maxLength={80}
                  className='input sm:col-span-2'
                />
              </div>
              <input
                type='text'
                value={hbSummary}
                onChange={(e) => setHbSummary(e.target.value)}
                placeholder='Mechanical effect or summary…'
                maxLength={240}
                className='input'
              />
              <button type='submit' disabled={createHomebrew.isPending || !hbName.trim()} className='btn btn-primary btn-sm'>
                <Plus aria-hidden className='size-4'/>
                {t('chars.homebrew.add')}
              </button>
            </form>

            <div className='space-y-2 max-h-60 overflow-y-auto pr-1'>
              {homebrewEntries.map((entry) => (
                <div key={entry.id} className='flex items-start justify-between gap-2 rounded-md border border-line bg-deep p-3 text-xs'>
                  <div>
                    <div className='flex items-center gap-2'>
                      <strong className='text-sm text-white'>{entry.name}</strong>
                      <span className='chip capitalize'>{entry.kind}</span>
                    </div>
                    <p className='mt-1 text-subtle'>{String(entry.data?.summary ?? '')}</p>
                  </div>
                  <button
                    type='button'
                    onClick={() => deleteHomebrew.mutate(entry.id)}
                    aria-label={`Delete ${entry.name}`}
                    className='btn btn-ghost btn-sm text-danger-text'
                  >
                    <Trash2 aria-hidden className='size-3.5'/>
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* CC-BY-4.0 SRD 5.1 Attribution Footer */}
      <footer className='rounded-lg border border-line bg-deep/70 px-4 py-3 text-xs leading-relaxed text-subtle'>
        {compendium.manifest.attribution}
      </footer>

      {/* Smart Short-Rest Modal (Top-Anchored per Controls Hold Still Rule) */}
      {shortRestOpen ? (
        <Modal labelledBy='short-rest-title' anchor='top' onClose={() => setShortRestOpen(false)} className='max-w-md'>
          <div className='space-y-4'>
            <h3 id='short-rest-title' className='font-display text-lg font-semibold text-white'>Short Rest</h3>
            <p className='text-sm text-muted tabular-nums'>
              Current HP: <strong className='text-fg'>{derived.hp_current}/{derived.hp_max}</strong> · Hit Dice left: <strong className='text-fg'>{derived.hit_dice_remaining}</strong> (d{derived.hit_die})
            </p>
            <label className='flex items-center gap-2 text-sm text-fg cursor-pointer'>
              <input
                type='checkbox'
                checked={songOfRest}
                onChange={(e) => setSongOfRest(e.target.checked)}
                className='accent-brand'
              />
              Bard Song of Rest (+1d6 bonus heal once)
            </label>
            <div className='flex items-center gap-2'>
              <input
                type='number'
                min={0}
                max={derived.hit_dice_remaining}
                value={restHitDiceCount}
                onChange={(e) => setRestHitDiceCount(Number(e.target.value))}
                className='input w-24'
              />
              <button
                type='button'
                disabled={shortRest.isPending}
                onClick={async () => {
                  await shortRest.mutateAsync({characterId: character.id, hit_dice_to_spend: restHitDiceCount, song_of_rest: songOfRest});
                  setShortRestOpen(false);
                }}
                className='btn btn-secondary btn-sm'
              >
                Spend Selected
              </button>
              <button
                type='button'
                disabled={shortRest.isPending}
                onClick={async () => {
                  await shortRest.mutateAsync({characterId: character.id, auto_fill: true, song_of_rest: songOfRest});
                  setShortRestOpen(false);
                }}
                className='btn btn-primary btn-sm ml-auto'
              >
                <Sparkles aria-hidden className='size-4'/>
                Spend Until Near Full
              </button>
            </div>
          </div>
        </Modal>
      ) : null}

      {/* Level Up Modal (Top-Anchored) */}
      {levelUpOpen ? (
        <Modal labelledBy='level-up-title' anchor='top' onClose={() => setLevelUpOpen(false)} className='max-w-md'>
          <div className='space-y-4'>
            <h3 id='level-up-title' className='font-display text-lg font-semibold text-white'>
              Advance to Level {nextLevel}
            </h3>
            <div className='flex gap-2'>
              <button
                type='button'
                onClick={() => setLevelHpMode('average')}
                className={cn('btn btn-sm flex-1', levelHpMode === 'average' ? 'btn-outline-brand' : 'btn-secondary')}
              >
                Fixed Average (+{Math.floor(derived.hit_die / 2) + 1 + derived.modifiers.con} HP)
              </button>
              <button
                type='button'
                onClick={() => setLevelHpMode('rolled')}
                className={cn('btn btn-sm flex-1', levelHpMode === 'rolled' ? 'btn-outline-brand' : 'btn-secondary')}
              >
                Roll 1d{derived.hit_die} + CON
              </button>
            </div>

            {unlocksSubclass && cls ? (
              <div>
                <label className='mb-1 block text-xs font-medium text-muted'>Choose {cls.name} Subclass</label>
                <select value={levelSubclassId} onChange={(e) => setLevelSubclassId(e.target.value)} className='input'>
                  {cls.subclasses.map((sc) => (
                    <option key={sc.id} value={sc.id}>{sc.name}</option>
                  ))}
                </select>
              </div>
            ) : null}

            {isAsiLevel ? (
              <div>
                <label className='mb-1 block text-xs font-medium text-muted'>Feat / ASI Selection</label>
                <select value={levelFeatId} onChange={(e) => setLevelFeatId(e.target.value)} className='input'>
                  <option value=''>Skip / Manual Ability Edit</option>
                  {compendium.feats.map((ft) => (
                    <option key={ft.id} value={ft.id}>{ft.name}</option>
                  ))}
                </select>
              </div>
            ) : null}

            <div className='flex justify-end gap-2 pt-2'>
              <button type='button' onClick={() => setLevelUpOpen(false)} className='btn btn-secondary btn-sm'>
                Cancel
              </button>
              <button
                type='button'
                disabled={levelUp.isPending}
                onClick={async () => {
                  await levelUp.mutateAsync({
                    characterId: character.id,
                    hp_mode: levelHpMode,
                    subclass_id: unlocksSubclass ? (levelSubclassId || cls?.subclasses[0]?.id) : undefined,
                    feat_id: levelFeatId || undefined,
                  });
                  setLevelUpOpen(false);
                  showToast(`Leveled up to ${nextLevel}!`, 'success');
                }}
                className='btn btn-primary btn-sm'
              >
                Confirm Level {nextLevel}
              </button>
            </div>
          </div>
        </Modal>
      ) : null}

      {/* Confirm Delete */}
      {deleteOpen ? (
        <ConfirmDialog
          title={`Delete ${character.name}?`}
          description='This permanently removes the hero from your Character Vault.'
          confirmLabel='Delete'
          tone='danger'
          pending={deleteChar.isPending}
          onClose={() => setDeleteOpen(false)}
          onConfirm={async () => {
            await deleteChar.mutateAsync(character.id);
            setDeleteOpen(false);
            onDeleted();
          }}
        />
      ) : null}
    </div>
  );
}
