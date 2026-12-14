import type { Wave2GuideLocaleMap, Wave2GuideSectionIds } from './schema';

export const slapStackGuide = {
  en: {
    title: "Slap Stack",
    summary: "Flip cards in turn and slap the right pattern to take the pile.",
    quick: [
      "In Slapjack, slap a jack. In Face-off, look for doubles and sandwiches.",
      "Anyone can slap, even on someone else’s turn.",
    ],
    sections: [
      {
        id: 'starting', title: "First deal",
        blocks: [{kind: 'text', text: "Deal the deck face down to **2–6** players. Flip your top card into the middle on your turn. After four seconds the table flips it for you. Collect the deck or hold the most cards at time."}],
      },
      {
        id: 'slapjack', title: "Slapjack",
        blocks: [{kind: 'text', text: "The quickest slap on a **jack** wins the whole pile. A wrong slap gives one card to the player who laid the top card. Out of cards? Win the next jack to stay in."}],
      },
      {
        id: 'face-off', title: "Face-off",
        blocks: [{kind: 'text', text: "A **J, Q, K or A** gives the next player **1, 2, 3 or 4** chances respectively to turn another of those cards. A new challenge passes on. Otherwise the challenger takes the pile after a short pause."}],
      },
      {
        id: 'slapping', title: "When to slap",
        blocks: [{kind: 'text', text: "In Face-off, slap **8–8** or **8–3–8**, even during the pause. A bad slap costs one or two cards. Close calls favor fewer cards after the timing adjustment."}],
      },
      {
        id: 'keys', title: "Keys and controller",
        blocks: [{kind: 'text', text: "**Space** slaps and **Enter** lays a card. On a controller, **A** slaps and **X** lays."}],
      },
      {
        id: 'settings', title: "Match settings",
        blocks: [{kind: 'text', text: "Adjust the reveal pace and time limit. Face-off can also allow matching top and bottom, adjacent king and queen, or two cards totaling ten with ace worth one."}],
      },
      {
        id: 'solo', title: "Solo practice",
        blocks: [{kind: 'text', text: "Practice against NotSoBot with just doubles and sandwiches before adding patterns."}],
      },
      {
        id: 'rooms', title: "Playing in a room",
        blocks: [{kind: 'text', text: "In a Face-off with three or more players, the timer allows at least **15 minutes**. Check whether players can slap back in after losing their last card."}],
      },
    ],
  },
  es: {
    title: "Manotazo",
    summary: "Gira cartas por turnos y gana la pila con un manotazo a tiempo.",
    quick: [
      "En Slapjack, golpea la jota. En Cara a cara, busca dobles y sándwiches.",
      "Puedes dar un manotazo incluso en el turno de otro jugador.",
    ],
    sections: [
      {
        id: 'starting', title: "Reparto",
        blocks: [{kind: 'text', text: "Se reparte la baraja boca abajo entre **2 y 6** personas. En tu turno gira la primera carta al centro. A los cuatro segundos se gira sola. Reúne toda la baraja o ten más cartas al terminar el tiempo."}],
      },
      {
        id: 'slapjack', title: "Slapjack",
        blocks: [{kind: 'text', text: "El primer manotazo a una **jota** gana la pila. Si fallas, das una carta a quien puso la de arriba. ¿Te quedaste sin cartas? Gana la próxima jota para seguir."}],
      },
      {
        id: 'face-off', title: "Cara a cara",
        blocks: [{kind: 'text', text: "Una **J, Q, K o A** da al siguiente **1, 2, 3 o 4** intentos respectivamente para sacar otra de esas cartas. Si lo logra, pasa el reto. Si falla, quien retó recoge la pila tras una breve pausa."}],
      },
      {
        id: 'slapping', title: "Cuándo dar un manotazo",
        blocks: [{kind: 'text', text: "En Cara a cara golpea **8–8** u **8–3–8**, incluso durante la pausa. Un error cuesta una o dos cartas. Si las reacciones ajustadas casi empatan, tiene ventaja quien tenga menos cartas."}],
      },
      {
        id: 'keys', title: "Teclado y mando",
        blocks: [{kind: 'text', text: "**Espacio** da un manotazo e **Intro** gira una carta. En mando, **A** golpea y **X** gira."}],
      },
      {
        id: 'settings', title: "Ajustes de partida",
        blocks: [{kind: 'text', text: "Ajusta el ritmo y el límite de tiempo. En duelo también puedes admitir extremos iguales, rey y reina juntos o dos cartas que sumen diez contando el as como uno."}],
      },
      {
        id: 'solo', title: "Práctica en solitario",
        blocks: [{kind: 'text', text: "Practica dobles y sándwiches contra NotSoBot antes de añadir combinaciones."}],
      },
      {
        id: 'rooms', title: "Jugar en sala",
        blocks: [{kind: 'text', text: "Con tres o más jugadores, el duelo tiene un límite mínimo de **15 minutos**. Comprueba si se puede volver con un manotazo tras perder la última carta."}],
      },
    ],
  },
  pt: {
    title: "Tapa na Pilha",
    summary: "Vire cartas na sua vez e bata na hora certa para ganhar a pilha.",
    quick: [
      "No Slapjack, bata no valete. No Cara a cara, procure duplas e sanduíches.",
      "Você pode bater até na vez de outra pessoa.",
    ],
    sections: [
      {
        id: 'starting', title: "Distribuição",
        blocks: [{kind: 'text', text: "Distribua o baralho virado para baixo entre **2 e 6** pessoas. Na sua vez, vire a primeira carta no centro. Após quatro segundos ela vira sozinha. Ganhe o baralho inteiro ou tenha mais cartas ao acabar o tempo."}],
      },
      {
        id: 'slapjack', title: "Slapjack",
        blocks: [{kind: 'text', text: "O primeiro tapa num **valete** ganha a pilha. Se errar, dê uma carta a quem virou a do topo. Ficou sem cartas? Ganhe o próximo valete para continuar."}],
      },
      {
        id: 'face-off', title: "Cara a cara",
        blocks: [{kind: 'text', text: "Um **J, Q, K ou A** dá ao próximo jogador **1, 2, 3 ou 4** chances, respectivamente, de virar outra dessas cartas. Se conseguir, passa o desafio adiante. Se falhar, quem desafiou leva a pilha após uma pausa."}],
      },
      {
        id: 'slapping', title: "Quando bater",
        blocks: [{kind: 'text', text: "No Cara a cara, bata em **8–8** ou **8–3–8**, mesmo durante a pausa. Um erro custa uma ou duas cartas. Se as reações ajustadas quase empatarem, leva vantagem quem tiver menos cartas."}],
      },
      {
        id: 'keys', title: "Teclado e controle",
        blocks: [{kind: 'text', text: "**Espaço** bate e **Enter** vira uma carta. No controle, **A** bate e **X** vira."}],
      },
      {
        id: 'settings', title: "Configurações da partida",
        blocks: [{kind: 'text', text: "Ajuste o ritmo e o limite de tempo. No duelo também vale ativar topo e fundo iguais, rei e dama juntos ou duas cartas que somem dez contando o ás como um."}],
      },
      {
        id: 'solo', title: "Treino solo",
        blocks: [{kind: 'text', text: "Treine duplas e sanduíches contra o NotSoBot antes de acrescentar combinações."}],
      },
      {
        id: 'rooms', title: "Jogo em sala",
        blocks: [{kind: 'text', text: "Com três ou mais jogadores, o duelo tem um limite mínimo de **15 minutos**. Confira se dá para voltar com um tapa após perder a última carta."}],
      },
    ],
  },
} satisfies Wave2GuideLocaleMap<Wave2GuideSectionIds['slap-stack']>;
