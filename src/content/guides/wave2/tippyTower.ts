import type { Wave2GuideLocaleMap, Wave2GuideSectionIds } from './schema';

export const tippyTowerGuide = {
  en: {
    title: 'Tippy Tower',
    summary: "Test a wooden block, slide it free and balance it on top. Keep the tower standing for one more turn.",
    quick: ["Tap to test how tightly a block is held. Drag along its length. Below a quarter of the way out, release to try another.", "Choose a free spot on top, adjust the position, then place the block. Wait two seconds for the tower to settle."],
    sections: [
      {
        id: 'starting', title: "Keep it standing",
        blocks: [
          {kind: 'text', text: "Take one block from below the highest complete layer. The last person to stack safely before the fall wins."},
          {kind: 'text', text: "First place earns 12 points, last earns 3. Games with bots or guests and games under eight moves earn no points."},
        ],
      },
      {
        id: 'pull', title: "Find a loose block",
        blocks: [
          {kind: 'text', text: "Tap to test how tightly a block is held. Drag along its length. Below a quarter of the way out, release to try another."},
          {kind: 'text', text: "Slide past a quarter to commit. A fast or crooked pull can bring down the tower. You can also use Pull for a steady slide."},
        ],
      },
      {
        id: 'place', title: "Balance the next layer",
        blocks: [
          {kind: 'text', text: "Choose a free spot on top, adjust the position, then place the block. Wait two seconds for the tower to settle."},
          {kind: 'text', text: "The next layer runs across the one below. Fill all three spaces before starting another. A block on the edge puts more weight on that side."},
        ],
      },
      {
        id: 'wild', title: "Wild blocks",
        blocks: [
          {kind: 'text', text: "Wild blocks reveal a mark when pulled. They can reverse play, skip a turn, give an extra turn, add weight or let you pick who goes next."},
          {kind: 'text', text: "A heavy block weighs 2.2 times as much. Choose the next player before placing a Pick next block. Effects take hold after a safe placement."},
        ],
      },
      {
        id: 'controls', title: "Controls",
        blocks: [
          {kind: 'text', text: "Use the arrows to select a layer and block. Press **T** to test it and **Enter** to pull. Pick a slot with the arrows and press **Enter** again to stack. Use **Q/E** to shift the block, **Tab** to reach the next player picker, and **W/A/S/D** to orbit. On a controller use the D-pad, **X** to test, **A** to act, the right stick to orbit, the bumpers to shift and **Y** to change the next player."},
        ],
      },
      {
        id: 'solo', title: "Play on one device",
        blocks: [
          {kind: 'text', text: "Take turns with up to seven bots."},
          {kind: 'text', text: "Share one screen and take turns."},
          {kind: 'text', text: "Stack on your own and beat your best height."},
        ],
      },
    ],
  },
  es: {
    title: 'Tippy Tower',
    summary: "Prueba un bloque de madera, sácalo y equilíbralo en la cima. Mantén la torre en pie un turno más.",
    quick: ["Toca para probar la resistencia y arrastra a lo largo del bloque. Suelta antes de sacar un cuarto para probar otro.", "Elige un hueco arriba, ajusta la posición y coloca el bloque. Espera dos segundos para que la torre se estabilice."],
    sections: [
      {
        id: 'starting', title: "Mantén la torre en pie",
        blocks: [
          {kind: 'text', text: "Saca un bloque por debajo del último nivel completo. Gana quien apile el último bloque estable antes de la caída."},
          {kind: 'text', text: "El primer puesto gana 12 puntos y el último, 3. No hay puntos con bots, invitados o menos de ocho jugadas."},
        ],
      },
      {
        id: 'pull', title: "Busca un bloque suelto",
        blocks: [
          {kind: 'text', text: "Toca para probar la resistencia y arrastra a lo largo del bloque. Suelta antes de sacar un cuarto para probar otro."},
          {kind: 'text', text: "Al pasar de un cuarto ya no puedes cambiar de bloque. Un tirón rápido o torcido puede derribar la torre. Usa Sacar para un movimiento firme."},
        ],
      },
      {
        id: 'place', title: "Equilibra el siguiente nivel",
        blocks: [
          {kind: 'text', text: "Elige un hueco arriba, ajusta la posición y coloca el bloque. Espera dos segundos para que la torre se estabilice."},
          {kind: 'text', text: "Cada nivel va perpendicular al anterior. Llena los tres huecos antes de empezar otro. Un bloque en el borde añade más peso en ese lado."},
        ],
      },
      {
        id: 'wild', title: "Bloques especiales",
        blocks: [
          {kind: 'text', text: "Al sacar un bloque especial se revela su marca. Puede invertir el orden, saltar un turno, darte otro, añadir peso o dejarte elegir quién sigue."},
          {kind: 'text', text: "Un bloque pesado pesa 2,2 veces más. Si sale Elegir turno, elige quién sigue antes de colocar el bloque. El efecto solo se aplica si la torre resiste."},
        ],
      },
      {
        id: 'controls', title: "Controles",
        blocks: [
          {kind: 'text', text: "Elige nivel y bloque con las flechas. Pulsa **T** para probar y **Intro** para sacar. Elige el hueco con las flechas y vuelve a pulsar **Intro** para colocar. Usa **Q/E** para ajustar, **Tab** para ir al selector de turno y **W/A/S/D** para girar. En el mando, usa la cruceta, **X** para probar, **A** para actuar, la palanca derecha para girar, los botones superiores para ajustar e **Y** para elegir turno."},
        ],
      },
      {
        id: 'solo', title: "Juega en un dispositivo",
        blocks: [
          {kind: 'text', text: "Juega por turnos con hasta siete bots."},
          {kind: 'text', text: "Comparte la pantalla y juega por turnos."},
          {kind: 'text', text: "Apila en solitario y supera tu mejor altura."},
        ],
      },
    ],
  },
  pt: {
    title: 'Tippy Tower',
    summary: "Teste um bloco de madeira, retire e equilibre no topo. Mantenha a torre em pé por mais um turno.",
    quick: ["Toque para testar a resistência e arraste no sentido do comprimento. Solte antes de retirar um quarto para testar outro.", "Escolha um espaço no topo, ajuste a posição e coloque o bloco. Aguarde dois segundos para a torre se equilibrar."],
    sections: [
      {
        id: 'starting', title: "Mantenha a torre em pé",
        blocks: [
          {kind: 'text', text: "Retire um bloco abaixo da última camada completa. Vence quem empilhar o último bloco estável antes da queda."},
          {kind: 'text', text: "O primeiro lugar ganha 12 pontos e o último, 3. Partidas com bots, visitantes ou menos de oito jogadas não dão pontos."},
        ],
      },
      {
        id: 'pull', title: "Encontre um bloco solto",
        blocks: [
          {kind: 'text', text: "Toque para testar a resistência e arraste no sentido do comprimento. Solte antes de retirar um quarto para testar outro."},
          {kind: 'text', text: "Depois de um quarto não dá para trocar de bloco. Um puxão rápido ou torto pode derrubar a torre. Use Retirar para um movimento firme."},
        ],
      },
      {
        id: 'place', title: "Equilibre a próxima camada",
        blocks: [
          {kind: 'text', text: "Escolha um espaço no topo, ajuste a posição e coloque o bloco. Aguarde dois segundos para a torre se equilibrar."},
          {kind: 'text', text: "As camadas se cruzam. Preencha os três espaços antes de começar outra camada. Um bloco na borda põe mais peso nesse lado."},
        ],
      },
      {
        id: 'wild', title: "Blocos especiais",
        blocks: [
          {kind: 'text', text: "Ao retirar um bloco especial, você vê a marca. Ele pode inverter a ordem, pular uma vez, dar outra jogada, adicionar peso ou deixar você escolher quem joga."},
          {kind: 'text', text: "Um bloco pesado tem 2,2 vezes o peso normal. Com Escolher vez, escolha quem joga antes de colocar o bloco. O efeito só vale se a torre ficar de pé."},
        ],
      },
      {
        id: 'controls', title: "Controles",
        blocks: [
          {kind: 'text', text: "Escolha a camada e o bloco com as setas. Use **T** para testar e **Enter** para retirar. Escolha o espaço com as setas e pressione **Enter** de novo para colocar. Use **Q/E** para ajustar, **Tab** para ir ao seletor da vez e **W/A/S/D** para girar. No controle, use o direcional, **X** para testar, **A** para agir, o analógico direito para girar, os botões superiores para ajustar e **Y** para escolher a vez."},
        ],
      },
      {
        id: 'solo', title: "Jogue em um aparelho",
        blocks: [
          {kind: 'text', text: "Jogue em turnos com até sete bots."},
          {kind: 'text', text: "Compartilhe uma tela e jogue em turnos."},
          {kind: 'text', text: "Jogue só e supere sua melhor altura."},
        ],
      },
    ],
  },
} as const satisfies Wave2GuideLocaleMap<Wave2GuideSectionIds['tippy-tower']>;
