import discordLogo from '@/assets/logos/Discord-Logo-White.svg';


export function DiscordLogo({ className = 'h-4 w-auto' }: {className?: string}) {
  return <img src={discordLogo} alt='' aria-hidden className={className}/>;
}
