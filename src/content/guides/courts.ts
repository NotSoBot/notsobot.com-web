import type {Guide} from './types';

export const courtGuidesEN = {
  'four-square': {
    title: 'Four Square',
    summary: 'Square 4 is the king.',
    quick: [
      'Square 4 is the king. When someone is out, the seats below move up. Extra players enter square 1 from the queue.',
      'The king serves. Pick another occupied square and a shot, then serve. On a return, strike after the first bounce when the timing prompt opens. A second bounce ends the rally.',
      'Before serving, the king may select a rule. Clockwise fixes the next square, Hot potato shortens return windows, and No spikes restricts the available shots.',
    ],
    sections: [
      {
        id: 'court-and-queue',
        title: 'The court',
        blocks: [
          {
            kind: 'text',
            text: 'Square 4 is the king. When someone is out, the seats below move up. Extra players enter square 1 from the queue.',
          },
        ],
      },
      {
        id: 'serving-and-volleys',
        title: 'Serving and returning',
        blocks: [
          {
            kind: 'text',
            text: 'The king serves. Pick another occupied square and a shot, then serve. On a return, strike after the first bounce when the timing prompt opens. A second bounce ends the rally.',
          },
        ],
      },
      {
        id: 'kings-rules',
        title: 'House rules',
        blocks: [
          {
            kind: 'text',
            text: 'Before serving, the king may select a rule. Clockwise fixes the next square, Hot potato shortens return windows, and No spikes restricts the available shots.',
          },
        ],
      },
      {
        id: 'formats',
        title: 'Scoring',
        blocks: [
          {
            kind: 'text',
            text: 'In King points, earn points by holding the king’s square through a rally or knocking someone out. In Elimination, everyone starts with three lives. The last player standing wins.',
          },
        ],
      },
    ],
  },
  tetherball: {
    title: 'Tetherball',
    summary: 'Two players strike in opposite directions.',
    quick: [
      'Two players strike in opposite directions. Select a shot and serve power, then serve to set the ball orbiting.',
      'Strike when the ball reaches your window. Reverse changes the orbit, a high lob tightens the next timing window, and a tap lets you control the wrap.',
      'Wind the rope around the pole in your direction to the selected wrap count. A rope-touch foul gives the round to the other player. The room plays the best of one, three or five rounds.',
    ],
    sections: [
      {
        id: 'serving',
        title: 'The serve',
        blocks: [
          {
            kind: 'text',
            text: 'Two players strike in opposite directions. Select a shot and serve power, then serve to set the ball orbiting.',
          },
        ],
      },
      {
        id: 'striking',
        title: 'Returning the ball',
        blocks: [
          {
            kind: 'text',
            text: 'Strike when the ball reaches your window. Reverse changes the orbit, a high lob tightens the next timing window, and a tap lets you control the wrap.',
          },
        ],
      },
      {
        id: 'wraps-and-fouls',
        title: 'Winning rounds',
        blocks: [
          {
            kind: 'text',
            text: 'Wind the rope around the pole in your direction to the selected wrap count. A rope-touch foul gives the round to the other player. The room plays the best of one, three or five rounds.',
          },
        ],
      },
    ],
  },
  'die-toss': {
    title: 'Die Toss',
    summary: 'Toss a die over the far edge and catch your opponent’s returns.',
    quick: [
      'Choose an aim and power and press Toss, or swipe up across the table. A longer swipe throws higher. Angle it left or right to steer. The die must reach 2.4 metres above the tabletop and first land on the far half. The aim guide and wind are room settings.',
      'When a legal die goes over the far edge or clips a cup, press Catch in the timing window to save the points. Reaching early briefly locks your next attempt.',
      'An uncaught edge earns one point, a cup clip earns two, and landing in a cup earns three. With Fife enabled, defenders can claim a stopped five for one point. Play to seven or eleven, optionally by two.',
    ],
    sections: [
      {
        id: 'tossing',
        title: 'The toss',
        blocks: [
          {
            kind: 'text',
            text: 'Choose an aim and power and press Toss, or swipe up across the table. A longer swipe throws higher. Angle it left or right to steer. The die must reach 2.4 metres above the tabletop and first land on the far half. The aim guide and wind are room settings.',
          },
        ],
      },
      {
        id: 'catching',
        title: 'Defending',
        blocks: [
          {
            kind: 'text',
            text: 'When a legal die goes over the far edge or clips a cup, press Catch in the timing window to save the points. Reaching early briefly locks your next attempt.',
          },
        ],
      },
      {
        id: 'scoring',
        title: 'Scoring',
        blocks: [
          {
            kind: 'text',
            text: 'An uncaught edge earns one point, a cup clip earns two, and landing in a cup earns three. With Fife enabled, defenders can claim a stopped five for one point. Play to seven or eleven, optionally by two.',
          },
        ],
      },
      {
        id: 'doubles',
        title: 'Partners',
        blocks: [
          {
            kind: 'text',
            text: 'Doubles needs four seats. Partners on each side alternate throws. Either defender may catch for the team.',
          },
        ],
      },
    ],
  },
} satisfies {[K in 'four-square' | 'tetherball' | 'die-toss']: Guide<K>};

export const courtGuidesES = {
  'four-square': {
    title: 'Cuatro cuadrados',
    summary: 'El cuadro 4 es el del rey.',
    quick: [
      'El cuadro 4 es el del rey. Cuando alguien queda fuera, los puestos inferiores avanzan. Quien espera en la fila entra al cuadro 1.',
      'El rey saca. Elige otro cuadro ocupado y un golpe, y saca. Para devolver, golpea tras el primer bote cuando se abra la ventana. El segundo bote termina el intercambio.',
      'Antes de sacar, el rey puede elegir una regla. Horario fija el siguiente cuadro, Patata caliente acorta el tiempo de devolución y Sin remates limita los golpes.',
    ],
    sections: [
      {
        id: 'court-and-queue',
        title: 'La cancha',
        blocks: [
          {
            kind: 'text',
            text: 'El cuadro 4 es el del rey. Cuando alguien queda fuera, los puestos inferiores avanzan. Quien espera en la fila entra al cuadro 1.',
          },
        ],
      },
      {
        id: 'serving-and-volleys',
        title: 'Sacar y devolver',
        blocks: [
          {
            kind: 'text',
            text: 'El rey saca. Elige otro cuadro ocupado y un golpe, y saca. Para devolver, golpea tras el primer bote cuando se abra la ventana. El segundo bote termina el intercambio.',
          },
        ],
      },
      {
        id: 'kings-rules',
        title: 'Reglas del rey',
        blocks: [
          {
            kind: 'text',
            text: 'Antes de sacar, el rey puede elegir una regla. Horario fija el siguiente cuadro, Patata caliente acorta el tiempo de devolución y Sin remates limita los golpes.',
          },
        ],
      },
      {
        id: 'formats',
        title: 'Puntuación',
        blocks: [
          {
            kind: 'text',
            text: 'En Puntos del rey, ganas puntos al conservar el cuadro del rey durante un intercambio o al eliminar a alguien. En Eliminación, cada jugador tiene tres vidas. Gana el último en pie.',
          },
        ],
      },
    ],
  },
  tetherball: {
    title: 'Pelota al poste',
    summary: 'Dos jugadores golpean en sentidos opuestos.',
    quick: [
      'Dos jugadores golpean en sentidos opuestos. Elige golpe y potencia de saque, y saca para poner la pelota en órbita.',
      'Golpea cuando la pelota llegue a tu ventana. Invertir cambia la órbita, un globo alto acorta la siguiente ventana y un toque permite controlar la vuelta.',
      'Enrolla la cuerda en tu dirección hasta alcanzar el número de vueltas elegido. Una falta por tocar la cuerda concede la ronda al rival. La partida es al mejor de una, tres o cinco rondas.',
    ],
    sections: [
      {
        id: 'serving',
        title: 'El saque',
        blocks: [
          {
            kind: 'text',
            text: 'Dos jugadores golpean en sentidos opuestos. Elige golpe y potencia de saque, y saca para poner la pelota en órbita.',
          },
        ],
      },
      {
        id: 'striking',
        title: 'Devolver la pelota',
        blocks: [
          {
            kind: 'text',
            text: 'Golpea cuando la pelota llegue a tu ventana. Invertir cambia la órbita, un globo alto acorta la siguiente ventana y un toque permite controlar la vuelta.',
          },
        ],
      },
      {
        id: 'wraps-and-fouls',
        title: 'Ganar rondas',
        blocks: [
          {
            kind: 'text',
            text: 'Enrolla la cuerda en tu dirección hasta alcanzar el número de vueltas elegido. Una falta por tocar la cuerda concede la ronda al rival. La partida es al mejor de una, tres o cinco rondas.',
          },
        ],
      },
    ],
  },
  'die-toss': {
    title: 'Lanzamiento de dado',
    summary: 'Lanza el dado por el borde opuesto y atrapa los tiros del rival.',
    quick: [
      'Elige la dirección y la potencia y pulsa Lanzar, o desliza hacia arriba en la mesa. Un gesto más largo lanza el dado más alto. Inclínalo hacia un lado para apuntar. El dado debe elevarse 2,4 metros sobre la mesa y caer primero en la mitad opuesta. La guía de tiro y el viento se ajustan en la sala.',
      'Cuando un dado válido sale por el borde rival o roza un vaso, pulsa Atrapar durante la ventana para evitar los puntos. Un intento temprano bloquea brevemente el siguiente.',
      'Un dado que sale por el borde sin ser atrapado vale un punto, rozar un vaso vale dos y encestarlo vale tres. Con la regla del cinco, la defensa puede cantar un cinco inmóvil para ganar un punto. Se juega a siete u once con ventaja de dos opcional.',
    ],
    sections: [
      {
        id: 'tossing',
        title: 'El lanzamiento',
        blocks: [
          {
            kind: 'text',
            text: 'Elige la dirección y la potencia y pulsa Lanzar, o desliza hacia arriba en la mesa. Un gesto más largo lanza el dado más alto. Inclínalo hacia un lado para apuntar. El dado debe elevarse 2,4 metros sobre la mesa y caer primero en la mitad opuesta. La guía de tiro y el viento se ajustan en la sala.',
          },
        ],
      },
      {
        id: 'catching',
        title: 'Defender',
        blocks: [
          {
            kind: 'text',
            text: 'Cuando un dado válido sale por el borde rival o roza un vaso, pulsa Atrapar durante la ventana para evitar los puntos. Un intento temprano bloquea brevemente el siguiente.',
          },
        ],
      },
      {
        id: 'scoring',
        title: 'Puntuación',
        blocks: [
          {
            kind: 'text',
            text: 'Un dado que sale por el borde sin ser atrapado vale un punto, rozar un vaso vale dos y encestarlo vale tres. Con la regla del cinco, la defensa puede cantar un cinco inmóvil para ganar un punto. Se juega a siete u once con ventaja de dos opcional.',
          },
        ],
      },
      {
        id: 'doubles',
        title: 'Parejas',
        blocks: [
          {
            kind: 'text',
            text: 'Dobles requiere cuatro puestos. Las parejas alternan los lanzamientos de su lado. Cualquiera de los defensores puede atrapar el dado.',
          },
        ],
      },
    ],
  },
} satisfies {[K in 'four-square' | 'tetherball' | 'die-toss']: Guide<K>};

export const courtGuidesPT = {
  'four-square': {
    title: 'Quatro quadrados',
    summary: 'O quadrado 4 pertence ao rei.',
    quick: [
      'O quadrado 4 pertence ao rei. Quando alguém sai, os jogadores abaixo sobem uma posição. Quem aguarda na fila entra no quadrado 1.',
      'O rei saca. Escolha outro quadrado ocupado e uma rebatida e saque. Para devolver, bata após o primeiro quique quando a janela abrir. O segundo quique encerra o rali.',
      'Antes do saque, o rei pode escolher uma regra. Horário fixa o próximo quadrado, Batata quente reduz o tempo de devolução e Sem cortadas limita as rebatidas.',
    ],
    sections: [
      {
        id: 'court-and-queue',
        title: 'A quadra',
        blocks: [
          {
            kind: 'text',
            text: 'O quadrado 4 pertence ao rei. Quando alguém sai, os jogadores abaixo sobem uma posição. Quem aguarda na fila entra no quadrado 1.',
          },
        ],
      },
      {
        id: 'serving-and-volleys',
        title: 'Sacar e devolver',
        blocks: [
          {
            kind: 'text',
            text: 'O rei saca. Escolha outro quadrado ocupado e uma rebatida e saque. Para devolver, bata após o primeiro quique quando a janela abrir. O segundo quique encerra o rali.',
          },
        ],
      },
      {
        id: 'kings-rules',
        title: 'Regras do rei',
        blocks: [
          {
            kind: 'text',
            text: 'Antes do saque, o rei pode escolher uma regra. Horário fixa o próximo quadrado, Batata quente reduz o tempo de devolução e Sem cortadas limita as rebatidas.',
          },
        ],
      },
      {
        id: 'formats',
        title: 'Pontuação',
        blocks: [
          {
            kind: 'text',
            text: 'Em Pontos do rei, marque ao manter o quadrado do rei durante um rali ou eliminar alguém. Em Eliminação, cada jogador começa com três vidas. O último a permanecer vence.',
          },
        ],
      },
    ],
  },
  tetherball: {
    title: 'Tetherball',
    summary: 'Os dois jogadores batem em sentidos opostos.',
    quick: [
      'Os dois jogadores batem em sentidos opostos. Escolha a rebatida e a força do saque e saque para iniciar a órbita.',
      'Rebata quando a bola chegar à sua janela. Inverter muda a órbita, uma bola alta encurta a próxima janela e um toque ajuda a controlar a volta.',
      'Enrole a corda em sua direção até atingir o número de voltas escolhido. Uma falta por tocar a corda dá a rodada ao adversário. A partida é disputada em melhor de uma, três ou cinco rodadas.',
    ],
    sections: [
      {
        id: 'serving',
        title: 'O saque',
        blocks: [
          {
            kind: 'text',
            text: 'Os dois jogadores batem em sentidos opostos. Escolha a rebatida e a força do saque e saque para iniciar a órbita.',
          },
        ],
      },
      {
        id: 'striking',
        title: 'Devolver a bola',
        blocks: [
          {
            kind: 'text',
            text: 'Rebata quando a bola chegar à sua janela. Inverter muda a órbita, uma bola alta encurta a próxima janela e um toque ajuda a controlar a volta.',
          },
        ],
      },
      {
        id: 'wraps-and-fouls',
        title: 'Vencer rodadas',
        blocks: [
          {
            kind: 'text',
            text: 'Enrole a corda em sua direção até atingir o número de voltas escolhido. Uma falta por tocar a corda dá a rodada ao adversário. A partida é disputada em melhor de uma, três ou cinco rodadas.',
          },
        ],
      },
    ],
  },
  'die-toss': {
    title: 'Lançamento de dado',
    summary: 'Lance o dado pela borda oposta e pegue os arremessos do adversário.',
    quick: [
      'Escolha a mira e a força e pressione Lançar ou deslize para cima na mesa. Um gesto mais longo lança o dado mais alto. Incline o gesto para mirar à esquerda ou à direita. O dado deve subir 2,4 metros acima da mesa e cair primeiro na metade oposta. A guia de mira e o vento são opções da sala.',
      'Quando um dado válido sai pela borda rival ou toca um copo, pressione Pegar durante a janela para evitar os pontos. Uma tentativa antecipada bloqueia a próxima por um instante.',
      'Um dado que sai pela borda sem ser pego vale um ponto, tocar um copo vale dois e acertar dentro vale três. Com a regra do cinco, a defesa pode chamar um cinco parado para ganhar um ponto. Jogue até sete ou onze, com vantagem de dois opcional.',
    ],
    sections: [
      {
        id: 'tossing',
        title: 'O lançamento',
        blocks: [
          {
            kind: 'text',
            text: 'Escolha a mira e a força e pressione Lançar ou deslize para cima na mesa. Um gesto mais longo lança o dado mais alto. Incline o gesto para mirar à esquerda ou à direita. O dado deve subir 2,4 metros acima da mesa e cair primeiro na metade oposta. A guia de mira e o vento são opções da sala.',
          },
        ],
      },
      {
        id: 'catching',
        title: 'Defender',
        blocks: [
          {
            kind: 'text',
            text: 'Quando um dado válido sai pela borda rival ou toca um copo, pressione Pegar durante a janela para evitar os pontos. Uma tentativa antecipada bloqueia a próxima por um instante.',
          },
        ],
      },
      {
        id: 'scoring',
        title: 'Pontuação',
        blocks: [
          {
            kind: 'text',
            text: 'Um dado que sai pela borda sem ser pego vale um ponto, tocar um copo vale dois e acertar dentro vale três. Com a regra do cinco, a defesa pode chamar um cinco parado para ganhar um ponto. Jogue até sete ou onze, com vantagem de dois opcional.',
          },
        ],
      },
      {
        id: 'doubles',
        title: 'Duplas',
        blocks: [
          {
            kind: 'text',
            text: 'Duplas exige quatro lugares. Os parceiros de cada lado alternam os lançamentos. Qualquer defensor pode pegar o dado pela equipe.',
          },
        ],
      },
    ],
  },
} satisfies {[K in 'four-square' | 'tetherball' | 'die-toss']: Guide<K>};
