import { describe, expect, it } from 'vitest';

import { Routes } from '@/config';
import { UserFlags } from '@/lib/api';
import { MOCK_SRD_COMPENDIUM } from '@/mocks/dashboard/characters';
import { CONTENT_SECTIONS, OWNER_SECTIONS } from '../DashboardLayout';
import { CHARACTER_VAULT_PUBLIC, characterVaultOpenTo } from './access';

import {
  abilityModifier,
  buildStarterDraft,
  canAttuneAnother,
  computeClientDerived,
  proficiencyBonus,
  wildShapeFormAllowed,
} from './characterClientRules';


describe('characterClientRules', () => {
  it('computes modifiers and proficiency bonus accurately across tiers', () => {
    expect(abilityModifier(8)).toBe(-1);
    expect(abilityModifier(10)).toBe(0);
    expect(abilityModifier(15)).toBe(2);
    expect(abilityModifier(20)).toBe(5);
    expect(proficiencyBonus(1)).toBe(2);
    expect(proficiencyBonus(5)).toBe(3);
    expect(proficiencyBonus(17)).toBe(6);
  });

  it('builds valid starters for all 12 classes and updates AC on Set 1 <-> Set 2 toggle', () => {
    for (const cls of MOCK_SRD_COMPENDIUM.classes) {
      const draft = buildStarterDraft(MOCK_SRD_COMPENDIUM, cls.id);
      const derived = computeClientDerived(draft, MOCK_SRD_COMPENDIUM);
      expect(derived.hp_max).toBeGreaterThanOrEqual(6);
      expect(derived.armor_class).toBeGreaterThanOrEqual(10);
    }

    const fighter = buildStarterDraft(MOCK_SRD_COMPENDIUM, 'fighter', 'Varek Ironhand');
    expect(computeClientDerived(fighter, MOCK_SRD_COMPENDIUM).armor_class).toBe(18);
    fighter.active_weapon_set = 1; // Longbow without shield
    expect(computeClientDerived(fighter, MOCK_SRD_COMPENDIUM).armor_class).toBe(16);
  });

  it('enforces 3/3 attunement slots and reflects Amulet of Health', () => {
    const cleric = buildStarterDraft(MOCK_SRD_COMPENDIUM, 'cleric');
    cleric.attuned_items = ['ring_of_protection', 'cloak_of_protection', 'amulet_of_health'];
    expect(canAttuneAnother(cleric)).toBe(false);
    const derived = computeClientDerived(cleric, MOCK_SRD_COMPENDIUM);
    expect(derived.effective_abilities.con).toBe(19);
    expect(derived.armor_class).toBeGreaterThanOrEqual(20);
  });

  it('applies Defense, Alert and Archery like the api rules engine', () => {
    const fighter = buildStarterDraft(MOCK_SRD_COMPENDIUM, 'fighter');
    const base = computeClientDerived(fighter, MOCK_SRD_COMPENDIUM);
    fighter.feats = ['defense', 'alert'];
    const boosted = computeClientDerived(fighter, MOCK_SRD_COMPENDIUM);
    expect(boosted.armor_class).toBe(base.armor_class + 1);
    expect(boosted.initiative_bonus).toBe(base.initiative_bonus + boosted.proficiency_bonus);

    const ranger = buildStarterDraft(MOCK_SRD_COMPENDIUM, 'ranger');
    const bow = computeClientDerived(ranger, MOCK_SRD_COMPENDIUM).active_weapons.find((w) => w.id === 'longbow');
    ranger.feats = ['archery'];
    const bowArchery = computeClientDerived(ranger, MOCK_SRD_COMPENDIUM).active_weapons.find((w) => w.id === 'longbow');
    expect(bowArchery?.attack_bonus).toBe((bow?.attack_bonus ?? 0) + 2);
  });

  it('limits Wild Shape forms by druid level like the SRD table', () => {
    const byId = (id: string) => MOCK_SRD_COMPENDIUM.monsters.find((m) => m.id === id)!;
    expect(wildShapeFormAllowed(byId('wolf'), 2)).toBe(true);
    expect(wildShapeFormAllowed(byId('brown_bear'), 2)).toBe(false);
    expect(wildShapeFormAllowed(byId('giant_eagle'), 4)).toBe(false);
    expect(wildShapeFormAllowed(byId('brown_bear'), 8)).toBe(true);
    expect(wildShapeFormAllowed(byId('giant_eagle'), 8)).toBe(true);
    expect(wildShapeFormAllowed(byId('goblin'), 20)).toBe(false);
  });

  it('gates Character Vault strictly to owners while CHARACTER_VAULT_PUBLIC is false', () => {
    expect(CHARACTER_VAULT_PUBLIC).toBe(false);
    expect(characterVaultOpenTo(null)).toBe(false);
    expect(characterVaultOpenTo({flags: 0} as never)).toBe(false);
    expect(characterVaultOpenTo({flags: UserFlags.OWNER} as never)).toBe(true);
    expect(CONTENT_SECTIONS.some((s) => s.to === Routes.DASHBOARD_CHARACTERS)).toBe(false);
    expect(OWNER_SECTIONS.some((s) => s.to === Routes.DASHBOARD_CHARACTERS)).toBe(true);
  });
});
