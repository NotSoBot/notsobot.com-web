import type {
  CharacterActionRollPayload,
  CharacterData,
  CharacterRecord,
  DiceRollResult,
  DiceTheme,
  HomebrewEntry,
  HomebrewKind,
  RollMode,
  SrdCompendiumBundle,
} from '@/lib/api/characters';
import type {
  Campaign,
  CampaignCharacterSummary,
  CampaignDetail,
  CampaignRole,
  CampaignStatus,
  CampaignTemplateKey,
} from '@/lib/api/campaigns';
import {
  buildStarterDraft,
  computeClientDerived,
} from '@/pages/dashboard/characters/characterClientRules';

import rawBundle from './srd5eBundle.json';


export const MOCK_SRD_COMPENDIUM = rawBundle as unknown as SrdCompendiumBundle;


type RouteFn = (
  method: string,
  pattern: string,
  handler: (match: RegExpMatchArray, ctx: {method: string, query: URLSearchParams, body: Record<string, unknown>, authorization: string | null}) => unknown,
) => void;

type ErrorFactory = (status: number, code: number, message: string, metadata?: Record<string, unknown>) => Error;


function rollDiceExprClient(expression: string, mode: RollMode = 'normal', crit = false): DiceRollResult {
  const cleaned = expression.trim();
  const terms = cleaned.split(/(?=[+-])/).map((t) => t.trim()).filter(Boolean);
  const breakdown: DiceRollResult['breakdown'] = [];
  const byDamageType: Record<string, number> = {};
  let total = 0;
  let isNat20 = false;
  let isNat1 = false;
  let modeUsed = false;

  for (const term of terms) {
    const diceMatch = term.match(/^([+-]?)(\d*)d(\d+)(?:\[([^\]]+)\])?$/i);
    if (diceMatch) {
      const sign = diceMatch[1] === '-' ? -1 : 1;
      let count = diceMatch[2] ? Number(diceMatch[2]) : 1;
      const sides = Number(diceMatch[3]);
      const tag = diceMatch[4]?.toLowerCase() ?? null;
      const kept: Array<number> = [];
      const dropped: Array<number> = [];

      if (mode !== 'normal' && !modeUsed && sides === 20 && count === 1) {
        modeUsed = true;
        const r1 = 1 + Math.floor(Math.random() * 20);
        const r2 = 1 + Math.floor(Math.random() * 20);
        const pick = mode === 'adv' ? Math.max(r1, r2) : Math.min(r1, r2);
        const drop = pick === r1 ? r2 : r1;
        kept.push(pick);
        dropped.push(drop);
      } else {
        if (crit && sides !== 20) {
          count *= 2;
        }
        for (let i = 0; i < count; i++) {
          kept.push(1 + Math.floor(Math.random() * sides));
        }
      }

      if (sides === 20 && kept.length === 1) {
        isNat20 = kept[0] === 20;
        isNat1 = kept[0] === 1;
      }

      const subtotal = kept.reduce((a, b) => a + b, 0) * sign;
      total += subtotal;
      if (tag) {
        byDamageType[tag] = (byDamageType[tag] ?? 0) + subtotal;
      }
      breakdown.push({
        kind: 'dice',
        notation: `${kept.length + dropped.length}d${sides}`,
        sides,
        kept,
        dropped,
        rerolled: [],
        subtotal,
        tag,
      });
      continue;
    }

    const constMatch = term.match(/^([+-]?\d+)(?:\[([^\]]+)\])?$/);
    if (constMatch) {
      const value = Number(constMatch[1]);
      const tag = constMatch[2]?.toLowerCase() ?? null;
      total += value;
      if (tag) {
        byDamageType[tag] = (byDamageType[tag] ?? 0) + value;
      }
      breakdown.push({kind: 'const', value, tag});
    }
  }

  return {
    expression: cleaned,
    mode,
    crit,
    total,
    is_nat20: isNat20,
    is_nat1: isNat1,
    breakdown,
    by_damage_type: byDamageType,
    summary_text: breakdown.map((b) => (b.kind === 'dice' ? `${b.notation}[${(b.kept ?? []).join(', ')}]` : `${(b.value ?? 0) >= 0 ? '+' : ''}${b.value}`)).join(' '),
  };
}


function makeInitialCharacters(userId: string): Array<CharacterRecord> {
  const now = Date.now();

  // 1. Level 5 Fighter (Varek Ironhand)
  const fData = buildStarterDraft(MOCK_SRD_COMPENDIUM, 'fighter', 'Varek Ironhand', 'pewter');
  fData.level = 5;
  fData.subclass_id = 'champion';
  fData.abilities = {str: 18, dex: 12, con: 15, int: 10, wis: 13, cha: 10};
  fData.hp_rolls = [6, 6, 6, 6];
  fData.hit_dice_remaining = 4;
  fData.attuned_items = ['ring_of_protection'];
  fData.gear.push({id: 'ring_of_protection', qty: 1}, {id: 'healing_potion', qty: 2});
  fData.notes = 'Frontline warden of the Brassford Watch. Carries Sword & Shield for hallway holds and a Longbow for chasm volleys.';
  const fDerived = computeClientDerived(fData, MOCK_SRD_COMPENDIUM);
  fData.hp_current = 41;

  // 2. Level 3 Cleric (Seraphina Vale)
  const cData = buildStarterDraft(MOCK_SRD_COMPENDIUM, 'cleric', 'Seraphina Vale', 'alabaster');
  cData.level = 3;
  cData.hp_rolls = [5, 5];
  cData.hit_dice_remaining = 3;
  cData.spells_prepared = ['bless', 'cure_wounds', 'healing_word', 'spiritual_weapon', 'aid'];
  cData.spell_loadouts = {
    'Dungeon Delve': ['bless', 'cure_wounds', 'healing_word', 'spiritual_weapon', 'aid'],
    'Social & Town': ['bless', 'lesser_restoration', 'hold_person', 'healing_word'],
  };
  cData.active_spell_loadout = 'Dungeon Delve';
  cData.gear.push({id: 'cloak_of_protection', qty: 1});
  cData.attuned_items = ['cloak_of_protection'];
  const cDerived = computeClientDerived(cData, MOCK_SRD_COMPENDIUM);
  cData.hp_current = cDerived.hp_max;

  // 3. Level 4 Druid (Theren Mossstride) with Wild Shape ready + 2/3 attuned
  const dData = buildStarterDraft(MOCK_SRD_COMPENDIUM, 'druid', 'Theren Mossstride', 'verdant');
  dData.level = 4;
  dData.subclass_id = 'land';
  dData.hp_rolls = [5, 5, 5];
  dData.hit_dice_remaining = 4;
  dData.spells_prepared = ['healing_word', 'faerie_fire', 'moonbeam', 'pass_without_trace'];
  dData.spell_loadouts = {'Wilderness': ['healing_word', 'faerie_fire', 'moonbeam', 'pass_without_trace']};
  dData.active_spell_loadout = 'Wilderness';
  dData.gear.push({id: 'bag_of_holding', qty: 1}, {id: 'pearl_of_power', qty: 1}, {id: 'amulet_of_health', qty: 1});
  dData.attuned_items = ['pearl_of_power', 'amulet_of_health'];
  const dDerived = computeClientDerived(dData, MOCK_SRD_COMPENDIUM);
  dData.hp_current = dDerived.hp_max;

  return [
    {
      id: '1400000000000000001',
      user_id: userId,
      name: fData.name,
      level: fData.level,
      class_id: fData.class_id,
      ancestry_id: fData.ancestry_id,
      portrait_url: null,
      dice_theme: fData.dice_theme,
      is_public: true,
      schema_version: 1,
      created_at: now - 7 * 86400000,
      updated_at: now - 3600000,
      data: fData,
      derived: fDerived,
    },
    {
      id: '1400000000000000002',
      user_id: userId,
      name: cData.name,
      level: cData.level,
      class_id: cData.class_id,
      ancestry_id: cData.ancestry_id,
      portrait_url: null,
      dice_theme: cData.dice_theme,
      is_public: true,
      schema_version: 1,
      created_at: now - 4 * 86400000,
      updated_at: now - 7200000,
      data: cData,
      derived: cDerived,
    },
    {
      id: '1400000000000000003',
      user_id: userId,
      name: dData.name,
      level: dData.level,
      class_id: dData.class_id,
      ancestry_id: dData.ancestry_id,
      portrait_url: null,
      dice_theme: dData.dice_theme,
      is_public: false,
      schema_version: 1,
      created_at: now - 2 * 86400000,
      updated_at: now - 10800000,
      data: dData,
      derived: dDerived,
    },
  ];
}


function makeInitialHomebrew(): Array<HomebrewEntry> {
  const now = Date.now();
  return [
    {
      id: '1500000000000000001',
      kind: 'spell',
      name: 'Cinderstep',
      source: 'user',
      data: {
        level: 2,
        school: 'Conjuration',
        casting_time: '1 bonus action',
        range: '30 ft',
        summary: 'Step into warm hearth-ash and teleport 30 feet, leaving a 5-foot ring of harmless embers.',
      },
      created_at: now - 86400000,
      updated_at: now - 86400000,
    },
    {
      id: '1500000000000000002',
      kind: 'item',
      name: 'Brassford Lantern',
      source: 'user',
      data: {
        rarity: 'uncommon',
        requires_attunement: false,
        summary: 'Hooded bullseye lantern whose shuttered beam reveals illusions within 15 feet.',
      },
      created_at: now - 43200000,
      updated_at: now - 43200000,
    },
  ];
}


export function registerCharacterMocks(route: RouteFn, mockUserId: string, makeError: ErrorFactory): void {
  const state = {
    characters: makeInitialCharacters(mockUserId),
    homebrew: makeInitialHomebrew(),
    nextId: 1400000000000000100n,
  };

  const genId = () => {
    state.nextId += 1n;
    return String(state.nextId);
  };

  route('GET', '/srd5e', () => MOCK_SRD_COMPENDIUM);

  route('GET', '/srd5e/([a-z]+)', ([ , category ]) => {
    const data = (MOCK_SRD_COMPENDIUM as unknown as Record<string, unknown>)[category];
    if (!data) {
      throw makeError(404, 10000, 'Unknown SRD category');
    }
    return {category, items: data};
  });

  route('POST', '/srd5e/roll', (_, { body }) => {
    const expr = String(body.expression || '1d20');
    const mode = (body.mode as RollMode) || 'normal';
    const crit = Boolean(body.crit);
    const res = rollDiceExprClient(expr, mode, crit);
    if (body.label) {
      res.label = String(body.label);
    }
    return res;
  });

  route('GET', '/users/@me/characters', () => ({
    items: state.characters.map((c) => ({...c, derived: computeClientDerived(c.data, MOCK_SRD_COMPENDIUM)})),
    limit: 35,
  }));

  route('POST', '/users/@me/characters', (_, { body }) => {
    const starterClassId = (body.starter_class_id || body.class_id || 'fighter') as string;
    const baseData = buildStarterDraft(
      MOCK_SRD_COMPENDIUM,
      starterClassId,
      body.name ? String(body.name) : undefined,
      (body.dice_theme as DiceTheme) || 'obsidian',
    );
    const merged: CharacterData = body.data ? {...baseData, ...(body.data as Partial<CharacterData>)} : baseData;
    const derived = computeClientDerived(merged, MOCK_SRD_COMPENDIUM);
    const now = Date.now();
    const record: CharacterRecord = {
      id: genId(),
      user_id: mockUserId,
      name: String(body.name || merged.name),
      level: merged.level,
      class_id: merged.class_id,
      ancestry_id: merged.ancestry_id,
      portrait_url: null,
      dice_theme: merged.dice_theme,
      is_public: Boolean(body.is_public),
      schema_version: 1,
      created_at: now,
      updated_at: now,
      data: merged,
      derived,
    };
    state.characters = [record, ...state.characters];
    return record;
  });

  route('POST', '/users/@me/characters/import', (_, { body }) => {
    const raw = (body.character as Record<string, unknown> | undefined) ?? body;
    const data = ((raw.data as Partial<CharacterData>) ?? raw) as Partial<CharacterData>;
    const clsId = String(raw.class_id || data.class_id || 'fighter');
    const base = buildStarterDraft(MOCK_SRD_COMPENDIUM, clsId, String(raw.name || data.name || 'Imported Hero'));
    const merged: CharacterData = {...base, ...data};
    const now = Date.now();
    const record: CharacterRecord = {
      id: genId(),
      user_id: mockUserId,
      name: String(raw.name || merged.name),
      level: merged.level,
      class_id: merged.class_id,
      ancestry_id: merged.ancestry_id,
      portrait_url: null,
      dice_theme: merged.dice_theme || 'obsidian',
      is_public: Boolean(raw.is_public),
      schema_version: 1,
      created_at: now,
      updated_at: now,
      data: merged,
      derived: computeClientDerived(merged, MOCK_SRD_COMPENDIUM),
    };
    state.characters = [record, ...state.characters];
    return record;
  });

  route('PATCH', '/users/@me/characters/(\\d+)', ([ , characterId ], { body }) => {
    const target = state.characters.find((c) => c.id === characterId);
    if (!target) {
      throw makeError(404, 10049, 'Unknown Character');
    }
    const nextData: CharacterData = body.data ? {...target.data, ...(body.data as Partial<CharacterData>)} : {...target.data};
    if ((nextData.attuned_items?.length ?? 0) > 3) {
      throw makeError(400, 50073, 'You can attune to at most 3 magic items at once.');
    }
    if (body.name !== undefined) {
      target.name = String(body.name);
      nextData.name = target.name;
    }
    if (body.dice_theme !== undefined) {
      target.dice_theme = body.dice_theme as DiceTheme;
      nextData.dice_theme = target.dice_theme;
    }
    if (body.is_public !== undefined) {
      target.is_public = Boolean(body.is_public);
    }
    target.data = nextData;
    target.level = nextData.level;
    target.class_id = nextData.class_id;
    target.ancestry_id = nextData.ancestry_id;
    target.updated_at = Date.now();
    target.derived = computeClientDerived(nextData, MOCK_SRD_COMPENDIUM);
    return target;
  });

  route('DELETE', '/users/@me/characters/(\\d+)', ([ , characterId ]) => {
    state.characters = state.characters.filter((c) => c.id !== characterId);
    return undefined;
  });

  route('POST', '/users/@me/characters/(\\d+)/short-rest', ([ , characterId ], { body }) => {
    const target = state.characters.find((c) => c.id === characterId);
    if (!target) {
      throw makeError(404, 10049, 'Unknown Character');
    }
    const derived = computeClientDerived(target.data, MOCK_SRD_COMPENDIUM);
    const autoFill = Boolean(body.auto_fill);
    const maxSpend = autoFill ? derived.hit_dice_remaining : Math.min(derived.hit_dice_remaining, Number(body.hit_dice_to_spend ?? 0));
    let healed = 0;
    let spent = 0;
    const stepAvg = Math.floor(derived.hit_die / 2) + 1 + derived.modifiers.con;
    for (let i = 0; i < maxSpend; i++) {
      if (target.data.hp_current + healed >= derived.hp_max) {
        break;
      }
      if (autoFill && i > 0 && (derived.hp_max - (target.data.hp_current + healed)) <= Math.max(1, Math.floor(stepAvg / 2))) {
        break;
      }
      const r = 1 + Math.floor(Math.random() * derived.hit_die);
      healed += Math.max(1, r + derived.modifiers.con);
      spent += 1;
    }
    if (body.song_of_rest && spent > 0 && target.data.hp_current + healed < derived.hp_max) {
      healed += 1 + Math.floor(Math.random() * 6);
    }
    target.data.hp_current = Math.min(derived.hp_max, target.data.hp_current + healed);
    target.data.hit_dice_remaining = Math.max(0, derived.hit_dice_remaining - spent);
    const cls = MOCK_SRD_COMPENDIUM.classes.find((c) => c.id === target.class_id);
    if (cls?.spellcasting.progression === 'pact') {
      target.data.spell_slots_used = {};
    }
    target.updated_at = Date.now();
    target.derived = computeClientDerived(target.data, MOCK_SRD_COMPENDIUM);
    return {character: target, summary: {dice_spent: spent, healed, hp_current: target.data.hp_current, hp_max: target.derived.hp_max}};
  });

  route('POST', '/users/@me/characters/(\\d+)/long-rest', ([ , characterId ], { body }) => {
    const target = state.characters.find((c) => c.id === characterId);
    if (!target) {
      throw makeError(404, 10049, 'Unknown Character');
    }
    const derived = computeClientDerived(target.data, MOCK_SRD_COMPENDIUM);
    target.data.hp_current = derived.hp_max;
    target.data.temp_hp = 0;
    target.data.death_saves = {success: 0, failure: 0};
    target.data.spell_slots_used = {};
    target.data.active_wild_shape = null;
    target.data.wild_shape_hp = null;
    target.data.hit_dice_remaining = Math.min(derived.level, derived.hit_dice_remaining + Math.max(1, Math.floor(derived.level / 2)));
    if (body.new_loadout_name && target.data.spell_loadouts?.[String(body.new_loadout_name)]) {
      const name = String(body.new_loadout_name);
      target.data.active_spell_loadout = name;
      target.data.spells_prepared = [...target.data.spell_loadouts[name]];
    }
    target.updated_at = Date.now();
    target.derived = computeClientDerived(target.data, MOCK_SRD_COMPENDIUM);
    return {character: target, summary: {hp_max: target.derived.hp_max}};
  });

  route('POST', '/users/@me/characters/(\\d+)/level-up', ([ , characterId ], { body }) => {
    const target = state.characters.find((c) => c.id === characterId);
    if (!target) {
      throw makeError(404, 10049, 'Unknown Character');
    }
    const snap = structuredClone(target.data) as CharacterData & {prev_level_snapshot?: unknown};
    delete snap.prev_level_snapshot;
    (target.data as CharacterData & {prev_level_snapshot?: unknown}).prev_level_snapshot = snap;
    const oldDerived = computeClientDerived(snap, MOCK_SRD_COMPENDIUM);
    target.data.level = Math.min(20, target.data.level + 1);
    target.level = target.data.level;
    if (body.subclass_id) {
      target.data.subclass_id = String(body.subclass_id);
    }
    const cls = MOCK_SRD_COMPENDIUM.classes.find((c) => c.id === target.class_id);
    const hitDie = cls?.hit_die ?? 8;
    const gainRoll = (body.hp_mode === 'rolled') ? (1 + Math.floor(Math.random() * hitDie)) : (Math.floor(hitDie / 2) + 1);
    target.data.hp_rolls = [...(target.data.hp_rolls ?? []), gainRoll];
    const nextDerived = computeClientDerived(target.data, MOCK_SRD_COMPENDIUM);
    target.data.hp_current = Math.min(nextDerived.hp_max, target.data.hp_current + Math.max(1, nextDerived.hp_max - oldDerived.hp_max));
    target.data.hit_dice_remaining = Math.min(target.level, target.data.hit_dice_remaining + 1);
    target.updated_at = Date.now();
    target.derived = computeClientDerived(target.data, MOCK_SRD_COMPENDIUM);
    return {character: target, summary: {new_level: target.level, hp_max: target.derived.hp_max}};
  });

  route('POST', '/users/@me/characters/(\\d+)/undo-level', ([ , characterId ]) => {
    const target = state.characters.find((c) => c.id === characterId);
    if (!target) {
      throw makeError(404, 10049, 'Unknown Character');
    }
    const snap = (target.data as CharacterData & {prev_level_snapshot?: CharacterData}).prev_level_snapshot;
    if (!snap) {
      throw makeError(400, 50075, 'No previous level snapshot available');
    }
    target.data = structuredClone(snap);
    target.level = target.data.level;
    target.updated_at = Date.now();
    target.derived = computeClientDerived(target.data, MOCK_SRD_COMPENDIUM);
    return {character: target, summary: {level: target.level}};
  });

  route('POST', '/users/@me/characters/(\\d+)/roll', ([ , characterId ], { body }) => {
    const target = state.characters.find((c) => c.id === characterId);
    if (!target) {
      throw makeError(404, 10049, 'Unknown Character');
    }
    const derived = computeClientDerived(target.data, MOCK_SRD_COMPENDIUM);
    const actionType = String(body.action_type);
    const targetId = body.target_id ? String(body.target_id) : '';
    const mode = (body.mode as RollMode) || 'normal';
    const bless = target.data.active_buffs?.bless ? '+1d4[bless]' : '';
    let result: CharacterActionRollPayload;

    if (actionType === 'initiative') {
      const b = derived.initiative_bonus;
      result = {label: 'Initiative', kind: 'initiative', roll: rollDiceExprClient(`1d20${b >= 0 ? '+' : ''}${b}`, mode)};
    } else if (actionType === 'save') {
      const b = derived.saving_throws[targetId as keyof typeof derived.saving_throws]?.bonus ?? 0;
      result = {label: `${targetId.toUpperCase()} Save`, kind: 'save', roll: rollDiceExprClient(`1d20${b >= 0 ? '+' : ''}${b}${bless}`, mode)};
    } else if (actionType === 'skill') {
      const sk = derived.skills[targetId];
      const b = sk?.bonus ?? 0;
      result = {label: `${sk?.label ?? targetId} Check`, kind: 'skill', roll: rollDiceExprClient(`1d20${b >= 0 ? '+' : ''}${b}`, mode)};
    } else if (actionType === 'weapon') {
      const wp = derived.active_weapons.find((w) => w.id === targetId) ?? derived.active_weapons[0];
      let ammoRemaining: number | null = null;
      if (wp?.ammo_type) {
        const eq = target.data.gear.find((g) => {
          const item = MOCK_SRD_COMPENDIUM.equipment.gear.find((x) => x.id === g.id);
          return item?.ammo_type === wp.ammo_type && g.qty > 0;
        });
        if (eq) {
          eq.qty -= 1;
          ammoRemaining = eq.qty;
        }
      }
      const ab = wp?.attack_bonus ?? 2;
      const atk = rollDiceExprClient(`1d20${ab >= 0 ? '+' : ''}${ab}${bless}`, mode);
      const isCrit = Boolean(body.crit) || atk.is_nat20;
      const dmg = rollDiceExprClient(`${wp?.damage_expr ?? '1d4'}[${wp?.damage_type ?? 'bludgeoning'}]`, 'normal', isCrit);
      result = {label: wp?.name ?? 'Unarmed Strike', kind: 'weapon', attack: atk, damage: dmg, crit: isCrit, ammo_remaining: ammoRemaining};
    } else {
      const sp = MOCK_SRD_COMPENDIUM.spells.find((s) => s.id === targetId);
      const castLevel = Number(body.slot_level ?? sp?.level ?? 1);
      if (sp && sp.level > 0) {
        target.data.spell_slots_used[String(castLevel)] = (target.data.spell_slots_used[String(castLevel)] ?? 0) + 1;
      }
      result = {
        label: sp?.name ?? 'Spell',
        kind: 'spell',
        spell_level: sp?.level ?? 0,
        cast_level: castLevel,
        save_dc: sp?.attack_type === 'save' ? derived.spellcasting.spell_save_dc : null,
        save_ability: sp?.save_ability ?? null,
        damage: sp?.damage_formula ? rollDiceExprClient(`${sp.damage_formula}[${sp.damage_type ?? 'force'}]`) : undefined,
        heal: sp?.heal_formula ? rollDiceExprClient(`${sp.heal_formula}+3`) : undefined,
      };
    }

    target.updated_at = Date.now();
    target.derived = computeClientDerived(target.data, MOCK_SRD_COMPENDIUM);
    return {character: target, result};
  });

  route('GET', '/characters/(\\d+)/showcase', ([ , characterId ]) => {
    const target = state.characters.find((c) => c.id === characterId && c.is_public);
    if (!target) {
      throw makeError(404, 10049, 'Showcase not found');
    }
    const clone = structuredClone(target);
    delete clone.user_id;
    delete clone.data.notes;
    clone.derived = computeClientDerived(clone.data, MOCK_SRD_COMPENDIUM);
    return clone;
  });

  route('GET', '/users/@me/homebrew', () => ({items: state.homebrew, limit: 100}));

  route('POST', '/users/@me/homebrew', (_, { body }) => {
    const now = Date.now();
    const entry: HomebrewEntry = {
      id: genId(),
      kind: (body.kind as HomebrewKind) || 'spell',
      name: String(body.name || 'Custom Entry'),
      source: 'user',
      data: (body.data as Record<string, unknown>) || {},
      created_at: now,
      updated_at: now,
    };
    state.homebrew = [entry, ...state.homebrew];
    return entry;
  });

  route('DELETE', '/users/@me/homebrew/(\\d+)', ([ , entryId ]) => {
    state.homebrew = state.homebrew.filter((h) => h.id !== entryId);
    return undefined;
  });

  registerCampaignMocks(route, mockUserId, makeError, () => state.characters, genId);
}


// Realm Table server campaigns (notsobot.api views/me_campaigns.py), every server sharing one list of rosters. The
// mock user runs one, sits in another as a player, and the third is someone else's they haven't joined
function registerCampaignMocks(
  route: RouteFn,
  mockUserId: string,
  makeError: ErrorFactory,
  characters: () => Array<CharacterRecord>,
  genId: () => string,
): void {
  type Row = Omit<CampaignDetail, 'member_count' | 'my_role' | 'my_character_id'> & {member_ids: Array<{user_id: string, username: string, role: CampaignRole, character_id: string | null, joined_at: number}>};
  const day = 86_400_000;
  const now = Date.now();
  const heroId = (index: number) => characters()[index]?.id ?? null;
  const campaigns: Array<Row> = [
    {
      id: '1400000000000000901', guild_id: '', gm_user_id: mockUserId, co_gm_ids: ['1200000000000000502'],
      name: 'The Sunken Belfry', synopsis: 'Thursday nights. The chapel bell rang at midnight again, and the tide is coming in early.',
      status: 'active', template_key: 'sunken_belfry', settings: {hp_visibility: 'tier', lighting_tint: 'torchlit'},
      session_count: 4, created_at: now - 30 * day, updated_at: now - 2 * day, table_state: {tokens: []},
      members: [],
      member_ids: [
        {user_id: mockUserId, username: 'mockuser', role: 'gm', character_id: null, joined_at: now - 30 * day},
        {user_id: '1200000000000000502', username: 'brightwater', role: 'co_gm', character_id: null, joined_at: now - 29 * day},
        {user_id: '1200000000000000503', username: 'oakenshield', role: 'player', character_id: null, joined_at: now - 28 * day},
        {user_id: '1200000000000000504', username: 'quillfeather', role: 'player', character_id: null, joined_at: now - 27 * day},
      ],
    },
    {
      id: '1400000000000000902', guild_id: '', gm_user_id: '1200000000000000505', co_gm_ids: [],
      name: 'Emberpeak Caravan Heist', synopsis: 'One-shot turned mini-campaign. Bring rope.',
      status: 'paused', template_key: 'emberpeak_heist', settings: {},
      session_count: 2, created_at: now - 60 * day, updated_at: now - 12 * day, table_state: null,
      members: [],
      member_ids: [
        {user_id: '1200000000000000505', username: 'stormcaller', role: 'gm', character_id: null, joined_at: now - 60 * day},
        {user_id: mockUserId, username: 'mockuser', role: 'player', character_id: heroId(0), joined_at: now - 59 * day},
      ],
    },
    {
      id: '1400000000000000903', guild_id: '', gm_user_id: '1200000000000000506', co_gm_ids: [],
      name: 'Vault of the Ashen Wyrm', synopsis: '',
      status: 'active', template_key: 'ashen_wyrm', settings: {},
      session_count: 0, created_at: now - 3 * day, updated_at: now - 3 * day, table_state: null,
      members: [],
      member_ids: [
        {user_id: '1200000000000000506', username: 'ashwarden', role: 'gm', character_id: null, joined_at: now - 3 * day},
      ],
    },
  ];
  const ACTIVE_LIMIT = 2;

  const summary = (characterId: string | null): CampaignCharacterSummary | null => {
    const c = characters().find((item) => item.id === characterId);
    return (c) ? {id: c.id, name: c.name, class_id: c.class_id, ancestry_id: c.ancestry_id, level: c.level, dice_theme: c.dice_theme, portrait_url: c.portrait_url} : null;
  };
  const view = (row: Row, guildId: string, detail: boolean): Campaign | CampaignDetail => {
    const mine = row.member_ids.find((m) => m.user_id === mockUserId);
    const gm = row.gm_user_id === mockUserId || row.co_gm_ids.includes(mockUserId);
    const { member_ids, members: _members, table_state, ...rest } = row;
    const base: Campaign = {...rest, guild_id: guildId, member_count: member_ids.length, my_role: mine?.role ?? null, my_character_id: mine?.character_id ?? null};
    if (!detail) {
      return base;
    }
    return {
      ...base,
      table_state: (gm) ? table_state : null,
      members: member_ids.map((m) => ({user_id: m.user_id, username: m.username, avatar: null, role: m.role, joined_at: m.joined_at, character: summary(m.character_id)})),
    };
  };
  const find = (id: string) => {
    const row = campaigns.find((c) => c.id === id);
    if (!row) {
      throw makeError(404, 10051, 'Unknown Campaign');
    }
    return row;
  };
  const activeCount = () => campaigns.filter((c) => c.status === 'active').length;
  const ensureSlot = () => {
    if (ACTIVE_LIMIT <= activeCount()) {
      throw makeError(403, 30043, `This server already runs ${ACTIVE_LIMIT} active campaigns, pause or archive one first`, {limit: ACTIVE_LIMIT});
    }
  };
  const base = '/users/@me/communities/(\\d+)/campaigns';

  route('GET', base, ([ , guildId ]) => ({
    items: campaigns.map((c) => view(c, guildId, false)),
    active_count: activeCount(),
    active_limit: ACTIVE_LIMIT,
    can_manage: true,
  }));

  route('POST', base, ([ , guildId ], { body }) => {
    ensureSlot();
    const at = Date.now();
    const row: Row = {
      id: genId(), guild_id: guildId, gm_user_id: mockUserId, co_gm_ids: [],
      name: String(body.name || '').trim(), synopsis: String(body.synopsis || '').trim(), status: 'active',
      template_key: (body.template_key as CampaignTemplateKey) || 'blank', settings: {}, session_count: 0,
      created_at: at, updated_at: at, table_state: null, members: [],
      member_ids: [{user_id: mockUserId, username: 'mockuser', role: 'gm', character_id: (body.character_id as string | null) ?? null, joined_at: at}],
    };
    campaigns.unshift(row);
    return view(row, guildId, true);
  });

  route('GET', `${base}/(\\d+)`, ([ , guildId, campaignId ]) => view(find(campaignId), guildId, true));

  route('PATCH', `${base}/(\\d+)`, ([ , guildId, campaignId ], { body }) => {
    const row = find(campaignId);
    if (body.status && body.status !== row.status) {
      if (body.status === 'active') {
        ensureSlot();
      }
      row.status = body.status as CampaignStatus;
    }
    row.updated_at = Date.now();
    return view(row, guildId, true);
  });

  route('DELETE', `${base}/(\\d+)`, ([ , , campaignId ]) => {
    campaigns.splice(campaigns.indexOf(find(campaignId)), 1);
    return undefined;
  });

  route('POST', `${base}/(\\d+)/clone`, ([ , guildId, campaignId ]) => {
    ensureSlot();
    const source = find(campaignId);
    const at = Date.now();
    const row: Row = {
      ...source, id: genId(), gm_user_id: mockUserId, co_gm_ids: [], name: `${source.name} (copy)`.slice(0, 64), status: 'active',
      session_count: 0, created_at: at, updated_at: at,
      member_ids: [{user_id: mockUserId, username: 'mockuser', role: 'gm', character_id: null, joined_at: at}],
    };
    campaigns.unshift(row);
    return view(row, guildId, true);
  });

  route('POST', `${base}/(\\d+)/join`, ([ , guildId, campaignId ], { body }) => {
    const row = find(campaignId);
    const characterId = (body.character_id as string | null) ?? null;
    const mine = row.member_ids.find((m) => m.user_id === mockUserId);
    if (mine) {
      mine.character_id = characterId;
    } else {
      if (row.status === 'archived') {
        throw makeError(400, 50035, 'This campaign is archived');
      }
      row.member_ids.push({user_id: mockUserId, username: 'mockuser', role: 'player', character_id: characterId, joined_at: Date.now()});
    }
    return view(row, guildId, true);
  });

  route('DELETE', `${base}/(\\d+)/members/([@\\w]+)`, ([ , , campaignId, userId ]) => {
    const row = find(campaignId);
    const target = (userId === '@me') ? mockUserId : userId;
    row.member_ids = row.member_ids.filter((m) => m.user_id !== target);
    row.co_gm_ids = row.co_gm_ids.filter((id) => id !== target);
    return undefined;
  });
}
