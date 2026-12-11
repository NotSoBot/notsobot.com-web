import type {Wave2GuideLocaleMap, Wave2GuideSectionIds} from './schema';

export const bridgeGuide = {
  "en": {
    "title": "Contract Bridge",
    "summary": "Four players sit in two partnerships. Opposite seats share a score. The dealer starts the auction.",
    "quick": [
      "A bid promises six tricks plus its level. At the same level clubs, diamonds, hearts, spades and no trump rank in that order. An opponent can double and the bidding side can redouble. Three passes close a bid. Four opening passes repeat the deal.",
      "The first player on the winning side to name the final strain declares. The player on their left leads, then dummy is exposed. Declarer plays both hands. Follow suit whenever possible."
    ],
    "sections": [
      {
        "id": "starting",
        "title": "Partners",
        "blocks": [
          {
            "kind": "text",
            "text": "Four players sit in two partnerships. Opposite seats share a score. The dealer starts the auction."
          }
        ]
      },
      {
        "id": "auction",
        "title": "The auction",
        "blocks": [
          {
            "kind": "text",
            "text": "A bid promises six tricks plus its level. At the same level clubs, diamonds, hearts, spades and no trump rank in that order. An opponent can double and the bidding side can redouble. Three passes close a bid. Four opening passes repeat the deal."
          }
        ]
      },
      {
        "id": "house-system",
        "title": "The bots’ system",
        "blocks": [
          {
            "kind": "text",
            "text": "Opening a major shows five cards. A balanced 15–17 points opens 1NT. After 1NT, partner’s 2♣ asks for a four-card major. Reply 2♦ without one, otherwise name the major, hearts first. A natural overcall shows a five-card suit with two honors. A 1NT overcall shows 15–18 and a stopper. A takeout double of a one-level suit opening asks partner to name a suit. Redoubling after partner’s bid shows 10 or more points. Doubles of game-level contracts are for penalties."
          }
        ]
      },
      {
        "id": "dummy-and-play",
        "title": "Dummy and play",
        "blocks": [
          {
            "kind": "text",
            "text": "The first player on the winning side to name the final strain declares. The player on their left leads, then dummy is exposed. Declarer plays both hands. Follow suit whenever possible."
          }
        ]
      },
      {
        "id": "scoring",
        "title": "Chicago scoring",
        "blocks": [
          {
            "kind": "text",
            "text": "Neither side is vulnerable on deal one. The dealer’s side is vulnerable on deals two and three and both on deal four. Made contracts earn trick points, partscore or game bonuses, and any slam or double bonus. Defenders score undertricks."
          }
        ]
      },
      {
        "id": "keys",
        "title": "Controls",
        "blocks": [
          {
            "kind": "text",
            "text": "Choose a level and strain or pass. During play, select a legal card and play it. The same controls play the dummy."
          }
        ]
      },
      {
        "id": "settings",
        "title": "Match length",
        "blocks": [
          {
            "kind": "text",
            "text": "Play four or eight scored deals. The vulnerability cycle repeats after four."
          }
        ]
      },
      {
        "id": "solo",
        "title": "Practice",
        "blocks": [
          {
            "kind": "text",
            "text": "Practice in your browser with three bots. The auction and scoring use the room rules."
          }
        ]
      },
      {
        "id": "rooms",
        "title": "Room play",
        "blocks": [
          {
            "kind": "text",
            "text": "Invite players or fill open seats with bots. Spectators see the auction and exposed dummy."
          }
        ]
      }
    ]
  },
  "es": {
    "title": "Contract Bridge",
    "summary": "Cuatro jugadores forman dos parejas. Los asientos opuestos comparten la puntuación. El repartidor abre la subasta.",
    "quick": [
      "Cada oferta promete seis bazas más su nivel. A igual nivel suben tréboles, diamantes, corazones, picas y sin triunfo. El rival puede doblar y la pareja que subastó puede redoblar. Tres pasos cierran la oferta y cuatro pasos iniciales repiten la mano.",
      "Declara el primer miembro de la pareja ganadora que nombró la denominación final. Sale el rival de su izquierda y se muestra el muerto. El declarante juega ambas manos. Sigue el palo si puedes."
    ],
    "sections": [
      {
        "id": "starting",
        "title": "Parejas",
        "blocks": [
          {
            "kind": "text",
            "text": "Cuatro jugadores forman dos parejas. Los asientos opuestos comparten la puntuación. El repartidor abre la subasta."
          }
        ]
      },
      {
        "id": "auction",
        "title": "La subasta",
        "blocks": [
          {
            "kind": "text",
            "text": "Cada oferta promete seis bazas más su nivel. A igual nivel suben tréboles, diamantes, corazones, picas y sin triunfo. El rival puede doblar y la pareja que subastó puede redoblar. Tres pasos cierran la oferta y cuatro pasos iniciales repiten la mano."
          }
        ]
      },
      {
        "id": "house-system",
        "title": "Sistema de los bots",
        "blocks": [
          {
            "kind": "text",
            "text": "La apertura de un mayor promete cinco cartas. Con 15–17 puntos equilibrados se abre 1ST. La respuesta 2♣ pregunta por un mayor de cuatro cartas. Contesta 2♦ sin mayor o anuncia el mayor, primero corazones. Una intervención natural muestra cinco cartas con dos honores. La intervención 1ST promete 15–18 y parada. El doblo de petición tras una apertura de uno a palo pide al compañero elegir palo. Tras el doblo rival se redobla con diez puntos o más. Los doblos a nivel de manga son penales."
          }
        ]
      },
      {
        "id": "dummy-and-play",
        "title": "El muerto",
        "blocks": [
          {
            "kind": "text",
            "text": "Declara el primer miembro de la pareja ganadora que nombró la denominación final. Sale el rival de su izquierda y se muestra el muerto. El declarante juega ambas manos. Sigue el palo si puedes."
          }
        ]
      },
      {
        "id": "scoring",
        "title": "Puntuación Chicago",
        "blocks": [
          {
            "kind": "text",
            "text": "Nadie es vulnerable en la primera mano. La pareja del repartidor lo es en la segunda y tercera y ambas en la cuarta. El contrato cumplido suma bazas y primas por parcial, manga, slam y doblaje. La defensa cobra las multas."
          }
        ]
      },
      {
        "id": "keys",
        "title": "Controles",
        "blocks": [
          {
            "kind": "text",
            "text": "Elige nivel y denominación o pasa. Selecciona una carta legal y juégala, también para el muerto."
          }
        ]
      },
      {
        "id": "settings",
        "title": "Duración",
        "blocks": [
          {
            "kind": "text",
            "text": "Juega cuatro u ocho manos puntuadas. La vulnerabilidad se repite tras cuatro."
          }
        ]
      },
      {
        "id": "solo",
        "title": "Práctica",
        "blocks": [
          {
            "kind": "text",
            "text": "Practica en tu navegador con tres bots y las reglas de la sala."
          }
        ]
      },
      {
        "id": "rooms",
        "title": "Sala",
        "blocks": [
          {
            "kind": "text",
            "text": "Invita jugadores o completa con bots. Los espectadores ven la subasta y el muerto expuesto."
          }
        ]
      }
    ]
  },
  "pt": {
    "title": "Contract Bridge",
    "summary": "Quatro pessoas formam duas duplas. Os assentos opostos compartilham os pontos. O carteador abre o leilão.",
    "quick": [
      "Cada lance promete seis vazas mais o nível. No mesmo nível, a ordem é paus, ouros, copas, espadas e sem trunfo. O adversário pode dobrar e a dupla que abriu pode redobrar. Três passos encerram o leilão e quatro passos iniciais repetem a mão.",
      "Declara quem primeiro anunciou a denominação final na dupla vencedora. O adversário à esquerda sai e o morto abre a mão. O declarante joga as duas mãos. Siga o naipe quando puder."
    ],
    "sections": [
      {
        "id": "starting",
        "title": "Duplas",
        "blocks": [
          {
            "kind": "text",
            "text": "Quatro pessoas formam duas duplas. Os assentos opostos compartilham os pontos. O carteador abre o leilão."
          }
        ]
      },
      {
        "id": "auction",
        "title": "O leilão",
        "blocks": [
          {
            "kind": "text",
            "text": "Cada lance promete seis vazas mais o nível. No mesmo nível, a ordem é paus, ouros, copas, espadas e sem trunfo. O adversário pode dobrar e a dupla que abriu pode redobrar. Três passos encerram o leilão e quatro passos iniciais repetem a mão."
          }
        ]
      },
      {
        "id": "house-system",
        "title": "Sistema dos bots",
        "blocks": [
          {
            "kind": "text",
            "text": "A abertura em naipe maior promete cinco cartas. Com mão equilibrada de 15–17 pontos, abra 1ST. A resposta 2♣ pergunta por um maior de quatro cartas. Responda 2♦ sem maior ou mostre o maior, primeiro copas. Uma intervenção natural mostra cinco cartas com duas honras. A intervenção 1ST promete 15–18 com parada. A dobra de chamada sobre abertura de um em naipe pede ao parceiro que escolha um naipe. Após dobra adversária, redobre com dez pontos ou mais. Dobras ao nível de game são penais."
          }
        ]
      },
      {
        "id": "dummy-and-play",
        "title": "O morto",
        "blocks": [
          {
            "kind": "text",
            "text": "Declara quem primeiro anunciou a denominação final na dupla vencedora. O adversário à esquerda sai e o morto abre a mão. O declarante joga as duas mãos. Siga o naipe quando puder."
          }
        ]
      },
      {
        "id": "scoring",
        "title": "Pontuação Chicago",
        "blocks": [
          {
            "kind": "text",
            "text": "Ninguém está vulnerável na primeira mão. A dupla do carteador está na segunda e terceira e ambas na quarta. O contrato cumprido rende pontos de vazas e bônus de parcial, game, slam e dobra. A defesa marca as quedas."
          }
        ]
      },
      {
        "id": "keys",
        "title": "Controles",
        "blocks": [
          {
            "kind": "text",
            "text": "Escolha o nível e a denominação ou passe. Selecione uma carta válida e jogue, inclusive pelo morto."
          }
        ]
      },
      {
        "id": "settings",
        "title": "Duração",
        "blocks": [
          {
            "kind": "text",
            "text": "Jogue quatro ou oito mãos pontuadas. A vulnerabilidade se repete após quatro."
          }
        ]
      },
      {
        "id": "solo",
        "title": "Prática",
        "blocks": [
          {
            "kind": "text",
            "text": "Pratique no navegador com três bots e as regras da sala."
          }
        ]
      },
      {
        "id": "rooms",
        "title": "Sala",
        "blocks": [
          {
            "kind": "text",
            "text": "Convide jogadores ou complete com bots. Espectadores acompanham o leilão e o morto aberto."
          }
        ]
      }
    ]
  }
} satisfies Wave2GuideLocaleMap<Wave2GuideSectionIds['bridge']>;
