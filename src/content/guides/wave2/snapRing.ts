import type { Wave2GuideLocaleMap, Wave2GuideSectionIds } from './schema';

export const snapRingGuide = {
  en: {
    title: "Snap Ring",
    summary: "Drop magnetic lodestones inside a braided cord without triggering a chain snap.",
    quick: [
      "Place one stone inside the cord each turn. Empty your stash first to win.",
      "Any stones that snap together into a clump return to your hand.",
    ],
    sections: [
      {
        id: 'starting', title: "Goal",
        blocks: [{kind: 'text', text: "Each seat starts with an equal hand of heavy lodestones around a braided cord resting on dark slate. First player to drop every stone wins."}],
      },
      {
        id: 'poses', title: "Flat or on edge",
        blocks: [{kind: 'text', text: "Switch between **Flat** (wide grounded disk) and **On edge** (slim upright profile) before dropping. When On edge is chosen, drag the circular orbit ring around your piece to align its magnetic poles."}],
      },
      {
        id: 'cord', title: "Tugging the cord",
        blocks: [{kind: 'text', text: "Once per turn before you place, grab any stretch of the braided cord directly and tug up to **28 mm** to reshape the pocket. Releasing close to where you started cancels the tug safely."}],
      },
      {
        id: 'snaps', title: "Magnetic snaps",
        blocks: [{kind: 'text', text: "Magnets push and twist nearby stones across the slate. If two or more stones snap together—either from your drop or a cord tug—every clumped stone goes into your stash and your turn ends."}],
      },
      {
        id: 'controls', title: "Controls",
        blocks: [{kind: 'text', text: "Drag inside the ring to aim, drag the orbit dial to spin an edge stone, or drag the cord to tug. On a keyboard: **Arrow keys** aim (**Shift** for fine steps), **P** toggles Flat/On edge, **Q / E** or **[ / ]** spins an edge stone, and **Space** or **Enter** drops."}],
      },
      {
        id: 'settings', title: "Table settings",
        blocks: [{kind: 'text', text: "Choose starting stash (**Short**, **Classic**, **Long**), turn clock, and toggle **Cord tug**, plus house rules for **Cord loop** size and magnetic **Field guide**."}],
      },
      {
        id: 'solo', title: "Solo and pass & play",
        blocks: [{kind: 'text', text: "Challenge 1–3 NotSoBots (**Easy**, **Normal**, **Hard**) or pass one device locally between 2–4 players."}],
      },
    ],
  },
  es: {
    title: "Snap Ring",
    summary: "Coloca piedras magnéticas dentro del lazo de cuerda sin provocar que se choquen entre sí.",
    quick: [
      "Suelta una piedra dentro del lazo en cada turno. Quien vacíe su reserva gana.",
      "Las piedras que se atraigan y choquen vuelven a tu mano.",
    ],
    sections: [
      {
        id: 'starting', title: "Objetivo",
        blocks: [{kind: 'text', text: "Cada jugador empieza con la misma cantidad de piedras magnéticas alrededor de un lazo de cuerda sobre pizarra. Quien se quede sin piedras gana."}],
      },
      {
        id: 'poses', title: "Plana o de canto",
        blocks: [{kind: 'text', text: "Alterna entre **Plana** y **De canto** antes de soltar. En **De canto**, gira el anillo orbital que rodea la pieza para orientar sus polos."}],
      },
      {
        id: 'cord', title: "Mover la cuerda",
        blocks: [{kind: 'text', text: "Una vez por turno antes de colocar, agarra la cuerda directamente y muévela hasta **28 mm** para abrir hueco. Soltarla cerca del inicio cancela el tirón."}],
      },
      {
        id: 'snaps', title: "Choques magnéticos",
        blocks: [{kind: 'text', text: "Los campos empujan y tuercen las piezas cercanas. Si dos o más piedras se imantan y chocan, recoges todo el grupo y acaba tu turno."}],
      },
      {
        id: 'controls', title: "Controles",
        blocks: [{kind: 'text', text: "Arrastra para apuntar, usa el anillo orbital para girar de canto o agarra la cuerda. En teclado: **Flechas** mueven (**Mayús** para precisión), **P** cambia posición, **Q / E** gira de canto y **Espacio** o **Intro** suelta."}],
      },
      {
        id: 'settings', title: "Ajustes de mesa",
        blocks: [{kind: 'text', text: "Configura la **Reserva inicial** (**Corta**, **Clásica**, **Larga**), reloj de turno, **Tirón de cuerda** y el tamaño del lazo o la **Guía de campo**."}],
      },
      {
        id: 'solo', title: "Solo y local",
        blocks: [{kind: 'text', text: "Enfréntate a 1–3 bots NotSoBot (**Fácil**, **Normal**, **Difícil**) o juega **Pasa y juega** de 2 a 4 personas en un mismo dispositivo."}],
      },
    ],
  },
  pt: {
    title: "Snap Ring",
    summary: "Solte pedras magnéticas dentro da corda trançada sem deixá-las grudar umas nas outras.",
    quick: [
      "Coloque uma pedra dentro da corda por turno. Quem zerar a reserva primeiro vence.",
      "Qualquer pedra que grudar durante sua jogada volta para a sua mão.",
    ],
    sections: [
      {
        id: 'starting', title: "Objetivo",
        blocks: [{kind: 'text', text: "Cada jogador começa com o mesmo número de imãs pesados ao redor de uma corda trançada sobre ardósia. Vence quem zerar a mão primeiro."}],
      },
      {
        id: 'poses', title: "Chata ou em pé",
        blocks: [{kind: 'text', text: "Alterne entre **Chata** e **Em pé** antes de soltar. No modo **Em pé**, arraste o anel orbital ao redor da pedra para alinhar os polos magnéticos."}],
      },
      {
        id: 'cord', title: "Puxar a corda",
        blocks: [{kind: 'text', text: "Uma vez por turno antes de jogar, puxe a corda diretamente em até **28 mm** para ganhar espaço. Soltar perto do ponto inicial cancela com segurança."}],
      },
      {
        id: 'snaps', title: "Estalos magnéticos",
        blocks: [{kind: 'text', text: "Os campos repelem e giram pedras próximas. Se duas ou mais grudarem, todas do bloco vão para a sua reserva e a sua vez termina."}],
      },
      {
        id: 'controls', title: "Controles",
        blocks: [{kind: 'text', text: "Arraste dentro do aro para mirar, gire o anel orbital no modo **Em pé** ou puxe a corda. No teclado: **Setas** miram (**Shift** ajusta fino), **P** alterna Chata/Em pé, **Q / E** gira e **Espaço** ou **Enter** solta."}],
      },
      {
        id: 'settings', title: "Regras da mesa",
        blocks: [{kind: 'text', text: "Escolha **Reserva inicial**, relógio de turno e se **Puxar corda** fica ativo, além de tamanho da **Corda** e **Guia de campo**."}],
      },
      {
        id: 'solo', title: "Solo e Passa e Joga",
        blocks: [{kind: 'text', text: "Enfrente 1–3 bots NotSoBot (**Fácil**, **Normal**, **Difícil**) ou jogue **Passa e Joga** localmente com 2 a 4 pessoas."}],
      },
    ],
  },
} as const satisfies Wave2GuideLocaleMap<Wave2GuideSectionIds['snap-ring']>;

export type SnapRingGuideSectionId = Wave2GuideSectionIds['snap-ring'];
