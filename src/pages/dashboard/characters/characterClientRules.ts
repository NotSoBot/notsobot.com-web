import type {
  AbilityKey,
  CharacterData,
  DerivedCharacterState,
  DiceTheme,
  SrdCompendiumBundle,
  SrdFeat,
  SrdMonster,
} from '@/lib/api/characters';


export const ABILITY_KEYS: ReadonlyArray<AbilityKey> = ['str', 'dex', 'con', 'int', 'wis', 'cha'];

export const ABILITY_LABELS: Readonly<Record<AbilityKey, string>> = {
  str: 'STR',
  dex: 'DEX',
  con: 'CON',
  int: 'INT',
  wis: 'WIS',
  cha: 'CHA',
};

export const SKILL_ABILITY_MAP: Readonly<Record<string, AbilityKey>> = {
  acrobatics: 'dex',
  animal_handling: 'wis',
  arcana: 'int',
  athletics: 'str',
  deception: 'cha',
  history: 'int',
  insight: 'wis',
  intimidation: 'cha',
  investigation: 'int',
  medicine: 'wis',
  nature: 'int',
  perception: 'wis',
  performance: 'cha',
  persuasion: 'cha',
  religion: 'int',
  sleight_of_hand: 'dex',
  stealth: 'dex',
  survival: 'wis',
};

export const STANDARD_ARRAY = [15, 14, 13, 12, 10, 8] as const;

export const DICE_THEMES: ReadonlyArray<{id: DiceTheme, label: string, fill: string, ink: string, rim: string}> = [
  {id: 'obsidian', label: 'Obsidian Slate', fill: '#18181b', ink: '#e4e4e7', rim: '#52525b'},
  {id: 'pewter', label: 'Forged Pewter', fill: '#52525b', ink: '#fafafa', rim: '#c9c9cf'},
  {id: 'alabaster', label: 'Bone & Ash', fill: '#d4d4d8', ink: '#141417', rim: '#a1a1aa'},
  {id: 'amber', label: 'Antique Brass', fill: '#7c622b', ink: '#fef3c7', rim: '#cfb172'},
  {id: 'verdant', label: 'Moss & Iron', fill: '#1e3a2f', ink: '#d1fae5', rim: '#4d7c66'},
];

export function abilityModifier(score: number): number {
  return Math.floor((score - 10) / 2);
}

export function formatMod(mod: number): string {
  return (mod >= 0) ? `+${mod}` : String(mod);
}

export function proficiencyBonus(level: number): number {
  const clamped = Math.max(1, Math.min(20, Math.floor(level)));
  return 2 + Math.floor((clamped - 1) / 4);
}

export function skillLabel(skillId: string): string {
  return skillId
    .split('_')
    .map((word, index) => (index > 0 && word === 'of') ? word : word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

// SRD Druid Wild Shape table, mirrored from srd5e_rules.wild_shape_form_allowed
export function wildShapeMaxCr(level: number): number {
  return (level >= 8) ? 1 : (level >= 4) ? 0.5 : 0.25;
}

export function wildShapeFormAllowed(monster: SrdMonster, level: number): boolean {
  if (!monster.wild_shape_eligible || monster.cr_num > wildShapeMaxCr(level)) {
    return false;
  }
  if (level < 8 && monster.speed.includes('fly')) {
    return false;
  }
  return !(level < 4 && monster.speed.includes('swim'));
}

export function canAttuneAnother(data: CharacterData): boolean {
  return (data.attuned_items?.length ?? 0) < 3;
}

export function computeClientDerived(data: CharacterData, compendium: SrdCompendiumBundle): DerivedCharacterState {
  const level = Math.max(1, Math.min(20, Math.floor(data.level || 1)));
  const prof = proficiencyBonus(level);
  const cls = compendium.classes.find((c) => c.id === data.class_id) ?? compendium.classes[0];
  const ancestry = compendium.ancestries.find((a) => a.id === data.ancestry_id) ?? compendium.ancestries[0];
  const bg = compendium.backgrounds.find((b) => b.id === data.background_id) ?? null;
  const featsOwned = (data.feats ?? [])
    .map((id) => compendium.feats.find((f) => f.id === id))
    .filter((f): f is SrdFeat => Boolean(f));
  const featBonus = (key: string): number => featsOwned.reduce((sum, f) => sum + (typeof f.bonuses[key] === 'number' ? f.bonuses[key] as number : 0), 0);

  const baseAbilities: Record<AbilityKey, number> = {
    str: data.abilities?.str ?? 10,
    dex: data.abilities?.dex ?? 10,
    con: data.abilities?.con ?? 10,
    int: data.abilities?.int ?? 10,
    wis: data.abilities?.wis ?? 10,
    cha: data.abilities?.cha ?? 10,
  };

  const effectiveAbilities: Record<AbilityKey, number> = {...baseAbilities};
  if (data.bonuses_baked === false && ancestry) {
    for (const [ ab, bonus ] of Object.entries(ancestry.ability_bonuses)) {
      if (ab in effectiveAbilities && typeof bonus === 'number') {
        effectiveAbilities[ab as AbilityKey] += bonus;
      }
    }
    if (data.subrace_id) {
      const sub = ancestry.subraces.find((s) => s.id === data.subrace_id);
      for (const [ ab, bonus ] of Object.entries(sub?.ability_bonuses ?? {})) {
        if (ab in effectiveAbilities && typeof bonus === 'number') {
          effectiveAbilities[ab as AbilityKey] += bonus;
        }
      }
    }
  }

  let attunedAcBonus = 0;
  let attunedSaveBonus = 0;
  let carryBonus = 0;
  for (const gearEntry of data.gear ?? []) {
    const m = compendium.equipment.magic_items.find((x) => x.id === gearEntry.id);
    if (m?.carry_bonus) {
      carryBonus += m.carry_bonus;
    }
  }
  for (const itemId of data.attuned_items ?? []) {
    const m = compendium.equipment.magic_items.find((x) => x.id === itemId);
    if (!m) {
      continue;
    }
    attunedAcBonus += m.ac_bonus ?? 0;
    attunedSaveBonus += m.save_bonus ?? 0;
    for (const [ ab, floor ] of Object.entries(m.set_ability ?? {})) {
      if (ab in effectiveAbilities && typeof floor === 'number' && effectiveAbilities[ab as AbilityKey] < floor) {
        effectiveAbilities[ab as AbilityKey] = floor;
      }
    }
  }

  const beast = (data.active_wild_shape)
    ? compendium.monsters.find((m) => m.id === data.active_wild_shape && m.wild_shape_eligible) ?? null
    : null;

  const displayAbilities: Record<AbilityKey, number> = (beast)
    ? {...effectiveAbilities, str: beast.abilities.str, dex: beast.abilities.dex, con: beast.abilities.con}
    : effectiveAbilities;

  const modifiers: Record<AbilityKey, number> = {
    str: abilityModifier(displayAbilities.str),
    dex: abilityModifier(displayAbilities.dex),
    con: abilityModifier(displayAbilities.con),
    int: abilityModifier(displayAbilities.int),
    wis: abilityModifier(displayAbilities.wis),
    cha: abilityModifier(displayAbilities.cha),
  };

  // HP calculation
  const hitDie = cls?.hit_die ?? 8;
  const conM = abilityModifier(effectiveAbilities.con);
  const avgGain = Math.floor(hitDie / 2) + 1;
  let hpMax = Math.max(1, hitDie + conM);
  for (let l = 2; l <= level; l++) {
    const rolled = data.hp_rolls?.[l - 2];
    hpMax += Math.max(1, (typeof rolled === 'number' ? rolled : avgGain) + conM);
  }
  const subrace = (ancestry && data.subrace_id) ? ancestry.subraces.find((s) => s.id === data.subrace_id) : null;
  if (subrace?.hp_per_level_bonus) {
    hpMax += subrace.hp_per_level_bonus * level;
  }
  if (cls?.id === 'sorcerer' && data.subclass_id === 'draconic') {
    hpMax += level;
  }
  hpMax += featBonus('hp_per_level') * level;
  if (data.active_buffs?.aid) {
    hpMax += 5;
  }

  // AC calculation using active weapon set
  const activeSetIdx = (data.weapon_sets?.length)
    ? Math.max(0, Math.min(data.weapon_sets.length - 1, data.active_weapon_set || 0))
    : 0;
  const activeSet = data.weapon_sets?.[activeSetIdx] ?? {label: 'Unarmed', main_hand: null, off_hand: null, shield: false};
  const armor = (data.armor_id) ? compendium.equipment.armor.find((a) => a.id === data.armor_id && a.armor_type !== 'shield') ?? null : null;

  let ac = 10 + modifiers.dex;
  let acSource = 'Unarmored (10 + DEX)';
  if (beast) {
    ac = beast.ac;
    acSource = `${beast.name} Natural Armor`;
  } else {
    if (armor && typeof armor.base_ac === 'number') {
      const dexContrib = (armor.dex_cap === null) ? modifiers.dex : Math.min(modifiers.dex, armor.dex_cap);
      ac = armor.base_ac + dexContrib;
      acSource = armor.name;
      const armoredBonus = featBonus('armored_ac_bonus');
      if (armoredBonus) {
        ac += armoredBonus;
        acSource += ` +${armoredBonus} Defense`;
      }
    } else if (data.active_buffs?.mage_armor) {
      ac = 13 + modifiers.dex;
      acSource = 'Mage Armor';
    } else if (cls?.id === 'barbarian') {
      ac = 10 + modifiers.dex + modifiers.con;
      acSource = 'Unarmored Defense (DEX + CON)';
    } else if (cls?.id === 'monk' && !activeSet.shield) {
      ac = 10 + modifiers.dex + modifiers.wis;
      acSource = 'Unarmored Defense (DEX + WIS)';
    } else if (cls?.id === 'sorcerer' && data.subclass_id === 'draconic') {
      ac = 13 + modifiers.dex;
      acSource = 'Draconic Resilience';
    }
    if (activeSet.shield) {
      ac += 2;
      acSource += ' + Shield';
    }
    if (attunedAcBonus) {
      ac += attunedAcBonus;
      acSource += ` +${attunedAcBonus} Magic`;
    }
    if (data.active_buffs?.haste) {
      ac += 2;
      acSource += ' +2 Haste';
    }
    if (data.active_buffs?.shield_spell) {
      ac += 5;
      acSource += ' +5 Shield Spell';
    }
  }

  // Saving throws
  const saveProfs = new Set(cls?.saving_throws ?? []);
  const palAura = (cls?.id === 'paladin' && level >= 6) ? Math.max(0, modifiers.cha) : 0;
  const savingThrows = Object.fromEntries(
    ABILITY_KEYS.map((ab) => {
      const proficient = saveProfs.has(ab) || (cls?.id === 'monk' && level >= 14);
      return [ab, {bonus: modifiers[ab] + (proficient ? prof : 0) + attunedSaveBonus + palAura, proficient}];
    }),
  ) as Record<AbilityKey, {bonus: number, proficient: boolean}>;

  // Skills
  const skillProfs = new Set([...(data.skills ?? []), ...(bg?.skills ?? []), ...(ancestry?.skills ?? [])]);
  const expertise = new Set(data.expertise ?? []);
  const joat = cls?.id === 'bard' && level >= 2;

  const skills: DerivedCharacterState['skills'] = {};
  for (const [ sk, ab ] of Object.entries(SKILL_ABILITY_MAP)) {
    const isProf = skillProfs.has(sk);
    const isExp = expertise.has(sk);
    const bonus = modifiers[ab] + (isExp ? prof * 2 : isProf ? prof : joat ? Math.floor(prof / 2) : 0);
    skills[sk] = {ability: ab, bonus, proficient: isProf, expertise: isExp, label: skillLabel(sk)};
  }

  const speed = (subrace?.speed_override ?? ancestry?.speed ?? 30) + featBonus('speed_bonus');
  const activeWeapons: DerivedCharacterState['active_weapons'] = [];
  for (const slot of ['main_hand', 'off_hand'] as const) {
    const wid = activeSet[slot];
    if (!wid) {
      continue;
    }
    const wp = compendium.equipment.weapons.find((w) => w.id === wid);
    if (!wp) {
      continue;
    }
    const isRanged = wp.category.endsWith('_ranged');
    const useDex = isRanged || (wp.properties.includes('finesse') && modifiers.dex >= modifiers.str);
    const statMod = useDex ? modifiers.dex : modifiers.str;
    activeWeapons.push({
      id: wp.id,
      slot,
      name: wp.name,
      attack_bonus: prof + statMod + (isRanged ? featBonus('ranged_attack_bonus') : 0),
      damage_expr: `${wp.damage}${statMod !== 0 ? formatMod(statMod) : ''}`,
      damage_type: wp.damage_type,
      range: wp.range,
      properties: wp.properties,
      ammo_type: wp.ammo_type ?? null,
    });
  }

  // Carry weight
  let weightLb = armor?.weight ?? 0;
  if (data.weapon_sets?.some((ws) => ws.shield)) {
    weightLb += 6;
  }
  const seenW = new Set<string>();
  for (const ws of data.weapon_sets ?? []) {
    for (const wid of [ws.main_hand, ws.off_hand]) {
      if (wid && !seenW.has(wid)) {
        seenW.add(wid);
        const wp = compendium.equipment.weapons.find((w) => w.id === wid);
        if (wp) {
          weightLb += wp.weight;
        }
      }
    }
  }
  for (const gear of data.gear ?? []) {
    if (gear.qty <= 0) {
      continue;
    }
    const item = compendium.equipment.gear.find((g) => g.id === gear.id)
      ?? compendium.equipment.magic_items.find((m) => m.id === gear.id);
    if (item) {
      const isAmmo = 'category' in item && item.category === 'ammunition';
      weightLb += item.weight * (isAmmo ? 1 : gear.qty);
    }
  }
  const capacityLb = effectiveAbilities.str * 15 + carryBonus;

  // Spell slots
  const levelRow = cls?.levels?.[level - 1] ?? {};
  const scAbility = cls?.spellcasting?.ability ?? null;
  const scMod = scAbility ? modifiers[scAbility] : 0;
  const slots: Record<string, {max: number, used: number, remaining: number}> = {};
  if (cls?.spellcasting?.progression === 'pact') {
    const pLvl = String(Number(levelRow.pact_slot_level ?? 1));
    const pCnt = Number(levelRow.pact_slots ?? 1);
    const used = Math.max(0, Math.min(pCnt, data.spell_slots_used?.[pLvl] ?? 0));
    slots[pLvl] = {max: pCnt, used, remaining: pCnt - used};
  } else {
    const arr = Array.isArray(levelRow.spell_slots) ? (levelRow.spell_slots as Array<number>) : [];
    arr.forEach((cnt, idx) => {
      if (cnt > 0) {
        const key = String(idx + 1);
        const used = Math.max(0, Math.min(cnt, data.spell_slots_used?.[key] ?? 0));
        slots[key] = {max: cnt, used, remaining: cnt - used};
      }
    });
  }

  let preparedLimit: number | null = null;
  if (cls?.spellcasting?.prep_mode === 'prepared' || cls?.spellcasting?.prep_mode === 'spellbook') {
    preparedLimit = (cls.spellcasting.progression === 'half')
      ? Math.max(1, scMod + Math.floor(level / 2))
      : Math.max(1, scMod + level);
  }

  return {
    level,
    proficiency_bonus: prof,
    effective_abilities: displayAbilities,
    base_abilities: baseAbilities,
    modifiers,
    armor_class: ac,
    ac_source: acSource,
    hp_max: hpMax,
    hp_current: Math.max(0, Math.min(hpMax, data.hp_current ?? hpMax)),
    temp_hp: Math.max(0, data.temp_hp ?? 0),
    hit_die: hitDie,
    hit_dice_total: level,
    hit_dice_remaining: Math.max(0, Math.min(level, data.hit_dice_remaining ?? level)),
    speed,
    speed_label: beast ? beast.speed : `${speed} ft.`,
    initiative_bonus: modifiers.dex + (joat ? Math.floor(prof / 2) : 0) + featBonus('initiative_bonus')
      + (featsOwned.some((f) => f.bonuses.initiative_add_prof === true) ? prof : 0),
    saving_throws: savingThrows,
    skills,
    passive_perception: 10 + (skills.perception?.bonus ?? modifiers.wis),
    passive_insight: 10 + (skills.insight?.bonus ?? modifiers.wis),
    passive_investigation: 10 + (skills.investigation?.bonus ?? modifiers.int),
    spellcasting: {
      ability: scAbility,
      spell_save_dc: scAbility ? 8 + prof + scMod : null,
      spell_attack_bonus: scAbility ? prof + scMod : null,
      slots,
      is_pact: cls?.spellcasting?.progression === 'pact',
      prepared_limit: preparedLimit,
    },
    active_weapon_set: activeSetIdx,
    active_weapons: activeWeapons,
    attuned_count: data.attuned_items?.length ?? 0,
    attunement_slots_max: 3,
    carrying: {
      weight_lb: Math.round(weightLb * 10) / 10,
      capacity_lb: capacityLb,
      status: weightLb > effectiveAbilities.str * 10 ? 'heavy' : weightLb > effectiveAbilities.str * 5 ? 'encumbered' : 'normal',
    },
    wild_shape: {
      active: !!beast,
      monster: beast,
      hp_current: beast ? (data.wild_shape_hp ?? beast.hp_max) : null,
      hp_max: beast ? beast.hp_max : null,
    },
    can_undo_level: Boolean((data as unknown as Record<string, unknown>).prev_level_snapshot),
  };
}

export function buildStarterDraft(
  compendium: SrdCompendiumBundle,
  classId: string,
  name?: string,
  diceTheme: DiceTheme = 'obsidian',
): CharacterData {
  const cls = compendium.classes.find((c) => c.id === classId) ?? compendium.classes[0];
  const st = cls.recommended_starter;
  const ancestry = compendium.ancestries.find((a) => a.id === st.ancestry_id) ?? compendium.ancestries[0];
  const abilities = {...st.abilities};
  for (const [ ab, bonus ] of Object.entries(ancestry.ability_bonuses)) {
    if (ab in abilities && typeof bonus === 'number') {
      abilities[ab as AbilityKey] += bonus;
    }
  }
  if (st.subrace_id) {
    const sub = ancestry.subraces.find((s) => s.id === st.subrace_id);
    for (const [ ab, bonus ] of Object.entries(sub?.ability_bonuses ?? {})) {
      if (ab in abilities && typeof bonus === 'number') {
        abilities[ab as AbilityKey] += bonus;
      }
    }
  }
  if (ancestry.id === 'half_elf') {
    const topTwo = ABILITY_KEYS.filter((k) => k !== 'cha').sort((a, b) => abilities[b] - abilities[a]).slice(0, 2);
    for (const k of topTwo) {
      abilities[k] += 1;
    }
  }

  const draft: CharacterData = {
    name: name?.trim() || `${ancestry.name} ${cls.name}`,
    level: 1,
    class_id: cls.id,
    subclass_id: (cls.subclass_level <= 1 && cls.subclasses[0]) ? cls.subclasses[0].id : null,
    ancestry_id: ancestry.id,
    subrace_id: st.subrace_id,
    background_id: st.background_id,
    abilities,
    bonuses_baked: true,
    skills: [...st.skills],
    expertise: (cls.id === 'rogue') ? st.skills.slice(0, 2) : [],
    feats: [],
    armor_id: st.armor_id,
    weapon_sets: st.weapon_sets.map((ws) => ({...ws})),
    active_weapon_set: 0,
    gear: st.gear_ids.map((id) => {
      const g = compendium.equipment.gear.find((x) => x.id === id);
      return {id, qty: g?.default_qty ?? 1, ...(g?.charges_max ? {charges: g.charges_max} : {})};
    }),
    attuned_items: [],
    cantrips: [...st.cantrips],
    spells_known: [...st.spells],
    spells_prepared: [...st.spells],
    spell_loadouts: st.spells.length ? {'Dungeon Delve': [...st.spells]} : {},
    active_spell_loadout: st.spells.length ? 'Dungeon Delve' : null,
    spell_slots_used: {},
    hp_current: 1,
    temp_hp: 0,
    hit_dice_remaining: 1,
    hp_rolls: [],
    death_saves: {success: 0, failure: 0},
    conditions: [],
    active_buffs: {bless: false, haste: false, aid: false, mage_armor: false, shield_spell: false},
    active_wild_shape: null,
    wild_shape_hp: null,
    dice_theme: diceTheme,
    notes: st.blurb,
  };
  const derived = computeClientDerived(draft, compendium);
  draft.hp_current = derived.hp_max;
  return draft;
}
