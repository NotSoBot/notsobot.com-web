import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { apiRequest } from './client';
import { ApiEndpoints } from './endpoints';


export type AbilityKey = 'str' | 'dex' | 'con' | 'int' | 'wis' | 'cha';
export type DiceTheme = 'obsidian' | 'pewter' | 'alabaster' | 'amber' | 'verdant';
export type RollMode = 'normal' | 'adv' | 'dis';
export type HomebrewKind = 'spell' | 'monster' | 'item' | 'feat' | 'ancestry';
export type CharacterActionType = 'initiative' | 'ability' | 'save' | 'skill' | 'weapon' | 'spell';

export interface SrdManifest {
  version: string;
  srd_version: string;
  license: string;
  license_url: string;
  srd_url: string;
  attribution: string;
  product_identity_notice: string;
  categories: Array<string>;
}

export interface SrdAncestrySubrace {
  id: string;
  name: string;
  ability_bonuses?: Partial<Record<AbilityKey, number>>;
  hp_per_level_bonus?: number;
  speed_override?: number;
  traits?: Array<{name: string, summary: string}>;
}

export interface SrdAncestry {
  id: string;
  name: string;
  source: string;
  size: string;
  speed: number;
  darkvision: number;
  ability_bonuses: Partial<Record<AbilityKey, number>>;
  languages: Array<string>;
  skills: Array<string>;
  traits: Array<{name: string, summary: string}>;
  subraces: Array<SrdAncestrySubrace>;
}

export interface SrdClassStarter {
  ancestry_id: string;
  subrace_id: string | null;
  background_id: string;
  abilities: Record<AbilityKey, number>;
  skills: Array<string>;
  weapon_sets: Array<WeaponSet>;
  armor_id: string | null;
  gear_ids: Array<string>;
  cantrips: Array<string>;
  spells: Array<string>;
  blurb: string;
}

export interface SrdClass {
  id: string;
  name: string;
  source: string;
  hit_die: number;
  primary_abilities: Array<AbilityKey>;
  saving_throws: Array<AbilityKey>;
  armor_proficiencies: Array<string>;
  weapon_proficiencies: Array<string>;
  tool_proficiencies: Array<string>;
  skill_choices: {count: number, options: Array<string>};
  spellcasting: {
    ability: AbilityKey | null,
    progression: 'full' | 'half' | 'pact' | 'none',
    prep_mode: 'prepared' | 'known' | 'spellbook' | 'none',
    ritual: boolean,
  };
  subclass_level: number;
  subclasses: Array<{id: string, name: string, summary: string}>;
  recommended_starter: SrdClassStarter;
  levels: Array<Record<string, unknown> & {level: number, proficiency_bonus: number, features: Array<string>}>;
}

export interface SrdBackground {
  id: string;
  name: string;
  source: string;
  ability_options?: Array<AbilityKey>;
  origin_feat?: string;
  skills: Array<string>;
  languages: number;
  tools: Array<string>;
  starting_gp: number;
  equipment: Array<string>;
  feature_name: string;
  feature_summary: string;
}

export interface SrdFeat {
  id: string;
  name: string;
  source: string;
  category?: 'origin' | 'general' | 'fighting_style' | 'epic_boon';
  prerequisite: string | null;
  summary: string;
  bonuses: Record<string, number | boolean>;
}

export interface SrdWeapon {
  id: string;
  name: string;
  category: string;
  damage: string;
  versatile_damage?: string;
  damage_type: string;
  properties: Array<string>;
  ammo_type?: string;
  range: string;
  weight: number;
  cost_gp: number;
}

export interface SrdArmor {
  id: string;
  name: string;
  armor_type: 'light' | 'medium' | 'heavy' | 'shield';
  base_ac?: number;
  ac_bonus?: number;
  dex_cap: number | null;
  str_min: number;
  stealth_disadvantage: boolean;
  weight: number;
  cost_gp: number;
}

export interface SrdGearItem {
  id: string;
  name: string;
  category: string;
  ammo_type?: string;
  default_qty?: number;
  heal_formula?: string;
  charges_max?: number;
  weight: number;
  cost_gp: number;
  summary?: string;
  contents?: Array<{id: string, qty: number}>;
}

export interface SrdMagicItem {
  id: string;
  name: string;
  item_type?: string;
  rarity: string;
  requires_attunement: boolean;
  ac_bonus?: number;
  save_bonus?: number;
  carry_bonus?: number;
  set_ability?: Partial<Record<AbilityKey, number>>;
  charges_max?: number;
  bonus_damage?: string;
  bonus_damage_type?: string;
  fly_speed_equal?: boolean;
  weight: number;
  summary: string;
}

export interface SrdSpell {
  id: string;
  name: string;
  level: number;
  school: string;
  casting_time: string;
  range: string;
  components: string;
  duration: string;
  concentration: boolean;
  ritual: boolean;
  classes: Array<string>;
  attack_type: string;
  save_ability: AbilityKey | null;
  damage_formula: string | null;
  damage_type: string | null;
  heal_formula?: string | null;
  upcast_formula: string | null;
  aoe: {shape: string, size_ft: number} | null;
  summary: string;
}

export interface SrdCondition {
  id: string;
  name: string;
  source: string;
  summary: string;
  effects: Array<string>;
}

export interface SrdMonster {
  id: string;
  name: string;
  size: string;
  type: string;
  cr: string;
  cr_num: number;
  wild_shape_eligible: boolean;
  ac: number;
  hp_max: number;
  hit_dice: string;
  speed: string;
  abilities: Record<AbilityKey, number>;
  skills: Record<string, number>;
  traits: Array<{name: string, summary: string}>;
  actions: Array<{
    name: string,
    attack_bonus: number,
    damage: string,
    damage_type: string,
    note?: string,
    range?: string,
    save?: {ability: AbilityKey, dc: number, on_success: string},
  }>;
  gm_tactics_hint: string;
  subtype?: string | null;
  alignment?: string;
  xp?: number;
  saves?: Partial<Record<AbilityKey, number>>;
  senses?: Record<string, string | number>;
  languages?: string;
  damage_immunities?: Array<string>;
  resistances?: Array<string>;
  vulnerabilities?: Array<string>;
  condition_immunities?: Array<string>;
  multiattack?: string | null;
  utility_actions?: Array<{name: string, summary: string}>;
  reactions?: Array<{name: string, summary: string}>;
  legendary_actions?: Array<{name: string, summary: string}>;
}

export interface SrdCompendiumBundle {
  manifest: SrdManifest;
  ancestries: Array<SrdAncestry>;
  classes: Array<SrdClass>;
  backgrounds: Array<SrdBackground>;
  feats: Array<SrdFeat>;
  equipment: {
    weapons: Array<SrdWeapon>,
    armor: Array<SrdArmor>,
    gear: Array<SrdGearItem>,
    magic_items: Array<SrdMagicItem>,
  };
  spells: Array<SrdSpell>;
  conditions: Array<SrdCondition>;
  monsters: Array<SrdMonster>;
}

export interface WeaponSet {
  label: string;
  main_hand: string | null;
  off_hand: string | null;
  shield: boolean;
}

export interface GearEntry {
  id: string;
  qty: number;
  charges?: number;
}

export interface CharacterData {
  name: string;
  level: number;
  class_id: string;
  subclass_id: string | null;
  ancestry_id: string;
  subrace_id: string | null;
  background_id: string | null;
  abilities: Record<AbilityKey, number>;
  bonuses_baked?: boolean;
  skills: Array<string>;
  expertise: Array<string>;
  feats: Array<string>;
  armor_id: string | null;
  weapon_sets: Array<WeaponSet>;
  active_weapon_set: number;
  gear: Array<GearEntry>;
  attuned_items: Array<string>;
  cantrips: Array<string>;
  spells_known: Array<string>;
  spells_prepared: Array<string>;
  spell_loadouts: Record<string, Array<string>>;
  active_spell_loadout: string | null;
  spell_slots_used: Record<string, number>;
  hp_current: number;
  temp_hp: number;
  hit_dice_remaining: number;
  hp_rolls?: Array<number>;
  death_saves: {success: number, failure: number};
  conditions: Array<string>;
  active_buffs: {
    bless: boolean,
    haste: boolean,
    aid: boolean,
    mage_armor: boolean,
    shield_spell: boolean,
  };
  active_wild_shape: string | null;
  wild_shape_hp: number | null;
  dice_theme: DiceTheme;
  notes?: string;
}

export interface DerivedCharacterState {
  level: number;
  proficiency_bonus: number;
  effective_abilities: Record<AbilityKey, number>;
  base_abilities: Record<AbilityKey, number>;
  modifiers: Record<AbilityKey, number>;
  armor_class: number;
  ac_source: string;
  hp_max: number;
  hp_current: number;
  temp_hp: number;
  hit_die: number;
  hit_dice_total: number;
  hit_dice_remaining: number;
  speed: number;
  speed_label: string;
  initiative_bonus: number;
  saving_throws: Record<AbilityKey, {bonus: number, proficient: boolean}>;
  skills: Record<string, {ability: AbilityKey, bonus: number, proficient: boolean, expertise: boolean, label: string}>;
  passive_perception: number;
  passive_insight: number;
  passive_investigation: number;
  spellcasting: {
    ability: AbilityKey | null,
    spell_save_dc: number | null,
    spell_attack_bonus: number | null,
    slots: Record<string, {max: number, used: number, remaining: number}>,
    is_pact: boolean,
    prepared_limit: number | null,
  };
  active_weapon_set: number;
  active_weapons: Array<{
    id: string,
    slot: string,
    name: string,
    attack_bonus: number,
    damage_expr: string,
    damage_type: string,
    range: string,
    properties: Array<string>,
    ammo_type?: string | null,
  }>;
  attuned_count: number;
  attunement_slots_max: number;
  carrying: {
    weight_lb: number,
    capacity_lb: number,
    status: 'normal' | 'encumbered' | 'heavy',
  };
  wild_shape: {
    active: boolean,
    monster: SrdMonster | null,
    hp_current: number | null,
    hp_max: number | null,
  };
  can_undo_level: boolean;
}

export interface CharacterRecord {
  id: string;
  user_id?: string;
  name: string;
  level: number;
  class_id: string;
  ancestry_id: string;
  portrait_url: string | null;
  dice_theme: DiceTheme;
  is_public: boolean;
  schema_version: number;
  created_at: number;
  updated_at: number;
  data: CharacterData;
  derived: DerivedCharacterState;
}

export interface DiceRollBreakdownItem {
  kind: 'dice' | 'const';
  notation?: string;
  sides?: number;
  kept?: Array<number>;
  dropped?: Array<number>;
  rerolled?: Array<number>;
  subtotal?: number;
  value?: number;
  tag: string | null;
  mode?: RollMode;
  crit?: boolean;
}

export interface DiceRollResult {
  expression: string;
  mode: RollMode;
  crit: boolean;
  total: number;
  is_nat20: boolean;
  is_nat1: boolean;
  breakdown: Array<DiceRollBreakdownItem>;
  by_damage_type: Record<string, number>;
  summary_text: string;
  label?: string;
}

export interface CharacterActionRollPayload {
  label: string;
  kind: CharacterActionType;
  roll?: DiceRollResult;
  attack?: DiceRollResult;
  damage?: DiceRollResult;
  heal?: DiceRollResult;
  crit?: boolean;
  ammo_remaining?: number | null;
  save_dc?: number | null;
  save_ability?: AbilityKey | null;
  spell_level?: number;
  cast_level?: number;
}

export interface HomebrewEntry {
  id: string;
  kind: HomebrewKind;
  name: string;
  data: Record<string, unknown>;
  source: 'user' | 'guild';
  created_at: number;
  updated_at: number;
}

export const characterKeys = {
  compendium: () => ['srd5e', 'bundle'] as const,
  list: () => ['me', 'characters'] as const,
  detail: (id: string) => ['me', 'characters', id] as const,
  showcase: (id: string) => ['characters', id, 'showcase'] as const,
  homebrew: () => ['me', 'homebrew'] as const,
};

export function useSrdCompendiumQuery(enabled = true) {
  return useQuery({
    queryKey: characterKeys.compendium(),
    queryFn: () => apiRequest<SrdCompendiumBundle>(ApiEndpoints.SRD5E),
    staleTime: 60 * 60 * 1000,
    enabled,
  });
}

export function useMeCharactersQuery(enabled = true) {
  return useQuery({
    queryKey: characterKeys.list(),
    queryFn: () => apiRequest<{items: Array<CharacterRecord>, limit: number}>(ApiEndpoints.USER_ME_CHARACTERS),
    enabled,
  });
}

export function useCharacterShowcaseQuery(characterId: string | undefined, enabled = true) {
  return useQuery({
    queryKey: characterKeys.showcase(characterId || ''),
    queryFn: () => apiRequest<CharacterRecord>(ApiEndpoints.CHARACTER_SHOWCASE(characterId!)),
    enabled: Boolean(characterId) && enabled,
  });
}

export function useMeHomebrewQuery() {
  return useQuery({
    queryKey: characterKeys.homebrew(),
    queryFn: () => apiRequest<{items: Array<HomebrewEntry>, limit: number}>(ApiEndpoints.USER_ME_HOMEBREW),
  });
}

export function useCreateCharacterMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: {
      name?: string,
      starter_class_id?: string,
      ancestry_id?: string,
      class_id?: string,
      dice_theme?: DiceTheme,
      is_public?: boolean,
      data?: Partial<CharacterData>,
    }) => apiRequest<CharacterRecord>(ApiEndpoints.USER_ME_CHARACTERS, {method: 'POST', body}),
    onSuccess: () => {
      void qc.invalidateQueries({queryKey: characterKeys.list()});
    },
  });
}

export function usePatchCharacterMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ characterId, ...body }: {
      characterId: string,
      name?: string,
      dice_theme?: DiceTheme,
      is_public?: boolean,
      portrait_url?: string | null,
      data?: Partial<CharacterData>,
    }) => apiRequest<CharacterRecord>(ApiEndpoints.USER_ME_CHARACTER(characterId), {method: 'PATCH', body}),
    onSuccess: (updated) => {
      qc.setQueryData<{items: Array<CharacterRecord>, limit: number}>(characterKeys.list(), (prev) => {
        if (!prev) {
          return prev;
        }
        return {...prev, items: prev.items.map((item) => (item.id === updated.id) ? updated : item)};
      });
    },
  });
}

export function useDeleteCharacterMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (characterId: string) => apiRequest<void>(ApiEndpoints.USER_ME_CHARACTER(characterId), {method: 'DELETE'}),
    onSuccess: () => {
      void qc.invalidateQueries({queryKey: characterKeys.list()});
    },
  });
}

export function useShortRestMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ characterId, ...body }: {characterId: string, hit_dice_to_spend?: number, auto_fill?: boolean, song_of_rest?: boolean}) =>
      apiRequest<{character: CharacterRecord, summary: Record<string, unknown>}>(
        ApiEndpoints.USER_ME_CHARACTER_SHORT_REST(characterId),
        {method: 'POST', body},
      ),
    onSuccess: ({ character }) => {
      qc.setQueryData<{items: Array<CharacterRecord>, limit: number}>(characterKeys.list(), (prev) =>
        (prev) ? {...prev, items: prev.items.map((item) => (item.id === character.id) ? character : item)} : prev);
    },
  });
}

export function useLongRestMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ characterId, ...body }: {characterId: string, new_prepared_spells?: Array<string>, new_loadout_name?: string}) =>
      apiRequest<{character: CharacterRecord, summary: Record<string, unknown>}>(
        ApiEndpoints.USER_ME_CHARACTER_LONG_REST(characterId),
        {method: 'POST', body},
      ),
    onSuccess: ({ character }) => {
      qc.setQueryData<{items: Array<CharacterRecord>, limit: number}>(characterKeys.list(), (prev) =>
        (prev) ? {...prev, items: prev.items.map((item) => (item.id === character.id) ? character : item)} : prev);
    },
  });
}

export function useLevelUpMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ characterId, ...body }: {
      characterId: string,
      hp_mode?: 'average' | 'rolled',
      asi?: Partial<Record<AbilityKey, number>>,
      feat_id?: string,
      subclass_id?: string,
      new_spells?: Array<string>,
    }) =>
      apiRequest<{character: CharacterRecord, summary: Record<string, unknown>}>(
        ApiEndpoints.USER_ME_CHARACTER_LEVEL_UP(characterId),
        {method: 'POST', body},
      ),
    onSuccess: ({ character }) => {
      qc.setQueryData<{items: Array<CharacterRecord>, limit: number}>(characterKeys.list(), (prev) =>
        (prev) ? {...prev, items: prev.items.map((item) => (item.id === character.id) ? character : item)} : prev);
    },
  });
}

export function useUndoLevelMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (characterId: string) =>
      apiRequest<{character: CharacterRecord, summary: Record<string, unknown>}>(
        ApiEndpoints.USER_ME_CHARACTER_UNDO_LEVEL(characterId),
        {method: 'POST', body: {}},
      ),
    onSuccess: ({ character }) => {
      qc.setQueryData<{items: Array<CharacterRecord>, limit: number}>(characterKeys.list(), (prev) =>
        (prev) ? {...prev, items: prev.items.map((item) => (item.id === character.id) ? character : item)} : prev);
    },
  });
}

export function useCharacterRollMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ characterId, ...body }: {
      characterId: string,
      action_type: CharacterActionType,
      target_id?: string,
      mode?: RollMode,
      slot_level?: number,
      crit?: boolean,
    }) =>
      apiRequest<{character: CharacterRecord, result: CharacterActionRollPayload}>(
        ApiEndpoints.USER_ME_CHARACTER_ROLL(characterId),
        {method: 'POST', body},
      ),
    onSuccess: ({ character }) => {
      qc.setQueryData<{items: Array<CharacterRecord>, limit: number}>(characterKeys.list(), (prev) =>
        (prev) ? {...prev, items: prev.items.map((item) => (item.id === character.id) ? character : item)} : prev);
    },
  });
}

export function useImportCharacterMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: Record<string, unknown>) =>
      apiRequest<CharacterRecord>(ApiEndpoints.USER_ME_CHARACTERS_IMPORT, {method: 'POST', body: payload}),
    onSuccess: () => {
      void qc.invalidateQueries({queryKey: characterKeys.list()});
    },
  });
}

export function useCreateHomebrewMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: {kind: HomebrewKind, name: string, data: Record<string, unknown>}) =>
      apiRequest<HomebrewEntry>(ApiEndpoints.USER_ME_HOMEBREW, {method: 'POST', body}),
    onSuccess: () => {
      void qc.invalidateQueries({queryKey: characterKeys.homebrew()});
    },
  });
}

export function useDeleteHomebrewMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (entryId: string) =>
      apiRequest<void>(ApiEndpoints.USER_ME_HOMEBREW_ENTRY(entryId), {method: 'DELETE'}),
    onSuccess: () => {
      void qc.invalidateQueries({queryKey: characterKeys.homebrew()});
    },
  });
}
