// Shared from notsospace.com-web/src/friends via scripts/sync-friends.mjs.
const en={
  share:'Share catch', details:'Catch details', best:'Personal best', length:'Est. length', weight:'Weight',
  send:'Send', sent:'Sent to', to:'To', choose:'Choose a recipient', loading:'Checking catch…',
  error:'Couldn’t load this catch.', failed:'Couldn’t send this catch.', none:'No matches', done:'Done',
  heart:'Like catch', grade:'Grade', variant:'Variant', search:'Find a friend or group',
  common:'Common',uncommon:'Uncommon',rare:'Rare',epic:'Epic',mythic:'Mythic',
  clean:'Clean',great:'Great',perfect:'Perfect',sweet_spot:'Sweet spot',
  normal:'Normal',pearl:'Pearl',golden:'Golden',abyssal:'Abyssal',stormcharged:'Stormcharged',prismatic:'Prismatic',blighted:'Blighted',
};
const es:typeof en={
  share:'Compartir captura', details:'Detalles de la captura', best:'Récord personal', length:'Long. estimada', weight:'Peso',
  send:'Enviar', sent:'Enviado a', to:'Para', choose:'Elige a quién enviar', loading:'Verificando captura…',
  error:'No se pudo cargar la captura.', failed:'No se pudo enviar la captura.', none:'Sin resultados', done:'Listo',
  heart:'Me gusta la captura', grade:'Calidad', variant:'Variante', search:'Buscar un amigo o grupo',
  common:'Común',uncommon:'Poco común',rare:'Rara',epic:'Épica',mythic:'Mítica',
  clean:'Limpia',great:'Genial',perfect:'Perfecta',sweet_spot:'Punto óptimo',
  normal:'Normal',pearl:'Perla',golden:'Dorada',abyssal:'Abisal',stormcharged:'Eléctrica',prismatic:'Prismática',blighted:'Corrupta',
};
const pt:typeof en={
  share:'Compartilhar captura', details:'Detalhes da captura', best:'Recorde pessoal', length:'Comp. estimado', weight:'Peso',
  send:'Enviar', sent:'Enviado para', to:'Para', choose:'Escolha o destino', loading:'Verificando captura…',
  error:'Falha ao carregar a captura.', failed:'Falha ao enviar a captura.', none:'Sem resultados', done:'Pronto',
  heart:'Curtir captura', grade:'Qualidade', variant:'Variante', search:'Buscar um amigo ou grupo',
  common:'Comum',uncommon:'Incomum',rare:'Rara',epic:'Épica',mythic:'Mítica',
  clean:'Limpa',great:'Ótima',perfect:'Perfeita',sweet_spot:'Ponto ideal',
  normal:'Normal',pearl:'Pérola',golden:'Dourada',abyssal:'Abissal',stormcharged:'Elétrica',prismatic:'Prismática',blighted:'Corrompida',
};
export const momentCopy=(lang:string)=>lang==='es'?es:lang==='pt'?pt:en;
export const trait=(labels:typeof en,key:string)=>Object.hasOwn(labels,key)?labels[key as keyof typeof en]:key;
