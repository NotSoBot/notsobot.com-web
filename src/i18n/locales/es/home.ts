import type { Home as English } from '../en/home';


export const Home: Record<keyof typeof English, string> = {
  'home.hero.title': 'Edita imágenes y vídeos en Discord.',
  'home.hero.description': 'Añade texto a una foto o convierte un vídeo en GIF con un solo comando. Elige una <templates>plantilla de NotSoStudio</templates> en tu navegador para reutilizar varios efectos en el chat.',
  'home.hero.live_stats': '{guilds} servidores · {commands} comandos · 33 idiomas',
  'home.hero.live_fallback': '33 idiomas · multimedia, moderación, IA y voz 24/7',
  'home.hero.open_dashboard': 'Abrir panel del servidor',
  'home.hero.browse_guides': 'Ver guías de configuración',
  'home.view_commands': 'Ver comandos',

  'home.channel.aria_label': 'Vista previa en vivo del canal de Discord',

  'home.destinations.label': 'Explorar NotSoBot',
  'home.destinations.commands.title': 'Comandos',
  'home.destinations.commands.description': 'Efectos multimedia, descargas, búsqueda, moderación e IA.',
  'home.destinations.tags.title': 'Tags y documentación',
  'home.destinations.tags.description': 'Tags de la comunidad, TagScript y MediaScript.',
  'home.destinations.dashboard.title': 'Panel y Premium',
  'home.destinations.dashboard.description': 'Reglas de canales, advertencias, memoria de IA y ventajas.',
  'home.destinations.premium.title': 'NotSoPremium',
  'home.destinations.premium.description': 'Música 24/7, colas más grandes, memoria de IA y ventajas.',
  'home.destinations.games.title': 'NotSoGames',
  'home.destinations.games.description': 'Más de 30 juegos en voz de Discord y en tu navegador.',

  'home.community.title': 'De la comunidad',
  'home.community.credit': 'Un video hecho por <author>{author}</author> en {year} con el comando magik.',
  'home.community.command': 'Ver el comando magik',
  'home.community.watch': 'Ver en YouTube',
  'home.community.note': 'Al reproducirlo, el video se carga desde YouTube.',
};
