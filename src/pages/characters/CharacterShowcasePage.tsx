import { ArrowLeft, Printer, Shield } from 'lucide-react';
import { Link, useParams } from 'react-router';

import { useAuth } from '@/auth';
import { Spinner } from '@/components/ui/Spinner';
import { Routes } from '@/config';
import { useCharacterShowcaseQuery, useSrdCompendiumQuery } from '@/lib/api/characters';
import { CHARACTER_VAULT_PUBLIC, characterVaultOpenTo } from '@/pages/dashboard/characters/access';
import { ABILITY_KEYS, ABILITY_LABELS, formatMod } from '@/pages/dashboard/characters/characterClientRules';
import { HeroMedallion } from '@/pages/dashboard/characters/HeroMedallion';


export function CharacterShowcasePage() {
  const { characterId } = useParams<{characterId: string}>();
  const { user, status } = useAuth();
  const hasAccess = characterVaultOpenTo(user);
  const showcase = useCharacterShowcaseQuery(characterId, hasAccess);
  const compendium = useSrdCompendiumQuery(hasAccess);

  if ((!CHARACTER_VAULT_PUBLIC && status === 'loading') || (hasAccess && (showcase.isPending || compendium.isPending))) {
    return (
      <div className='container-page flex items-center justify-center py-24'>
        <Spinner/>
      </div>
    );
  }

  if (!hasAccess || showcase.error || !showcase.data || !compendium.data) {
    return (
      <div className='container-page py-20 text-center'>
        <div className='card mx-auto max-w-md p-8'>
          <Shield aria-hidden className='mx-auto mb-3 size-8 text-subtle'/>
          <h1 className='font-display text-xl font-semibold text-white'>Character Showcase Unavailable</h1>
          <p className='mt-2 text-sm text-muted'>
            This character either does not exist or has not been set to Public by its player.
          </p>
          <Link to={Routes.HOME} className='btn btn-secondary btn-sm mt-5'>
            <ArrowLeft aria-hidden className='size-4'/>
            Return Home
          </Link>
        </div>
      </div>
    );
  }

  const hero = showcase.data;
  const { data, derived } = hero;
  const cls = compendium.data.classes.find((c) => c.id === hero.class_id);
  const ancestry = compendium.data.ancestries.find((a) => a.id === hero.ancestry_id);
  const activeWeapons = Array.isArray(derived.active_weapons) ? derived.active_weapons : [];
  const safeCantrips = Array.isArray(data.cantrips) ? data.cantrips : [];
  const safePrepared = Array.isArray(data.spells_prepared) ? data.spells_prepared : [];
  const knownMagic = Array.from(new Set([...safeCantrips, ...safePrepared]))
    .map((spId) => compendium.data.spells.find((s) => s.id === spId))
    .filter((sp): sp is NonNullable<typeof sp> => Boolean(sp));

  return (
    <div className='container-page print-sheet py-10'>
      <div className='mx-auto max-w-4xl space-y-5'>
        <div className='print-hidden flex items-center justify-between gap-3'>
          {hasAccess ? (
            <Link to={Routes.DASHBOARD_CHARACTERS} className='btn btn-ghost btn-sm'>
              <ArrowLeft aria-hidden className='size-4'/>
              Open Character Vault
            </Link>
          ) : (
            <span/>
          )}
          <button type='button' onClick={() => window.print()} className='btn btn-secondary btn-sm'>
            <Printer aria-hidden className='size-4'/>
            Print / PDF
          </button>
        </div>

        <section className='card p-6'>
          <div className='flex flex-wrap items-center justify-between gap-4'>
            <div className='flex items-center gap-4'>
              <HeroMedallion
                classId={hero.class_id}
                level={derived.level}
                diceTheme={hero.dice_theme}
                hpRatio={derived.hp_current / Math.max(1, derived.hp_max)}
                size={68}
                active
              />
              <div>
                <h1 className='font-display text-3xl font-semibold text-white'>{hero.name}</h1>
                <p className='mt-1 flex flex-wrap items-center gap-2 text-sm text-muted'>
                  <span>Level {derived.level} {ancestry?.name} {cls?.name} · Public Showcase</span>
                  {!CHARACTER_VAULT_PUBLIC && (
                    <span className='rounded border border-[#cfb172]/45 bg-[#cfb172]/15 px-1.5 py-0.5 text-xs font-medium text-[#cfb172]'>
                      Owner beta
                    </span>
                  )}
                </p>
              </div>
            </div>

            <div className='flex items-center gap-3 font-mono tabular-nums'>
              <div className='rounded-lg border border-line bg-deep px-4 py-2 text-center'>
                <div className='text-xs text-muted'>AC</div>
                <div className='text-xl font-semibold text-white'>{derived.armor_class}</div>
              </div>
              <div className='rounded-lg border border-line bg-deep px-4 py-2 text-center'>
                <div className='text-xs text-muted'>HP</div>
                <div className='text-xl font-semibold text-success-text'>{derived.hp_max}</div>
              </div>
              <div className='rounded-lg border border-line bg-deep px-4 py-2 text-center'>
                <div className='text-xs text-muted'>Speed</div>
                <div className='text-xl font-semibold text-white'>{derived.speed} ft.</div>
              </div>
            </div>
          </div>

          {/* 6 Abilities */}
          <div className='mt-6 grid grid-cols-3 gap-2.5 sm:grid-cols-6'>
            {ABILITY_KEYS.map((ab) => (
              <div key={ab} className='rounded-lg border border-line bg-deep p-3 text-center'>
                <div className='text-xs font-medium text-muted'>{ABILITY_LABELS[ab]}</div>
                <div className='mt-1 font-mono text-xl font-semibold text-white tabular-nums'>
                  {formatMod(derived.modifiers[ab])}
                </div>
                <div className='mt-0.5 font-mono text-xs text-subtle tabular-nums'>
                  {derived.effective_abilities[ab]}
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
          <section className='card p-5'>
            <h2 className='mb-3 text-sm font-semibold text-white'>Active Loadout</h2>
            <div className='space-y-2'>
              {activeWeapons.map((wp) => (
                <div key={`${wp.slot}-${wp.id}`} className='flex items-center justify-between rounded-md border border-line bg-deep px-3 py-2 text-sm'>
                  <div>
                    <div className='font-medium text-white'>{wp.name}</div>
                    <div className='text-xs text-subtle'>{wp.range} · {wp.damage_type}</div>
                  </div>
                  <div className='font-mono text-right tabular-nums'>
                    <div className='text-brand-text'>{formatMod(wp.attack_bonus)}</div>
                    <div className='text-xs text-fg'>{wp.damage_expr}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className='card p-5'>
            <h2 className='mb-3 text-sm font-semibold text-white'>Prepared &amp; Known Magic</h2>
            {knownMagic.length > 0 ? (
              <div className='flex flex-wrap gap-1.5'>
                {knownMagic.map((sp) => (
                  <span key={sp.id} className='rounded-md border border-line bg-deep px-2.5 py-1 text-xs text-fg'>
                    {sp.name}
                  </span>
                ))}
              </div>
            ) : (
              <p className='text-sm text-subtle'>Pure martial build (no prepared spells).</p>
            )}
          </section>
        </div>

        <footer className='rounded-lg border border-line bg-deep/70 px-4 py-3 text-xs leading-relaxed text-subtle'>
          {compendium.data.manifest.attribution}
        </footer>
      </div>
    </div>
  );
}
