import { Check, ChevronLeft, ChevronRight, Sparkles, Wand2 } from 'lucide-react';
import { useMemo, useState } from 'react';

import { Modal } from '@/components/ui/Modal';
import { useI18n } from '@/i18n';
import type { AbilityKey, CharacterData, DiceTheme, SrdCompendiumBundle } from '@/lib/api/characters';
import { cn } from '@/lib/utils';

import {
  ABILITY_KEYS,
  ABILITY_LABELS,
  STANDARD_ARRAY,
  abilityModifier,
  buildStarterDraft,
  computeClientDerived,
  formatMod,
  skillLabel,
} from './characterClientRules';
import { HeroMedallion } from './HeroMedallion';


const STEPS = [
  'Ancestry',
  'Class',
  'Abilities',
  'Background & Skills',
  'Gear Sets',
  'Spells & Forge',
] as const;


export function CharacterBuilderModal({
  compendium,
  saving,
  onClose,
  onCreateStarter,
  onCreateCustom,
}: {
  compendium: SrdCompendiumBundle,
  saving: boolean,
  onClose: () => void,
  onCreateStarter: (classId: string, name?: string) => void,
  onCreateCustom: (data: CharacterData) => void,
}) {
  const { t } = useI18n();
  const [ step, setStep ] = useState(0);
  const [ name, setName ] = useState('');
  const [ ancestryId, setAncestryId ] = useState(compendium.ancestries[0]?.id ?? 'human');
  const [ subraceId, setSubraceId ] = useState<string | null>(compendium.ancestries[0]?.subraces[0]?.id ?? null);
  const [ classId, setClassId ] = useState('fighter');
  const [ backgroundId, setBackgroundId ] = useState(compendium.backgrounds[0]?.id ?? 'soldier');
  const [ diceTheme, setDiceTheme ] = useState<DiceTheme>('obsidian');
  const [ abilities, setAbilities ] = useState<Record<AbilityKey, number>>({
    str: 15, dex: 14, con: 13, int: 10, wis: 12, cha: 8,
  });
  const [ selectedSkills, setSelectedSkills ] = useState<Array<string>>(['athletics', 'perception']);
  const [ armorId, setArmorId ] = useState<string | null>('chain_mail');
  const [ mainWeaponId, setMainWeaponId ] = useState<string>('longsword');
  const [ altWeaponId, setAltWeaponId ] = useState<string>('longbow');
  const [ useShield, setUseShield ] = useState<boolean>(true);
  const [ selectedSpells, setSelectedSpells ] = useState<Array<string>>([]);

  const selectedAncestry = useMemo(
    () => compendium.ancestries.find((a) => a.id === ancestryId) ?? compendium.ancestries[0],
    [compendium.ancestries, ancestryId],
  );
  const selectedClass = useMemo(
    () => compendium.classes.find((c) => c.id === classId) ?? compendium.classes[0],
    [compendium.classes, classId],
  );
  const selectedBackground = useMemo(
    () => compendium.backgrounds.find((b) => b.id === backgroundId) ?? compendium.backgrounds[0],
    [compendium.backgrounds, backgroundId],
  );

  // Build live draft preview for step summary
  const previewDraft = useMemo<CharacterData>(() => {
    const starter = buildStarterDraft(compendium, classId, name || `${selectedAncestry.name} ${selectedClass.name}`, diceTheme);
    return {
      ...starter,
      name: name.trim() || `${selectedAncestry.name} ${selectedClass.name}`,
      ancestry_id: ancestryId,
      subrace_id: subraceId,
      class_id: classId,
      background_id: backgroundId,
      abilities,
      bonuses_baked: false,
      skills: selectedSkills,
      armor_id: armorId,
      weapon_sets: [
        {label: 'Set 1', main_hand: mainWeaponId, off_hand: null, shield: useShield},
        {label: 'Set 2', main_hand: altWeaponId, off_hand: null, shield: false},
      ],
      spells_known: selectedSpells.length ? selectedSpells : starter.spells_known,
      spells_prepared: selectedSpells.length ? selectedSpells : starter.spells_prepared,
      dice_theme: diceTheme,
    };
  }, [
    compendium, classId, name, selectedAncestry.name, selectedClass.name, diceTheme,
    ancestryId, subraceId, backgroundId, abilities, selectedSkills, armorId, mainWeaponId, altWeaponId, useShield, selectedSpells,
  ]);
  const derivedPreview = useMemo(() => computeClientDerived(previewDraft, compendium), [previewDraft, compendium]);

  const classSpells = useMemo(
    () => compendium.spells.filter((s) => s.classes.includes(classId) && s.level <= 1),
    [compendium.spells, classId],
  );

  function selectAncestry(nextId: string) {
    setAncestryId(nextId);
    const a = compendium.ancestries.find((x) => x.id === nextId);
    setSubraceId(a?.subraces[0]?.id ?? null);
  }

  function selectClass(nextId: string) {
    setClassId(nextId);
    const c = compendium.classes.find((x) => x.id === nextId);
    if (c) {
      const st = c.recommended_starter;
      setArmorId(st.armor_id);
      setMainWeaponId(st.weapon_sets[0]?.main_hand ?? 'dagger');
      setAltWeaponId(st.weapon_sets[1]?.main_hand ?? 'shortbow');
      setUseShield(Boolean(st.weapon_sets[0]?.shield));
      setSelectedSkills(c.skill_choices.options.slice(0, c.skill_choices.count));
      setSelectedSpells(st.spells);
    }
  }

  function toggleSkill(skill: string) {
    const limit = selectedClass.skill_choices.count;
    setSelectedSkills((prev) => {
      if (prev.includes(skill)) {
        return prev.filter((s) => s !== skill);
      }
      if (prev.length >= limit) {
        return [...prev.slice(1), skill];
      }
      return [...prev, skill];
    });
  }

  function swapAbilityScores(ab: AbilityKey, score: number) {
    setAbilities((prev) => {
      const prevOwner = ABILITY_KEYS.find((k) => k !== ab && prev[k] === score);
      if (!prevOwner) {
        return {...prev, [ab]: score};
      }
      return {...prev, [ab]: score, [prevOwner]: prev[ab]};
    });
  }

  return (
    <Modal
      labelledBy='builder-modal-title'
      anchor='top'
      stickyClose
      onClose={onClose}
      className='w-full max-w-4xl'
    >
      <div className='space-y-5'>
        {/* Top Header */}
        <div className='flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4'>
          <div className='flex items-center gap-3.5'>
            <HeroMedallion
              classId={classId}
              level={1}
              diceTheme={diceTheme}
              size={52}
              active
            />
            <div>
              <h2 id='builder-modal-title' className='font-display text-xl font-semibold text-white'>
                {t('chars.builder.title')}
              </h2>
              <p className='text-sm text-muted tabular-nums'>
                {selectedAncestry.name} {selectedClass.name} • AC {derivedPreview.armor_class} • HP {derivedPreview.hp_max}
              </p>
            </div>
          </div>

          <input
            type='text'
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder='Hero name (optional)'
            maxLength={80}
            className='input w-full sm:w-56'
            data-autofocus
          />
        </div>

        {/* 1-Click Starter Builds Shelf */}
        <div className='rounded-lg border border-line-strong bg-surface-2/70 p-3.5'>
          <div className='mb-2 flex items-center justify-between gap-2'>
            <span className='flex items-center gap-1.5 text-sm font-medium text-fg'>
              <Sparkles aria-hidden className='size-4 text-brand-text'/>
              {t('chars.builder.starter_banner')}
            </span>
            <span className='text-xs text-subtle'>1-click ready Level 1 hero</span>
          </div>
          <div className='grid grid-cols-2 gap-1.5 sm:grid-cols-4 md:grid-cols-6'>
            {compendium.classes.map((cls) => (
              <button
                key={cls.id}
                type='button'
                disabled={saving}
                onClick={() => onCreateStarter(cls.id, name.trim() || undefined)}
                className='flex items-center justify-between gap-1.5 rounded-md border border-line bg-deep px-2.5 py-1.5 text-left text-xs font-medium text-fg transition-colors hover:border-brand hover:bg-surface-3 cursor-pointer disabled:opacity-60'
              >
                <span className='truncate'>{cls.name}</span>
                <span className='font-mono text-xs text-subtle'>d{cls.hit_die}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Stationary 6-Step Progress Bar */}
        <nav aria-label='Character creation steps' className='grid grid-cols-3 gap-1.5 sm:grid-cols-6'>
          {STEPS.map((label, idx) => (
            <button
              key={label}
              type='button'
              onClick={() => setStep(idx)}
              className={cn(
                'flex items-center justify-center gap-1.5 rounded-md border px-2 py-2 text-xs font-medium transition-colors cursor-pointer',
                step === idx
                  ? 'border-brand bg-surface-2 text-brand-text'
                  : 'border-line bg-deep text-muted hover:border-line-strong hover:text-fg',
              )}
            >
              <span className='font-mono tabular-nums'>{idx + 1}.</span>
              <span className='truncate'>{label}</span>
            </button>
          ))}
        </nav>

        {/* Fixed min-height body so footer never jumps vertically while clicking steps */}
        <div className='min-h-[21rem]'>
          {step === 0 && (
            <div className='space-y-4'>
              <div className='grid grid-cols-1 gap-2.5 sm:grid-cols-3'>
                {compendium.ancestries.map((anc) => (
                  <button
                    key={anc.id}
                    type='button'
                    onClick={() => selectAncestry(anc.id)}
                    className={cn(
                      'rounded-lg border p-3 text-left transition-colors cursor-pointer',
                      ancestryId === anc.id ? 'border-brand bg-surface-2' : 'border-line bg-deep hover:border-line-strong',
                    )}
                  >
                    <div className='flex items-center justify-between gap-2'>
                      <span className='font-semibold text-white'>{anc.name}</span>
                      <span className='font-mono text-xs text-muted tabular-nums'>{anc.speed} ft.</span>
                    </div>
                    <p className='mt-1 text-xs text-subtle'>
                      {Object.entries(anc.ability_bonuses).map(([k, v]) => `${k.toUpperCase()} +${v}`).join(' · ')}
                      {anc.darkvision ? ` · Darkvision ${anc.darkvision} ft` : ''}
                    </p>
                  </button>
                ))}
              </div>
              {selectedAncestry.subraces.length > 0 && (
                <div className='flex flex-wrap items-center gap-2'>
                  <span className='text-xs font-medium text-muted'>Lineage:</span>
                  {selectedAncestry.subraces.map((sub) => (
                    <button
                      key={sub.id}
                      type='button'
                      onClick={() => setSubraceId(sub.id)}
                      className={cn(
                        'rounded-md border px-3 py-1.5 text-xs font-medium cursor-pointer',
                        subraceId === sub.id ? 'border-brand bg-surface-2 text-brand-text' : 'border-line bg-deep text-muted',
                      )}
                    >
                      {sub.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {step === 1 && (
            <div className='grid grid-cols-1 gap-2.5 sm:grid-cols-3'>
              {compendium.classes.map((cls) => (
                <button
                  key={cls.id}
                  type='button'
                  onClick={() => selectClass(cls.id)}
                  className={cn(
                    'rounded-lg border p-3 text-left transition-colors cursor-pointer',
                    classId === cls.id ? 'border-brand bg-surface-2' : 'border-line bg-deep hover:border-line-strong',
                  )}
                >
                  <div className='flex items-center justify-between gap-2'>
                    <span className='font-semibold text-white'>{cls.name}</span>
                    <span className='font-mono text-xs text-muted tabular-nums'>Hit Die d{cls.hit_die}</span>
                  </div>
                  <p className='mt-1 text-xs text-subtle'>
                    Primary: {cls.primary_abilities.map((a) => a.toUpperCase()).join(' / ')}
                    {cls.spellcasting.progression !== 'none' ? ` · ${cls.spellcasting.progression} caster` : ''}
                  </p>
                </button>
              ))}
            </div>
          )}

          {step === 2 && (
            <div className='space-y-4'>
              <p className='text-sm text-muted'>
                Assign the 5e Standard Array (<span className='font-mono text-fg tabular-nums'>15, 14, 13, 12, 10, 8</span>). Racial bonuses apply automatically.
              </p>
              <div className='grid grid-cols-2 gap-3 sm:grid-cols-3'>
                {ABILITY_KEYS.map((ab) => {
                  const finalVal = derivedPreview.effective_abilities[ab];
                  const mod = abilityModifier(finalVal);
                  return (
                    <div key={ab} className='rounded-lg border border-line bg-deep p-3'>
                      <div className='flex items-center justify-between'>
                        <span className='font-semibold text-white'>{ABILITY_LABELS[ab]}</span>
                        <span className='font-mono text-sm text-brand-text tabular-nums'>
                          {finalVal} ({formatMod(mod)})
                        </span>
                      </div>
                      <select
                        value={abilities[ab]}
                        onChange={(e) => swapAbilityScores(ab, Number(e.target.value))}
                        aria-label={`${ABILITY_LABELS[ab]} base score`}
                        className='input mt-2'
                      >
                        {STANDARD_ARRAY.map((val) => (
                          <option key={val} value={val}>Base {val}</option>
                        ))}
                      </select>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className='space-y-4'>
              <div>
                <label className='mb-1.5 block text-sm font-medium text-fg'>Background</label>
                <div className='grid grid-cols-2 gap-2 sm:grid-cols-4'>
                  {compendium.backgrounds.map((bg) => (
                    <button
                      key={bg.id}
                      type='button'
                      onClick={() => setBackgroundId(bg.id)}
                      className={cn(
                        'rounded-lg border p-2.5 text-left transition-colors cursor-pointer',
                        backgroundId === bg.id ? 'border-brand bg-surface-2' : 'border-line bg-deep hover:border-line-strong',
                      )}
                    >
                      <div className='text-sm font-medium text-white'>{bg.name}</div>
                      <div className='mt-0.5 text-xs text-subtle'>{bg.skills.map(skillLabel).join(', ')}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className='mb-2 text-sm text-muted'>
                  Class Skills ({selectedSkills.length}/{selectedClass.skill_choices.count}) · Background grants {selectedBackground.skills.map(skillLabel).join(' & ')}
                </p>
                <div className='flex flex-wrap gap-2'>
                  {selectedClass.skill_choices.options.map((sk) => {
                    const picked = selectedSkills.includes(sk);
                    return (
                      <button
                        key={sk}
                        type='button'
                        onClick={() => toggleSkill(sk)}
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium cursor-pointer',
                          picked ? 'border-brand bg-surface-2 text-brand-text' : 'border-line bg-deep text-muted hover:text-fg',
                        )}
                      >
                        {picked ? <Check aria-hidden className='size-3.5'/> : null}
                        {skillLabel(sk)}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
              <div className='space-y-3 rounded-lg border border-line bg-deep p-3.5'>
                <label className='block text-sm font-medium text-fg'>Armor</label>
                <select value={armorId ?? ''} onChange={(e) => setArmorId(e.target.value || null)} className='input'>
                  <option value=''>Unarmored</option>
                  {compendium.equipment.armor.filter((a) => a.armor_type !== 'shield').map((a) => (
                    <option key={a.id} value={a.id}>{a.name} (AC {a.base_ac})</option>
                  ))}
                </select>
                <label className='flex items-center gap-2 pt-1 text-sm text-fg cursor-pointer'>
                  <input
                    type='checkbox'
                    checked={useShield}
                    onChange={(e) => setUseShield(e.target.checked)}
                    className='accent-brand'
                  />
                  Equip Shield in Set 1 (+2 AC)
                </label>
              </div>

              <div className='space-y-3 rounded-lg border border-line bg-deep p-3.5'>
                <div>
                  <label className='mb-1 block text-sm font-medium text-fg'>Weapon Set 1 (Primary)</label>
                  <select value={mainWeaponId} onChange={(e) => setMainWeaponId(e.target.value)} className='input'>
                    {compendium.equipment.weapons.map((w) => (
                      <option key={w.id} value={w.id}>{w.name} ({w.damage} {w.damage_type})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className='mb-1 block text-sm font-medium text-fg'>Weapon Set 2 (Backup)</label>
                  <select value={altWeaponId} onChange={(e) => setAltWeaponId(e.target.value)} className='input'>
                    {compendium.equipment.weapons.map((w) => (
                      <option key={w.id} value={w.id}>{w.name} ({w.damage} {w.damage_type})</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className='space-y-4'>
              {classSpells.length > 0 ? (
                <div>
                  <label className='mb-2 block text-sm font-medium text-fg'>Starting Cantrips & 1st-Level Spells</label>
                  <div className='grid max-h-44 grid-cols-2 gap-2 overflow-y-auto pr-1 sm:grid-cols-3'>
                    {classSpells.map((sp) => {
                      const active = selectedSpells.includes(sp.id);
                      return (
                        <button
                          key={sp.id}
                          type='button'
                          onClick={() => setSelectedSpells((prev) => active ? prev.filter((x) => x !== sp.id) : [...prev, sp.id])}
                          className={cn(
                            'rounded-md border px-2.5 py-2 text-left text-xs transition-colors cursor-pointer',
                            active ? 'border-brand bg-surface-2 text-brand-text' : 'border-line bg-deep text-muted',
                          )}
                        >
                          <div className='font-medium text-fg'>{sp.name}</div>
                          <div className='text-xs text-subtle'>{sp.level === 0 ? 'Cantrip' : `Level ${sp.level}`} · {sp.school}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <p className='rounded-lg border border-line bg-deep p-3.5 text-sm text-muted'>
                  {selectedClass.name} uses martial stamina rather than spell slots at Level 1. Choose your personal dice material below and forge your hero.
                </p>
              )}

              <div className='flex flex-wrap items-center gap-2'>
                <span className='text-sm text-muted'>Dice Material:</span>
                {(['obsidian', 'pewter', 'alabaster', 'amber', 'verdant'] as const).map((theme) => (
                  <button
                    key={theme}
                    type='button'
                    onClick={() => setDiceTheme(theme)}
                    className={cn(
                      'rounded-md border px-3 py-1.5 text-xs font-medium capitalize cursor-pointer',
                      diceTheme === theme ? 'border-brand bg-surface-2 text-brand-text' : 'border-line bg-deep text-muted',
                    )}
                  >
                    {theme}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Controls */}
        <div className='flex items-center justify-between gap-3 border-t border-line pt-4'>
          <button
            type='button'
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className='btn btn-secondary btn-sm'
          >
            <ChevronLeft aria-hidden className='size-4'/>
            Back
          </button>

          <div className='flex items-center gap-2'>
            {step < STEPS.length - 1 ? (
              <button
                type='button'
                onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
                className='btn btn-primary btn-sm'
              >
                Next
                <ChevronRight aria-hidden className='size-4'/>
              </button>
            ) : (
              <button
                type='button'
                disabled={saving}
                onClick={() => onCreateCustom(previewDraft)}
                className='btn btn-primary btn-sm'
              >
                <Wand2 aria-hidden className='size-4'/>
                Forge Character
              </button>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
}
