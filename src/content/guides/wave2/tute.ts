import type { Wave2GuideLocaleMap, Wave2GuideSectionIds } from './schema';

export const tuteGuide = {
  en: {
    title: "Tute",
    summary: "Take tricks, sing a king and knight, and save a winner for the last ten points.",
    quick: [
      "Follow suit and beat the highest card of that suit if possible.",
      "After winning a trick, check for a call before leading.",
    ],
    sections: [
      {
        id: 'starting', title: "First deal",
        blocks: [{kind: 'text', text: "Four players get **ten cards** each. The last one dealt shows trump. The player left of the dealer leads. Opposite seats play together."}],
      },
      {
        id: 'playing', title: "How to play",
        blocks: [{kind: 'text', text: "Follow and beat the best of the led suit if able, even over your partner. If void, play trump and overtrump if possible. Without either suit, discard. Highest trump wins, otherwise highest in the led suit."}],
      },
      {
        id: 'cantes', title: "Cantes and tute",
        blocks: [{kind: 'text', text: "Before leading after a win, show king and knight of one suit for **20**, or **40** in trumps. Sing the forty first. One call per win, each suit once. Four kings or four knights let you call **tute** to win the hand immediately."}],
      },
      {
        id: 'scoring', title: "Scoring",
        blocks: [{kind: 'text', text: "In descending order, ace scores 11, three 10, king 4, knight 3 and jack 2. Then come 7, 6, 5, 4 and 2 at zero. The last trick adds **10** and breaks a tie in the final total."}],
      },
      {
        id: 'keys', title: "Keys and controller",
        blocks: [{kind: 'text', text: "Tap a card to lift it, then tap again to play. Use the **arrow keys** to move. Press **Enter** or **Space** once to lift a card and again to play it. Hold **L** to review the last trick. On a controller, use the D-pad to reach your hand, then press **A** to lift and **A** again to play."}],
      },
      {
        id: 'settings', title: "Match settings",
        blocks: [{kind: 'text', text: "First to win **3 or 5 hands** wins the match."}],
      },
      {
        id: 'solo', title: "Solo practice",
        blocks: [{kind: 'text', text: "Practice keeping a king and knight together until you take the lead."}],
      },
      {
        id: 'rooms', title: "Playing in a room",
        blocks: [{kind: 'text', text: "Both teams see the cards you show when you sing. Count those cards when planning the next lead."}],
      },
    ],
  },
  es: {
    title: "Tute",
    summary: "Gana bazas, canta con rey y caballo y reserva una carta para las diez de últimas.",
    quick: [
      "Asiste al palo y supera su carta más alta si puedes.",
      "Tras ganar una baza, mira si puedes cantar antes de salir.",
    ],
    sections: [
      {
        id: 'starting', title: "Reparto",
        blocks: [{kind: 'text', text: "Cuatro personas reciben **diez cartas** cada una. La última marca el triunfo. Sale quien está a la izquierda de quien reparte. Las parejas se sientan enfrente."}],
      },
      {
        id: 'playing', title: "Cómo jugar",
        blocks: [{kind: 'text', text: "Asiste y monta si puedes, aunque gane tu pareja. Si no tienes el palo, falla y supera el triunfo más alto si puedes. Sin palo ni triunfo, descarta. Gana el triunfo más alto o la mayor del palo de salida."}],
      },
      {
        id: 'cantes', title: "Cantes y tute",
        blocks: [{kind: 'text', text: "Antes de salir tras ganar, muestra rey y caballo de un palo para cantar **20**, o **40** en triunfo. Las cuarenta van primero. Un cante por baza ganada y una vez por palo. Con cuatro reyes o cuatro caballos puedes cantar **tute** y ganar la mano al instante."}],
      },
      {
        id: 'scoring', title: "Puntuación",
        blocks: [{kind: 'text', text: "De mayor a menor, el as vale 11, el tres 10, el rey 4, el caballo 3 y la sota 2. Siguen 7, 6, 5, 4 y 2 sin valor. La última baza suma **10** y decide el empate en el total."}],
      },
      {
        id: 'keys', title: "Teclado y mando",
        blocks: [{kind: 'text', text: "Toca una carta para levantarla y otra vez para jugarla. Muévete con las **flechas**. Pulsa **Intro** o **Espacio** una vez para levantar la carta y otra para jugarla. Mantén pulsada la **L** para ver la última baza. Con mando, usa la cruceta para llegar a tu mano y pulsa **A** para levantar la carta y **A** de nuevo para jugarla."}],
      },
      {
        id: 'settings', title: "Ajustes de partida",
        blocks: [{kind: 'text', text: "Gana la pareja que consiga **3 o 5 manos** primero."}],
      },
      {
        id: 'solo', title: "Práctica en solitario",
        blocks: [{kind: 'text', text: "Practica cómo conservar rey y caballo hasta ganar la salida."}],
      },
      {
        id: 'rooms', title: "Jugar en sala",
        blocks: [{kind: 'text', text: "Ambas parejas ven las cartas de cada cante. Tenlas en cuenta al planear la salida."}],
      },
    ],
  },
  pt: {
    title: "Tute",
    summary: "Leve vazas, cante com rei e cavalo e reserve uma carta para os dez pontos finais.",
    quick: [
      "Siga o naipe e supere a carta mais alta desse naipe se puder.",
      "Ao ganhar uma vaza, veja se pode cantar antes de sair.",
    ],
    sections: [
      {
        id: 'starting', title: "Distribuição",
        blocks: [{kind: 'text', text: "Quatro pessoas recebem **dez cartas** cada uma. A última define o trunfo. Começa quem está à esquerda de quem deu. As duplas sentam frente a frente."}],
      },
      {
        id: 'playing', title: "Como jogar",
        blocks: [{kind: 'text', text: "Siga o naipe e supere a maior desse naipe se puder, mesmo que seja da sua dupla. Sem o naipe, corte e supere o maior trunfo se possível. Sem os dois, descarte. Ganha o maior trunfo ou a maior do naipe de saída."}],
      },
      {
        id: 'cantes', title: "Cantos e tute",
        blocks: [{kind: 'text', text: "Antes de sair após vencer, mostre rei e cavalo do mesmo naipe para cantar **20**, ou **40** em trunfos. Cante os quarenta primeiro. Um canto por vaza ganha e uma vez por naipe. Quatro reis ou quatro cavalos permitem cantar **tute** e vencer a mão na hora."}],
      },
      {
        id: 'scoring', title: "Pontuação",
        blocks: [{kind: 'text', text: "Em ordem decrescente, o ás vale 11, o três 10, o rei 4, o cavalo 3 e a sota 2. Depois vêm 7, 6, 5, 4 e 2 sem pontos. A última vaza soma **10** e desempata o total."}],
      },
      {
        id: 'keys', title: "Teclado e controle",
        blocks: [{kind: 'text', text: "Toque numa carta para levantá-la e de novo para jogar. Use as **setas** para navegar. Pressione **Enter** ou **Espaço** uma vez para levantar a carta e outra para jogá-la. Segure **L** para rever a última vaza. No controle, use o direcional para chegar à mão e aperte **A** para levantar a carta e **A** de novo para jogá-la."}],
      },
      {
        id: 'settings', title: "Configurações da partida",
        blocks: [{kind: 'text', text: "Vence a dupla que ganhar **3 ou 5 mãos** primeiro."}],
      },
      {
        id: 'solo', title: "Treino solo",
        blocks: [{kind: 'text', text: "Treine guardar o rei e o cavalo até ganhar a saída."}],
      },
      {
        id: 'rooms', title: "Jogo em sala",
        blocks: [{kind: 'text', text: "As duas duplas veem as cartas de cada canto. Leve isso em conta ao escolher a próxima saída."}],
      },
    ],
  },
} satisfies Wave2GuideLocaleMap<Wave2GuideSectionIds['tute']>;
