import type { Wave2GuideLocaleMap, Wave2GuideSectionIds } from './schema';

export const suecaGuide = {
  en: {
    title: "Sueca",
    summary: "Win points with your partner and take all ten tricks for a bandeira.",
    quick: [
      "Follow the first suit if you can. Otherwise play any card.",
      "An ace beats a seven. The seven beats the king.",
    ],
    sections: [
      {
        id: 'starting', title: "First deal",
        blocks: [{kind: 'text', text: "Deal all **40 cards**, ten per player. The dealer shows their last card to set trump and keeps it. The player to the dealer’s left leads."}],
      },
      {
        id: 'playing', title: "How to play",
        blocks: [{kind: 'text', text: "Highest trump wins, otherwise highest in the led suit. The winner leads next. If you have no card in the led suit, you may give a valuable card to a winning partner instead of cutting."}],
      },
      {
        id: 'card-values', title: "Rank and value",
        blocks: [{kind: 'text', text: "**A 11**, **7 10**, **K 4**, **J 3**, **Q 2**. The other cards rank 6, 5, 4, 3, 2 and carry no points. A jack beats a queen."}],
      },
      {
        id: 'scoring', title: "Scoring",
        blocks: [{kind: 'text', text: "**61–90** earns one mark, **91–120** earns two. Winning every trick earns four. Even if you collect 120 points, losing one empty trick leaves you at two marks. Each 60–60 tie adds a mark for the next winner."}],
      },
      {
        id: 'keys', title: "Keys and controller",
        blocks: [{kind: 'text', text: "Tap a card to lift it, then tap again to play. Use the **arrow keys** to move. Press **Enter** or **Space** once to lift a card and again to play it. Hold **L** to review the last trick. On a controller, use the D-pad to reach your hand, then press **A** to lift and **A** again to play."}],
      },
      {
        id: 'settings', title: "Match settings",
        blocks: [{kind: 'text', text: "Race to **4 or 8 marks**. Choose a turn clock before dealing."}],
      },
      {
        id: 'solo', title: "Solo practice",
        blocks: [{kind: 'text', text: "Track which suits the bots run out of. A discard tells you which suit that player can cut next time."}],
      },
      {
        id: 'rooms', title: "Playing in a room",
        blocks: [{kind: 'text', text: "Four seats, two pairs. Your partner sits opposite you. Play runs clockwise at this table."}],
      },
    ],
  },
  es: {
    title: "Sueca",
    summary: "Suma puntos en pareja y gana las diez bazas para conseguir una bandeira.",
    quick: [
      "Sigue el palo de salida si puedes. Si no, juega cualquier carta.",
      "El as supera al siete y el siete al rey.",
    ],
    sections: [
      {
        id: 'starting', title: "Reparto",
        blocks: [{kind: 'text', text: "Se reparten las **40 cartas**, diez por persona. Quien reparte enseña su última carta para marcar el triunfo y se la queda. Sale la persona de su izquierda."}],
      },
      {
        id: 'playing', title: "Cómo jugar",
        blocks: [{kind: 'text', text: "Gana el triunfo más alto o, si no hay, la mayor del palo de salida. Quien gana sale después. Si no tienes ese palo y tu pareja va ganando, puedes darle una carta valiosa en vez de fallar."}],
      },
      {
        id: 'card-values', title: "Orden y valor",
        blocks: [{kind: 'text', text: "**As 11**, **7 10**, **K 4**, **J 3**, **Q 2**. Las demás van en orden 6, 5, 4, 3, 2 y no puntúan. La jota supera a la reina."}],
      },
      {
        id: 'scoring', title: "Puntuación",
        blocks: [{kind: 'text', text: "**61–90** da una marca y **91–120** da dos. Ganar todas las bazas da cuatro. Con 120 puntos y una baza en blanco perdida, solo sumas dos. Cada empate a 60 añade una marca al siguiente ganador."}],
      },
      {
        id: 'keys', title: "Teclado y mando",
        blocks: [{kind: 'text', text: "Toca una carta para levantarla y otra vez para jugarla. Muévete con las **flechas**. Pulsa **Intro** o **Espacio** una vez para levantar la carta y otra para jugarla. Mantén pulsada la **L** para ver la última baza. Con mando, usa la cruceta para llegar a tu mano y pulsa **A** para levantar la carta y **A** de nuevo para jugarla."}],
      },
      {
        id: 'settings', title: "Ajustes de partida",
        blocks: [{kind: 'text', text: "Gana quien llegue a **4 u 8 marcas**. Elige el tiempo por turno antes del reparto."}],
      },
      {
        id: 'solo', title: "Práctica en solitario",
        blocks: [{kind: 'text', text: "Fíjate en los palos que les faltan a los bots. Un descarte te indica qué palo podrán cortar la próxima vez."}],
      },
      {
        id: 'rooms', title: "Jugar en sala",
        blocks: [{kind: 'text', text: "Cuatro plazas y dos parejas. Tu pareja se sienta enfrente. En esta mesa se juega en sentido horario."}],
      },
    ],
  },
  pt: {
    title: "Sueca",
    summary: "Some pontos com sua dupla e faça as dez vazas para ganhar uma bandeira.",
    quick: [
      "Siga o naipe de saída se puder. Caso contrário, jogue qualquer carta.",
      "O ás ganha do sete e o sete ganha do rei.",
    ],
    sections: [
      {
        id: 'starting', title: "Distribuição",
        blocks: [{kind: 'text', text: "Distribuam as **40 cartas**, dez por pessoa. Quem dá mostra a última carta para definir o trunfo e fica com ela. Começa quem está à esquerda de quem deu."}],
      },
      {
        id: 'playing', title: "Como jogar",
        blocks: [{kind: 'text', text: "Ganha o maior trunfo ou, se ninguém cortar, a maior carta do naipe de saída. Quem ganha puxa a próxima. Se faltar o naipe e sua dupla estiver ganhando, você pode entregar pontos sem cortar."}],
      },
      {
        id: 'card-values', title: "Ordem e valor",
        blocks: [{kind: 'text', text: "**Ás 11**, **7 10**, **rei 4**, **valete 3**, **dama 2**. As demais seguem a ordem 6, 5, 4, 3, 2 e não valem pontos. O valete ganha da dama."}],
      },
      {
        id: 'scoring', title: "Pontuação",
        blocks: [{kind: 'text', text: "**61–90** vale uma risca e **91–120** vale duas. Ganhar todas as vazas vale quatro. Mesmo com 120 pontos, perder uma vaza em branco deixa a dupla com duas riscas. Cada empate em 60 acrescenta uma risca para quem ganhar a próxima."}],
      },
      {
        id: 'keys', title: "Teclado e controle",
        blocks: [{kind: 'text', text: "Toque numa carta para levantá-la e de novo para jogar. Use as **setas** para navegar. Pressione **Enter** ou **Espaço** uma vez para levantar a carta e outra para jogá-la. Segure **L** para rever a última vaza. No controle, use o direcional para chegar à mão e aperte **A** para levantar a carta e **A** de novo para jogá-la."}],
      },
      {
        id: 'settings', title: "Configurações da partida",
        blocks: [{kind: 'text', text: "Vence quem chegar a **4 ou 8 riscas**. Escolha o tempo por turno antes de dar as cartas."}],
      },
      {
        id: 'solo', title: "Treino solo",
        blocks: [{kind: 'text', text: "Observe os naipes que faltam aos bots. Um descarte mostra qual naipe essa pessoa poderá cortar na próxima vez."}],
      },
      {
        id: 'rooms', title: "Jogo em sala",
        blocks: [{kind: 'text', text: "Quatro lugares e duas duplas. Sua dupla fica à sua frente. Nesta mesa, o jogo segue no sentido horário."}],
      },
    ],
  },
} satisfies Wave2GuideLocaleMap<Wave2GuideSectionIds['sueca']>;
