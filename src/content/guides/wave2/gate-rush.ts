import type { Wave2GuideLocaleMap, Wave2GuideSectionIds } from './schema';

export const gateRushGuide = {
  en: {
    title: "Gate Rush",
    summary: "Sling every puck through the gate before your opponent sends them back.",
    quick: [
      "Grab a still puck on your side. Pull behind the band and release.",
      "Keep shooting. Both sides play at once.",
    ],
    sections: [
      {
        id: 'starting', title: "The goal",
        blocks: [{kind: 'text', text: "A wall divides the table. Each player starts with the same number of pucks. **Clear your half** to win the round. Any puck that settles on your side is yours to shoot."}],
      },
      {
        id: 'shooting', title: "Aim and release",
        blocks: [{kind: 'text', text: "Drag a puck behind the band. It travels opposite the pull, so pull slightly left to shoot right. Pull farther for more speed. Release in front of the band to cancel."}],
      },
      {
        id: 'rounds-and-gates', title: "Rounds and gates",
        blocks: [{kind: 'text', text: "A miss rebounds into play. If the round lasts **three minutes**, the side with fewer pucks wins. With a moving gate, aim for where the opening will be when the puck arrives."}],
      },
      {
        id: 'controls', title: "Controls",
        blocks: [{kind: 'text', text: "Use **← →** to select. Hold **Space** or **Enter**, steer with **← →** and release to fire. **Esc** cancels. On a controller use the stick or D-pad, hold and release **A**, and cancel with **B**."}],
      },
      {
        id: 'settings', title: "Match settings",
        blocks: [{kind: 'text', text: "Start with **3, 5 or 7** pucks each. Choose a wide, standard or narrow opening and whether it moves."}],
      },
      {
        id: 'solo', title: "Solo practice",
        blocks: [{kind: 'text', text: "Try a wide, fixed gate against NotSoBot. Practice a straight release before trying shots from the corners."}],
      },
      {
        id: 'rooms', title: "Playing in a room",
        blocks: [{kind: 'text', text: "Two players race to **1, 2 or 3** round wins. You can hold only one puck at a time."}],
      },
    ],
  },
  es: {
    title: "Duelo de discos",
    summary: "Lanza todos los discos por la abertura antes de que vuelvan a tu lado.",
    quick: [
      "Elige un disco parado en tu campo. Tira hacia atrás hasta pasar la goma y suelta.",
      "Sigue tirando. Los dos jugáis a la vez.",
    ],
    sections: [
      {
        id: 'starting', title: "Objetivo",
        blocks: [{kind: 'text', text: "Una pared divide la mesa. Empezáis con el mismo número de discos. **Vacía tu campo** para ganar la ronda. Puedes lanzar cualquier disco que se detenga en tu lado."}],
      },
      {
        id: 'shooting', title: "Apuntar y lanzar",
        blocks: [{kind: 'text', text: "Arrastra un disco detrás de la goma. Sale en sentido contrario al tirón, así que tira un poco a la izquierda para lanzar a la derecha. Cuanto más estires, más rápido saldrá. Suelta delante de la goma para cancelar."}],
      },
      {
        id: 'rounds-and-gates', title: "Rondas y aberturas",
        blocks: [{kind: 'text', text: "Los discos que fallan rebotan. Si la ronda llega a **tres minutos**, gana quien tenga menos discos. Con la abertura móvil, apunta adonde estará cuando llegue el disco."}],
      },
      {
        id: 'controls', title: "Controles",
        blocks: [{kind: 'text', text: "Elige con **← →**. Mantén **Espacio** o **Intro**, apunta con **← →** y suelta para lanzar. **Esc** cancela. En mando usa la palanca o cruceta, mantén y suelta **A** o cancela con **B**."}],
      },
      {
        id: 'settings', title: "Ajustes de partida",
        blocks: [{kind: 'text', text: "Empieza con **3, 5 o 7** discos por lado. Elige una abertura ancha, normal o estrecha, fija o móvil."}],
      },
      {
        id: 'solo', title: "Práctica en solitario",
        blocks: [{kind: 'text', text: "Prueba una abertura ancha y fija contra NotSoBot. Practica tiros rectos antes de tirar desde las esquinas."}],
      },
      {
        id: 'rooms', title: "Jugar en sala",
        blocks: [{kind: 'text', text: "Dos jugadores compiten por ganar **1, 2 o 3** rondas. Solo puedes sujetar un disco a la vez."}],
      },
    ],
  },
  pt: {
    title: "Duelo de discos",
    summary: "Lance os discos pela abertura antes que voltem para o seu lado.",
    quick: [
      "Pegue um disco parado no seu lado. Puxe para trás do elástico e solte.",
      "Continue lançando. Os dois jogam ao mesmo tempo.",
    ],
    sections: [
      {
        id: 'starting', title: "Objetivo",
        blocks: [{kind: 'text', text: "Uma parede divide a mesa. Os dois começam com o mesmo número de discos. **Esvazie seu lado** para ganhar a rodada. Você pode lançar qualquer disco que parar do seu lado."}],
      },
      {
        id: 'shooting', title: "Mirar e lançar",
        blocks: [{kind: 'text', text: "Arraste um disco para trás do elástico. Ele sai na direção oposta ao puxão. Puxe um pouco para a esquerda para lançar à direita. Quanto mais esticar, mais rápido ele sai. Solte à frente do elástico para cancelar."}],
      },
      {
        id: 'rounds-and-gates', title: "Rodadas e aberturas",
        blocks: [{kind: 'text', text: "Se errar, o disco volta. Se a rodada durar **três minutos**, ganha quem tiver menos discos. Com a abertura móvel, mire onde ela vai estar quando o disco chegar."}],
      },
      {
        id: 'controls', title: "Controles",
        blocks: [{kind: 'text', text: "Escolha com **← →**. Segure **Espaço** ou **Enter**, mire com **← →** e solte para lançar. **Esc** cancela. No controle use o analógico ou direcional, segure e solte **A** ou cancele com **B**."}],
      },
      {
        id: 'settings', title: "Configurações da partida",
        blocks: [{kind: 'text', text: "Comece com **3, 5 ou 7** discos por lado. Escolha uma abertura larga, normal ou estreita, fixa ou móvel."}],
      },
      {
        id: 'solo', title: "Treino solo",
        blocks: [{kind: 'text', text: "Treine contra o NotSoBot com a abertura larga e fixa. Pratique lançamentos retos antes de tentar pelos cantos."}],
      },
      {
        id: 'rooms', title: "Jogo em sala",
        blocks: [{kind: 'text', text: "Dois jogadores disputam quem vence **1, 2 ou 3** rodadas primeiro. Você só pode segurar um disco por vez."}],
      },
    ],
  },
} satisfies Wave2GuideLocaleMap<Wave2GuideSectionIds['gate-rush']>;
