import type { Wave2GuideLocaleMap, Wave2GuideSectionIds } from './schema';

export const speedGuide = {
  en: {
    title: "Speed",
    summary: "Race to clear five cards and your draw pile across two shared piles.",
    quick: [
      "Play one rank up or down. Both players move at once.",
      "Tap a card, then choose a pile if both light up.",
    ],
    sections: [
      {
        id: 'starting', title: "First deal",
        blocks: [{kind: 'text', text: "Each player gets **5 cards** and a stock of **15**. Two face-up cards start the middle piles. Win a round by emptying both your hand and your stock."}],
      },
      {
        id: 'playing', title: "How to play",
        blocks: [{kind: 'text', text: "A **7** fits on a **6** or an **8** of any suit. Tap to play, or drag to a specific pile. With wrap on, an ace connects king and two."}],
      },
      {
        id: 'refilling', title: "Refills and blocked piles",
        blocks: [{kind: 'text', text: "Empty slots refill automatically unless you choose manual draw. Refill fills every gap at once. When neither side can move, both side piles turn a new card. The same happens after ten idle seconds."}],
      },
      {
        id: 'contested', title: "Two plays on one pile",
        blocks: [{kind: 'text', text: "If both plays fit the same pile, the faster reaction wins after connection delay is taken into account. Your card stays in hand if you lose. Priority alternates on close ties."}],
      },
      {
        id: 'keys', title: "Keys and controller",
        blocks: [{kind: 'text', text: "**1–5** play a slot. **← →** move, **Enter** or **Space** plays. **↑ ↓** change the preferred pile. **[ ]** choose a side and **R** refills. On a controller use **A**, **LB/RB** and **X** respectively."}],
      },
      {
        id: 'settings', title: "Match settings",
        blocks: [{kind: 'text', text: "Play best of **1, 3 or 5**. Turn wrap off to make king the ace’s only neighbor."}],
      },
      {
        id: 'solo', title: "Solo practice",
        blocks: [{kind: 'text', text: "Against NotSoBot, try saving a card that fits both piles until you know where the next card can go."}],
      },
      {
        id: 'rooms', title: "Playing in a room",
        blocks: [{kind: 'text', text: "Two players share the table. Your left pile is your rival’s right pile."}],
      },
    ],
  },
  es: {
    title: "Velocidad",
    summary: "Vacía tu mano y tu mazo antes que tu rival jugando en dos pilas comunes.",
    quick: [
      "Juega un valor más alto o más bajo. Los dos jugáis a la vez.",
      "Toca una carta y elige una pila si se iluminan las dos.",
    ],
    sections: [
      {
        id: 'starting', title: "Reparto",
        blocks: [{kind: 'text', text: "Cada jugador recibe **5 cartas** y una reserva de **15**. Dos cartas boca arriba inician las pilas centrales. Para ganar la ronda, agota la reserva y juega tu última carta."}],
      },
      {
        id: 'playing', title: "Cómo jugar",
        blocks: [{kind: 'text', text: "Un **7** va sobre un **6** o un **8** de cualquier palo. Toca para jugar o arrastra a una pila. Con la vuelta activada, el as une el rey y el dos."}],
      },
      {
        id: 'refilling', title: "Reposición y bloqueos",
        blocks: [{kind: 'text', text: "La mano se repone sola salvo que elijas robar a mano. Un toque rellena todos los huecos. Si nadie puede jugar o pasan diez segundos sin jugadas, se gira una carta de cada pila lateral."}],
      },
      {
        id: 'contested', title: "Dos cartas en la misma pila",
        blocks: [{kind: 'text', text: "Si los dos vais a la misma pila, gana la reacción más rápida tras compensar la latencia. Si pierdes, conservas la carta. La prioridad se alterna en los empates ajustados."}],
      },
      {
        id: 'keys', title: "Teclado y mando",
        blocks: [{kind: 'text', text: "**1–5** juegan una carta. **← →** mueven el foco y **Intro** o **Espacio** juegan. **↑ ↓** cambian la pila preferida. **[ ]** eligen lado y **R** repone. En mando usa **A** para jugar, **LB/RB** para elegir y **X** para reponer."}],
      },
      {
        id: 'settings', title: "Ajustes de partida",
        blocks: [{kind: 'text', text: "Juega al mejor de **1, 3 o 5**. Sin vuelta, el as solo se conecta con el rey."}],
      },
      {
        id: 'solo', title: "Práctica en solitario",
        blocks: [{kind: 'text', text: "Contra NotSoBot, guarda la carta que encaja en ambas pilas hasta ver dónde irá la siguiente."}],
      },
      {
        id: 'rooms', title: "Jugar en sala",
        blocks: [{kind: 'text', text: "La mesa es para dos. Tu pila izquierda queda a la derecha del rival."}],
      },
    ],
  },
  pt: {
    title: "Velocidade",
    summary: "Esvazie a mão e o monte antes do rival usando as duas pilhas centrais.",
    quick: [
      "Jogue um valor acima ou abaixo. Os dois jogam ao mesmo tempo.",
      "Toque numa carta e escolha uma pilha se as duas acenderem.",
    ],
    sections: [
      {
        id: 'starting', title: "Distribuição",
        blocks: [{kind: 'text', text: "Cada jogador recebe **5 cartas** e um monte de **15**. Duas cartas viradas para cima iniciam as pilhas centrais. Para ganhar a rodada, esgote o monte e jogue sua última carta."}],
      },
      {
        id: 'playing', title: "Como jogar",
        blocks: [{kind: 'text', text: "Um **7** cabe sobre **6** ou **8** de qualquer naipe. Toque para jogar ou arraste até a pilha. Com a volta ativada, o ás liga o rei ao dois."}],
      },
      {
        id: 'refilling', title: "Compra e bloqueios",
        blocks: [{kind: 'text', text: "A mão se completa sozinha, a menos que a compra seja manual. Um toque preenche todas as vagas. Se ninguém puder jogar ou passarem dez segundos sem jogadas, vira uma carta de cada pilha lateral."}],
      },
      {
        id: 'contested', title: "Duas cartas na mesma pilha",
        blocks: [{kind: 'text', text: "Se os dois jogarem na mesma pilha, vence a reação mais rápida após o ajuste da latência. Se perder, você fica com a carta. A prioridade se alterna nos empates apertados."}],
      },
      {
        id: 'keys', title: "Teclado e controle",
        blocks: [{kind: 'text', text: "**1–5** jogam uma carta. **← →** movem o foco e **Enter** ou **Espaço** joga. **↑ ↓** trocam a pilha preferida. **[ ]** escolhem o lado e **R** compra. No controle use **A** para jogar, **LB/RB** para escolher e **X** para comprar."}],
      },
      {
        id: 'settings', title: "Configurações da partida",
        blocks: [{kind: 'text', text: "Jogue em melhor de **1, 3 ou 5**. Sem a volta, o ás só se liga ao rei."}],
      },
      {
        id: 'solo', title: "Treino solo",
        blocks: [{kind: 'text', text: "Contra o NotSoBot, guarde a carta que cabe nas duas pilhas até ver onde encaixar a próxima."}],
      },
      {
        id: 'rooms', title: "Jogo em sala",
        blocks: [{kind: 'text', text: "A mesa é para dois. A pilha à sua esquerda fica à direita do rival."}],
      },
    ],
  },
} satisfies Wave2GuideLocaleMap<Wave2GuideSectionIds['speed']>;
