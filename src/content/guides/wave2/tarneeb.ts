import type { Wave2GuideLocaleMap, Wave2GuideSectionIds } from './schema';

export const tarneebGuide = {
  en: {
    title: "Tarneeb",
    summary: "Promise seven to thirteen tricks, name trump and lead your team to the target.",
    quick: [
      "A pass is final. The high bidder names trump and leads.",
      "Follow suit when you can. Count tricks with your partner.",
    ],
    sections: [
      {
        id: 'starting', title: "First deal",
        blocks: [{kind: 'text', text: "Deal **13 cards** to each of four players. Partners sit opposite. The player to the dealer’s right opens the auction and play runs counterclockwise."}],
      },
      {
        id: 'auction', title: "Bidding",
        blocks: [{kind: 'text', text: "Bid **7–13** above the last bid or pass. Three passes leave one bidder. Thirteen closes the auction immediately. If everyone passes, the same dealer deals again."}],
      },
      {
        id: 'playing', title: "How to play",
        blocks: [{kind: 'text', text: "The bidder chooses one of four suits as trump. Ace is high, then K, Q, J, 10 down to 2. Highest trump wins, otherwise highest of the suit led. If void, you may discard. The winner leads next."}],
      },
      {
        id: 'scoring', title: "Scoring",
        blocks: [{kind: 'text', text: "Make the bid to score every trick taken. Defenders get zero. Fall short and lose the bid while defenders score their tricks. Take all 13 for **16**, or **26** if you bid 13. Fail a bid of 13 and lose **16** while defenders score double."}],
      },
      {
        id: 'keys', title: "Keys and controller",
        blocks: [{kind: 'text', text: "Tap a card to lift it, then tap again to play. Use the **arrow keys** to move. Press **Enter** or **Space** once to lift a card and again to play it. Hold **L** to review the last trick. On a controller, use the D-pad to reach your hand, then press **A** to lift and **A** again to play."}],
      },
      {
        id: 'settings', title: "Match settings",
        blocks: [{kind: 'text', text: "Play to **31 or 41**. Both scores carry from hand to hand."}],
      },
      {
        id: 'solo', title: "Solo practice",
        blocks: [{kind: 'text', text: "Practice bidding with NotSoBot. Count winners in your longest suit, then add likely winners in the others."}],
      },
      {
        id: 'rooms', title: "Playing in a room",
        blocks: [{kind: 'text', text: "Your bid is for both players. If you bid eight and each partner takes four, the team earns eight."}],
      },
    ],
  },
  es: {
    title: "Tarneeb",
    summary: "Promete entre siete y trece bazas, elige triunfo y abre el juego.",
    quick: [
      "Pasar es definitivo. Quien más puja elige triunfo y sale.",
      "Asiste al palo si puedes. Suma tus bazas a las de tu pareja.",
    ],
    sections: [
      {
        id: 'starting', title: "Reparto",
        blocks: [{kind: 'text', text: "Se dan **13 cartas** a cada persona. Las parejas se sientan enfrente. Empieza la puja quien está a la derecha de quien reparte. Se juega en sentido antihorario."}],
      },
      {
        id: 'auction', title: "La puja",
        blocks: [{kind: 'text', text: "Puja de **7 a 13** superando la oferta anterior o pasa. Tres pases dejan una sola puja. Trece cierra la subasta de inmediato. Si todos pasan, vuelve a repartir la misma persona."}],
      },
      {
        id: 'playing', title: "Cómo jugar",
        blocks: [{kind: 'text', text: "Quien gana elige un palo de triunfo. Manda el as, seguido de K, Q, J y del 10 al 2. Gana el mayor triunfo o la mayor del palo de salida. Si te falta ese palo, puedes descartar. Quien gana vuelve a salir."}],
      },
      {
        id: 'scoring', title: "Puntuación",
        blocks: [{kind: 'text', text: "Al cumplir sumas las bazas ganadas y la defensa se queda a cero. Al fallar restas la puja y la defensa suma sus bazas. Ganar las 13 vale **16**, o **26** si pujaste 13. Fallar una puja de 13 resta **16** y la defensa puntúa doble."}],
      },
      {
        id: 'keys', title: "Teclado y mando",
        blocks: [{kind: 'text', text: "Toca una carta para levantarla y otra vez para jugarla. Muévete con las **flechas**. Pulsa **Intro** o **Espacio** una vez para levantar la carta y otra para jugarla. Mantén pulsada la **L** para ver la última baza. Con mando, usa la cruceta para llegar a tu mano y pulsa **A** para levantar la carta y **A** de nuevo para jugarla."}],
      },
      {
        id: 'settings', title: "Ajustes de partida",
        blocks: [{kind: 'text', text: "Juega a **31 o 41**. Las puntuaciones se acumulan de mano en mano."}],
      },
      {
        id: 'solo', title: "Práctica en solitario",
        blocks: [{kind: 'text', text: "Practica la puja con NotSoBot. Cuenta las bazas seguras de tu palo largo y añade las probables de otros palos."}],
      },
      {
        id: 'rooms', title: "Jugar en sala",
        blocks: [{kind: 'text', text: "La puja es por la pareja. Si pides ocho y cada uno gana cuatro, sumáis ocho."}],
      },
    ],
  },
  pt: {
    title: "Tarneeb",
    summary: "Prometa de sete a treze vazas, escolha o trunfo e faça a primeira saída.",
    quick: [
      "O passe é definitivo. Quem dá o maior lance escolhe o trunfo e sai.",
      "Siga o naipe se puder. Some suas vazas às da sua dupla.",
    ],
    sections: [
      {
        id: 'starting', title: "Distribuição",
        blocks: [{kind: 'text', text: "Cada pessoa recebe **13 cartas**. As duplas sentam frente a frente. Quem está à direita de quem deu abre o leilão. O jogo segue no sentido anti-horário."}],
      },
      {
        id: 'auction', title: "Leilão",
        blocks: [{kind: 'text', text: "Dê um lance de **7 a 13** acima do anterior ou passe. Três passes deixam um vencedor. Treze encerra o leilão na hora. Se todos passarem, a mesma pessoa distribui de novo."}],
      },
      {
        id: 'playing', title: "Como jogar",
        blocks: [{kind: 'text', text: "Quem vence escolhe um naipe de trunfo. O ás é a maior carta, seguido de K, Q, J e do 10 ao 2. Ganha o maior trunfo ou a maior do naipe de saída. Se faltar esse naipe, pode descartar. Quem ganha sai de novo."}],
      },
      {
        id: 'scoring', title: "Pontuação",
        blocks: [{kind: 'text', text: "Ao cumprir, some as vazas ganhas e a defesa fica com zero. Se falhar, perca o valor do lance e a defesa soma as vazas dela. Levar todas vale **16**, ou **26** se pediu 13. Falhar num lance de 13 tira **16** e a defesa pontua em dobro."}],
      },
      {
        id: 'keys', title: "Teclado e controle",
        blocks: [{kind: 'text', text: "Toque numa carta para levantá-la e de novo para jogar. Use as **setas** para navegar. Pressione **Enter** ou **Espaço** uma vez para levantar a carta e outra para jogá-la. Segure **L** para rever a última vaza. No controle, use o direcional para chegar à mão e aperte **A** para levantar a carta e **A** de novo para jogá-la."}],
      },
      {
        id: 'settings', title: "Configurações da partida",
        blocks: [{kind: 'text', text: "Jogue até **31 ou 41**. Os placares se acumulam a cada mão."}],
      },
      {
        id: 'solo', title: "Treino solo",
        blocks: [{kind: 'text', text: "Treine os lances com o NotSoBot. Conte as vazas certas do naipe mais longo e acrescente as prováveis dos outros."}],
      },
      {
        id: 'rooms', title: "Jogo em sala",
        blocks: [{kind: 'text', text: "O lance vale pela dupla. Se pedir oito e cada pessoa fizer quatro, a dupla soma oito."}],
      },
    ],
  },
} satisfies Wave2GuideLocaleMap<Wave2GuideSectionIds['tarneeb']>;
