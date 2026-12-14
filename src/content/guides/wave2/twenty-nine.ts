import type { Wave2GuideLocaleMap, Wave2GuideSectionIds } from './schema';

export const twentyNineGuide = {
  en: {
    title: "29",
    summary: "Bid with four cards and keep trump hidden until someone asks.",
    quick: [
      "Count jacks and nines first. They carry 20 of the 28 points.",
      "Follow suit. If you have none, you can ask to see trump.",
    ],
    sections: [
      {
        id: 'starting', title: "First deal",
        blocks: [{kind: 'text', text: "Four players form two opposite pairs. Each suit runs **J, 9, A, 10, K, Q, 8, 7**. The first four score **3, 2, 1, 1**. This table awards 28 points with no last-trick bonus."}],
      },
      {
        id: 'auction', title: "Bidding",
        blocks: [{kind: 'text', text: "With four cards each, bid **16–28** or pass for the rest of the auction. Each bid must rise. Four passes redeal. The winner sets one card face down as trump, then everyone receives four more."}],
      },
      {
        id: 'trump-and-pair', title: "The trump pair",
        blocks: [{kind: 'text', text: "Once trump is revealed, win a trick as a team. On your turn in the very next trick, show the trump **K and Q** together to move the target by four. Bidders lower it and defenders raise it, within 16–28."}],
      },
      {
        id: 'playing', title: "How to play",
        blocks: [{kind: 'text', text: "Before the reveal, only the led suit can win. If you cannot follow, discard or ask for trump. The hidden card returns to the bidder and the player who asked must trump if able. The bidder can also reveal this way."}],
      },
      {
        id: 'scoring', title: "Scoring",
        blocks: [{kind: 'text', text: "Meet the target and your team gains **1**. Miss it and lose **1**. A double makes it **2** and a redouble **4**. Reach the positive goal to win or its negative to lose."}],
      },
      {
        id: 'keys', title: "Keys and controller",
        blocks: [{kind: 'text', text: "Tap a card to lift it, then tap again to play. Use the **arrow keys** to move. Press **Enter** or **Space** once to lift a card and again to play it. Hold **L** to review the last trick. On a controller, use the D-pad to reach your hand, then press **A** to lift and **A** again to play."}],
      },
      {
        id: 'settings', title: "Match settings",
        blocks: [{kind: 'text', text: "Choose a goal of **6 or 12**. With doubling enabled, defenders decide before the second deal. The bidding team can then redouble."}],
      },
      {
        id: 'solo', title: "Solo practice",
        blocks: [{kind: 'text', text: "Against NotSoBot, try bidding 18 and count which jacks are still out before asking for trump."}],
      },
      {
        id: 'rooms', title: "Playing in a room",
        blocks: [{kind: 'text', text: "Only the bidder sees the hidden card. A partner can ask for trump on the same terms as a defender."}],
      },
    ],
  },
  es: {
    title: "29",
    summary: "Puja con cuatro cartas y oculta el triunfo hasta que alguien lo pida.",
    quick: [
      "Cuenta primero las jotas y los nueves. Suman 20 de los 28 puntos.",
      "Sigue el palo. Si no tienes, puedes pedir que se revele el triunfo.",
    ],
    sections: [
      {
        id: 'starting', title: "Reparto",
        blocks: [{kind: 'text', text: "Dos parejas se sientan frente a frente. En cada palo el orden es **J, 9, A, 10, K, Q, 8, 7**. Las cuatro primeras valen **3, 2, 1, 1**. Hay 28 puntos y la última baza no da extra."}],
      },
      {
        id: 'auction', title: "La puja",
        blocks: [{kind: 'text', text: "Con cuatro cartas, puja de **16 a 28** o pasa definitivamente. Cada puja debe subir. Cuatro pases obligan a repartir de nuevo. Quien gana coloca una carta de triunfo boca abajo y todos reciben cuatro más."}],
      },
      {
        id: 'trump-and-pair', title: "La pareja de triunfo",
        blocks: [{kind: 'text', text: "Desde la baza en que se descubre el triunfo, gana una baza en pareja. En tu turno de la siguiente baza, muestra **K y Q** de triunfo para cambiar el objetivo en cuatro. Quien pujó lo baja y la defensa lo sube, entre 16 y 28."}],
      },
      {
        id: 'playing', title: "Cómo jugar",
        blocks: [{kind: 'text', text: "Antes de descubrir el triunfo solo gana el palo de salida. Si no puedes asistir, descarta o pide triunfo. La carta oculta vuelve a quien pujó y quien pidió debe jugar triunfo si puede. Quien pujó también puede descubrirlo así."}],
      },
      {
        id: 'scoring', title: "Puntuación",
        blocks: [{kind: 'text', text: "Cumplir el contrato suma **1** y fallarlo resta **1**. Doblar lo lleva a **2** y redoblar a **4**. Alcanzar la meta en positivo da la victoria y en negativo la derrota."}],
      },
      {
        id: 'keys', title: "Teclado y mando",
        blocks: [{kind: 'text', text: "Toca una carta para levantarla y otra vez para jugarla. Muévete con las **flechas**. Pulsa **Intro** o **Espacio** una vez para levantar la carta y otra para jugarla. Mantén pulsada la **L** para ver la última baza. Con mando, usa la cruceta para llegar a tu mano y pulsa **A** para levantar la carta y **A** de nuevo para jugarla."}],
      },
      {
        id: 'settings', title: "Ajustes de partida",
        blocks: [{kind: 'text', text: "Elige **6 o 12**. Si se permite doblar, la defensa decide antes del segundo reparto. Luego puede redoblar la pareja que pujó."}],
      },
      {
        id: 'solo', title: "Práctica en solitario",
        blocks: [{kind: 'text', text: "Contra NotSoBot, prueba a pujar 18 y cuenta las jotas que faltan antes de pedir triunfo."}],
      },
      {
        id: 'rooms', title: "Jugar en sala",
        blocks: [{kind: 'text', text: "Solo quien gana la puja ve la carta oculta. Su pareja puede pedir triunfo igual que la defensa."}],
      },
    ],
  },
  pt: {
    title: "29",
    summary: "Dê um lance com quatro cartas e esconda o trunfo até alguém pedir.",
    quick: [
      "Conte primeiro os valetes e noves. Eles valem 20 dos 28 pontos.",
      "Siga o naipe. Se não tiver, pode pedir para ver o trunfo.",
    ],
    sections: [
      {
        id: 'starting', title: "Distribuição",
        blocks: [{kind: 'text', text: "Duas duplas sentam frente a frente. Cada naipe segue **J, 9, A, 10, K, Q, 8, 7**. As quatro primeiras valem **3, 2, 1, 1**. São 28 pontos, sem bônus na última vaza."}],
      },
      {
        id: 'auction', title: "Leilão",
        blocks: [{kind: 'text', text: "Com quatro cartas, dê um lance de **16 a 28** ou passe em definitivo. Cada lance deve subir. Quatro passes dão nova distribuição. Quem vence separa uma carta de trunfo virada para baixo e todos recebem mais quatro."}],
      },
      {
        id: 'trump-and-pair', title: "O par de trunfo",
        blocks: [{kind: 'text', text: "A partir da vaza em que o trunfo for revelado, ganhe uma vaza com sua dupla. Na sua vez na vaza seguinte, mostre **K e Q** de trunfo para mudar a meta em quatro. Quem fez o lance reduz a meta e a defesa aumenta, entre 16 e 28."}],
      },
      {
        id: 'playing', title: "Como jogar",
        blocks: [{kind: 'text', text: "Antes da revelação só ganha o naipe de saída. Se não puder seguir, descarte ou peça o trunfo. A carta volta para quem deu o lance e quem pediu deve cortar se puder. Quem deu o lance também pode revelar assim."}],
      },
      {
        id: 'scoring', title: "Pontuação",
        blocks: [{kind: 'text', text: "Cumprir a meta soma **1** e falhar tira **1**. Dobrar muda para **2** e redobrar para **4**. Chegue à meta positiva para vencer ou à negativa para perder."}],
      },
      {
        id: 'keys', title: "Teclado e controle",
        blocks: [{kind: 'text', text: "Toque numa carta para levantá-la e de novo para jogar. Use as **setas** para navegar. Pressione **Enter** ou **Espaço** uma vez para levantar a carta e outra para jogá-la. Segure **L** para rever a última vaza. No controle, use o direcional para chegar à mão e aperte **A** para levantar a carta e **A** de novo para jogá-la."}],
      },
      {
        id: 'settings', title: "Configurações da partida",
        blocks: [{kind: 'text', text: "Escolha **6 ou 12**. Se for permitido dobrar, a defesa decide antes da segunda distribuição. Depois a dupla que fez o lance pode redobrar."}],
      },
      {
        id: 'solo', title: "Treino solo",
        blocks: [{kind: 'text', text: "Contra o NotSoBot, tente um lance de 18 e conte os valetes que faltam antes de pedir o trunfo."}],
      },
      {
        id: 'rooms', title: "Jogo em sala",
        blocks: [{kind: 'text', text: "Só quem ganha o leilão vê a carta oculta. A dupla pode pedir trunfo nas mesmas condições da defesa."}],
      },
    ],
  },
} satisfies Wave2GuideLocaleMap<Wave2GuideSectionIds['twenty-nine']>;
