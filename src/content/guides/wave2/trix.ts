import type { Wave2GuideLocaleMap, Wave2GuideSectionIds } from './schema';

export const trixGuide = {
  en: {
    title: "Trix",
    summary: "Choose five contracts, avoid costly tricks and race to empty your hand in Trix.",
    quick: [
      "Check the contract before playing. In Queens, each queen you take costs points.",
      "In the Trix layout, start suits with jacks and build both ways.",
    ],
    sections: [
      {
        id: 'starting', title: "First deal",
        blocks: [{kind: 'text', text: "Four players score separately. Deal **13 cards** each. Whoever holds the **7 of hearts** rules the first kingdom. Play runs counterclockwise."}],
      },
      {
        id: 'kingdoms', title: "The five contracts",
        blocks: [{kind: 'text', text: "A kingdom lasts **five hands**. Its ruler looks at each new hand and chooses an unused contract. Play all five exactly once, then pass the crown to the next player on the right."}],
      },
      {
        id: 'penalties', title: "Avoiding penalties",
        blocks: [{kind: 'text', text: "In the four penalty contracts the ruler leads. Follow suit if possible. Highest of that suit wins and leads next. Lose **75** for taking the king of hearts, **25** per queen, **10** per diamond or **15** per trick, depending on the contract. In King of Hearts, lead hearts only when you have nothing else."}],
      },
      {
        id: 'trix-layout', title: "Building the layout",
        blocks: [{kind: 'text', text: "Lay a **jack**, or add one next rank in the same suit. After J♣, either 10♣ or Q♣ fits. Build down to two and up to ace. Play if able. The table skips blocked players. Finishing order earns **200, 150, 100, 50**."}],
      },
      {
        id: 'keys', title: "Keys and controller",
        blocks: [{kind: 'text', text: "Tap a card to lift it, then tap again to play. Use the **arrow keys** to move. Press **Enter** or **Space** once to lift a card and again to play it. Hold **L** to review the last trick. On a controller, use the D-pad to reach your hand, then press **A** to lift and **A** again to play."}],
      },
      {
        id: 'settings', title: "Match settings",
        blocks: [{kind: 'text', text: "Two kingdoms take **10 deals**. Four take **20** and give everyone a turn as ruler. Highest total wins."}],
      },
      {
        id: 'solo', title: "Solo practice",
        blocks: [{kind: 'text', text: "When choosing a contract against bots, look for a short suit. Running out early lets you shed risky cards on someone else’s trick."}],
      },
      {
        id: 'rooms', title: "Playing in a room",
        blocks: [{kind: 'text', text: "This table uses individual kingdoms without doubling. Only the chosen penalty applies to each deal."}],
      },
    ],
  },
  es: {
    title: "Trix",
    summary: "Elige cinco contratos, evita penalizaciones y vacía tu mano en Trix.",
    quick: [
      "Mira el contrato antes de jugar. En Reinas, cada reina capturada cuesta puntos.",
      "En Trix abre los palos con jotas y continúa en ambas direcciones.",
    ],
    sections: [
      {
        id: 'starting', title: "Reparto",
        blocks: [{kind: 'text', text: "Cuatro personas puntúan por separado y reciben **13 cartas** cada una. Quien tenga el **7 de corazones** gobierna el primer reino. Se juega en sentido antihorario."}],
      },
      {
        id: 'kingdoms', title: "Los cinco contratos",
        blocks: [{kind: 'text', text: "Un reino dura **cinco manos**. Quien gobierna mira cada mano nueva y elige un contrato sin usar. Se juega cada contrato una vez. La corona pasa a la derecha."}],
      },
      {
        id: 'penalties', title: "Evitar penalizaciones",
        blocks: [{kind: 'text', text: "En los cuatro contratos de penalización sale quien gobierna. Asiste si puedes. La carta más alta de ese palo gana y abre la siguiente baza. Según el contrato, pierdes **75** por el rey de corazones, **25** por reina, **10** por diamante o **15** por baza. En Rey de corazones solo puedes salir de corazones si no tienes otro palo."}],
      },
      {
        id: 'trix-layout', title: "Escaleras de Trix",
        blocks: [{kind: 'text', text: "Coloca una **jota** o añade una carta consecutiva del mismo palo. Tras J♣ caben 10♣ o Q♣. Baja hasta el dos y sube hasta el as. Juega si puedes. La mesa salta a quien no pueda. El orden de salida da **200, 150, 100, 50**."}],
      },
      {
        id: 'keys', title: "Teclado y mando",
        blocks: [{kind: 'text', text: "Toca una carta para levantarla y otra vez para jugarla. Muévete con las **flechas**. Pulsa **Intro** o **Espacio** una vez para levantar la carta y otra para jugarla. Mantén pulsada la **L** para ver la última baza. Con mando, usa la cruceta para llegar a tu mano y pulsa **A** para levantar la carta y **A** de nuevo para jugarla."}],
      },
      {
        id: 'settings', title: "Ajustes de partida",
        blocks: [{kind: 'text', text: "Dos reinos duran **10 manos**. Cuatro duran **20** y permiten que todos gobiernen. Gana el mayor total."}],
      },
      {
        id: 'solo', title: "Práctica en solitario",
        blocks: [{kind: 'text', text: "Al elegir contrato contra bots, busca un palo corto. Agotarlo pronto te permite soltar cartas peligrosas en bazas ajenas."}],
      },
      {
        id: 'rooms', title: "Jugar en sala",
        blocks: [{kind: 'text', text: "Esta mesa usa reinos individuales sin dobles. En cada mano solo se aplica la penalización elegida."}],
      },
    ],
  },
  pt: {
    title: "Trix",
    summary: "Escolha cinco contratos, evite penalidades e esvazie a mão no Trix.",
    quick: [
      "Confira o contrato antes de jogar. Em Damas, cada dama capturada custa pontos.",
      "No Trix abra os naipes com valetes e continue nas duas direções.",
    ],
    sections: [
      {
        id: 'starting', title: "Distribuição",
        blocks: [{kind: 'text', text: "Quatro pessoas pontuam separadamente e recebem **13 cartas** cada. Quem tiver o **7 de copas** governa o primeiro reino. O jogo segue no sentido anti-horário."}],
      },
      {
        id: 'kingdoms', title: "Os cinco contratos",
        blocks: [{kind: 'text', text: "Um reino dura **cinco mãos**. Quem governa olha cada mão nova e escolhe um contrato ainda disponível. Cada contrato é jogado uma vez. A coroa passa para a direita."}],
      },
      {
        id: 'penalties', title: "Como evitar penalidades",
        blocks: [{kind: 'text', text: "Nos quatro contratos de penalidade, quem governa sai. Siga o naipe se puder. A maior carta desse naipe ganha e puxa a próxima. Conforme o contrato, perca **75** pelo rei de copas, **25** por dama, **10** por carta de ouros ou **15** por vaza. No Rei de Copas só saia de copas se não tiver outro naipe."}],
      },
      {
        id: 'trix-layout', title: "Sequências de Trix",
        blocks: [{kind: 'text', text: "Baixe um **valete** ou acrescente uma carta consecutiva do mesmo naipe. Após J♣ cabem 10♣ ou Q♣. Desça até o dois e suba até o ás. Jogue se puder. A mesa pula quem não puder jogar. A ordem de saída vale **200, 150, 100, 50**."}],
      },
      {
        id: 'keys', title: "Teclado e controle",
        blocks: [{kind: 'text', text: "Toque numa carta para levantá-la e de novo para jogar. Use as **setas** para navegar. Pressione **Enter** ou **Espaço** uma vez para levantar a carta e outra para jogá-la. Segure **L** para rever a última vaza. No controle, use o direcional para chegar à mão e aperte **A** para levantar a carta e **A** de novo para jogá-la."}],
      },
      {
        id: 'settings', title: "Configurações da partida",
        blocks: [{kind: 'text', text: "Dois reinos duram **10 mãos**. Quatro duram **20** e dão a todos a vez de governar. Vence o maior total."}],
      },
      {
        id: 'solo', title: "Treino solo",
        blocks: [{kind: 'text', text: "Ao escolher um contrato contra bots, procure um naipe curto. Acabar com ele cedo permite descartar cartas perigosas nas vazas dos outros."}],
      },
      {
        id: 'rooms', title: "Jogo em sala",
        blocks: [{kind: 'text', text: "Esta mesa usa reinos individuais sem dobrar. Só vale a penalidade escolhida para cada mão."}],
      },
    ],
  },
} satisfies Wave2GuideLocaleMap<Wave2GuideSectionIds['trix']>;
