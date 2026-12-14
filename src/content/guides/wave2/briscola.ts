import type { Wave2GuideLocaleMap, Wave2GuideSectionIds } from './schema';

export const briscolaGuide = {
  en: {
    title: "Briscola",
    summary: "Capture valuable cards with a three-card hand and a visible trump.",
    quick: [
      "Play any card. Keep a trump for a trick worth winning.",
      "Win the trick to draw first and lead the next one.",
    ],
    sections: [
      {
        id: 'starting', title: "First deal",
        blocks: [{kind: 'text', text: "Take **three cards**. The card turned under the stock sets trump and is drawn last. With three players, the two of coins is set aside."}],
      },
      {
        id: 'playing', title: "How to play",
        blocks: [{kind: 'text', text: "Everyone plays one card. The highest trump wins, or the highest card in the first suit if no one trumps. You can discard even when you have that suit. Draw in order from the winner until the stock runs out."}],
      },
      {
        id: 'card-values', title: "Rank and value",
        blocks: [{kind: 'text', text: "**Ace 11**, **three 10**, king 4, knight 3, jack of the Spanish deck 2. The remaining cards rank 7, 6, 5, 4, 2 and score zero. With seven high, the seven takes the three’s place and the three drops below the four."}],
      },
      {
        id: 'scoring', title: "Scoring",
        blocks: [{kind: 'text', text: "There are **120 points**. With two sides, 61 wins and 60 each is a draw. With three players, the highest total wins."}],
      },
      {
        id: 'keys', title: "Keys and controller",
        blocks: [{kind: 'text', text: "Tap a card to lift it, then tap again to play. Use the **arrow keys** to move. Press **Enter** or **Space** once to lift a card and again to play it. Hold **L** to review the last trick. On a controller, use the D-pad to reach your hand, then press **A** to lift and **A** again to play."}],
      },
      {
        id: 'settings', title: "Match settings",
        blocks: [{kind: 'text', text: "Play one hand or win two or three. With swapping on, after winning a trick you may trade the trump seven for a higher exposed trump on your turn. Use the two for a seven or lower. The stock must still contain cards."}],
      },
      {
        id: 'solo', title: "Solo practice",
        blocks: [{kind: 'text', text: "Against NotSoBot, count the aces and high threes or sevens that have already fallen."}],
      },
      {
        id: 'rooms', title: "Playing in a room",
        blocks: [{kind: 'text', text: "**2 or 3** play individually. With **4**, opposite players pool their captures."}],
      },
    ],
  },
  es: {
    title: "Brisca",
    summary: "Gana cartas de valor con tres cartas en la mano y un triunfo a la vista.",
    quick: [
      "Puedes jugar cualquier carta. Guarda un triunfo para una baza valiosa.",
      "Quien gana la baza roba primero y sale en la siguiente.",
    ],
    sections: [
      {
        id: 'starting', title: "Reparto",
        blocks: [{kind: 'text', text: "Recibe **tres cartas**. La carta descubierta bajo el mazo marca el triunfo y se roba al final. Con tres personas se aparta el dos de oros."}],
      },
      {
        id: 'playing', title: "Cómo jugar",
        blocks: [{kind: 'text', text: "Cada persona juega una carta. Gana el triunfo más alto o, si no hay, la mayor del palo de salida. Puedes descartarte aunque tengas ese palo. Se roba por orden desde quien ganó hasta agotar el mazo."}],
      },
      {
        id: 'card-values', title: "Orden y valor",
        blocks: [{kind: 'text', text: "**As 11**, **tres 10**, rey 4, caballo 3 y sota 2. El resto va en orden 7, 6, 5, 4, 2 y vale cero. Con siete alto, el siete sustituye al tres, que pasa por debajo del cuatro."}],
      },
      {
        id: 'scoring', title: "Puntuación",
        blocks: [{kind: 'text', text: "Hay **120 puntos**. Entre dos bandos se gana con 61 y se empata a 60. Con tres personas gana la mayor puntuación."}],
      },
      {
        id: 'keys', title: "Teclado y mando",
        blocks: [{kind: 'text', text: "Toca una carta para levantarla y otra vez para jugarla. Muévete con las **flechas**. Pulsa **Intro** o **Espacio** una vez para levantar la carta y otra para jugarla. Mantén pulsada la **L** para ver la última baza. Con mando, usa la cruceta para llegar a tu mano y pulsa **A** para levantar la carta y **A** de nuevo para jugarla."}],
      },
      {
        id: 'settings', title: "Ajustes de partida",
        blocks: [{kind: 'text', text: "Juega una mano o gana dos o tres. Con el cambio activo, tras ganar una baza puedes cambiar en tu turno el siete de triunfo por un triunfo descubierto superior. Usa el dos para un siete o inferior. Deben quedar cartas en el mazo."}],
      },
      {
        id: 'solo', title: "Práctica en solitario",
        blocks: [{kind: 'text', text: "Contra NotSoBot, cuenta los ases y los tres o sietes altos que ya han salido."}],
      },
      {
        id: 'rooms', title: "Jugar en sala",
        blocks: [{kind: 'text', text: "Con **2 o 3** se juega individualmente. Con **4**, las parejas se sientan enfrente y suman sus bazas."}],
      },
    ],
  },
  pt: {
    title: "Bisca",
    summary: "Capture cartas valiosas com três cartas na mão e um trunfo à vista.",
    quick: [
      "Jogue qualquer carta. Guarde um trunfo para uma vaza que valha a pena.",
      "Quem ganha a vaza compra primeiro e puxa a próxima.",
    ],
    sections: [
      {
        id: 'starting', title: "Distribuição",
        blocks: [{kind: 'text', text: "Receba **três cartas**. A carta virada sob o monte define o trunfo e é comprada por último. Com três pessoas, o dois de ouros fica de fora."}],
      },
      {
        id: 'playing', title: "Como jogar",
        blocks: [{kind: 'text', text: "Cada pessoa joga uma carta. Ganha o maior trunfo ou, se ninguém cortar, a maior carta do naipe de saída. Pode descartar mesmo tendo esse naipe. Comprem em ordem a partir de quem ganhou até acabar o monte."}],
      },
      {
        id: 'card-values', title: "Ordem e valor",
        blocks: [{kind: 'text', text: "**Ás 11**, **três 10**, rei 4, valete 3 e dama 2. As demais seguem a ordem 7, 6, 5, 4, 2 e valem zero. Com o sete alto, a manilha é o sete e o três fica abaixo do quatro."}],
      },
      {
        id: 'scoring', title: "Pontuação",
        blocks: [{kind: 'text', text: "São **120 pontos**. Entre dois lados, 61 vence e 60 para cada um empata. Com três pessoas, vale o maior total."}],
      },
      {
        id: 'keys', title: "Teclado e controle",
        blocks: [{kind: 'text', text: "Toque numa carta para levantá-la e de novo para jogar. Use as **setas** para navegar. Pressione **Enter** ou **Espaço** uma vez para levantar a carta e outra para jogá-la. Segure **L** para rever a última vaza. No controle, use o direcional para chegar à mão e aperte **A** para levantar a carta e **A** de novo para jogá-la."}],
      },
      {
        id: 'settings', title: "Configurações da partida",
        blocks: [{kind: 'text', text: "Jogue uma mão ou vença duas ou três. Com a troca ativa, depois de ganhar uma vaza você pode trocar na sua vez o sete de trunfo por um trunfo exposto mais alto. Use o dois para um sete ou menor. Ainda deve haver cartas no monte."}],
      },
      {
        id: 'solo', title: "Treino solo",
        blocks: [{kind: 'text', text: "Contra o NotSoBot, conte os ases e os três ou setes altos que já saíram."}],
      },
      {
        id: 'rooms', title: "Jogo em sala",
        blocks: [{kind: 'text', text: "Com **2 ou 3**, cada um joga por si. Com **4**, quem senta em frente é da mesma dupla e soma as vazas."}],
      },
    ],
  },
} satisfies Wave2GuideLocaleMap<Wave2GuideSectionIds['briscola']>;
