import type { Wave2GuideLocaleMap, Wave2GuideSectionIds } from './schema';

export const beloteGuide = {
  en: {
    title: "Belote",
    summary: "Choose trump with your partner or bid a contract in Coinche.",
    quick: [
      "The jack and nine are the strongest trumps. Off suit, ace and ten lead.",
      "Follow suit. If a rival is winning and you are void, trump if you can.",
    ],
    sections: [
      {
        id: 'starting', title: "First deal",
        blocks: [{kind: 'text', text: "Two pairs play counterclockwise with **32 cards**, seven through ace. In Belote start with five each. Take the exposed suit or pass. After four passes choose another suit or pass. Eight passes redeal. The taker gets the exposed card and everyone finishes with eight cards."}],
      },
      {
        id: 'belote-and-coinche', title: "Bidding in Coinche",
        blocks: [{kind: 'text', text: "In **Coinche** start with eight. Bid a suit and **80–160** by tens, or **250** for every trick. You may bid after passing. Three passes close a bid. Coinche doubles the opposing bid and surcoinche quadruples it."}],
      },
      {
        id: 'announcements', title: "Belote and announcements",
        blocks: [{kind: 'text', text: "Play both trump **K and Q** from one hand for 20, even if the contract fails. With announcements on, runs of 3, 4 or 5 score 20, 50 or 100. Four jacks score 200, four nines 150, four aces, tens, kings or queens 100. Only the side with the best announcement scores its combinations after the first trick."}],
      },
      {
        id: 'playing', title: "How to play",
        blocks: [{kind: 'text', text: "Trumps rank **J 9 A 10 K Q 8 7**. Other suits rank **A 10 K Q J 9 8 7**. When trump is led, overtake if possible, even over your partner. If void in a plain suit, discard freely when your partner leads the trick. Otherwise trump and overtrump if you can."}],
      },
      {
        id: 'scoring', title: "Scoring",
        blocks: [{kind: 'text', text: "Cards total 152 and the last trick adds 10. A sweep is worth 250. In Belote the takers must outscore the defense. A tie carries the takers’ share forward. In Coinche make the bid to add its value to your points. On failure the defense gets 160 plus the bid."}],
      },
      {
        id: 'keys', title: "Keys and controller",
        blocks: [{kind: 'text', text: "In the auction, move left or right through the choices and confirm with **A** or **Enter**. With focus in the auction, **1–4** select spades, hearts, diamonds or clubs. **P** passes. In Coinche, **↑ ↓** change the bid and **C** doubles or redoubles."}, {kind: 'text', text: "Tap a card to lift it, then tap again to play. Use the **arrow keys** to move. Press **Enter** or **Space** once to lift a card and again to play it. Hold **L** to review the last trick. On a controller, use the D-pad to reach your hand, then press **A** to lift and **A** again to play."}],
      },
      {
        id: 'settings', title: "Match settings",
        blocks: [{kind: 'text', text: "Choose **501 or 1,000** for Belote and **1,000 or 2,000** for Coinche. Check announcements before the deal."}],
      },
      {
        id: 'solo', title: "Solo practice",
        blocks: [{kind: 'text', text: "Practice counting trumps against NotSoBot. The trump jack and nine alone are worth **34 points**."}],
      },
      {
        id: 'rooms', title: "Playing in a room",
        blocks: [{kind: 'text', text: "Your partner sits opposite. Open a player’s announcement to check the cards shown after the first trick."}],
      },
    ],
  },
  es: {
    title: "Belote",
    summary: "Elige triunfo con tu pareja o puja por un contrato en Coinche.",
    quick: [
      "La jota y el nueve mandan en triunfo. En los otros palos mandan el as y el diez.",
      "Sigue el palo. Si te falta y gana un rival, juega triunfo si puedes.",
    ],
    sections: [
      {
        id: 'starting', title: "Reparto",
        blocks: [{kind: 'text', text: "Dos parejas juegan en sentido antihorario con **32 cartas**, del siete al as. En Belote empiezas con cinco. Acepta el palo descubierto o pasa. Tras cuatro pases elige otro palo o pasa. Ocho pases llevan a otro reparto. Quien acepta recibe la carta descubierta y todos completan ocho cartas."}],
      },
      {
        id: 'belote-and-coinche', title: "La puja en Coinche",
        blocks: [{kind: 'text', text: "En **Coinche** empiezas con ocho. Puja por un palo de **80 a 160** de diez en diez, o **250** por todas las bazas. Puedes volver a pujar tras pasar. Tres pases cierran una puja. Coinche dobla la puja rival y surcoinche la cuadruplica."}],
      },
      {
        id: 'announcements', title: "Belote y anuncios",
        blocks: [{kind: 'text', text: "Juega **K y Q** de triunfo de la misma mano para sumar 20 incluso si fallas el contrato. Con anuncios, las escaleras de 3, 4 o 5 valen 20, 50 o 100. Cuatro jotas valen 200, cuatro nueves 150 y cuatro ases, dieces, reyes o reinas 100. Solo la pareja con el mejor anuncio suma sus combinaciones tras la primera baza."}],
      },
      {
        id: 'playing', title: "Cómo jugar",
        blocks: [{kind: 'text', text: "El triunfo sigue **J 9 A 10 K Q 8 7**. Los demás palos siguen **A 10 K Q J 9 8 7**. Si se sale de triunfo, supera al mayor si puedes, incluso al de tu pareja. Si te falta un palo normal y gana tu pareja, descarta libremente. Si gana un rival, falla y supera el triunfo si puedes."}],
      },
      {
        id: 'scoring', title: "Puntuación",
        blocks: [{kind: 'text', text: "Las cartas suman 152 y la última baza añade 10. Ganarlas todas vale 250. En Belote hay que superar a la defensa. En empate, los puntos de quien aceptó se acumulan para la próxima mano. En Coinche, cumplir añade la puja a tus puntos. Si fallas, la defensa suma 160 más la puja."}],
      },
      {
        id: 'keys', title: "Teclado y mando",
        blocks: [{kind: 'text', text: "En la subasta, muévete a izquierda o derecha y confirma con **A** o **Intro**. Con el foco en la subasta, **1–4** eligen picas, corazones, diamantes o tréboles. **P** pasa. En Coinche, **↑ ↓** cambian la puja y **C** dobla o redobla."}, {kind: 'text', text: "Toca una carta para levantarla y otra vez para jugarla. Muévete con las **flechas**. Pulsa **Intro** o **Espacio** una vez para levantar la carta y otra para jugarla. Mantén pulsada la **L** para ver la última baza. Con mando, usa la cruceta para llegar a tu mano y pulsa **A** para levantar la carta y **A** de nuevo para jugarla."}],
      },
      {
        id: 'settings', title: "Ajustes de partida",
        blocks: [{kind: 'text', text: "Elige **501 o 1000** en Belote y **1000 o 2000** en Coinche. Revisa los anuncios antes del reparto."}],
      },
      {
        id: 'solo', title: "Práctica en solitario",
        blocks: [{kind: 'text', text: "Practica la cuenta de triunfos contra NotSoBot. Solo la jota y el nueve de triunfo ya suman **34 puntos**."}],
      },
      {
        id: 'rooms', title: "Jugar en sala",
        blocks: [{kind: 'text', text: "Tu pareja se sienta enfrente. Abre el anuncio de un jugador para consultar las cartas que mostró tras la primera baza."}],
      },
    ],
  },
  pt: {
    title: "Belote",
    summary: "Escolha o trunfo com sua dupla ou dispute um contrato em Coinche.",
    quick: [
      "Valete e nove são os maiores trunfos. Nos outros naipes mandam o ás e o dez.",
      "Siga o naipe. Se faltar e um rival estiver ganhando, corte se puder.",
    ],
    sections: [
      {
        id: 'starting', title: "Distribuição",
        blocks: [{kind: 'text', text: "Duas duplas jogam no sentido anti-horário com **32 cartas**, do sete ao ás. Em Belote, comece com cinco. Aceite o naipe virado ou passe. Após quatro passes escolha outro naipe ou passe. Oito passes levam a nova distribuição. Quem aceita fica com a carta virada e todos completam oito."}],
      },
      {
        id: 'belote-and-coinche', title: "Leilão em Coinche",
        blocks: [{kind: 'text', text: "Em **Coinche** comece com oito. Escolha um naipe e peça de **80 a 160** de dez em dez, ou **250** por todas as vazas. Pode voltar a dar lance após passar. Três passes fecham o lance. Coinche dobra o lance rival e surcoinche quadruplica."}],
      },
      {
        id: 'announcements', title: "Belote e anúncios",
        blocks: [{kind: 'text', text: "Jogue **K e Q** de trunfo da mesma mão para somar 20 mesmo se perder o contrato. Com anúncios, sequências de 3, 4 ou 5 valem 20, 50 ou 100. Quatro valetes valem 200, quatro noves 150 e quatro ases, dez, reis ou damas 100. Só a dupla com o melhor anúncio soma suas combinações após a primeira vaza."}],
      },
      {
        id: 'playing', title: "Como jogar",
        blocks: [{kind: 'text', text: "O trunfo segue **J 9 A 10 K Q 8 7**. Os outros naipes seguem **A 10 K Q J 9 8 7**. Na saída de trunfo supere a maior carta se puder, mesmo a da sua dupla. Sem o naipe comum, descarte à vontade se sua dupla estiver ganhando. Caso contrário, corte e supere o trunfo se possível."}],
      },
      {
        id: 'scoring', title: "Pontuação",
        blocks: [{kind: 'text', text: "As cartas somam 152 e a última vaza dá 10. Ganhar todas vale 250. Em Belote é preciso superar a defesa. No empate a parte de quem aceitou fica para a próxima mão. Em Coinche, cumprir soma o lance aos seus pontos. Se falhar, a defesa ganha 160 mais o lance."}],
      },
      {
        id: 'keys', title: "Teclado e controle",
        blocks: [{kind: 'text', text: "No leilão, vá para a esquerda ou direita e confirme com **A** ou **Enter**. Com o foco no leilão, **1–4** escolhem espadas, copas, ouros ou paus. **P** passa. No Coinche, **↑ ↓** mudam o lance e **C** dobra ou redobra."}, {kind: 'text', text: "Toque numa carta para levantá-la e de novo para jogar. Use as **setas** para navegar. Pressione **Enter** ou **Espaço** uma vez para levantar a carta e outra para jogá-la. Segure **L** para rever a última vaza. No controle, use o direcional para chegar à mão e aperte **A** para levantar a carta e **A** de novo para jogá-la."}],
      },
      {
        id: 'settings', title: "Configurações da partida",
        blocks: [{kind: 'text', text: "Escolha **501 ou 1.000** em Belote e **1.000 ou 2.000** em Coinche. Confira os anúncios antes da distribuição."}],
      },
      {
        id: 'solo', title: "Treino solo",
        blocks: [{kind: 'text', text: "Treine contar trunfos contra o NotSoBot. Só o valete e o nove de trunfo já somam **34 pontos**."}],
      },
      {
        id: 'rooms', title: "Jogo em sala",
        blocks: [{kind: 'text', text: "Sua dupla senta à sua frente. Abra o anúncio de um jogador para conferir as cartas mostradas após a primeira vaza."}],
      },
    ],
  },
} satisfies Wave2GuideLocaleMap<Wave2GuideSectionIds['belote']>;
