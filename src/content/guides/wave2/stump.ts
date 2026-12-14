import type { Wave2GuideLocaleMap, Wave2GuideSectionIds } from './schema';

export const stumpGuide = {
  en: {
    title: "Stump",
    summary: "Catch the flip and time your strike to drive a nail flush.",
    quick: [
      "In Knockout, pick a rival’s nail. In Own nail, race to sink yours.",
      "Press once to flip, again to catch, then once more to strike.",
    ],
    sections: [
      {
        id: 'starting', title: "The goal",
        blocks: [{kind: 'text', text: "Each seat has one nail. In Knockout, a flush nail eliminates its owner and the last player standing wins. In the race, aim at your own nail every turn."}],
      },
      {
        id: 'flipping', title: "Flip and catch",
        blocks: [{kind: 'text', text: "Pick a flip, then catch as the marker crosses the **gold band**. Miss the band and the turn ends. Double and Backhand have smaller windows and more power."}],
      },
      {
        id: 'striking', title: "The strike",
        blocks: [{kind: 'text', text: "Wait for the sight to cross the gold spot on the nail. A spark marks the strongest hit. A glancing blow bends the nail. A well-placed Backhand can straighten it."}],
      },
      {
        id: 'nails', title: "Choosing a nail",
        blocks: [{kind: 'text', text: "Your nail stays at the front. Tap a rival’s name to choose their nail before flipping. The less metal you see above the wood, the closer that nail is to sinking."}],
      },
      {
        id: 'controls', title: "Controls",
        blocks: [{kind: 'text', text: "**← →** choose a nail, **1–3** pick a flip. Press **Space** or **Enter** for each step. On a controller use left or right, the shoulder buttons and **A**."}],
      },
      {
        id: 'settings', title: "Match settings",
        blocks: [{kind: 'text', text: "Set nail length and turn time. With the bonus on, a spark on Double or Backhand earns **one extra swing** per turn at most."}],
      },
      {
        id: 'solo', title: "Solo practice",
        blocks: [{kind: 'text', text: "Practice the catch against NotSoBot with tricks off. Turn them on once the timing feels familiar."}],
      },
      {
        id: 'rooms', title: "Playing in a room",
        blocks: [{kind: 'text', text: "**2–8** players take turns. In Knockout, watch which rivals still have a nail standing before picking a target."}],
      },
    ],
  },
  es: {
    title: "Tocón",
    summary: "Atrapa el martillo al vuelo y calcula el golpe para hundir el clavo.",
    quick: [
      "En Eliminación elige un clavo rival. En Clavo propio gana quien hunda el suyo primero.",
      "Pulsa para lanzar, otra vez para atrapar y de nuevo para golpear.",
    ],
    sections: [
      {
        id: 'starting', title: "Objetivo",
        blocks: [{kind: 'text', text: "Cada persona tiene un clavo. En Eliminación, si el tuyo queda a ras, quedas fuera. Gana quien siga en pie al final. En la carrera siempre apuntas a tu propio clavo."}],
      },
      {
        id: 'flipping', title: "Lanzar y atrapar",
        blocks: [{kind: 'text', text: "Elige un lanzamiento y atrapa el martillo cuando la marca cruce la **franja dorada**. Si fallas, acaba tu turno. Doble y Revés dan más fuerza con menos margen."}],
      },
      {
        id: 'striking', title: "El golpe",
        blocks: [{kind: 'text', text: "Espera a que la mira cruce el punto dorado del clavo. Una chispa indica el golpe más fuerte. Un roce dobla el clavo y un buen Revés puede enderezarlo."}],
      },
      {
        id: 'nails', title: "Elegir clavo",
        blocks: [{kind: 'text', text: "Tu clavo siempre está delante. Toca el nombre de un rival para elegir su clavo antes de lanzar. Cuanto menos sobresalga, menos le falta para quedar a ras."}],
      },
      {
        id: 'controls', title: "Controles",
        blocks: [{kind: 'text', text: "**← →** eligen clavo y **1–3** el lanzamiento. Pulsa **Espacio** o **Intro** en cada paso. En mando usa izquierda o derecha, los botones superiores y **A**."}],
      },
      {
        id: 'settings', title: "Ajustes de partida",
        blocks: [{kind: 'text', text: "Ajusta la longitud del clavo y el tiempo del turno. Con el extra activo, una chispa en Doble o Revés da hasta **un golpe más** por turno."}],
      },
      {
        id: 'solo', title: "Práctica en solitario",
        blocks: [{kind: 'text', text: "Practica la recepción contra NotSoBot sin trucos. Actívalos cuando domines el ritmo."}],
      },
      {
        id: 'rooms', title: "Jugar en sala",
        blocks: [{kind: 'text', text: "Juegan de **2 a 8** personas por turnos. En Eliminación, mira qué rivales siguen en pie antes de elegir objetivo."}],
      },
    ],
  },
  pt: {
    title: "Toco",
    summary: "Pegue o martelo no ar e acerte o momento de cravar o prego.",
    quick: [
      "Na eliminação, escolha um prego rival. No modo de prego próprio, crave o seu primeiro.",
      "Aperte para lançar, de novo para pegar e mais uma vez para bater.",
    ],
    sections: [
      {
        id: 'starting', title: "Objetivo",
        blocks: [{kind: 'text', text: "Cada pessoa tem um prego. Na eliminação, se o seu ficar rente à madeira, você sai. Vence quem sobrar. Na corrida, mire sempre no próprio prego."}],
      },
      {
        id: 'flipping', title: "Lançar e pegar",
        blocks: [{kind: 'text', text: "Escolha o giro e pegue o martelo quando o marcador cruzar a **faixa dourada**. Se errar, a vez acaba. Duplo e Revés têm mais força e menos margem."}],
      },
      {
        id: 'striking', title: "A batida",
        blocks: [{kind: 'text', text: "Espere a mira cruzar o ponto dourado no prego. Uma faísca indica o golpe mais forte. Uma raspada entorta o prego e um bom Revés pode endireitá-lo."}],
      },
      {
        id: 'nails', title: "Escolher o prego",
        blocks: [{kind: 'text', text: "Seu prego fica na frente. Toque no nome de um rival para escolher o prego dele antes de lançar. Quanto menos metal aparecer, mais perto ele está de afundar."}],
      },
      {
        id: 'controls', title: "Controles",
        blocks: [{kind: 'text', text: "**← →** escolhem o prego e **1–3** o giro. Aperte **Espaço** ou **Enter** a cada passo. No controle use esquerda ou direita, os botões de ombro e **A**."}],
      },
      {
        id: 'settings', title: "Configurações da partida",
        blocks: [{kind: 'text', text: "Ajuste o comprimento do prego e o tempo por turno. Com o bônus ativo, uma faísca no Duplo ou Revés dá até **uma batida extra** por turno."}],
      },
      {
        id: 'solo', title: "Treino solo",
        blocks: [{kind: 'text', text: "Treine a pegada contra o NotSoBot sem manobras. Ative-as quando pegar o ritmo."}],
      },
      {
        id: 'rooms', title: "Jogo em sala",
        blocks: [{kind: 'text', text: "Jogam de **2 a 8** pessoas por turnos. Na eliminação, confira quais rivais ainda têm pregos em jogo antes de escolher o alvo."}],
      },
    ],
  },
} satisfies Wave2GuideLocaleMap<Wave2GuideSectionIds['stump']>;
