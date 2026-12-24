import type { Home as English } from '../en/home';


export const Home: Record<keyof typeof English, string> = {
  'home.hero.title': 'Edite imagens e vídeos no Discord.',
  'home.hero.description': 'Adicione uma legenda a uma foto ou transforme um vídeo em GIF com um só comando. Escolha um <templates>modelo do NotSoStudio</templates> no navegador para reutilizar vários efeitos no chat.',
  'home.hero.live_stats': '{guilds} servidores · {commands} comandos · 33 idiomas',
  'home.hero.live_fallback': '33 idiomas · mídia, moderação, IA e voz 24/7',
  'home.hero.open_dashboard': 'Abrir painel do servidor',
  'home.hero.browse_guides': 'Ver guias de configuração',
  'home.view_commands': 'Ver comandos',

  'home.channel.aria_label': 'Prévia ao vivo do canal do Discord',

  'home.destinations.label': 'Explorar o NotSoBot',
  'home.destinations.commands.title': 'Comandos',
  'home.destinations.commands.description': 'Efeitos de mídia, downloads, busca, moderação e IA.',
  'home.destinations.tags.title': 'Tags e documentação',
  'home.destinations.tags.description': 'Tags da comunidade, TagScript e MediaScript.',
  'home.destinations.dashboard.title': 'Painel e Premium',
  'home.destinations.dashboard.description': 'Regras de canais, advertências, memória de IA e vantagens.',
  'home.destinations.premium.title': 'NotSoPremium',
  'home.destinations.premium.description': 'Música 24/7, filas maiores, memória de IA e vantagens.',
  'home.destinations.games.title': 'NotSoGames',
  'home.destinations.games.description': 'Mais de 30 jogos na voz do Discord e no navegador.',

  'home.community.title': 'Da comunidade',
  'home.community.credit': 'Um vídeo feito por <author>{author}</author> em {year} com o comando magik.',
  'home.community.command': 'Ver o comando magik',
  'home.community.watch': 'Ver no YouTube',
  'home.community.note': 'Ao reproduzir, o vídeo é carregado do YouTube.',
};
