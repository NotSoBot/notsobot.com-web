import type { Wave2GuideLocaleMap, Wave2GuideSectionIds } from './schema';

export const skatGuide = {
  en: {
    title: "Skat",
    summary: "Bid for the right to play alone against two defenders.",
    quick: [
      "A suit or Grand game needs 61 card points. In Null, avoid every trick.",
      "Your bid sets the minimum value of the game you declare.",
    ],
    sections: [
      {
        id: 'starting', title: "First deal",
        blocks: [{kind: 'text', text: "Three players get ten cards each from a 32-card deck. Two cards stay face down as the **skat**. The player left of the dealer is forehand and leads the first trick."}],
      },
      {
        id: 'auction', title: "Bidding",
        blocks: [{kind: 'text', text: "Middlehand offers a value from **18** up. Forehand holds or passes. Rearhand then bids against the survivor. If both challengers pass without bidding, forehand may play at 18 or pass for a fresh deal."}],
      },
      {
        id: 'games-and-skat', title: "Choosing a game",
        blocks: [{kind: 'text', text: "Pick up the skat and bury two cards, or choose **Hand** to leave it untouched. In a suit game the four jacks lead trump in **♣ ♠ ♥ ♦** order, then come A, 10, K, Q, 9, 8, 7 of that suit. In **Grand** only jacks are trump."}],
      },
      {
        id: 'playing', title: "How to play",
        blocks: [{kind: 'text', text: "Follow suit if possible. A trump jack belongs to trumps regardless of its printed suit. With no matching suit, play any card. In **Null** there is no trump, the order is A K Q J 10 9 8 7, and one trick loses the game for the declarer."}],
      },
      {
        id: 'scoring', title: "Scoring",
        blocks: [{kind: 'text', text: "Count the skat for the declarer. Aces score 11, tens 10, kings 4, queens 3 and jacks 2. In suit or Grand, **61** wins, **90** makes Schneider and every trick makes Schwarz. Win to add the game value. A loss or overbid costs twice the value."}],
      },
      {
        id: 'keys', title: "Keys and controller",
        blocks: [{kind: 'text', text: "Tap a card to lift it, then tap again to play. Use the **arrow keys** to move. Press **Enter** or **Space** once to lift a card and again to play it. Hold **L** to review the last trick. On a controller, use the D-pad to reach your hand, then press **A** to lift and **A** again to play."}],
      },
      {
        id: 'settings', title: "Match settings",
        blocks: [{kind: 'text', text: "Play **9, 18 or 36** deals. Kontra doubles the stakes and Re quadruples them. Seeger adds 50 for a win, takes another 50 for a loss and gives each successful defender 40."}],
      },
      {
        id: 'solo', title: "Solo practice",
        blocks: [{kind: 'text', text: "Check your bid against the base value. Diamonds, hearts, spades, clubs and Grand use **9, 10, 11, 12 and 24**. Multiply by one plus the unbroken run of top trumps you hold or lack. Hand and bonuses can raise it."}],
      },
      {
        id: 'rooms', title: "Playing in a room",
        blocks: [{kind: 'text', text: "The two defenders work together for this deal. Scores stay individual across the match. Highest total wins."}],
      },
    ],
  },
  es: {
    title: "Skat",
    summary: "Puja para jugar en solitario contra dos defensores.",
    quick: [
      "En palo o Grand necesitas 61 puntos de cartas. En Null evita todas las bazas.",
      "Tu puja fija el valor mínimo del juego que declares.",
    ],
    sections: [
      {
        id: 'starting', title: "Reparto",
        blocks: [{kind: 'text', text: "Tres personas reciben diez cartas cada una de una baraja de 32. Dos quedan boca abajo en el **skat**. Quien está a la izquierda de quien reparte es mano y abre la primera baza."}],
      },
      {
        id: 'auction', title: "La puja",
        blocks: [{kind: 'text', text: "La segunda posición ofrece un valor desde **18**. La mano iguala o pasa. La tercera posición puja contra quien quede. Si ambos rivales pasan sin pujar, la mano puede jugar a 18 o pasar para otro reparto."}],
      },
      {
        id: 'games-and-skat', title: "Elegir juego",
        blocks: [{kind: 'text', text: "Recoge el skat y descarta dos cartas o juega **de mano** sin verlo. En juego a palo, mandan las cuatro jotas en orden **♣ ♠ ♥ ♦** y luego A, 10, K, Q, 9, 8, 7 del triunfo. En **Grand** solo triunfan las jotas."}],
      },
      {
        id: 'playing', title: "Cómo jugar",
        blocks: [{kind: 'text', text: "Asiste al palo si puedes. Una jota de triunfo cuenta como triunfo sea cual sea su símbolo. Sin ese palo puedes jugar cualquier carta. En **Null** no hay triunfo, el orden es A K Q J 10 9 8 7 y una sola baza hace perder a quien declara."}],
      },
      {
        id: 'scoring', title: "Puntuación",
        blocks: [{kind: 'text', text: "El skat cuenta para quien declara. Ases 11, dieces 10, reyes 4, reinas 3 y jotas 2. A palo o Grand, **61** gana, **90** da Schneider y todas las bazas dan Schwarz. Ganar suma el valor del juego. Perder o pujar de más cuesta el doble."}],
      },
      {
        id: 'keys', title: "Teclado y mando",
        blocks: [{kind: 'text', text: "Toca una carta para levantarla y otra vez para jugarla. Muévete con las **flechas**. Pulsa **Intro** o **Espacio** una vez para levantar la carta y otra para jugarla. Mantén pulsada la **L** para ver la última baza. Con mando, usa la cruceta para llegar a tu mano y pulsa **A** para levantar la carta y **A** de nuevo para jugarla."}],
      },
      {
        id: 'settings', title: "Ajustes de partida",
        blocks: [{kind: 'text', text: "Juega **9, 18 o 36** manos. Kontra dobla el valor y Re lo cuadruplica. Seeger añade 50 por ganar, resta 50 extra por perder y da 40 a cada defensor que gana."}],
      },
      {
        id: 'solo', title: "Práctica en solitario",
        blocks: [{kind: 'text', text: "Comprueba la puja con la base. Diamantes, corazones, picas, tréboles y Grand valen **9, 10, 11, 12 y 24**. Multiplica por uno más la serie consecutiva de triunfos mayores que tienes o te faltan. Jugar de mano y los extras suben el valor."}],
      },
      {
        id: 'rooms', title: "Jugar en sala",
        blocks: [{kind: 'text', text: "Los dos defensores colaboran en esta mano. Cada uno lleva su puntuación durante la partida. Gana el mayor total."}],
      },
    ],
  },
  pt: {
    title: "Skat",
    summary: "Dispute o direito de jogar sozinho contra dois defensores.",
    quick: [
      "Em naipe ou Grand você precisa de 61 pontos em cartas. Em Null evite todas as vazas.",
      "Seu lance fixa o valor mínimo do jogo que declarar.",
    ],
    sections: [
      {
        id: 'starting', title: "Distribuição",
        blocks: [{kind: 'text', text: "Três pessoas recebem dez cartas cada de um baralho de 32. Duas ficam viradas para baixo no **skat**. Quem fica à esquerda de quem deu sai na primeira vaza."}],
      },
      {
        id: 'auction', title: "Leilão",
        blocks: [{kind: 'text', text: "O segundo jogador oferece um valor a partir de **18**. O primeiro aceita ou passa. O terceiro disputa com quem sobrou. Se os dois desafiantes passarem sem dar lance, o primeiro pode jogar por 18 ou pedir nova distribuição ao passar."}],
      },
      {
        id: 'games-and-skat', title: "Escolha do jogo",
        blocks: [{kind: 'text', text: "Pegue o skat e descarte duas cartas ou jogue **de mão** sem olhar. No jogo de naipe, os quatro valetes são os trunfos mais altos na ordem **♣ ♠ ♥ ♦**, seguidos por A, 10, K, Q, 9, 8, 7 do naipe escolhido. No **Grand** só os valetes são trunfos."}],
      },
      {
        id: 'playing', title: "Como jogar",
        blocks: [{kind: 'text', text: "Siga o naipe se puder. Um valete de trunfo pertence aos trunfos independentemente do símbolo. Sem o naipe, jogue qualquer carta. Em **Null** não há trunfo, a ordem é A K Q J 10 9 8 7 e uma só vaza derrota o declarante."}],
      },
      {
        id: 'scoring', title: "Pontuação",
        blocks: [{kind: 'text', text: "O skat conta para o declarante. Ases valem 11, dez 10, reis 4, damas 3 e valetes 2. Em naipe ou Grand, **61** vence, **90** dá Schneider e todas as vazas dão Schwarz. Vencer soma o valor do jogo. Perder ou pedir além do valor custa o dobro."}],
      },
      {
        id: 'keys', title: "Teclado e controle",
        blocks: [{kind: 'text', text: "Toque numa carta para levantá-la e de novo para jogar. Use as **setas** para navegar. Pressione **Enter** ou **Espaço** uma vez para levantar a carta e outra para jogá-la. Segure **L** para rever a última vaza. No controle, use o direcional para chegar à mão e aperte **A** para levantar a carta e **A** de novo para jogá-la."}],
      },
      {
        id: 'settings', title: "Configurações da partida",
        blocks: [{kind: 'text', text: "Jogue **9, 18 ou 36** mãos. Kontra dobra o valor e Re quadruplica. Seeger acrescenta 50 por vitória, desconta mais 50 por derrota e dá 40 a cada defensor vencedor."}],
      },
      {
        id: 'solo', title: "Treino solo",
        blocks: [{kind: 'text', text: "Confira o lance pela base. Ouros, copas, espadas, paus e Grand valem **9, 10, 11, 12 e 24**. Multiplique por um mais a sequência de trunfos mais altos que você tem ou que faltam. Jogar de mão e os bônus podem aumentar o valor."}],
      },
      {
        id: 'rooms', title: "Jogo em sala",
        blocks: [{kind: 'text', text: "Os defensores cooperam nesta mão. O placar da partida é individual. Vence a maior soma."}],
      },
    ],
  },
} satisfies Wave2GuideLocaleMap<Wave2GuideSectionIds['skat']>;
