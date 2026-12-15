// Shared from notsospace.com-web/src/friends.
const en = {
  favorite:'Favorite', notify:'Notify when online', nickname:'Private nickname', save:'Save',
  title:'Friend profile', full:'View NotSoSpace profile', private:'This profile is private.',
  mutual:'Mutual friends', none:'No mutual friends to show.', badges:'Featured badges', empty:'No public badges yet.',
  report:'Report profile', reported:'Report sent for review.', reason:'Reason', profile:'Inappropriate profile',
  harassment:'Harassment', spam:'Spam or scams', other:'Other', details:'Details', submit:'Send report',
  remove:'This ends your friendship and removes your direct messages across all five sites.',
  error:'Couldn’t load this profile.', failed:'Couldn’t complete this action. Please try again.', preview:'Local preview',
};
const es: typeof en = {
  favorite:'Favorito', notify:'Avisar cuando se conecte', nickname:'Apodo privado', save:'Guardar',
  title:'Perfil de amigo', full:'Ver perfil en NotSoSpace', private:'Este perfil es privado.',
  mutual:'Amigos en común', none:'No hay amigos en común para mostrar.', badges:'Insignias destacadas', empty:'Aún no hay insignias públicas.',
  report:'Reportar perfil', reported:'Reporte enviado a revisión.', reason:'Motivo', profile:'Perfil inapropiado',
  harassment:'Acoso', spam:'Spam o estafas', other:'Otro', details:'Detalles', submit:'Enviar reporte',
  remove:'Se eliminarán la amistad y los mensajes directos en los cinco sitios.',
  error:'No se pudo cargar el perfil.', failed:'No se pudo completar la acción. Inténtalo de nuevo.', preview:'Vista previa local',
};
const pt: typeof en = {
  favorite:'Favorito', notify:'Avisar quando entrar', nickname:'Apelido privado', save:'Salvar',
  title:'Perfil de amigo', full:'Ver perfil no NotSoSpace', private:'Este perfil é privado.',
  mutual:'Amigos em comum', none:'Nenhum amigo em comum para mostrar.', badges:'Emblemas em destaque', empty:'Ainda não há emblemas públicos.',
  report:'Denunciar perfil', reported:'Denúncia enviada para análise.', reason:'Motivo', profile:'Perfil impróprio',
  harassment:'Assédio', spam:'Spam ou golpes', other:'Outro', details:'Detalhes', submit:'Enviar denúncia',
  remove:'A amizade e as mensagens diretas serão removidas dos cinco sites.',
  error:'Não foi possível carregar o perfil.', failed:'Não foi possível concluir a ação. Tente de novo.', preview:'Prévia local',
};
export const profileCopy=(language:string)=>language==='es'?es:language==='pt'?pt:en;
