// Shared from notsospace.com-web/src/friends via scripts/sync-friends.mjs.
import type {Person} from './Friends';

export type Thread = {
  id: string; title: string | null; peer: string | null; owner: string | null;
  notice?: string | null; pending: boolean; unread: number; muted: boolean; latest: number | null;
};
export type SpeciesArt = {
  species:string; name:string; rarity:string; shape:string; pattern:string; primary:string; accent:string;
};
export type CatchMoment = SpeciesArt & {
  kind?:'catch'; grams:number; estimated_mm:number; record:boolean; grade:string; variant:string;
  first_entry?:boolean; rare_pattern?:string;
};
export type MatchMoment = {
  kind:'match'; game:string; name:string; outcome:'win'|'loss'|'tie';
  score:number|null; place:number|null; players:number; streak?:number;
  previous_score?:number; time_ms?:number; previous_ms?:number; tournament?:'knockout';
};
export type RivalryMoment = {kind:'rivalry'; game:string; name:string; overall:boolean; wins:number; losses:number;
  draws:number; current:number; longest:number};
export type MomentReference = {kind:'rivalry'; opponent:string; game:string} | {kind:'match'; result_id:string} | {kind:'discovery'; species:string} | {kind:'skill'; skill:string; level:number};
export type Achievement = RivalryMoment | MatchMoment | (SpeciesArt & {kind:'discovery'; day:string}) |
  {kind:'skill'; skill:string; level:number; icon:number; names:Record<string,string>; titles:Record<string,string>};
export type Moment = CatchMoment | Achievement;
type Hearts = {count:number; mine:boolean};
export type GameChoice = {game:string; name:string; version?:string};
export type PlayChoices = {games:GameChoice[]; current:GameChoice|null};
export type Reply = 'accepted'|'declined'|'pending';
export type PlayInvite = {game:string; name:string; live:boolean; until:number; cancelled:boolean; answers:Record<string,Reply>};
export type Message = {play?:PlayInvite; id: string; at: number; text: string; user_id: string; catch?:CatchMoment; moment?:Achievement; hearts?:Hearts};
export type Participant = Pick<Person, 'id'|'name'|'handle'|'avatar'> & {pending: boolean};
export type History = {
  id: string; membership: string; owner: boolean; title: string | null; muted: boolean; more: boolean;
  members: Participant[]; messages: Message[]; reactions?:Record<string,Hearts>; plays?:Record<string,PlayInvite>;
};
export type Command = {action: 'direct'|'create'|'accept'|'leave'|'invite'|'remove'|'mute'|'block'|'send'|'read'|'report'|'preview_catch'|'share_catch'|'preview_moment'|'share_moment'|'heart'|'invite_game'|'answer_game'|'open_game'|'cancel_game';
  membership?:string; game?:string; version?:string; reply?:Exclude<Reply,'pending'>;
  reference?:MomentReference;
  catch_id?: string; liked?:boolean;
  thread?: string; id?: string; ids?: string[]; title?: string; nonce?: string; text?: string; message?: string; muted?: boolean};
export type ChatApi = {
  games: (signal:AbortSignal) => Promise<PlayChoices>;
  history: (thread: string, cursor?: {before?: string; after?: string; moments?:string}) => Promise<History>;
  update: (cmd: Command, demo?:Moment) => Promise<{id?:string; game?:string; code?:string; thread?: string; message?: Message; catch?:CatchMoment; moment?:Achievement}>;
};
export function notifications(chats: Thread[] = []) {
  return chats.reduce((n, row) => n + (row.pending ? 1 : row.muted ? 0 : row.unread), 0);
}

export type BannerState = {kind: 'info' | 'alert'; message: string} | null;
export type AsyncLoadState<T> = {status: 'loading'} | {status: 'ready'; data: T} | {status: 'error'};
export type RivalryLoadState<T> = AsyncLoadState<T> | {status: 'private'};
export type OverlayState<C> = {kind: 'none'} | {kind: 'details'} | {kind: 'confirm'; confirm: C};

export function classifyRivalryError(error: unknown): 'private' | 'error' {
  if (error && typeof error === 'object') {
    const record = error as {status?: unknown; statusCode?: unknown; response?: {status?: unknown}; message?: unknown};
    const code = Number(record.status ?? record.statusCode ?? record.response?.status);
    if (code === 403 || code === 404) return 'private';
    if (typeof record.message === 'string' && /\b(403|404)\b|forbidden|private/i.test(record.message)) return 'private';
  } else if (typeof error === 'string' && /\b(403|404)\b|forbidden|private/i.test(error)) {
    return 'private';
  }
  return 'error';
}

export function isFreshEpoch(currentEpoch: number, capturedEpoch: number, active: boolean): boolean {
  return active && currentEpoch === capturedEpoch;
}

export async function copyFriendLink(value: string): Promise<boolean> {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {
    // Fall back to selection copy below when clipboard API is blocked.
  }
  if (typeof document === 'undefined') return false;
  const textarea = document.createElement('textarea');
  textarea.value = value;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  textarea.style.pointerEvents = 'none';
  document.body.appendChild(textarea);
  const selection = document.getSelection();
  const previous = selection && selection.rangeCount ? selection.getRangeAt(0) : null;
  textarea.select();
  let worked = false;
  try {
    worked = document.execCommand('copy');
  } catch {
    worked = false;
  }
  textarea.remove();
  if (previous && selection) {
    selection.removeAllRanges();
    selection.addRange(previous);
  }
  return worked;
}

const en = {
  friendsChat:'Friends chat', inbox: 'Messages', message: 'Message', direct: 'Friends', groups: 'Group chats', newGroup: 'New group',
  title: 'Group name', choose: 'Invite up to 7 friends. Each person chooses whether to join.',
  create: 'Create group', invited: 'invited you', pending: 'Invited', older: 'Earlier messages',
  placeholder: 'Write a message', send: 'Send message', empty: 'Start a conversation',
  note: 'Messages stay here for 30 days.', welcome: 'Choose a friend or group to start chatting.',
  joinNote: 'You’ll see messages sent after you join.', members: 'Members', details: 'Conversation settings',
  mute: 'Mute notifications', muted: 'Muted', block: 'Block', leave: 'Leave group', end: 'Delete group',
  leaveNote:'You’ll lose access to this conversation.', removeNote:'This person will lose access to the group chat.',
  endNote: 'This removes the conversation for everyone.', blockNote: 'This ends your friendship and removes your direct messages.',
  report: 'Report message', reportNote: 'Only this message will be sent for review.', reported: 'Message reported.',
  confirm: 'Confirm', retry: 'Try again', waiting: 'Waiting for friends to join', unavailable: 'Conversation unavailable.',
  failed: 'Couldn’t send. Check the text or try again.', error: 'Couldn’t update this conversation.', you: 'You',
  ago: 'Yesterday', former: 'Former member', newMessages: 'New messages', privacy: 'Private conversation',
  emptyList: 'Add a friend to start chatting.', add: 'Invite friends', search: 'Search conversations', today: 'Today',
};
const es: typeof en = {
  friendsChat:'Chat de amigos', inbox:'Mensajes', message:'Mensaje', direct:'Amigos', groups:'Chats de grupo', newGroup:'Nuevo grupo',
  title:'Nombre del grupo', choose:'Invita hasta 7 amigos. Cada persona decide si desea unirse.',
  create:'Crear grupo', invited:'te invitó', pending:'Invitación enviada', older:'Mensajes anteriores',
  placeholder:'Escribe un mensaje', send:'Enviar mensaje', empty:'Inicia una conversación',
  note:'Los mensajes se guardan 30 días.', welcome:'Elige un amigo o un grupo para chatear.',
  joinNote:'Verás los mensajes enviados después de unirte.', members:'Miembros', details:'Ajustes de la conversación',
  mute:'Silenciar notificaciones', muted:'Silenciado', block:'Bloquear', leave:'Salir del grupo', end:'Eliminar grupo',
  leaveNote:'Perderás el acceso a esta conversación.', removeNote:'Esta persona perderá el acceso al chat del grupo.',
  endNote:'Se eliminará la conversación para todos.', blockNote:'Se eliminarán la amistad y los mensajes directos.',
  report:'Reportar mensaje', reportNote:'Solo se enviará este mensaje a revisión.', reported:'Mensaje reportado.',
  confirm:'Confirmar', retry:'Reintentar', waiting:'Esperando a tus amigos', unavailable:'Conversación no disponible.',
  failed:'No se pudo enviar. Revisa el texto o inténtalo de nuevo.', error:'No se pudo actualizar la conversación.', you:'Tú',
  ago:'Ayer', former:'Antiguo miembro', newMessages:'Mensajes nuevos', privacy:'Conversación privada',
  emptyList:'Agrega un amigo para chatear.', add:'Invitar amigos', search:'Buscar conversaciones', today:'Hoy',
};
const pt: typeof en = {
  friendsChat:'Chat de amigos', inbox:'Mensagens', message:'Mensagem', direct:'Amigos', groups:'Grupos', newGroup:'Novo grupo',
  title:'Nome do grupo', choose:'Convide até 7 amigos. Cada pessoa escolhe se quer entrar.',
  create:'Criar grupo', invited:'convidou você', pending:'Convite enviado', older:'Mensagens anteriores',
  placeholder:'Escreva uma mensagem', send:'Enviar mensagem', empty:'Inicie uma conversa',
  note:'As mensagens ficam aqui por 30 dias.', welcome:'Escolha um amigo ou grupo para conversar.',
  joinNote:'Você verá as mensagens enviadas depois de entrar.', members:'Membros', details:'Ajustes da conversa',
  mute:'Silenciar notificações', muted:'Silenciado', block:'Bloquear', leave:'Sair do grupo', end:'Excluir grupo',
  leaveNote:'Você perderá o acesso a esta conversa.', removeNote:'Esta pessoa perderá o acesso à conversa do grupo.',
  endNote:'Isso remove a conversa para todos.', blockNote:'Isso encerra a amizade e remove as mensagens diretas.',
  report:'Denunciar mensagem', reportNote:'Só esta mensagem será enviada para análise.', reported:'Mensagem denunciada.',
  confirm:'Confirmar', retry:'Tentar de novo', waiting:'Aguardando seus amigos', unavailable:'Conversa indisponível.',
  failed:'Falha ao enviar. Confira o texto ou tente de novo.', error:'Não foi possível atualizar a conversa.', you:'Você',
  ago:'Ontem', former:'Ex-membro', newMessages:'Novas mensagens', privacy:'Conversa privada',
  emptyList:'Adicione um amigo para conversar.', add:'Convidar amigos', search:'Buscar conversas', today:'Hoje',
};
export const chatCopy = (lang: string) => lang === 'es' ? es : lang === 'pt' ? pt : en;
