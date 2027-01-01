import { courtGuidesES } from './courts';
// The Spanish guides, following en.ts (same section ids and facts). Button names match the Activity's and the bot's
// Spanish strings, command names stay in English like the FAQ's. "Flag Guesser", "Letter Trail", "Hold the Line",
// "Loose Ends" and "Retro" stay as names.

import {Backgammon} from '@/i18n/locales/es/backgammon';
import {AIR_HOCKEY_GUIDE} from './wave2/air-hockey';
import {ROUNDNET_GUIDE} from './wave2/roundnet';
import {backgammonGuide} from './wave2/backgammon';
import {Baduk} from '@/i18n/locales/es/baduk';
import {badukGuide} from './wave2/go';
import { speedGuide } from './wave2/speed';
import { slapStackGuide } from './wave2/slap-stack';
import { gateRushGuide } from './wave2/gate-rush';
import { stumpGuide } from './wave2/stump';
import { snapRingGuide } from './wave2/snapRing';
import { tippyTowerGuide } from './wave2/tippyTower';
import { briscolaGuide } from './wave2/briscola';
import { suecaGuide } from './wave2/sueca';
import { tuteGuide } from './wave2/tute';
import { twentyNineGuide } from './wave2/twenty-nine';
import { tarneebGuide } from './wave2/tarneeb';
import { beloteGuide } from './wave2/belote';
import { skatGuide } from './wave2/skat';
import { trixGuide } from './wave2/trix';
import {bridgeGuide} from './wave2/bridge';
import {hanafudaGuide} from './wave2/hanafuda';
import type { GuideBook } from './types';


export const GUIDES_SPANISH: GuideBook = {
  opening: {
    id: 'opening',
    title: 'Abrir la Actividad',
    blocks: [
      {kind: 'text', text: 'La Actividad de Discord de NotSoBot tiene Studio Editor (NotSoStudio) y los juegos. Se abre dentro de un canal y todos los que estén ahí pueden unirse.'},
      {kind: 'list', items: [
        'Usa `/games play` para ir directo a los juegos, o `/editor` para Studio Editor.',
        'O ábrela desde NotSoBot en el lanzador de apps de Discord y elige **Studio Editor** o **Juegos**.',
        '¿Alguien ya está dentro? Pulsa **Unirse** en el mensaje que NotSoBot publica en el canal.',
      ]},
      {kind: 'tip', text: 'Cada juego y Studio Editor tienen un botón con un signo de interrogación que abre su guía dentro de la Actividad.'},
    ],
  },

  guides: {
    ...courtGuidesES,
    hanafuda: hanafudaGuide.es,
    'speed': speedGuide.es,
    'slap-stack': slapStackGuide.es,
    'gate-rush': gateRushGuide.es,
    'stump': stumpGuide.es,
    'snap-ring': snapRingGuide.es,
    'tippy-tower': tippyTowerGuide.es,
    'briscola': briscolaGuide.es,
    'sueca': suecaGuide.es,
    'tute': tuteGuide.es,
    'twenty-nine': twentyNineGuide.es,
    'tarneeb': tarneebGuide.es,
    'belote': beloteGuide.es,
    'skat': skatGuide.es,
    'trix': trixGuide.es,
    bridge: bridgeGuide.es,
    'go': badukGuide(Baduk),
    'air-hockey': AIR_HOCKEY_GUIDE.es,
    'roundnet': ROUNDNET_GUIDE.es,
    'backgammon': backgammonGuide(Backgammon),
    'flag-guesser': {
      title: 'Flag Guesser',
      summary: 'Di de qué país es cada bandera antes de que se acabe el tiempo, juntos en la Actividad o en el chat.',
      quick: [
        'Todos ven la misma bandera. Di el país antes de que se acabe el tiempo.',
        'Juega en una sala con otros, o pulsa **Jugar solo** para una partida solo para ti.',
        'Una bandera vale 3 puntos, 2 tras la primera pista y 1 tras la segunda.',
        'Quien acierta primero gana +1, y 3 o más seguidas suman +1 más.',
        'Escribiendo: adivina todas las veces que quieras. Cuatro opciones: un intento por bandera.',
        'Las erratas pequeñas cuentan, y si te acercas te avisa para que revises cómo se escribe.',
        'Tu puntuación va a tus [puntos de juego](guide:game-points) cuando termina la partida.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [
            {kind: 'text', text: 'Flag Guesser se juega en salas dentro de la Actividad de Discord de NotSoBot. También hay una versión más rápida en el chat, de una bandera cada vez.'},
            {kind: 'steps', items: [
              'Usa `/games play` en un canal, o abre NotSoBot desde el lanzador de apps de Discord y elige **Juegos**.',
              'En la pestaña Juegos, elige **Flag Guesser**.',
              'Pulsa **Jugar** o **Mirar** en una sala, usa **Partida rápida**, crea la tuya con **Nueva sala**, o pulsa **Jugar solo** para jugar sin nadie más.',
              'Espera a los demás en la sala, y el anfitrión pulsa **Empezar juego**. Antes de la primera bandera hay una cuenta atrás de 3 segundos (3, 2, 1), y no se puede responder hasta que termina.',
            ]},
            {kind: 'text', text: '¿Estás solo en la sala? Te ofrece **Invita a tus amigos**: comparte un enlace o publica una invitación en el canal. O empieza igual, una partida funciona con un solo jugador.'},
            {kind: 'text', text: 'NotSoBot suele publicar también un mensaje en el canal con un botón **Unirse**, para que otros entren.'},
            {kind: 'tip', text: '¿Jugando a `/games flag-guesser` en el chat? Su botón **Abrir en la Actividad** abre una sala que sigue la misma partida: primero sale la bandera que estaba en pantalla, con la misma dificultad, respuestas escritas y un minuto por bandera. Las puntuaciones empiezan de cero. La ronda del chat termina ahí, y su mensaje dice quién se llevó la bandera.'},
          ],
        },
        {
          id: 'solo',
          title: 'Jugar solo',
          blocks: [
            {kind: 'text', text: '**Jugar solo** en la lista de salas empieza una partida solo para ti. Nadie más ve la sala ni puede entrar.'},
            {kind: 'list', items: [
              'Empieza enseguida, con los ajustes con los que jugaste solo la última vez en este dispositivo. La primera vez usa los ajustes por defecto.',
              'No hay cuenta atrás: la primera bandera sale en cuanto se abre la sala.',
              'Al final, **Jugar otra vez** empieza otra partida con los mismos ajustes. **Cambiar ajustes** te lleva a la sala de espera para cambiarlos antes.',
              'Una partida en solitario no tiene espectadores, invitaciones ni ajustes de sala. Empezar una nueva cierra la anterior.',
              'Tus puntos cuentan para tu total como en cualquier otra partida.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas',
          blocks: [
            {kind: 'text', text: 'Cada partida se juega en una sala. La lista de salas tiene dos pestañas, cada una con cuántas salas tiene:'},
            {kind: 'list', items: [
              '**Este servidor**: las salas creadas en tu servidor, las mismas en la Actividad de cada canal. En un MD, las salas creadas en ese MD.',
              '**Global**: salas que salen en la Actividad de todos los servidores. La gente de otros servidores ve tu nombre y avatar de Discord, y tú los suyos.',
            ]},
            {kind: 'text', text: 'Busca salas por nombre, elige un juego y ordénalas por **Llenándose**, **Jugando ahora** o **Más nuevas**.'},
            {kind: 'text', text: '**Partida rápida** te mete en la sala de espera con más jugadores de la pestaña en la que estás. Si no hay ninguna, te mete en la partida en curso con más jugadores y juegas desde la ronda actual. Se salta las salas con contraseña, las de solo mirar, las llenas, las salas de las que te expulsaron y las partidas en solitario. Si no hay nada a lo que unirte, crea una nueva para ti. Con todos los juegos a la vista, primero te pregunta a qué juego.'},
            {kind: 'text', text: 'Al crear una sala con **Nueva sala** eliges:'},
            {kind: 'list', items: [
              'Un nombre. Si lo dejas vacío, lleva el tuyo.',
              '**Quién puede encontrarla**: **Este servidor** o **Global**. Empieza en la pestaña en la que estás. Quien la crea puede cambiarlo después en **Ajustes de la sala**, pero solo mientras la sala espera para empezar.',
              '**Todos** o **Contraseña**. Con contraseña, solo quien la sepa puede jugar o mirar.',
              '**Solo mirar**: quien entre a partir de ese momento solo mira. Tú y quienes ya estén jugando seguís jugando.',
            ]},
            {kind: 'tip', text: 'Puedes tener 2 salas abiertas en un servidor y 1 sala global a la vez, y en un servidor caben 20. Las partidas en solitario no cuentan. Una sala sale de la lista en cuanto todos se van y se cierra un minuto después.'},
          ],
        },
        {
          id: 'room-chat',
          title: 'Chat de la sala',
          blocks: [
            {kind: 'text', text: 'Abre el **chat** en la sala de espera, durante la partida o en los resultados. Como invitado puedes leer. Inicia sesión para enviar una frase rápida o escribir hasta 200 caracteres. Todos en la sala pueden leer lo que envías, incluidos los espectadores.'},
            {kind: 'text', text: 'Trata bien a los demás y evita compartir datos personales. Los mensajes se revisan antes de mostrarse. En las salas globales se ocultan las palabrotas. El anfitrión puede permitir que solo escriban los jugadores, desactivar el chat, silenciar a alguien o quitar un mensaje.'},
            {kind: 'text', text: 'Usa **Denunciar** en un mensaje para enviarlo al equipo de NotSoBot junto con un máximo de 20 mensajes anteriores o posteriores. La sala solo guarda los últimos 50 mensajes y los borra al cerrarse. Las copias asociadas a denuncias o alertas de seguridad infantil se conservan para su revisión.'},
          ],
        },
        {
          id: 'host',
          title: 'El anfitrión y quien crea la sala',
          blocks: [
            {kind: 'list', items: [
              'El **anfitrión** elige los ajustes, empieza la partida y puede terminarla antes. Quien creó la sala es el anfitrión mientras juega. Si no, lo es el primero en entrar, y pasa al siguiente cuando el anfitrión se va.',
              'Quien **crea** la sala puede cambiarle el nombre y la contraseña, activar o quitar solo mirar, expulsar gente y cerrarla.',
              'En una sala del servidor, los moderadores del servidor también pueden expulsar gente y cerrarla. Las salas globales las moderan quien las crea y el equipo de NotSoBot, no los moderadores del servidor.',
              'Quien ha sido expulsado no puede volver a esa sala. Cerrar una sala termina su partida y manda a todos a la lista de salas.',
              'También se puede expulsar a alguien durante una partida, desde los puntajes o el botón Personas.',
            ]},
            {kind: 'tip', text: 'Terminar una partida antes devuelve a todos a la sala de espera. Los puntos que cada uno llevaba igual se suman a su total.'},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [
            {kind: 'text', text: 'Solo el anfitrión los cambia, antes de empezar una partida o cuando termina.'},
            {kind: 'facts', items: [
              {label: 'Responder', value: '**Escribiendo** (por defecto): escribe el nombre del país. **Cuatro opciones**: elige uno de cuatro nombres, un intento por bandera.'},
              {label: 'Dificultad', value: '**Fácil** (por defecto): banderas conocidas que no se parecen entre sí, con opciones de cualquier parte. **Media**: países de los que casi todos han oído hablar, con opciones de la misma región. **Difícil**: países pequeños, territorios y banderas que se parecen, y las opciones son las banderas parecidas. Cada nivel tiene sus propias banderas.'},
              {label: 'Banderas', value: 'De 5 a 20 por partida, 10 por defecto.'},
              {label: 'Segundos cada una', value: 'De 10 a 60 por bandera, 20 por defecto.'},
            ]},
            {kind: 'tip', text: 'Con cuatro opciones, las respuestas incorrectas suelen ser de la misma parte del mundo, así que se parecen.'},
          ],
        },
        {
          id: 'scoring',
          title: 'Puntuación',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Antes de cualquier pista', value: '3 puntos'},
              {label: 'Tras la pista de la región', value: '2 puntos'},
              {label: 'Tras la pista de las letras', value: '1 punto'},
              {label: 'El primero en acertar', value: '+1'},
              {label: '3 o más seguidas', value: '+1 por cada bandera'},
            ]},
            {kind: 'text', text: 'Una racha cuenta las banderas que aciertas una tras otra. Si fallas una, vuelve a empezar.'},
            {kind: 'text', text: 'Una bandera termina antes cuando todos los que juegan han respondido. Luego se ve la respuesta unos segundos, con quién acertó. Tras la última bandera llegan las puntuaciones finales, y cuántos puntos sumó tu partida a tu total.'},
          ],
        },
        {
          id: 'hints',
          title: 'Pistas y casi aciertos',
          blocks: [
            {kind: 'list', items: [
              'Cuando pasa un tercio del tiempo, aparece la **región**, como Europa o Sudamérica.',
              'A dos tercios del tiempo aparecen las **letras**: la primera letra de cada palabra y cuánto mide, como `F _ _ _ _ _`.',
              'Cada pista quita un punto a lo que vale la bandera.',
            ]},
            {kind: 'text', text: 'Al escribir, las erratas pequeñas cuentan. Si te alejas un poco más, te avisa de que estás cerca para que revises cómo se escribe. Una errata que se parece igual a otro país no cuenta. Fallar no cuesta nada.'},
            {kind: 'text', text: 'Los nombres de países en español, inglés y portugués valen todos, juegues en el idioma que juegues.'},
          ],
        },
        {
          id: 'watching',
          title: 'Mirar',
          blocks: [
            {kind: 'list', items: [
              'Quien mira ve toda la partida en directo, pero no responde. Pulsa **Mirar** en una sala, o **Solo mirar** entre partidas.',
              'Quien mira puede pulsar **Unirme** para jugar desde la bandera actual, salvo que la sala sea de solo mirar o esté llena.',
              'Si entras a una sala llena (32 jugadores), pasas a mirar. **Unirme** aparece en cuanto se libera un lugar.',
              'No se espera a quienes miran, así que una bandera termina antes igual cuando todos los jugadores han respondido.',
            ]},
          ],
        },
        {
          id: 'invites',
          title: 'Invitaciones',
          blocks: [
            {kind: 'text', text: 'Cualquiera en una sala puede pulsar **Invitar**. **Compartir enlace** la manda por Discord, y **Publicar en este canal** la publica con un botón para unirse. La invitación abre la Actividad directamente en la sala.'},
            {kind: 'list', items: [
              'Deja entrar en una sala con contraseña sin la contraseña.',
              'Quien fue expulsado de la sala se queda fuera.',
              'Dura 24 horas. La invitación de una sala global funciona desde cualquier servidor, la de una sala del servidor solo en ese servidor.',
            ]},
          ],
        },
        {
          id: 'chat',
          title: 'Flag Guesser en el chat',
          blocks: [
            {kind: 'text', text: 'Usa `/games flag-guesser` en un canal, con una dificultad si quieres (Fácil por defecto).'},
            {kind: 'list', items: [
              'Una bandera por mensaje. Escribe el país en el chat, o pulsa **Adivinar** y escríbelo en el cuadro.',
              'Tienes 60 segundos, en tres tramos de 20: la región aparece a los 20 segundos y las letras a los 40.',
              'Vale 3 puntos, luego 2, luego 1. Si la misma persona acierta 3 o más seguidas, gana +1 cada vez. Si acierta otra persona, se salta la bandera o se acaba el tiempo, la racha vuelve a empezar.',
              'Solo va una bandera a la vez en cada canal. Quien la empezó puede pulsar **Saltar**.',
              'Cuando termina, cualquiera puede pulsar **Jugar otra vez** para la siguiente bandera, durante 15 minutos. Las puntuaciones siguen con Jugar otra vez.',
              'Cada bandera que aciertas suma sus puntos a tu total al momento.',
            ]},
            {kind: 'tip', text: '¿Prefieres rondas con amigos? **Abrir en la Actividad** lleva la partida a una sala.'},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'Si escribes la respuesta, pon el país y pulsa **Enter**. Con cuatro opciones, pulsa de **1** a **4**, o muévete con las flechas y pulsa **Enter** o **Espacio**.'},
              {label: 'Mando', value: 'Este juego aún no se juega con mando.'},
            ]},
          ],
        },
      ],
    },

    'letter-trail': {
      title: 'Letter Trail',
      summary: 'Forma palabras con letras que se tocan en una cuadrícula que todos juegan a la vez. Las palabras que nadie más encuentra dan puntos extra.',
      quick: [
        'Todos en la sala juegan la misma cuadrícula de letras al mismo tiempo.',
        'Arrastra por letras que se tocan, también en diagonal, para formar una palabra. Cada casilla, una vez por palabra.',
        'Las palabras necesitan al menos 3 letras. Las más largas valen mucho más.',
        'Una casilla está marcada con ×2: una palabra que pasa por ella vale el doble.',
        'Una palabra que nadie más en la sala encontró gana 2 puntos más al final de la ronda.',
        'Ves cuántas palabras tiene cada uno, nunca cuáles.',
        'Tu puntuación va a tus [puntos de juego](guide:game-points) cuando termina la partida, una cuarta parte redondeada hacia arriba.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [
            {kind: 'text', text: 'Letter Trail se juega en salas en la Actividad de Discord de NotSoBot, como [Flag Guesser](guide:flag-guesser).'},
            {kind: 'steps', items: [
              'Usa `/games play` en un canal, o pulsa **Trastear** en NotSoBot en el lanzador de apps de Discord y elige **Juegos**.',
              'En la pestaña Juegos, elige **Letter Trail**.',
              'Pulsa **Jugar** o **Mirar** en una sala, usa **Partida rápida**, crea la tuya con **Nueva sala**, o pulsa **Jugar solo** para jugar sin nadie más.',
              'Espera en la sala a los demás y el anfitrión pulsa **Empezar juego**. Con más de un jugador hay primero una cuenta atrás de 3 segundos, y las letras aparecen cuando termina.',
            ]},
            {kind: 'text', text: 'Por ahora las palabras son en inglés, en cualquier idioma que uses la Actividad.'},
          ],
        },
        {
          id: 'playing',
          title: 'Formar palabras',
          blocks: [
            {kind: 'list', items: [
              '**Arrastrar:** pon el dedo (o el ratón) en la primera letra y deslízalo por las demás. Al soltar se envía la palabra. Vuelve a la letra anterior para deshacer un paso.',
              '**Tocar:** toca las letras una a una, cada una junto a la anterior. Toca otra vez la última, o pulsa **Enviar**, para enviarla. Tocar una letra que no toca la anterior (o una que ya está en la palabra) empieza una palabra nueva desde ella, y la línea sobre la cuadrícula lo dice. Toca fuera de la cuadrícula para empezar de nuevo.',
              '**Teclado:** escribe una palabra y la cuadrícula ilumina una forma de formarla, si la hay. **Enter** la envía, **Retroceso** quita una letra y **Esc** la borra.',
            ]},
            {kind: 'text', text: 'Las letras se tocan de lado y en diagonal. Cada casilla solo se usa una vez por palabra. La casilla **Qu** son dos letras, Q y U juntas.'},
            {kind: 'text', text: 'Una palabra que cuenta se ilumina en verde y va a tu lista, la más nueva primero. Una que no cuenta tiembla y dice por qué: muy corta, no está en la lista de palabras, letras que no se tocan o una que ya tienes. Las palabras que fallan no cuestan nada.'},
            {kind: 'tip', text: 'Mientras dura una ronda, todos ven cuántas palabras tiene cada jugador, pero nunca cuáles. Esas se ven al final de la ronda.'},
          ],
        },
        {
          id: 'scoring',
          title: 'Puntuación',
          blocks: [
            {kind: 'facts', items: [
              {label: '3 letras', value: '1 punto'},
              {label: '4 letras', value: '2 puntos'},
              {label: '5 letras', value: '4 puntos'},
              {label: '6 letras', value: '6 puntos'},
              {label: '7 letras', value: '9 puntos'},
              {label: '8 letras o más', value: '12 puntos'},
            ]},
            {kind: 'text', text: 'Tu puntuación de una ronda es la suma de tus palabras, con la casilla ×2 y los puntos de solo tú que se explican abajo. Tu puntuación de la partida es la suma de tus rondas.'},
          ],
        },
        {
          id: 'only-you',
          title: 'Solo tú',
          blocks: [
            {kind: 'text', text: 'Al terminar una ronda, cada palabra que solo tú encontraste en la sala gana **2 puntos más**. Una palabra que alguien más también encontró vale lo normal. Así que conviene buscar la palabra que nadie más ve, aunque sea corta.'},
            {kind: 'text', text: 'El final de la ronda muestra primero tus palabras y luego las tres mejores de cada uno (pulsa **+ más** bajo un jugador para ver el resto), con las de **solo tú** marcadas, y las palabras más largas de la cuadrícula (de 4 letras o más) que nadie encontró. Toca una palabra para ver dónde estaba en la cuadrícula, que sigue a la vista mientras te desplazas.'},
            {kind: 'text', text: 'Cuando termina la partida, el resultado final muestra la mejor palabra de cada jugador bajo su puesto, la palabra más larga de la partida y quién la encontró, cuáles de tus palabras no encontró nadie más y la más larga que nadie encontró en toda la partida. En solitario, arriba va tu mejor palabra en casillas, con todas las palabras que encontraste bajo tu puntuación, y después tu palabra más larga si es otra y la más larga que se te escapó.'},
            {kind: 'tip', text: 'En una partida en solitario no hay nadie con quien competir por una palabra, así que no hay puntos de solo tú.'},
          ],
        },
        {
          id: 'bonus',
          title: 'La casilla ×2',
          blocks: [
            {kind: 'text', text: 'Cada cuadrícula tiene una casilla marcada con **×2**. Cualquier palabra que pase por ella vale el doble, y tu lista la marca con ×2. Nunca es la casilla Qu.'},
            {kind: 'text', text: 'Primero la casilla duplica la palabra y después se suman los 2 puntos de solo tú. Una palabra de 5 letras que pasa por la casilla ×2 y que solo tú encontraste vale 4 × 2 + 2 = 10 puntos.'},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [
            {kind: 'text', text: 'Solo el anfitrión los cambia, antes de empezar una partida o cuando termina.'},
            {kind: 'facts', items: [
              {label: 'Cuadrícula', value: '**4×4** (por defecto) o **5×5**. Una más grande tiene más palabras, y más largas.'},
              {label: 'Tiempo por ronda', value: '60 (por defecto), 80 o 120 segundos.'},
              {label: 'Rondas', value: 'De 1 a 5 por partida, 1 por defecto.'},
            ]},
            {kind: 'text', text: 'Las cuadrículas se eligen para tener muchas palabras: normalmente 30 o más en una de 4×4 y 60 o más en una de 5×5.'},
            {kind: 'text', text: 'Tras una ronda, sus palabras se ven durante 15 segundos antes de la siguiente (10 si la jugaste solo). El anfitrión puede pulsar **Siguiente ronda** para seguir antes.'},
          ],
        },
        {
          id: 'solo',
          title: 'Jugar solo',
          blocks: [
            {kind: 'text', text: '**Jugar solo** en la lista de salas empieza una partida solo para ti. Nadie más ve la sala ni puede entrar.'},
            {kind: 'list', items: [
              'Empieza al momento, sin cuenta atrás, con los ajustes con los que jugaste Letter Trail solo la última vez en este dispositivo.',
              'Al final, **Jugar otra vez** empieza otra partida con los mismos ajustes. **Cambiar ajustes** te lleva antes a la sala.',
              'Tus puntos cuentan para tu total como en cualquier otra partida.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas, mirar y puntos',
          blocks: [
            {kind: 'text', text: 'Las salas funcionan igual que las de Flag Guesser: de este servidor o globales, con contraseña o solo para mirar, el anfitrión y el creador, expulsar gente e invitaciones. Mira [las salas de Flag Guesser](guide:flag-guesser#rooms) para los detalles.'},
            {kind: 'list', items: [
              'Quienes miran ven la cuadrícula y cuántas palabras tiene cada uno en directo, y las palabras de todos al final de cada ronda.',
              'Cuando termina la partida, una cuarta parte de tu puntuación (redondeada hacia arriba) va a tus [puntos de juego](guide:game-points): una partida de 50 suma 13. Cada juego cuenta hasta 300 puntos al día.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'Escribe una palabra y la cuadrícula ilumina su camino. **Enter** la envía, **Retroceso** quita una letra y **Escape** la borra.'},
              {label: 'Mando', value: 'Este juego aún no se juega con mando.'},
            ]},
          ],
        },
      ],
    },

    'drop-four': {
      title: 'Drop Four',
      summary: 'Dos jugadores se turnan para soltar fichas en un tablero. Cuatro en línea gana.',
      quick: [
        'Dos jugadores se turnan para soltar una ficha en una columna. Cae al hueco libre más bajo.',
        'Cuatro fichas tuyas en línea ganan: en horizontal, en vertical o en diagonal.',
        'Un tablero lleno sin línea es un empate.',
        'Cada turno tiene un reloj. Si se te acaba dos veces seguidas, pierdes la partida.',
        'Juega solo contra NotSoBot en Fácil, Normal o Difícil.',
        'Ganar suma 12 a tus [puntos de juego](guide:game-points), empatar 6 y perder 3. Las partidas contra NotSoBot no suman.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [
            {kind: 'text', text: 'Drop Four se juega en salas en la Actividad de Discord de NotSoBot y en notsogames.com, como [Flag Guesser](guide:flag-guesser).'},
            {kind: 'steps', items: [
              'Usa `/games play` en un canal, o pulsa **Mess Around** en NotSoBot en el lanzador de apps de Discord y elige **Juegos**.',
              'En la pestaña Juegos, elige **Drop Four**.',
              'Pulsa **Jugar** en una sala con un jugador esperando, usa **Partida rápida**, crea la tuya con **Nueva sala** o pulsa **Jugar solo** para jugar contra NotSoBot.',
              'Cuando hay dos jugadores en la sala, el anfitrión pulsa **Empezar juego**. Quien entre después mira.',
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Soltar fichas',
          blocks: [
            {kind: 'text', text: 'En tu turno, toca cualquier parte de una columna (o haz clic) y tu ficha cae al hueco libre más bajo. Con ratón, tu ficha espera sobre la columna que señalas. Con teclado, **Izquierda** y **Derecha** pasan de columna en columna y **Enter** suelta.'},
            {kind: 'text', text: 'Tu ficha aparece junto a tu nombre arriba: crema con un aro o marrón rojizo con un punto. Ahí se ilumina de quién es el turno, con su reloj debajo.'},
            {kind: 'tip', text: '**Rendirse**, la bandera de arriba de la pantalla (en un teléfono, en el menú ⋮; con mando, **Start**), termina la partida como derrota tuya. Antes te lo pregunta, en un cuadro con **Seguir jugando**.'},
          ],
        },
        {
          id: 'winning',
          title: 'Ganar',
          blocks: [
            {kind: 'list', items: [
              'Cuatro fichas tuyas en línea recta ganan: en horizontal, en vertical o en diagonal. El tablero marca la línea.',
              'Si el tablero se llena sin ninguna línea, es un empate.',
              'Quedarte sin tiempo dos veces seguidas, irte más de 15 segundos o rendirte pierde la partida.',
            ]},
            {kind: 'text', text: 'En **Jugar otra vez**, quien perdió empieza.'},
          ],
        },
        {
          id: 'clock',
          title: 'El reloj del turno',
          blocks: [
            {kind: 'text', text: 'Cada turno tiene un reloj, 30 segundos por defecto. Si se acaba, cae una ficha por ti en la columna más central con sitio. Es un aviso: una segunda vez seguida y pierdes la partida. Soltar una ficha tú mismo lo borra.'},
            {kind: 'text', text: 'Una sala puede quitar el reloj, pero las salas globales siempre juegan con uno: con **Sin reloj**, usan 30 segundos.'},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [
            {kind: 'text', text: 'Solo el anfitrión los cambia, antes de empezar una partida o cuando termina.'},
            {kind: 'facts', items: [
              {label: 'Tablero', value: '**7×6** (por defecto), **8×7** o **9×7**, columnas por filas.'},
              {label: 'Línea', value: '**Cuatro** en línea, o **Cinco** en el tablero de 9×7.'},
              {label: 'Reloj del turno', value: 'Sin reloj, 15, 30 (por defecto) o 60 segundos.'},
              {label: 'NotSoBot', value: 'Solo en **Jugar solo**, en lugar del reloj del turno: **Fácil**, **Normal** (por defecto) o **Difícil**.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jugar contra NotSoBot',
          blocks: [
            {kind: 'text', text: '**Jugar solo** en la lista de salas, con Drop Four elegido, empieza al momento una partida contra NotSoBot. Se juega en tu navegador: sin sala, sin reloj del turno, y sigue funcionando con una conexión lenta.'},
            {kind: 'list', items: [
              '**Fácil** mira un par de jugadas por delante y a veces juega al azar. **Normal** siempre aprovecha una victoria y bloquea la tuya. **Difícil** piensa mucho más lejos.',
              'Las partidas contra NotSoBot no suman puntos de juego ni cuentan en tu historial ni en tus estadísticas de Drop Four. Tus victorias contra cada nivel se cuentan en el dispositivo donde juegas.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas, espectadores y puntos',
          blocks: [
            {kind: 'text', text: 'Las salas funcionan igual que las de Flag Guesser: de este servidor o globales, con contraseña o solo para mirar, el anfitrión y el creador, expulsar gente e invitaciones. Mira [las salas de Flag Guesser](guide:flag-guesser#rooms) para los detalles.'},
            {kind: 'list', items: [
              'Una sala tiene dos asientos. Los demás miran la partida en directo.',
              'Al terminar, ganar suma **12** a tus [puntos de juego](guide:game-points), empatar **6** y perder **3**. Una partida que termina en menos de 8 jugadas no suma, pero cuenta en tu historial. Lo mismo pasa con una partida contra un invitado (alguien que juega sin iniciar sesión): ninguno de los dos gana puntos, y la partida sigue contando en el historial de quien inició sesión.',
              'Si quien creó la sala o un moderador expulsa a un jugador a mitad de partida, gana el otro, y nadie recibe puntos por ella. Al expulsado tampoco le queda en su historial. No puedes expulsar a tu propio rival: ríndete o cierra la sala.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: '**Izquierda** y **Derecha** pasan de columna en columna, **Inicio** y **Fin** saltan a la primera y a la última, y **Enter** o **Espacio** suelta tu ficha.'},
              {label: 'Mando', value: '**Start** es **Rendirse**, que antes pregunta. Por ahora no hay nada más en el mando.'},
            ]},
          ],
        },
      ],
    },
    'mancala': {
      title: 'Mancala',
      summary: 'Dos jugadores siembran semillas por un tablero de hoyos. Gana quien tenga más semillas en su almacén. Cuatro reglas: Relevo (por defecto), Kalah, Oware y Mangala.',
      quick: [
        'En tu turno, elige uno de tus seis hoyos. Sus semillas se siembran una por hoyo, en sentido antihorario por el tablero.',
        'Relevo, por defecto: si tu última semilla cae sobre otras, es una recogida. Te las llevas todas y sigues sembrando.',
        'Relevo y Kalah: tu almacén cuenta al sembrar. Si la última semilla cae en tu almacén, vuelves a jugar; si cae en un hoyo vacío tuyo, captura las semillas de enfrente.',
        'Oware: los almacenes solo guardan capturas. Si tu última semilla deja 2 o 3 en la fila rival, te las llevas, junto con los 2 y 3 justo anteriores.',
        'Mantén pulsado un hoyo para ver a dónde van sus semillas y qué hace la última, y suelta para sembrar. Gana quien tenga más semillas en su almacén al final.',
        'Cada turno tiene un reloj. Si se te acaba el tiempo dos veces seguidas, pierdes la partida.',
        'Juega solo contra NotSoBot en Fácil, Normal o Difícil.',
        'Una victoria suma 12 a tus [puntos de juego](guide:game-points), un empate 6 y una derrota 3. Las partidas contra NotSoBot no suman.',
      ],
      ruleSets: {
        relay: [
          'Cada uno tiene una fila de seis hoyos pequeños y un almacén: el hoyo alargado al final de su fila. Gana quien termine con más semillas en su almacén.',
          'En tu turno, elige uno de tus hoyos y siembra sus semillas: déjalas de una en una en los hoyos siguientes, en sentido antihorario, también en tu almacén pero nunca en el del rival.',
          'Si tu última semilla cae en un hoyo que ya tiene semillas, en cualquier fila, es una recogida: te llevas todas las de ese hoyo y sigues sembrando desde el siguiente. Las recogidas pueden encadenarse.',
          'Última semilla en tu almacén: juegas otro turno. En un hoyo vacío tuyo, frente a semillas: las capturas todas para tu almacén. En un hoyo vacío del rival: se acaba tu turno.',
          'Cuando una fila se queda sin semillas, las que quedan en la otra van al almacén de su lado y la partida termina.',
        ],
        kalah: [
          'Cada uno tiene una fila de seis hoyos pequeños y un almacén: el hoyo alargado al final de su fila. Gana quien termine con más semillas en su almacén.',
          'En tu turno, elige uno de tus hoyos y siembra sus semillas: déjalas de una en una en los hoyos siguientes, en sentido antihorario, también en tu almacén pero nunca en el del rival.',
          'Si tu última semilla cae en tu almacén, juegas otro turno.',
          'Si cae en un hoyo vacío tuyo y el de enfrente tiene semillas, capturas: todas van a tu almacén.',
          'Cuando una fila se queda sin semillas, las que quedan en la otra van al almacén de su lado y la partida termina.',
        ],
        oware: [
          'Cada uno tiene una fila de seis hoyos pequeños y, al final, un almacén que solo guarda las semillas que captura. Gana quien capture más.',
          'En tu turno, elige uno de tus hoyos y siembra sus semillas: déjalas de una en una en los hoyos siguientes, en sentido antihorario, saltándote los dos almacenes.',
          'Si tu última semilla cae en la fila rival y deja 2 o 3 en ese hoyo, te las llevas, junto con los 2 y 3 de los hoyos justo anteriores en su fila.',
          'Nunca dejes al rival sin nada: una captura de toda su fila no se lleva nada, y si su fila está vacía tienes que sembrar en ella.',
          'Más de la mitad de todas las semillas gana al instante. La partida también termina si no se puede llegar a su fila vacía, o tras 60 jugadas sin capturas: entonces cada lado se queda con las semillas de su fila.',
        ],
        mangala: [
          'Cada uno tiene una fila de seis hoyos pequeños y un almacén: el hoyo largo al final de tu fila. Gana quien termine con más semillas en su almacén.',
          'En tu turno, elige uno de tus hoyos. Deja una semilla en ese mismo hoyo y el resto de una en una en los hoyos siguientes, en sentido antihorario, también en tu almacén pero nunca en el suyo. Un hoyo con una sola semilla la pasa al hoyo siguiente.',
          'Última semilla en tu almacén: juegas otra vez. En su fila, dejando un número par en ese hoyo: te llevas ese hoyo a tu almacén.',
          'Última semilla en un hoyo vacío tuyo, frente a semillas: ambas van a tu almacén.',
          'Cuando una fila se queda sin semillas, quien tiene la fila vacía se lleva todas las semillas que quedan en la otra, y la partida termina.',
        ],
      },
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [
            {kind: 'text', text: 'Mancala se juega en salas en la Actividad de Discord de NotSoBot y en notsogames.com, como [Drop Four](guide:drop-four).'},
            {kind: 'steps', items: [
              'Usa `/games play` en un canal, o pulsa **Mess Around** en NotSoBot en el lanzador de apps de Discord y elige **Juegos**.',
              'En la pestaña Juegos, elige **Mancala**.',
              'Pulsa **Jugar** en una sala con un jugador esperando, usa **Partida rápida**, crea la tuya con **Nueva sala** o pulsa **Jugar solo** para jugar contra NotSoBot.',
              'Cuando haya dos jugadores en la sala, el anfitrión elige las reglas y pulsa **Empezar juego**. Quien entre después mira.',
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Sembrar',
          blocks: [
            {kind: 'text', text: 'El tablero tiene una fila de seis hoyos por jugador y un almacén en cada extremo. Tu fila es la más cercana a ti y tu almacén está al final: a la derecha, o arriba cuando el tablero se pone en vertical en un móvil.'},
            {kind: 'text', text: 'En tu turno, elige uno de tus hoyos con semillas. Se recogen todas y se dejan una por hoyo en sentido antihorario: por tu fila, en tu almacén y luego por la otra fila. Cada hoyo y almacén muestra cuántas semillas tiene.'},
            {kind: 'text', text: 'Mantén pulsado un hoyo para ver el **rastro de siembra**: el camino de las semillas, el hoyo donde cae la última y una etiqueta que cuenta las recogidas de Relevo y avisa cuando vuelves a jugar o capturas. Suelta en el mismo hoyo para sembrarlo, o desliza fuera si cambias de idea. Con ratón, basta con apuntar a un hoyo. Con teclado, te mueves por tus hoyos con las flechas y **Enter** siembra.'},
            {kind: 'tip', text: '**Rendirse**, la bandera de arriba de la pantalla (en un teléfono, en el menú ⋮; con mando, **Start**), termina la partida como derrota tuya. Antes te lo pregunta, en un cuadro con **Seguir jugando**.'},
          ],
        },
        {
          id: 'relay',
          title: 'Relevo',
          blocks: [
            {kind: 'text', text: 'Relevo es la regla por defecto. Siembras en tu propio almacén, pero te saltas el del otro jugador. Si tu última semilla cae en un hoyo que ya tenía semillas (en cualquier fila), es una **recogida**: te las llevas todas y sigues sembrando desde el hoyo siguiente. Una jugada puede tener varias recogidas, y el rastro las cuenta.'},
            {kind: 'list', items: [
              'Terminas en tu almacén: vuelves a jugar.',
              'Terminas en un hoyo vacío tuyo, con semillas en el hoyo de enfrente: esa semilla y las de enfrente van a tu almacén.',
              'Terminas en un hoyo vacío del rival: se acaba tu turno.',
              'Cuando una de las filas queda vacía, cada semilla que queda va al almacén de su lado y la partida termina.',
            ]},
          ],
        },
        {
          id: 'kalah',
          title: 'Kalah',
          blocks: [
            {kind: 'list', items: [
              'Siembras en tu propio almacén, pero te saltas el del otro jugador.',
              'Última semilla en tu almacén: vuelves a jugar.',
              'Última semilla en un hoyo vacío tuyo, con semillas en el hoyo de enfrente: esa semilla y las de enfrente van a tu almacén.',
              'Cuando una de las filas queda vacía, cada semilla que queda va al almacén de su lado y la partida termina.',
            ]},
          ],
        },
        {
          id: 'oware',
          title: 'Oware',
          blocks: [
            {kind: 'list', items: [
              'La siembra se salta los dos almacenes: solo guardan lo que capturas. Un hoyo con 12 semillas o más se salta a sí mismo al dar la vuelta.',
              'Si tu última semilla cae en la otra fila y deja 2 o 3, te las llevas. Los hoyos justo antes en su fila también, mientras cada uno tenga 2 o 3.',
              'Una captura que se llevaría todas las semillas de su fila no se lleva nada (las semillas se quedan donde se sembraron).',
              'Si su fila está vacía, tienes que sembrar un hoyo que llegue a ella. Si ninguno llega, la partida termina y te quedas con las semillas de tu fila.',
              'Más de la mitad de todas las semillas gana al instante. Sin capturas en 60 jugadas, cada lado se queda con su fila y la partida termina.',
              'En Oware no hay turnos extra.',
            ]},
          ],
        },
        {
          id: 'mangala',
          title: 'Mangala',
          blocks: [
            {kind: 'text', text: 'Mangala es el juego turco. Siembras en tu almacén y te saltas el del rival, como en Kalah, pero la primera semilla siempre vuelve al hoyo que elegiste (un hoyo con una sola semilla la pasa al hoyo siguiente).'},
            {kind: 'list', items: [
              'Si terminas en tu almacén: juegas otra vez.',
              'Si terminas en su fila dejando un número par en ese hoyo (2, 4, 6…): ese hoyo va a tu almacén.',
              'Si terminas en un hoyo vacío tuyo, con semillas en el hoyo de enfrente: ambas van a tu almacén.',
              'Cuando una fila se vacía, quien se quedó sin semillas se lleva todas las que quedan en la otra fila, y la partida termina. Una fila llena es un riesgo al final.',
            ]},
          ],
        },
        {
          id: 'winning',
          title: 'Ganar',
          blocks: [
            {kind: 'list', items: [
              'Al terminar la partida, gana quien tenga más semillas en su almacén, y el tablero dice por cuántas. Almacenes iguales son un empate.',
              'Quedarte sin tiempo dos veces seguidas, irte más de 15 segundos o rendirte pierde la partida.',
            ]},
            {kind: 'text', text: 'En **Jugar otra vez**, quien perdió empieza.'},
          ],
        },
        {
          id: 'clock',
          title: 'El reloj del turno',
          blocks: [
            {kind: 'text', text: 'Cada turno tiene un reloj, de 30 segundos por defecto. Si se acaba, se siembra un hoyo por ti: uno con el que vuelvas a jugar si lo hay, si no el que más suma a tu almacén. Es un aviso: una segunda vez seguida y pierdes la partida. Sembrar tú lo borra.'},
            {kind: 'text', text: 'Una sala puede quitar el reloj, pero las salas globales siempre juegan con uno: con **Sin reloj**, usan 30 segundos.'},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [
            {kind: 'text', text: 'Solo el anfitrión los cambia, antes de que empiece una partida o después de que termine.'},
            {kind: 'facts', items: [
              {label: 'Reglas', value: '**Relevo** (por defecto), **Kalah**, **Oware** o **Mangala**.'},
              {label: 'Semillas por hoyo', value: '3, 4 (por defecto), 5 o 6 al empezar.'},
              {label: 'Semillas al empezar', value: '**Iguales** (por defecto): todos los hoyos empiezan con las mismas. **Al azar**: las mismas semillas repartidas de forma desigual, al menos una por hoyo, y las dos filas reciben el mismo reparto, así que nadie empieza con ventaja.'},
              {label: 'Rastro de siembra', value: '**Mostrar** (por defecto) u **Ocultar**. Oculto, mantener pulsado un hoyo no muestra nada: cuentas tú.'},
              {label: 'Reloj del turno', value: 'Sin reloj, 15, 30 (por defecto) o 60 segundos.'},
              {label: 'NotSoBot', value: 'Solo en **Jugar solo**, en lugar del reloj: **Fácil**, **Normal** (por defecto) o **Difícil**.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jugar contra NotSoBot',
          blocks: [
            {kind: 'text', text: '**Jugar solo** en la lista de salas, con Mancala elegido, empieza al momento una partida contra NotSoBot, con cualquiera de las cuatro reglas. Se juega en tu navegador: sin sala, sin reloj del turno, y funciona aunque tu conexión sea lenta.'},
            {kind: 'list', items: [
              '**Fácil** mira una o dos jugadas por delante y a veces juega al azar. **Normal** planea unas jugadas por delante. **Difícil** planea mucho más, turnos extra incluidos.',
              'Las partidas contra NotSoBot no suman a tus puntos de juego, tu historial ni tus estadísticas de Mancala. Tus victorias contra cada nivel, con cada regla, se guardan en tu cuenta si has iniciado sesión.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas, mirar y puntos',
          blocks: [
            {kind: 'text', text: 'Las salas funcionan igual que en Flag Guesser: de este servidor o globales, con contraseña o solo para mirar, el anfitrión y el creador, expulsar gente e invitaciones. Mira [las salas de Flag Guesser](guide:flag-guesser#rooms) para los detalles.'},
            {kind: 'list', items: [
              'Una sala tiene dos asientos. Los demás miran la partida en directo.',
              'Al terminar la partida, una victoria suma **12** a tus [puntos de juego](guide:game-points), un empate **6** y una derrota **3**. Una partida que termina en menos de 8 jugadas no suma, pero cuenta en tu historial. Lo mismo pasa con una partida contra un invitado (alguien que juega sin iniciar sesión): ninguno de los dos gana puntos, y la partida sigue contando en el historial de quien inició sesión.',
              'Si el creador de la sala o un moderador expulsa a un jugador a mitad de partida, gana el otro jugador y nadie suma puntos por ella. No puedes expulsar a tu rival: ríndete o cierra la sala.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'Las flechas te mueven por tus hoyos, **Inicio** y **Fin** saltan al primero y al último que puedes sembrar, y **Enter** o **Espacio** siembra.'},
              {label: 'Mando', value: 'La cruceta o el stick izquierdo te mueven por tus hoyos y **A** siembra. **Start** es **Rendirse**, que antes pregunta.'},
            ]},
          ],
        },
      ],
    },
    'spill': {
      title: 'Spill',
      summary: 'De dos a cuatro jugadores eligen colores para inundar el tablero desde sus esquinas. Gana quien tenga más casillas.',
      quick: [
        'Cada uno empieza en una esquina. En tu turno, elige un color: toda tu zona lo toma y se queda con cada casilla de ese color que la toque.',
        'Nadie puede elegir un color que tenga un jugador en ese momento, el tuyo incluido. Quedarte con el color que otro necesita lo bloquea.',
        'Cada color tiene su marca (círculo, triángulo, cuadrado, rombo, estrella, cruz), así que el tablero también se lee por formas.',
        'La partida termina cuando nadie puede alcanzar al que va primero. Gana quien tenga más casillas.',
        'De dos a cuatro asientos. El anfitrión puede llenar los libres con NotSoBots, o puedes jugar solo contra uno a tres.',
        'Con dos jugadores, una victoria suma 12 a tus [puntos de juego](guide:game-points), un empate 6 y una derrota 3. Con tres o cuatro, de 12 para el primero a 3 para el último.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [
            {kind: 'text', text: 'Spill se juega en salas en la Actividad de Discord de NotSoBot y en notsogames.com, como [Flag Guesser](guide:flag-guesser).'},
            {kind: 'steps', items: [
              'Usa `/games play` en un canal, o pulsa **Mess Around** en NotSoBot en el lanzador de apps de Discord y elige **Juegos**.',
              'En la pestaña Juegos, elige **Spill**.',
              'Pulsa **Jugar** en una sala con jugadores esperando, usa **Partida rápida**, crea la tuya con **Nueva sala**, o pulsa **Jugar solo** para jugar contra NotSoBot.',
              'Cuando haya de dos a cuatro asientos ocupados, el anfitrión pulsa **Empezar juego**: personas, o personas y [NotSoBots](guide:spill#bots). Todos los que estén en la sala reciben asiento; quien llegue después mira.',
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Elegir colores',
          blocks: [
            {kind: 'text', text: 'Cada asiento empieza en una casilla de una esquina del tablero (en el tablero en rombo, en sus cuatro puntas). En tu turno, toca uno de los seis colores bajo el tablero. Toda tu zona cambia a ese color, y cada casilla de ese color que toque tu zona se une a ella.'},
            {kind: 'text', text: 'Cada botón de color dice cuántas casillas tomaría. Pasa el puntero por uno (o mantenlo pulsado) y esas casillas se levantan en el tablero antes de que elijas.'},
            {kind: 'tip', text: 'Tu zona va bordeada con el color de tu asiento, con el número de tu asiento en tu esquina de salida. El número también está junto a tu nombre arriba, porque el color de tu zona cambia cada turno.'},
          ],
        },
        {
          id: 'colours',
          title: 'Colores ocupados',
          blocks: [
            {kind: 'list', items: [
              'No puedes elegir tu propio color ni ninguno que tenga otro jugador en ese momento. Los colores ocupados muestran quién los tiene.',
              'Ahí está el bloqueo: si el jugador de al lado necesita un color, quedarte con él se lo impide.',
              'Cada color tiene una marca, así que puedes jugar por formas: un círculo, un triángulo, un cuadrado, un rombo, una estrella y una cruz.',
            ]},
          ],
        },
        {
          id: 'winning',
          title: 'Ganar',
          blocks: [
            {kind: 'list', items: [
              'La partida termina cuando el que va primero tiene más casillas de las que cualquier otro podría alcanzar, o cuando no queda nada por tomar. Gana quien tenga más casillas; los demás se ordenan por sus casillas.',
              'Quedarte sin tiempo dos veces seguidas, irte más de 15 segundos o rendirte te deja fuera. Con dos jugadores eso pierde la partida. Con tres o cuatro, un NotSoBot en **Fácil** toma tu asiento y sigue jugando tu zona para los demás ([asientos de NotSoBot](guide:spill#bots)). Sigues contando como fuera: el primero en quedar fuera queda último.',
              'Gana el último jugador que sigue en la partida.',
            ]},
            {kind: 'text', text: 'En **Jugar otra vez**, empieza quien quedó último.'},
          ],
        },
        {
          id: 'clock',
          title: 'El reloj del turno',
          blocks: [
            {kind: 'text', text: 'Cada turno tiene un reloj, 30 segundos por defecto. Si se acaba, se elige por ti el color que más casillas toma. Es un aviso: una segunda vez seguida y quedas fuera. Elegir un color tú mismo lo borra.'},
            {kind: 'text', text: 'Una sala puede quitar el reloj, pero las salas globales siempre juegan con uno: con **Sin reloj**, usan 30 segundos. Si la zona de un jugador queda encerrada, sin nada que pueda tomar ya, se salta su turno.'},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [
            {kind: 'text', text: 'Solo el anfitrión los cambia, antes de que empiece una partida o después de que termine.'},
            {kind: 'facts', items: [
              {label: 'Tablero', value: '**6×6**, **8×8** (por defecto) o **10×10**.'},
              {label: 'Forma', value: '**Cuadrado** (por defecto), **Rombo** (sin esquinas) o **Huecos** (huecos en el tablero, iguales desde cada esquina).'},
              {label: 'Reloj del turno', value: 'Sin reloj, 15, 30 (por defecto) o 60 segundos.'},
              {label: 'NotSoBots', value: 'En **Jugar solo**, en lugar del reloj: de uno a tres, en **Fácil**, **Normal** (por defecto) o **Difícil**. En una sala, el anfitrión los añade en la sala de espera ([asientos de NotSoBot](guide:spill#bots)).'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jugar contra NotSoBot',
          blocks: [
            {kind: 'text', text: '**Jugar solo** en la lista de salas, con Spill elegido, empieza al momento una partida contra uno a tres NotSoBots. Se juega en tu navegador: sin sala y sin reloj.'},
            {kind: 'list', items: [
              '**Fácil** va a lo que parece grande y a menudo no elige el mejor color. **Normal** siempre toma el color que más se lleva. **Difícil** mira unas jugadas por delante y se queda con los colores que quieres.',
              'Las partidas contra NotSoBot no suman a tus puntos de juego, a tu historial ni a tus estadísticas de Spill. Tus victorias con cada número de jugadores y nivel se guardan en tu cuenta si has iniciado sesión.',
            ]},
          ],
        },
        {
          id: 'bots',
          title: 'Asientos de NotSoBot en salas',
          blocks: [
            {kind: 'text', text: 'Los asientos libres de una sala se pueden llenar con NotSoBots, para que tres amigos jueguen una partida de cuatro asientos, o para que un jugador empiece sin esperar. En la sala de espera, el anfitrión elige **Fácil** o **Normal** y pulsa **Añadir NotSoBot**. El botón en la fila de un NotSoBot lo quita de nuevo.'},
            {kind: 'list', items: [
              'Los NotSoBots de sala juegan en el servidor, en la sala, a la vista de todos. Cada uno juega su turno en menos de un segundo, no tiene reloj y nunca queda fuera.',
              'Quien entra en una sala de espera con todos los asientos ocupados toma el lugar del NotSoBot más reciente. Nadie entra durante una partida.',
              'Los NotSoBots nunca puntúan: sin puntos, sin historial y sin estadísticas. Los jugadores se clasifican solo entre ellos, así que dos personas con dos NotSoBots juegan por los puntos de una partida de dos (**12**, **6** o **3**). Si juegas solo con NotSoBots, la partida no suma puntos y cuenta como partida en solitario en tu historial.',
              'Los NotSoBots de sala juegan en **Fácil** o **Normal**. **Difícil** solo está en **Jugar solo**, en tu navegador.',
              'Si alguien queda fuera a mitad de partida (se va, se queda sin tiempo dos veces, se rinde o lo expulsan) y la partida sigue, un NotSoBot en **Fácil** toma su asiento y sigue jugando su zona, así su color no queda ocupado el resto de la partida. Su asiento muestra a NotSoBot jugando por esa persona. Esa persona sigue contando como fuera, con el mismo puesto y los mismos puntos que antes, y el NotSoBot nunca puntúa.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas, mirar y puntos',
          blocks: [
            {kind: 'text', text: 'Las salas funcionan igual que en Flag Guesser: de este servidor o globales, con contraseña o solo para mirar, el anfitrión y el creador, expulsar gente e invitaciones. Mira [las salas de Flag Guesser](guide:flag-guesser#rooms) para los detalles.'},
            {kind: 'list', items: [
              'Una sala tiene hasta cuatro asientos. Los demás miran la partida en directo.',
              'Con dos jugadores, una victoria suma **12** a tus [puntos de juego](guide:game-points), un empate **6** y una derrota **3**. Con tres, **12**, **8** y **3** según el puesto; con cuatro, **12**, **9**, **6** y **3**. Los empatados en un puesto comparten el mejor, y una partida en la que todos empatan da **6** a cada uno. Una partida que termina en menos de 8 jugadas no suma, pero cuenta en tu historial. Lo mismo pasa con una partida con un invitado en cualquier asiento (alguien que juega sin iniciar sesión): nadie gana puntos, y la partida sigue contando en el historial de quienes iniciaron sesión.',
              'Si el creador de la sala o un moderador expulsa a un jugador a mitad de partida, ese jugador queda fuera y nadie gana puntos por esa partida. No puedes expulsar a alguien contra quien juegas: ríndete o cierra la sala.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: '**Izquierda** y **Derecha** recorren los colores, **Inicio** y **Fin** saltan al primero y al último, y **Enter** o **Espacio** elige uno.'},
              {label: 'Mando', value: 'La cruceta o el stick izquierdo recorren los colores y **A** elige uno. **Start** es **Rendirse**, que antes pregunta.'},
            ]},
          ],
        },
      ],
    },
    'durak': {
      title: 'Durak',
      summary: 'De dos a seis jugadores atacan y defienden con cartas. Deshazte de las tuyas; el último que tenga cartas es el tonto.',
      quick: [
        'Un palo es el triunfo: su carta está cruzada bajo el mazo. Todos tienen seis cartas y roban hasta seis después de cada ronda.',
        'Quien ataca juega una carta contra el siguiente jugador. Quien defiende la gana con una carta más alta del mismo palo, o con cualquier triunfo.',
        'Los demás pueden echar más cartas de un valor que ya esté en la mesa. Quien defiende gana todas o se las lleva a la mano.',
        'Levanta una carta para ver qué puede hacer: se iluminan las cartas a las que gana. Toca una de ellas, o vuelve a tocar la carta levantada si solo hay una.',
        'Cuando se acaba el mazo, quien se queda sin cartas sale a salvo. El último que aún tenga cartas es el tonto y lleva el gorro.',
        'De dos a seis asientos. El anfitrión puede llenar los libres con NotSoBots, o puedes jugar solo contra uno a cinco.',
        'No ser el tonto puntúa: 12 [puntos de juego](guide:game-points) por salir primero, hasta 3 para el tonto.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [
            {kind: 'text', text: 'Durak se juega en salas en la Actividad de Discord de NotSoBot y en notsogames.com, como [Spill](guide:spill).'},
            {kind: 'steps', items: [
              'Usa `/games play` en un canal, o pulsa **Mess Around** en NotSoBot en el lanzador de apps de Discord y elige **Juegos**.',
              'En la pestaña Juegos, elige **Durak**.',
              'Pulsa **Jugar** en una sala con jugadores esperando, usa **Partida rápida**, crea la tuya con **Nueva sala**, o pulsa **Jugar solo** para jugar contra NotSoBots.',
              'Cuando haya de dos a seis asientos ocupados, el anfitrión pulsa **Empezar juego**: personas, o personas y [NotSoBots](guide:durak#bots). Todos los que estén en la sala reciben asiento; quien llegue después mira.',
            ]},
            {kind: 'text', text: 'La baraja tiene 36 cartas, del seis al as. Cada uno recibe seis, y la siguiente se pone boca arriba cruzada bajo el mazo: su palo es el **triunfo** toda la partida. Es la última carta que se roba. Ataca primero quien tenga el triunfo más bajo.'},
          ],
        },
        {
          id: 'playing',
          title: 'Atacar y defender',
          blocks: [
            {kind: 'text', text: 'Cada ronda tiene alguien que ataca y alguien que defiende, el siguiente en la mesa. Quien ataca juega cualquier carta boca arriba. Quien defiende tiene que ganarla o llevársela.'},
            {kind: 'list', items: [
              'Tus rivales están arriba, cada uno con cuántas cartas tiene y su papel en la ronda en palabras: **Ataca**, **Defiende**, **Echa cartas**, **Se las lleva** o **A salvo**. A quien espera la mesa se ilumina, con su reloj debajo.',
              'La ronda está en el centro de la mesa: cada carta de ataque con la carta que la ganó encima, hasta seis parejas.',
              'Tu mano es la fila de cartas de abajo. Solo se levantan las cartas que puedes jugar ahora; las demás se oscurecen y bajan.',
            ]},
          ],
        },
        {
          id: 'beating',
          title: 'Ganar una carta',
          blocks: [
            {kind: 'list', items: [
              'Los valores van del 6, el más bajo, pasando por 7, 8, 9, 10, jota, reina y rey, hasta el as, el más alto. Los triunfos ganan a todo lo demás.',
              'Una carta gana a una más baja del mismo palo: un nueve de corazones gana a un siete de corazones.',
              'Un triunfo gana a cualquier carta que no sea triunfo. Un triunfo solo gana a un triunfo más bajo.',
              'Los triunfos de tu mano llevan una pestaña ámbar en el palo de su esquina.',
            ]},
            {kind: 'steps', items: [
              'Toca una carta de tu mano para levantarla. Cada carta de ataque a la que gana se marca con tu color.',
              'Toca la carta de ataque que quieres ganar. Si tu carta solo gana a una, vuelve a tocar tu carta levantada y se juega ahí.',
              'También puedes arrastrar una carta sobre la carta de ataque.',
            ]},
            {kind: 'tip', text: 'Con teclado: Tab hasta tu mano, las flechas la recorren, Intro levanta una carta y otro Intro la juega. Si gana a más de una, el segundo Intro pasa a las cartas marcadas. **T** es **Llevármelas** y **D** es **Listo**.'},
            {kind: 'text', text: 'Si no puedes o no quieres ganarlo todo, pulsa **Llevármelas**. Todas las cartas de la mesa van a tu mano cuando los demás hayan tenido su oportunidad de echar más, y pierdes tu turno de atacar.'},
          ],
        },
        {
          id: 'throwing',
          title: 'Echar cartas',
          blocks: [
            {kind: 'text', text: 'Mientras la ronda está abierta, los demás pueden echar más cartas, siempre que su valor ya esté en la mesa (una carta de ataque o una que ganó a otra). Quien defiende también tiene que ganarlas.'},
            {kind: 'list', items: [
              'Una ronda tiene como mucho seis cartas de ataque, y nunca más de las que tenía quien defiende al empezar. La primera ronda de la partida tiene como mucho cinco.',
              'Cuando todas están ganadas, se abre un margen de unos 10 segundos y una línea fina se vacía bajo los botones. Echa cartas o pulsa **Listo** si no tienes nada que añadir; tu asiento pasa a decir **Pasó**. Si ninguna carta de tu mano sirve, se pulsa Listo por ti al poco rato: desactiva **Pasar cuando no puedo echar cartas** en los ajustes de la Actividad para pulsarlo tú. Cada carta jugada vuelve a empezar el margen. Cuando todos están listos o la línea se acaba, la ronda está ganada: sus cartas salen del juego y quien defendió ataca después.',
              'Cuando quien defiende se las lleva, el mismo margen deja a todos echar más cartas de esos valores antes de que vayan a su mano. Ataca después el jugador siguiente a quien defendió.',
              'Con **Quién echa cartas** en **Solo vecinos**, solo pueden echar quien ataca y el jugador después de quien defiende.',
            ]},
            {kind: 'text', text: 'Después de cada ronda todos roban del mazo hasta tener seis: primero quien atacó, luego los demás que echaron cartas, y quien defendió al final.'},
          ],
        },
        {
          id: 'transfer',
          title: 'Desviar el ataque',
          blocks: [
            {kind: 'text', text: 'Con **Desviar el ataque** activado, quien defiende y aún no ha ganado nada puede añadir una carta del mismo valor que las de ataque. El ataque se desvía al siguiente jugador, que ahora defiende contra todas. También puede volver a desviarlo igual.'},
            {kind: 'list', items: [
              'Levanta una carta de ese valor y pulsa **Desviar el ataque**, o toca el hueco discontinuo después de la última pareja.',
              'Solo puedes desviarlo si el siguiente jugador tiene al menos tantas cartas como tendrá el ataque.',
            ]},
          ],
        },
        {
          id: 'ending',
          title: 'Salir y el tonto',
          blocks: [
            {kind: 'list', items: [
              'Cuando se acaba el mazo, quien se queda sin cartas sale **a salvo**. Se sale en orden: el primero en salir lleva **Salió primero**, luego el segundo, el tercero y así, y los puestos finales los ordenan a todos.',
              'La partida termina cuando como mucho un jugador tiene cartas. Ese jugador es el **tonto**: sus últimas cartas se ponen boca arriba y el gorro de papel cae sobre su asiento.',
              'Si los últimos jugadores se quedan sin cartas en la misma jugada, no hay tonto: es un empate.',
              'El tonto sigue con el gorro en la siguiente partida. En **Jugar otra vez** el tonto defiende primero: ataca el jugador anterior a él.',
            ]},
          ],
        },
        {
          id: 'clock',
          title: 'El reloj del turno',
          blocks: [
            {kind: 'text', text: 'La salida de quien ataca y la respuesta de quien defiende tienen cada una un reloj, 30 segundos por defecto. Si se le acaba a quien ataca, se juega por él su carta más baja que no sea triunfo; si se le acaba a quien defiende, se las lleva. Una segunda vez seguida te deja fuera. Los márgenes para echar cartas tienen su propia línea corta y nunca dejan a nadie fuera.'},
            {kind: 'text', text: 'Una sala puede quitar el reloj, pero las salas globales siempre juegan con uno: con **Sin reloj**, usan 30 segundos.'},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [
            {kind: 'text', text: 'Solo el anfitrión los cambia, antes de empezar una partida o después de que termine.'},
            {kind: 'facts', items: [
              {label: 'Desviar el ataque', value: '**No** (por defecto) o **Sí** ([desviar el ataque](guide:durak#transfer)).'},
              {label: 'Quién echa cartas', value: '**Todos** (por defecto) o **Solo vecinos**: quien ataca y el jugador después de quien defiende.'},
              {label: 'Reloj del turno', value: '**Sin reloj**, 15, 30 (por defecto) o 60 segundos.'},
              {label: 'NotSoBots', value: 'En **Jugar solo**, en lugar del reloj del turno: de uno a cinco, en **Fácil**, **Normal** (por defecto) o **Difícil**. En una sala, el anfitrión los añade en el lobby ([asientos de NotSoBot](guide:durak#bots)).'},
            ]},
            {kind: 'tip', text: '¿Prefieres cada palo de su propio color? Activa **Palos de cuatro colores** en los ajustes de la Actividad: los diamantes se vuelven azules y los tréboles verdes. Cada palo mantiene su forma igualmente.'},
          ],
        },
        {
          id: 'solo',
          title: 'Jugar contra NotSoBot',
          blocks: [
            {kind: 'text', text: '**Jugar solo** en la lista de salas, con Durak elegido, empieza al momento una partida contra uno a cinco NotSoBots. Se juega en tu navegador: sin sala y sin reloj del turno.'},
            {kind: 'list', items: [
              '**Fácil** juega cartas bajas y a veces se las lleva sin necesidad. **Normal** gana con la carta más barata, guarda sus triunfos y echa cartas bajas. **Difícil** además cuenta las cartas que han salido y piensa por adelantado cuando se acaba el mazo.',
              'Cuando sales a salvo, los NotSoBots siguen jugando hasta que uno de ellos es el tonto. Si te rindes, un NotSoBot juega tu mano hasta el final, con el nombre **NotSoBot (tu mano)**. **Saltar al final** juega el resto de golpe.',
              'Una partida que dejas a medias se guarda en este dispositivo. Abre **Jugar solo** con los mismos ajustes y pulsa **Seguir tu partida** para retomarla, o **Partida nueva** para repartir otra vez.',
              'Las partidas contra NotSoBot no suman a tus puntos de juego, tu historial ni tus estadísticas de Durak. Cada partida en la que no eres el tonto ni te rindes cuenta como victoria, guardada por tamaño de mesa y nivel en tu cuenta si has iniciado sesión.',
            ]},
          ],
        },
        {
          id: 'bots',
          title: 'Asientos de NotSoBot en las salas',
          blocks: [
            {kind: 'text', text: 'Los asientos libres de una sala se pueden llenar con NotSoBots. En el lobby, el anfitrión elige **Fácil** o **Normal** y pulsa **Añadir NotSoBot**; el botón en la fila de un NotSoBot lo quita.'},
            {kind: 'list', items: [
              'Los NotSoBots de sala juegan en el servidor. Actúan en menos de un segundo, echan cartas en los márgenes como cualquiera, no tienen reloj y nunca quedan fuera.',
              'Quien entra en un lobby con todos los asientos ocupados toma el lugar del NotSoBot más nuevo. Nadie entra durante una partida.',
              'Los NotSoBots nunca puntúan. Los jugadores solo se clasifican entre ellos; tú solo con NotSoBots, la partida no suma puntos y cuenta como partida en solitario en tu historial.',
              'Cuando alguien queda fuera a mitad de partida y la partida sigue, un NotSoBot **Fácil** sigue con su mano, con su nombre: **NotSoBot (mano de mochi)**. Esa persona sigue contando como fuera.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas, mirar y puntos',
          blocks: [
            {kind: 'text', text: 'Las salas funcionan igual que las de Flag Guesser: de este servidor o globales, con contraseña o solo para mirar, el anfitrión y el creador, quitar a gente e invitaciones. Mira [las salas de Flag Guesser](guide:flag-guesser#rooms) para los detalles.'},
            {kind: 'list', items: [
              'Una sala tiene hasta seis asientos. Los demás miran la partida en directo, sin ver la mano de nadie.',
              'Con dos jugadores, no ser el tonto suma **12** a tus [puntos de juego](guide:game-points) y el tonto recibe **3**; un empate da **6** a cada uno. Con tres o más, los puestos van de **12** por salir primero a **3** para el tonto. Una partida que termina en menos de 8 jugadas no suma, pero cuenta en tu historial.',
              'Tu historial de Durak cuenta tus puestos, las veces que fuiste el tonto, saliste primero, ganaste una ronda al defender y desviaste el ataque, y tu racha más larga de partidas sin el gorro.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: '**Tab** llega a tu mano y las flechas la recorren. **Enter** o **Espacio** levanta una carta y otra pulsación la juega; si gana a más de una, esa pulsación pasa a las cartas marcadas. **Escape** devuelve la carta levantada. **T** es **Llevármelas** y **D** es **Listo**.'},
              {label: 'Mando', value: '**Start** es **Rendirse**, que antes pregunta. Por ahora no hay nada más en el mando.'},
            ]},
          ],
        },
      ],
    },
    'crazy-eights': {
      title: 'Ocho loco',
      summary: 'De dos a seis jugadores, o dos equipos, compiten por quedarse sin cartas. Iguala el color o la carta de arriba; un comodín cambia el color.',
      quick: [
        'Iguala la carta de arriba de los descartes por su color, o por su número o su acción. Las cartas que sirven están levantadas en tu mano.',
        'Un **comodín** sirve sobre cualquier carta: juégalo y elige el color que tendrá que seguir el siguiente. El **comodín +4** hace lo mismo, y el siguiente roba cuatro.',
        '¿No te sirve nada? Roba. Por defecto robas hasta que una sirva, y luego la juegas o pasas.',
        '**Salto** hace perder el turno al siguiente, **Giro** cambia el sentido del juego y **Roba dos** hace robar dos al siguiente. Acumulando, puede pasar las cartas con un +2 o un +4 suyo.',
        'Al quedarte con una carta, activa **Última carta**. Si se te olvida, cualquiera puede pulsar **¡Pillado!** en tres segundos: robas dos.',
        'Gana el primero que se queda sin cartas. De dos a seis asientos, y equipos con cuatro o seis. El anfitrión puede llenar los libres con NotSoBots, o puedes jugar solo contra uno a cinco.',
        'Los puestos suman [puntos de juego](guide:game-points): 12 por el primero, hasta 3 por el último.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [
            {kind: 'text', text: 'Ocho loco se juega en salas en la Actividad de Discord de NotSoBot y en notsogames.com, como [Durak](guide:durak).'},
            {kind: 'steps', items: [
              'Usa `/games play` en un canal, o pulsa **Mess Around** en NotSoBot en el lanzador de apps de Discord y elige **Juegos**.',
              'En la pestaña Juegos, elige **Ocho loco**.',
              'Pulsa **Jugar** en una sala con jugadores esperando, usa **Partida rápida**, crea la tuya con **Nueva sala**, o pulsa **Jugar solo** para jugar contra NotSoBots.',
              'Con dos a seis asientos ocupados, el anfitrión pulsa **Empezar juego**: personas, o personas y [NotSoBots](guide:crazy-eights#bots). Todos los que estén en la sala tienen asiento; quien llegue después mira.',
            ]},
            {kind: 'text', text: 'Se juega con su propia baraja de 104 cartas en cuatro colores, cada uno con su forma para que nunca haga falta distinguir los colores: el **rojo** lleva un círculo, el **amarillo** un triángulo, el **azul** un rombo y el **verde** un cuadrado.'},
            {kind: 'facts', items: [
              {label: 'Números', value: 'Del 1 al 9 en cada color, dos de cada.'},
              {label: 'Acciones', value: '**Salto**, **Giro** y **Roba dos** (marcado +2) en cada color, dos de cada.'},
              {label: 'Comodines', value: 'Cuatro **comodines** y cuatro **comodines +4**, sin color propio.'},
            ]},
            {kind: 'text', text: 'Cada uno recibe siete cartas. La siguiente carta de color se pone boca arriba para empezar los descartes (un comodín que salga vuelve debajo del mazo) y el resto es el mazo. Una carta de acción que sale al empezar no hace nada: su color es el que hay que seguir.'},
          ],
        },
        {
          id: 'playing',
          title: 'Tu turno',
          blocks: [
            {kind: 'text', text: 'En tu turno, juega una carta que iguale la de arriba de los descartes: del mismo color, o con el mismo número o la misma acción. Un 7 rojo sirve sobre cualquier carta roja o cualquier 7; un Salto azul, sobre cualquier carta azul o cualquier Salto.'},
            {kind: 'list', items: [
              'Tus rivales están arriba con cuántas cartas tienen. El que la mesa está esperando se ilumina, con su reloj debajo.',
              'En el centro de la mesa está el mazo a la izquierda y las últimas cartas de los descartes en abanico, la de arriba entera. Al lado, un hueco redondo muestra el color que hay que seguir: su forma sobre su color, con su nombre.',
              'Un anillo alrededor de los descartes indica hacia dónde va el juego. Cuando cambia de sentido, sus flechas apuntan al otro lado.',
              'Tu mano es la fila de cartas de abajo, ordenada por color. Solo se levantan las cartas que sirven; las demás se oscurecen y quedan más bajas.',
            ]},
            {kind: 'steps', items: [
              'Toca una carta para levantarla.',
              'Tócala otra vez para jugarla. También puedes arrastrarla a los descartes.',
            ]},
            {kind: 'tip', text: 'Con teclado: Tab hasta tu mano, las flechas se mueven por ella, Intro levanta una carta e Intro otra vez la juega. **D** roba, **P** pasa, **L** es Última carta y **C** pilla. También funciona con mando: la cruceta o el stick mueven, **A** pulsa, **B** vuelve, y arriba y abajo pasan entre tu mano y los botones. **Start** es **Rendirse**, que antes pregunta.'},
          ],
        },
        {
          id: 'eights',
          title: 'Los comodines',
          blocks: [
            {kind: 'text', text: 'Los comodines no tienen color y sirven sobre cualquier carta en cualquier momento (con cartas pendientes, solo un +4 se puede [acumular](guide:crazy-eights#actions)).'},
            {kind: 'facts', items: [
              {label: 'Comodín', value: 'Juégalo y elige el color que tendrá que seguir el siguiente.'},
              {label: 'Comodín +4', value: 'Elige también un color, y el siguiente roba cuatro y pierde el turno. Puedes jugarlo cuando quieras, aunque tengas el color de arriba.'},
            ]},
            {kind: 'text', text: 'Al jugar uno se abren cuatro teclas de color grandes sobre la mesa, cada una con su forma y su nombre: elige el color. Pulsa de **1** a **4**, o usa las flechas e Intro; **Volver** (o Escape) devuelve la carta a tu mano.'},
            {kind: 'text', text: 'El hueco junto a los descartes muestra entonces el color que elegiste, con un aro para que nadie lo pase por alto, y tu asiento dice qué color elegiste.'},
          ],
        },
        {
          id: 'drawing',
          title: 'Robar',
          blocks: [
            {kind: 'text', text: 'Si no te sirve nada, o prefieres guardar tus cartas, pulsa **Robar** o toca el mazo.'},
            {kind: 'list', items: [
              'Con **Robar** en **Hasta que sirva una** (por defecto), sigues robando hasta que te sale una carta que sirve. Con **Robar una**, robas una sola carta.',
              'Después de robar solo puedes jugar la última carta robada: se levanta, marcada como recién robada. Juégala, o pulsa **Pasar** para quedártela y acabar tu turno.',
              'Cuando se acaba el mazo, los descartes (menos la carta de arriba) se barajan como mazo nuevo. Si no queda nada que robar, tu jugada es **Pasar**.',
            ]},
          ],
        },
        {
          id: 'actions',
          title: 'Cartas de acción y acumular',
          blocks: [
            {kind: 'text', text: 'Las cartas de acción hacen algo más que igualar. Cada una lleva su propia marca en el centro y en la esquina:'},
            {kind: 'facts', items: [
              {label: 'Salto', value: 'El siguiente pierde el turno. Con dos jugadores, vuelves a jugar.'},
              {label: 'Giro', value: 'El juego da la vuelta a la mesa al revés. Con dos jugadores, vuelves a jugar.'},
              {label: 'Roba dos (+2)', value: 'El siguiente roba dos y pierde el turno.'},
            ]},
            {kind: 'text', text: 'Las cartas pendientes aparecen sobre los descartes como un número, **+2**, **+6** y así, con qué carta se puede acumular todavía.'},
            {kind: 'list', items: [
              'Con **Acumular** activado (por defecto), quien debe las cartas puede pasar el total: un +2 sobre un +2, o un comodín +4 sobre cualquiera de los dos. El siguiente las debe todas, y puede volver a acumular.',
              'Un +2 nunca va sobre un +4: con un +4 arriba, solo se acumula otro +4.',
              'Si no, o con **Acumular** desactivado, la única jugada es **Robar**, que se lleva todas las cartas pendientes y acaba tu turno.',
            ]},
          ],
        },
        {
          id: 'last-card',
          title: 'Última carta y ¡Pillado!',
          blocks: [
            {kind: 'text', text: 'Con **Última carta** activada (por defecto), tienes que decirlo cada vez que una jugada te deja con una carta.'},
            {kind: 'list', items: [
              'Cuando tienes dos cartas en tu turno, aparece un interruptor de **Última carta** sobre tu mano. Actívalo antes de jugar.',
              'Si se te olvida, aparece un botón de **¡Pillado!** en tu asiento para los demás durante tres segundos. El primero que lo pulse te hace robar dos.',
              '¿Eres rápido? Pulsa **¡Última carta!** mientras el botón sigue ahí y estás a salvo.',
              'Jugando por equipos, tus compañeros no pueden pillarte.',
            ]},
          ],
        },
        {
          id: 'ending',
          title: 'Quedarse sin cartas y puestos',
          blocks: [
            {kind: 'list', items: [
              'El primero en jugar su última carta gana la mano. La última carta puede ser cualquiera, también un comodín o una carta de acción; su efecto ya no cuenta (un comodín igual elige color).',
              'Los demás se ordenan por los puntos que les quedan en la mano: un número vale su valor, un Salto, un Giro o un Roba dos 20, y un comodín o un comodín +4 50. Menos es mejor, y los mismos puntos comparten puesto.',
              'Si nadie puede jugar y no queda nada que robar, la mano se bloquea y gana quien tenga menos puntos.',
              'Al final, las cartas que le quedan a cada uno se ponen boca arriba con sus puntos.',
            ]},
          ],
        },
        {
          id: 'race',
          title: 'Carrera a 100',
          blocks: [
            {kind: 'text', text: 'Con **Partida** en **Carrera**, las manos se repiten. Después de cada una, todos menos el ganador suman a su total los puntos que les quedan, y la mesa muestra la mano unos segundos antes del siguiente reparto. El total de cada jugador está en su asiento.'},
            {kind: 'text', text: 'Cuando el total de alguien llega a **100** (o **200**), la partida termina: gana el total más bajo y los demás se ordenan por el suyo.'},
          ],
        },
        {
          id: 'teams',
          title: 'Por equipos',
          blocks: [
            {kind: 'text', text: 'Con **Equipos** activado y cuatro o seis jugadores, se juega dos contra dos o tres contra tres. Los compañeros se sientan en asientos alternos, así que un Salto o un +2 siempre caen primero en el otro equipo.'},
            {kind: 'list', items: [
              'Cada equipo tiene un color y una marca: el **Equipo Estrella** (cian) y el **Equipo Luna** (morado), nunca una de las formas de color de la baraja. Cada asiento lleva el tinte del color de su equipo con su marca encima, los asientos de tus compañeros dicen **Compañero** y el tuyo muestra tu equipo.',
              'Una línea bajo la mesa nombra los dos equipos: primero el tuyo, luego **vs** y el otro (con tres por lado en el móvil: **Tú + 2 compañeros vs 3 rivales**).',
              'Tu equipo gana la mano en cuanto cualquiera de vosotros se queda sin cartas. Las manos siguen ocultas también para los compañeros.',
              'En una carrera, los puntos de un equipo se suman.',
              'El equipo ganador comparte el primer puesto y el otro el segundo, así que los puntos cuentan como en una partida de dos.',
            ]},
          ],
        },
        {
          id: 'clock',
          title: 'El reloj de turno',
          blocks: [
            {kind: 'text', text: 'Cada turno tiene reloj, 30 segundos por defecto. Si se acaba, robas (si debes cartas, todas); después de robar, pasas. Nunca juega una carta por ti. Una segunda vez seguida te deja fuera, y NotSoBot sigue jugando tu mano.'},
            {kind: 'text', text: 'Una sala puede quitar el reloj, pero las salas globales siempre juegan con él: con **Ninguno**, usan 30 segundos.'},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [
            {kind: 'text', text: 'Solo el anfitrión los cambia, antes de empezar una partida o cuando termina.'},
            {kind: 'facts', items: [
              {label: 'Robar', value: '**Hasta que sirva una** (por defecto) o **Robar una** ([robar](guide:crazy-eights#drawing)).'},
              {label: 'Acumular', value: '**Sí** (por defecto) o **No**: un +2 o un +4 siempre se roba ([acumular](guide:crazy-eights#actions)).'},
              {label: 'Última carta', value: '**Sí** (por defecto) o **No**: nadie tiene que decir nada.'},
              {label: 'Equipos', value: '**No** (por defecto) o **Sí**, con cuatro o seis jugadores ([por equipos](guide:crazy-eights#teams)).'},
              {label: 'Partida', value: '**Una mano** (por defecto) o **Carrera**, a **100** o **200** puntos ([carrera](guide:crazy-eights#race)).'},
              {label: 'Reloj de turno', value: 'Ninguno, 15, 30 (por defecto) o 60 segundos.'},
              {label: 'NotSoBots', value: 'En **Jugar solo**, en lugar del reloj del turno: de uno a cinco, en **Fácil**, **Normal** (por defecto) o **Difícil**. En una sala, el anfitrión los añade en el lobby ([asientos de NotSoBot](guide:crazy-eights#bots)).'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jugar contra NotSoBot',
          blocks: [
            {kind: 'text', text: '**Jugar solo** en la lista de salas, con Ocho loco elegido, empieza al momento una partida contra uno a cinco NotSoBots, con cualquiera de las reglas de la casa. Se juega en tu navegador: sin sala y sin reloj del turno.'},
            {kind: 'list', items: [
              '**Fácil** juega cualquier carta que sirva, a veces roba sin necesidad y de vez en cuando se olvida de Última carta. **Normal** mantiene su color más largo, guarda sus comodines y apunta los Saltos, +2 y +4 a quien está más cerca de terminar. **Difícil** además cuenta las cartas que han salido, elige un color con el que el siguiente tuvo que robar y guarda un +2 o un +4 para acumular.',
              'Con tres o cinco NotSoBots, activa **Equipos** para jugar con los NotSoBots que están dos y cuatro asientos más allá como compañeros.',
              'Los NotSoBots pillan una Última carta olvidada: Fácil solo a veces y despacio, Normal y Difícil siempre y rápido. En Normal y Difícil siempre la dicen; en Fácil puedes pillarlos tú.',
              'Una partida que dejas a medias se guarda en este dispositivo. Abre **Jugar solo** con los mismos ajustes y pulsa **Seguir tu partida** para retomarla, o **Partida nueva** para repartir otra vez. **Rendirse** termina la partida.',
              'Las partidas contra NotSoBot no suman a tus puntos de juego, tu historial ni tus estadísticas de Ocho loco. Cada partida en la que tú o tu equipo terminéis primeros cuenta como victoria, guardada por tamaño de mesa y nivel en tu cuenta si has iniciado sesión.',
            ]},
          ],
        },
        {
          id: 'bots',
          title: 'Asientos de NotSoBot en salas',
          blocks: [
            {kind: 'text', text: 'Los asientos libres de una sala se pueden llenar con NotSoBots. En el lobby, el anfitrión elige **Fácil** o **Normal** y pulsa **Añadir NotSoBot**; el botón de la fila de un NotSoBot lo quita.'},
            {kind: 'list', items: [
              'Los NotSoBots de sala juegan en el servidor. Juegan en menos de un segundo, no tienen reloj, nunca quedan fuera y pillan una Última carta olvidada como cualquiera.',
              'Quien entra en un lobby con todos los asientos ocupados toma el sitio del NotSoBot más nuevo. Nadie entra durante una partida.',
              'Los NotSoBots nunca puntúan. Solo con NotSoBots, o con solo NotSoBots en el otro equipo, la partida no suma puntos y cuenta como partida en solitario en tu historial.',
              'Cuando alguien queda fuera a mitad de partida y la partida sigue, un NotSoBot **Fácil** sigue jugando su mano, con su nombre: **NotSoBot (mano de mochi)**. Sigue contando como fuera.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas, mirar y puntos',
          blocks: [
            {kind: 'text', text: 'Las salas funcionan igual que las de Flag Guesser: de este servidor o globales, con contraseña o solo para mirar, el anfitrión y el creador, quitar gente e invitaciones. Mira [las salas de Flag Guesser](guide:flag-guesser#rooms) para los detalles.'},
            {kind: 'list', items: [
              'Una sala tiene hasta seis asientos. Los demás miran la partida en directo, sin ver la mano de nadie.',
              'Con dos jugadores o por equipos, el primer puesto suma **12** a tus [puntos de juego](guide:game-points) y el segundo **3**. Con tres o más, los puestos van de **12** por el primero a **3** por el último. Una partida de menos de 8 jugadas no suma, pero cuenta en tu historial.',
              'Tu historial de Ocho loco cuenta tus puestos, las manos ganadas, los comodines y comodines +4 jugados, las cartas que tus +2, +4 y pilladas hicieron robar a otros, tus pilladas de Última carta, tus victorias en equipo y las veces que un compañero terminó por ti.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: '**Tab** llega a tu mano y las flechas la recorren. **Enter** o **Espacio** levanta una carta y otra pulsación la juega; **Escape** la devuelve. **D** roba, **P** pasa, **L** es Última carta y **C** pilla. Para elegir un color, pulsa de **1** a **4**, o usa las flechas y Enter.'},
              {label: 'Mando', value: 'La cruceta o el stick izquierdo mueven, **A** pulsa y **B** vuelve. Arriba y abajo pasan entre tu mano y los botones. **Start** es **Rendirse**, que antes pregunta.'},
            ]},
          ],
        },
      ],
    },
    'dominoes': {
      title: 'Dominó',
      summary: 'De dos a cuatro jugadores, o dos contra dos, arman una fila de fichas. Encaja una punta abierta, roba o pasa cuando nada sirve y quédate sin fichas primero.',
      quick: [
        'Encaja una punta abierta de la fila: una ficha sirve cuando una de sus mitades tiene los mismos puntos que esa punta. Las fichas que sirven se levantan en tu mano.',
        'Toca una ficha para alzarla y vuelve a tocarla para jugarla. Si sirve en las dos puntas, toca la punta iluminada que quieras.',
        '¿Nada sirve? **Roba** del pozo hasta que algo sirva. En **Bloqueo** no se roba: **Pasas**.',
        'En **De cinco en cinco**, una jugada que deja las puntas abiertas sumando 5, 10, 15 o más suma esos puntos.',
        'Quien se queda sin fichas primero gana la mano y suma los puntos que quedan en las otras manos. Si nadie puede jugar, gana quien tenga menos puntos.',
        'De dos a cuatro asientos, y dos contra dos con cuatro. El anfitrión puede llenar los asientos libres con NotSoBots, o puedes jugar solo contra uno a tres.',
        'Los puestos dan [puntos de juego](guide:game-points): 12 por el primer puesto, hasta 3 por el último.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [
            {kind: 'text', text: 'El dominó se juega en salas en la Actividad de Discord de NotSoBot y en notsogames.com, como [Ocho loco](guide:crazy-eights).'},
            {kind: 'steps', items: [
              'Usa `/games play` en un canal, o pulsa **Mess Around** en NotSoBot en el lanzador de apps de Discord y elige **Juegos**.',
              'En la pestaña Juegos, elige **Dominó**.',
              'Pulsa **Jugar** en una sala con jugadores esperando, usa **Partida rápida**, crea la tuya con **Nueva sala** o pulsa **Jugar solo** para jugar contra NotSoBots.',
              'Con dos a cuatro asientos ocupados, el anfitrión pulsa **Empezar juego**: personas, o personas y [NotSoBots](guide:dominoes#bots). Todos los que estén en la sala tienen asiento; quien llegue después mira.',
            ]},
            {kind: 'text', text: 'Se juega con un juego doble seis: 28 fichas, cada una con dos mitades de blanca a seis puntos. Con dos jugadores cada uno recibe siete fichas, con tres o cuatro cinco cada uno (siete cada uno en **Bloqueo**). El resto queda boca abajo en el pozo.'},
          ],
        },
        {
          id: 'playing',
          title: 'Tu turno',
          blocks: [
            {kind: 'text', text: 'La primera mano empieza con el doble más alto: quien lo tenga tiene que salir con él (si nadie tiene dobles, sale la ficha más pesada). Después, la fila tiene dos puntas abiertas, y en tu turno añades una ficha a cualquiera de ellas.'},
            {kind: 'list', items: [
              'Tus rivales están arriba con cuántas fichas tienen. Al que la mesa espera se le ilumina, con su reloj debajo.',
              'La fila cruza el centro de la mesa, se dobla en los bordes y se encoge al crecer para que siempre la veas entera. Los dobles van de través.',
              'Cada punta abierta tiene un hueco tallado en la mesa que muestra los puntos que pide, en puntos y en número. La última ficha jugada lleva un anillo del color de su jugador.',
              'Tu mano es la fila de fichas de abajo. Solo las que sirven se levantan; las demás se oscurecen y quedan más bajas.',
            ]},
            {kind: 'steps', items: [
              'Toca una ficha para alzarla.',
              'Tócala otra vez para jugarla, o toca la punta iluminada de la fila donde va.',
            ]},
            {kind: 'tip', text: 'Con teclado: Tab hasta tu mano, las flechas recorren las fichas, Enter o Espacio alza una y Enter otra vez la juega. Escape devuelve una ficha alzada, **D** roba y **P** pasa. También funciona con mando: la cruceta o el stick mueven, **A** pulsa, **B** vuelve, y arriba y abajo pasan de tu mano a los botones. **Start** es **Rendirse**, que antes pregunta.'},
          ],
        },
        {
          id: 'ends',
          title: 'Las dos puntas',
          blocks: [
            {kind: 'text', text: 'Algunas fichas sirven en las dos puntas. Al alzar una, los dos huecos se iluminan con una flecha y aparecen los botones **Izquierda** y **Derecha** sobre tu mano con los puntos que pide cada punta. Toca la punta que quieras o pulsa su botón (las flechas y Enter también sirven).'},
            {kind: 'text', text: 'Si las dos puntas muestran los mismos puntos, da igual cuál elijas: tocar la ficha otra vez la juega a la izquierda.'},
          ],
        },
        {
          id: 'drawing',
          title: 'Robar y pasar',
          blocks: [
            {kind: 'list', items: [
              'En **Robar** (por defecto) y **De cinco en cinco**, si nada sirve pulsa **Robar** o toca el pozo. Robas de una en una hasta que algo sirva; el turno y el reloj siguen siendo tuyos. Las fichas que acabas de robar quedan marcadas en tu mano.',
              'En **Bloqueo** no hay pozo del que robar. Si nada sirve, pulsas **Pasar**.',
              'Cuando el pozo se vacía, **Pasar** es la jugada en todos los juegos.',
              'Quien pasó muestra **Pasó** en su asiento hasta que vuelve a jugar, así todos saben qué puntos le faltan.',
            ]},
          ],
        },
        {
          id: 'fives',
          title: 'De cinco en cinco',
          blocks: [
            {kind: 'text', text: 'En **De cinco en cinco**, cada jugada puede sumar: cuenta los puntos de las dos puntas abiertas y, si el total es 5, 10, 15 o cualquier otro múltiplo de 5, son tuyos. Un doble en una punta cuenta sus dos mitades, y la primera ficha sola cuenta entera.'},
            {kind: 'list', items: [
              'La mesa muestra el total de las puntas junto al pozo, para que veas lo que pide la próxima jugada.',
              'Una jugada que suma muestra sus puntos subiendo desde la punta donde fue, y en el asiento del jugador.',
              'Al final de cada mano, el ganador también suma los puntos que quedan en las otras manos, redondeados al 5 más cercano.',
              'De cinco en cinco siempre es una carrera, a **100** o **150**. Una jugada que llega a la meta termina la partida al instante.',
            ]},
          ],
        },
        {
          id: 'ending',
          title: 'Quedarse sin fichas y los puestos',
          blocks: [
            {kind: 'list', items: [
              'El primero en jugar su última ficha gana la mano.',
              'Si nadie puede jugar y no queda nada que robar, la mano se cierra: la gana quien tenga menos puntos. Si los menos puntos se comparten, la mano queda empatada y nadie suma.',
              'El ganador suma los puntos que quedan en todas las demás manos (los de un compañero no cuentan).',
              'En **Una mano**, los demás quedan según los puntos que les queden: menos es mejor, y los mismos puntos comparten puesto.',
              'Al final, todas las manos se muestran boca arriba con sus puntos.',
            ]},
          ],
        },
        {
          id: 'race',
          title: 'Carreras',
          blocks: [
            {kind: 'text', text: 'Con **Partida** en **A 100** o **A 150**, se juegan manos seguidas. Después de cada una, la mesa muestra todas las manos boca arriba, los puntos que quedaron, lo que sumó el ganador y el total de cada uno durante unos segundos, y vuelve a repartir. La puntuación de cada jugador está en su asiento.'},
            {kind: 'text', text: 'Quien gana una mano sale en la siguiente con cualquier ficha. Tras una mano empatada, sale el siguiente jugador. El primero en llegar a la meta gana la partida, y los demás quedan según sus totales.'},
          ],
        },
        {
          id: 'teams',
          title: 'Por equipos',
          blocks: [
            {kind: 'text', text: 'Con **Equipos** activado y cuatro jugadores, se juega dos contra dos. Los compañeros se sientan frente a frente, así los turnos alternan entre los equipos.'},
            {kind: 'list', items: [
              'Cada equipo tiene un color y una marca: el **Equipo Círculo** y el **Equipo Triángulo**. La marca está en cada asiento y cada total, así puedes distinguirlos sin el color. Las fichas nunca llevan el color de un equipo.',
              'Tu equipo gana la mano cuando cualquiera de los dos se queda sin fichas. En una mano cerrada gana el equipo con menos puntos sumados.',
              'La puntuación es por equipo, y solo cuentan los puntos del otro equipo.',
              'El equipo ganador comparte el primer puesto y el otro el segundo, así los puntos cuentan como en una partida de dos.',
            ]},
          ],
        },
        {
          id: 'pips',
          title: 'El contador de puntos',
          blocks: [
            {kind: 'text', text: 'Con **Contador de puntos** activado (por defecto), una tira de siete caras pequeñas, de blanca a seis, está junto al pozo. Debajo de cada una aparece cuántas mitades con ese número aún no has visto: ni en la fila ni en tu mano.'},
            {kind: 'text', text: 'Una cara que llega a 0 se atenúa: nadie puede tener ya ese número, así que nadie puede encajar una punta que lo muestre. Úsalo para cerrar una punta o para guardarte una.'},
          ],
        },
        {
          id: 'clock',
          title: 'El reloj del turno',
          blocks: [
            {kind: 'text', text: 'Cada turno tiene un reloj, de 30 segundos por defecto. Si se acaba sin nada que sirva, roba por ti hasta que algo sirva o el pozo se vacíe, y luego juega o pasa. Si algo sirve, juega tu ficha más pesada. Una segunda vez seguida te deja fuera, y NotSoBot sigue jugando tu mano.'},
            {kind: 'text', text: 'Una sala puede quitar el reloj, pero las salas globales siempre juegan con él: con **Ninguno**, usan 30 segundos.'},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [
            {kind: 'text', text: 'Solo el anfitrión los cambia, antes de empezar una partida o después de que termine.'},
            {kind: 'facts', items: [
              {label: 'Juego', value: '**Robar** (por defecto), **Bloqueo** o **De cinco en cinco** ([robar](guide:dominoes#drawing), [de cinco en cinco](guide:dominoes#fives)).'},
              {label: 'Partida', value: '**Una mano** (por defecto) o una carrera **A 100** o **A 150** ([carreras](guide:dominoes#race)). De cinco en cinco siempre es carrera.'},
              {label: 'Equipos', value: '**No** (por defecto) o **Sí**, con cuatro jugadores ([por equipos](guide:dominoes#teams)).'},
              {label: 'Contador de puntos', value: '**Sí** (por defecto) o **No** ([el contador de puntos](guide:dominoes#pips)).'},
              {label: 'Reloj del turno', value: 'Ninguno, 15, 30 (por defecto) o 60 segundos.'},
              {label: 'NotSoBots', value: 'En **Jugar solo**, en lugar del reloj del turno: de uno a tres, en **Fácil**, **Normal** (por defecto) o **Difícil**. En una sala, el anfitrión los añade en el lobby ([asientos de NotSoBot](guide:dominoes#bots)).'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jugar contra NotSoBot',
          blocks: [
            {kind: 'text', text: '**Jugar solo** en la lista de salas, con Dominó elegido, empieza al momento una partida contra uno a tres NotSoBots, en cualquier juego y duración. Se juega en tu navegador: sin sala y sin reloj del turno.'},
            {kind: 'list', items: [
              '**Fácil** juega cualquier ficha que sirva. **Normal** busca primero sumar de cinco en cinco, luego se queda con las puntas de las que tiene más y juega primero sus fichas más pesadas. **Difícil** además cuenta las fichas que han salido, recuerda quién pasó o robó con qué puntos, deja puntas que el siguiente no puede seguir y mantiene abiertas las de su compañero.',
              'Con tres NotSoBots, activa **Equipos** para jugar con el NotSoBot de enfrente como compañero.',
              'Una carrera juega mano tras mano como en una sala, con todas las manos boca arriba unos segundos entre una y otra.',
              'Una partida que dejas a medias se guarda en este dispositivo. Abre **Jugar solo** con los mismos ajustes y pulsa **Seguir tu partida** para retomarla, o **Partida nueva** para repartir otra vez. **Rendirse** termina la partida.',
              'Las partidas contra NotSoBot no suman a tus puntos de juego, tu historial ni tus estadísticas de Dominó. Cada partida en la que tú o tu equipo terminéis primeros cuenta como victoria, guardada por tamaño de mesa y nivel en tu cuenta si has iniciado sesión.',
            ]},
          ],
        },
        {
          id: 'bots',
          title: 'Asientos de NotSoBot en las salas',
          blocks: [
            {kind: 'text', text: 'Los asientos libres de una sala se pueden llenar con NotSoBots. En la sala de espera, el anfitrión elige **Fácil** o **Normal** y pulsa **Añadir NotSoBot**; el botón en la fila de un NotSoBot lo vuelve a quitar.'},
            {kind: 'list', items: [
              '**Fácil** juega cualquier ficha que sirva. **Normal** busca primero sumar de cinco en cinco y luego se queda con las puntas de las que tiene más.',
              'Los NotSoBots de sala juegan en el servidor. Juegan en menos de un segundo, no tienen reloj y nunca quedan fuera.',
              'Quien entra a una sala de espera con todos los asientos ocupados toma el lugar del NotSoBot más nuevo. Nadie entra durante una partida.',
              'Los NotSoBots nunca suman. Solo con NotSoBots, o con solo NotSoBots en el otro equipo, la partida no da puntos y cuenta como partida en solitario en tu historial.',
              'Si alguien queda fuera a mitad de partida con tres o cuatro asientos, un NotSoBot **Fácil** sigue jugando su mano, con su nombre: **NotSoBot (mano de mochi)**. Sigue contando como fuera.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas, mirar y puntos',
          blocks: [
            {kind: 'text', text: 'Las salas funcionan igual que las de Flag Guesser: de este servidor o globales, con contraseña o solo para mirar, el anfitrión y el creador, quitar a alguien y las invitaciones. Mira [las salas de Flag Guesser](guide:flag-guesser#rooms) para los detalles.'},
            {kind: 'list', items: [
              'Una sala tiene hasta cuatro asientos. Los demás miran la partida en directo, sin ver la mano de nadie.',
              'Con dos jugadores o por equipos, el primer puesto suma **12** a tus [puntos de juego](guide:game-points) y el segundo **3**. Con tres o cuatro, los puestos van de **12** para el primero a **3** para el último. Una partida con menos de 6 fichas jugadas no suma, pero cuenta en tu historial.',
              'Tu historial de dominó cuenta tus puestos, las manos que ganaste, las veces que te quedaste sin fichas, las manos cerradas que ganaste, tus puntos de cinco en cinco y tu mejor jugada, y tus victorias por equipos.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: '**Izquierda** y **Derecha** recorren tu mano. **Enter** o **Espacio** alza una ficha y otra pulsación la juega; si cabe en los dos extremos, elige el extremo con Izquierda y Derecha y pulsa Enter. **Escape** devuelve la ficha alzada. **D** roba y **P** pasa.'},
              {label: 'Mando', value: 'La cruceta o el stick izquierdo mueven, **A** pulsa y **B** vuelve. Arriba y abajo pasan entre tu mano y los botones. **Start** es **Rendirse**, que antes pregunta.'},
            ]},
          ],
        },
      ],
    },
    'okey': {
      title: 'Okey',
      summary: 'De dos a cuatro jugadores roban y tiran fichas mientras ordenan su atril en escaleras y grupos. Agrupa las catorce y cierra tirando la última al centro.',
      quick: [
        'En cada turno roba una ficha (la de arriba del montón central o la que acaba de tirar quien juega antes que tú) y luego tira una a tu propia pila.',
        'Ordena tu atril en **escaleras** (tres o más de un color seguidas) y **grupos** (tres o cuatro del mismo número, cada una de un color distinto).',
        'El **okey** es comodín: es la ficha siguiente al **indicador** boca arriba, del mismo color. El **falso comodín** vale como la ficha del okey.',
        'Cuando las catorce que te quedan tras robar forman grupos, tira la decimoquinta al centro para **cerrar**. **Siete parejas** también cierran.',
        'Arrastra una ficha, o tócala y luego un hueco, para moverla en tu atril. **Ordenar** coloca el atril por grupos.',
        'De dos a cuatro asientos. El anfitrión puede llenar los libres con NotSoBots, o puedes jugar solo contra uno a tres.',
        'Los puestos suman [puntos de juego](guide:game-points): 12 al primero y hasta 3 al último.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [
            {kind: 'text', text: 'Okey se juega en salas en la Actividad de Discord de NotSoBot y en notsogames.com, como [Ocho loco](guide:crazy-eights). Es el clásico juego turco de fichas.'},
            {kind: 'steps', items: [
              'Usa `/games play` en un canal, o pulsa **Mess Around** en NotSoBot en el lanzador de apps de Discord y elige **Juegos**.',
              'En la pestaña Juegos, elige **Okey**.',
              'Pulsa **Jugar** en una sala con gente esperando, usa **Partida rápida**, crea la tuya con **Nueva sala**, o pulsa **Jugar solo** para jugar contra NotSoBots.',
              'Con dos a cuatro asientos ocupados, el anfitrión pulsa **Empezar juego**: personas, o personas y [NotSoBots](guide:okey#bots). Okey se juega mejor con cuatro, así que una sala de dos o tres ofrece llenar el resto con NotSoBots. Quien entra después de empezar mira.',
            ]},
          ],
        },
        {
          id: 'tiles',
          title: 'Las fichas',
          blocks: [
            {kind: 'text', text: 'Hay 106 fichas: los números del 1 al 13 en cuatro colores, dos de cada, y dos falsos comodines. Cada color lleva además su propia forma bajo el número, así que se distinguen sin el color:'},
            {kind: 'list', items: [
              '**Rojo** con un círculo, **amarillo** con un triángulo, **azul** con un rombo y **negro** con un cuadrado.',
              'El **okey** conserva su número y su color, y lleva un borde ámbar con una pestaña ámbar en la esquina de arriba con un asterisco. Por esa pestaña reconoces los comodines en tu atril.',
              'Un **falso comodín** (sahte okey) es la ficha con un asterisco dentro de un anillo en lugar de un número. Debajo lleva una pequeña ficha del color y el número del okey: es la ficha que vale.',
            ]},
            {kind: 'text', text: 'Al empezar cada mano se pone una ficha boca arriba en el centro como **indicador** (gösterge). Queda fuera de juego toda la mano. Quien empieza recibe quince fichas, los demás catorce, y el resto queda boca abajo como montón central.'},
          ],
        },
        {
          id: 'okey',
          title: 'El okey',
          blocks: [
            {kind: 'text', text: 'El okey es la ficha un número por encima del indicador, del color del indicador: con un 7 rojo boca arriba, los 8 rojos son el okey. Después del 13 va el 1. Las dos copias del okey son comodines, y la mesa muestra cuál es junto al indicador.'},
            {kind: 'list', items: [
              'Un okey puede ocupar el lugar de cualquier ficha en una escalera, un grupo o una pareja.',
              'Los falsos comodines no son comodines: cada uno vale como la ficha del okey (un 8 rojo en el ejemplo), así que encaja donde encajaría esa ficha.',
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Tu turno',
          blocks: [
            {kind: 'text', text: 'Quien empieza tira primero, porque tiene quince. Después, cada turno tiene dos pasos con un solo reloj: robar y luego tirar. Los turnos pasan de ti al jugador de tu derecha.'},
            {kind: 'list', items: [
              'Tus rivales están arriba con cuántas fichas tienen. A la izquierda está quien te pasa sus fichas, a la derecha quien coge las tuyas, y el que la mesa espera se ilumina con su reloj debajo.',
              'En el centro está el montón boca abajo con su cuenta, y el indicador boca arriba a su lado con el okey debajo.',
              'La pila de la izquierda de la mesa es la que puedes coger. Tu pila, a la derecha, es donde tiras. Las pilas de los demás muestran su ficha de arriba en su asiento.',
            ]},
            {kind: 'steps', items: [
              'Robar: pulsa **Robar** o toca el montón para coger la de arriba del centro, o pulsa **Coger** o toca la pila de la izquierda para coger la ficha que te acaban de tirar. La ficha robada espera en el hueco de **Ficha nueva** encima de tu atril.',
              'Ordenar: mueve fichas por tu atril todo lo que quieras, la nueva incluida. Puedes hacerlo en el turno de cualquiera.',
              'Tirar: toca dos veces una ficha, arrástrala a tu pila o levántala y pulsa **Tirar** (o toca tu pila). Un solo toque en el atril solo levanta o mueve una ficha, así que puedes reordenar sin miedo.',
            ]},
            {kind: 'tip', text: 'Con teclado: Tab hasta tu atril, las flechas recorren sus filas y Enter o Espacio levanta una ficha y la deja en el hueco al que te muevas. Escape devuelve la ficha levantada. **D** roba del centro, **L** coge la ficha de la izquierda, **T** tira la ficha levantada, **F** cierra con ella y **S** muestra el indicador. También funciona un mando: la cruceta o el stick mueven, **A** pulsa y **B** devuelve la ficha. **Start** es **Rendirse**, que antes pregunta.'},
          ],
        },
        {
          id: 'finishing',
          title: 'Escaleras, grupos y cerrar',
          blocks: [
            {kind: 'list', items: [
              'Una **escalera** son tres o más fichas de un color seguidas, como el 3, 4 y 5 azules. Puede acabar en 12, 13, 1, pero nada sigue a ese 1.',
              'Un **grupo** son tres o cuatro fichas del mismo número, cada una de un color distinto.',
              'Con **Siete parejas** activado (por defecto), siete parejas de fichas iguales también cierran. Un okey hace pareja con cualquiera.',
            ]},
            {kind: 'text', text: 'Cuando has robado y las otras catorce forman escaleras y grupos (o siete parejas), tira la decimoquinta al centro: arrástrala al montón, o levántala y pulsa **Cerrar**. La mesa revisa tu atril; si las catorce aún no forman grupos te lo dice sin más, y sigues sin perder nada. Cerrar tirando un okey es un **cierre con okey**.'},
            {kind: 'okey-hands', items: [
              {
                title: 'Escaleras y grupos',
                caption: 'Dos escaleras (3–4–5 azul y 5–6–7–8 negro), una escalera 12–13–1 roja y un grupo de cuatro 9. Las catorce fichas se agrupan y el 2 amarillo sobra para cerrar.',
                indicator: 'R7a',
                rows: [
                  [['B3a', 'B4a', 'B5a'], ['Y9a', 'R9a', 'K9a', 'B9a']],
                  [['R12a', 'R13a', 'R1a'], ['K5a', 'K6a', 'K7a', 'K8a']],
                ],
                finish: 'Y2a',
              },
              {
                title: 'Okey comodín y falso comodín',
                caption: 'Con el 7 rojo como indicador, el 8 rojo es el okey comodín: aquí el **8 rojo** hace de 5 negro, mientras que el **falso comodín** ocupa el sitio del 8 rojo en 6–7–8–9 rojo.',
                indicator: 'R7a',
                rows: [
                  [['R6a', 'R7b', 'Xa', 'R9b'], ['K4a', 'R8a', 'K6a']],
                  [['B11a', 'Y11a', 'K11a'], ['Y1a', 'Y2a', 'Y3a', 'Y4a']],
                ],
                finish: 'B10a',
              },
              {
                title: 'Siete parejas',
                caption: 'Siete parejas iguales también cierran (el 1 azul es el okey tras un 13 azul de indicador, así que empareja con el 9 amarillo). Vale el doble en Cuenta atrás.',
                indicator: 'B13a',
                rows: [
                  [['R4a', 'R4b'], ['Y7a', 'Y7b'], ['K10a', 'K10b'], ['B6a', 'B6b']],
                  [['R12a', 'R12b'], ['K2a', 'K2b'], ['Y9a', 'B1a']],
                ],
                finish: 'K8a',
              },
              {
                title: 'Cierre con okey',
                caption: 'Cuando las catorce fichas ya se agrupan solas, tirar el **okey** (13 negro) al centro logra un cierre con okey: cuesta el doble en Cuenta atrás.',
                indicator: 'K12a',
                rows: [
                  [['R1a', 'R2a', 'R3a', 'R4a'], ['B8a', 'Y8a', 'K8a']],
                  [['Y10a', 'Y11a', 'Y12a', 'Y13a'], ['B5a', 'R5a', 'K5a']],
                ],
                finish: 'K13a',
              },
            ]},
            {kind: 'text', text: 'Si el montón se acaba y nadie ha cerrado, la mano termina en empate.'},
          ],
        },
        {
          id: 'indicator',
          title: 'Mostrar el indicador',
          blocks: [
            {kind: 'text', text: 'Si tienes la gemela del indicador (la otra copia de la ficha boca arriba), puedes mostrarla en tu primer turno de la mano, antes de tirar. Pulsa **Mostrar indicador**. Tu asiento lo dice el resto de la mano. En **Cuenta atrás** cuesta un punto a cada uno de los demás.'},
          ],
        },
        {
          id: 'ending',
          title: 'Ganar y puestos',
          blocks: [
            {kind: 'list', items: [
              'En **Una mano** (por defecto), gana quien cierra. Los demás quedan según cuántas de sus fichas estaban en grupos: más es mejor, y la misma cuenta comparte puesto.',
              'Si el montón se acaba, todos comparten el primer puesto.',
              'Al final, todos los atriles se ponen boca arriba, ordenados por sus mejores grupos.',
            ]},
          ],
        },
        {
          id: 'countdown',
          title: 'Cuenta atrás',
          blocks: [
            {kind: 'text', text: 'Con **Partida** en **Cuenta atrás**, todos empiezan con 20 puntos (o 10) y las manos se repiten. Los puntos de cada uno están en su asiento.'},
            {kind: 'list', items: [
              'Un cierre cuesta 2 puntos a cada uno de los demás. Cerrar con el okey o con siete parejas les cuesta 4, y las dos cosas a la vez, 8.',
              'Mostrar el indicador cuesta 1 punto a cada uno de los demás en el acto.',
              'Tras cada mano la mesa muestra todos los atriles boca arriba, lo que perdió cada uno y sus puntos durante unos segundos, y reparte de nuevo empezando el siguiente.',
              'Cuando alguien llega a 0 la partida termina: gana quien tenga más puntos, y los demás quedan según sus puntos.',
            ]},
          ],
        },
        {
          id: 'helper',
          title: 'La ayuda de grupos y Ordenar',
          blocks: [
            {kind: 'text', text: 'Con **Ayuda de grupos** activada (por defecto), cada escalera, grupo o pareja completa que esté junta en tu atril se subraya en verde en cuanto se forma. **Ordenar** coloca todo el atril por su mejor agrupación, con las sueltas al final; pulsa **Deshacer orden** para dejarlo como lo tenías.'},
            {kind: 'text', text: 'Solo muestra; nunca juega por ti. Una sala puede desactivarla, y entonces no hay subrayados ni Ordenar, y se puede intentar **Cerrar** con cualquier ficha.'},
            {kind: 'text', text: 'El orden de tu atril se guarda en este dispositivo durante la mano, así que sigue donde lo dejaste si recargas.'},
          ],
        },
        {
          id: 'thrown',
          title: 'Fichas tiradas',
          blocks: [
            {kind: 'text', text: 'Normalmente solo se ve la ficha de arriba de cada pila, así que recordar lo que se ha tirado es parte del juego. Con **Fichas tiradas** activado, todas las pilas se abren: toca una pila en un asiento, o el número junto a una pila de la mesa, para ver todo lo tirado en ella, de la más antigua a la última. Solo se puede coger la de arriba.'},
          ],
        },
        {
          id: 'clock',
          title: 'El reloj de turno',
          blocks: [
            {kind: 'text', text: 'Robar y tirar comparten un reloj, de 30 segundos por defecto. Si se acaba, roba del centro por ti y tira la ficha que menos necesitas (nunca un okey). Una segunda vez seguida te deja fuera: con tres o cuatro jugadores NotSoBot sigue jugando tu atril, con dos la partida termina.'},
            {kind: 'text', text: 'Una sala puede quitar el reloj, pero las salas globales siempre juegan con uno: con **Ninguno** o 15 segundos, usan 30.'},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [
            {kind: 'text', text: 'Solo el anfitrión los cambia, antes de empezar una partida o cuando termina.'},
            {kind: 'facts', items: [
              {label: 'Partida', value: '**Una mano** (por defecto) o **Cuenta atrás** desde **20** o **10** puntos ([Cuenta atrás](guide:okey#countdown)).'},
              {label: 'Siete parejas', value: '**Sí** (por defecto) o **No** ([cerrar](guide:okey#finishing)).'},
              {label: 'Ayuda de grupos', value: '**Sí** (por defecto) o **No** ([la ayuda de grupos](guide:okey#helper)).'},
              {label: 'Fichas tiradas', value: '**No** (por defecto) o **Sí** ([fichas tiradas](guide:okey#thrown)).'},
              {label: 'Reloj de turno', value: 'Ninguno, 15, 30 (por defecto) o 60 segundos.'},
              {label: 'NotSoBots', value: 'En **Jugar solo**, en lugar del reloj de turno: de uno a tres, en **Fácil**, **Normal** (por defecto) o **Difícil**. En una sala, el anfitrión los añade en la sala de espera ([asientos de NotSoBot](guide:okey#bots)).'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jugar contra NotSoBot',
          blocks: [
            {kind: 'text', text: '**Jugar solo** en la lista de salas, con Okey elegido, empieza al momento una partida contra uno a tres NotSoBots, con cualquiera de los ajustes de sala. Se juega en tu navegador: sin sala y sin reloj de turno.'},
            {kind: 'list', items: [
              '**Fácil** roba del centro salvo que la ficha tirada complete un grupo, y tira una suelta al azar. **Normal** coge la ficha tirada cuando le ayuda, tira la que menos le sirve, evita darle al siguiente lo que está juntando y cierra en cuanto puede. **Difícil** además cuenta las fichas que han salido para saber qué huecos aún pueden llenarse, va a por siete parejas cuando las tiene y tira fichas más seguras. Todos los niveles muestran el indicador cuando pueden.',
              'Los NotSoBots se toman un momento en cada paso, así puedes seguir cada robo y cada tirada. En **Cuenta atrás**, la mano siguiente se reparte unos segundos después de terminar una.',
              'Una partida que dejas a medias se guarda en este dispositivo, con tu atril tal como lo ordenaste. Abre **Jugar solo** con los mismos ajustes y pulsa **Seguir tu partida** para retomarla, o **Partida nueva** para repartir otra vez. **Rendirse** termina la partida.',
              'Las partidas contra NotSoBot no suman a tus puntos de juego, tu historial ni tus estadísticas de Okey. Cada partida que terminas primero (también compartiendo el primer puesto) cuenta como victoria, guardada por tamaño de mesa y nivel en tu cuenta si has iniciado sesión.',
            ]},
          ],
        },
        {
          id: 'bots',
          title: 'Asientos de NotSoBot en salas',
          blocks: [
            {kind: 'text', text: 'Los asientos libres de una sala se pueden llenar con NotSoBots. En la sala de espera, el anfitrión elige **Fácil** o **Normal** y pulsa **Añadir NotSoBot**, o con dos o tres sentados llena todos los libres de una vez; el botón de la fila de un NotSoBot lo quita.'},
            {kind: 'list', items: [
              '**Fácil** roba del centro salvo que la ficha tirada complete un grupo, y tira una suelta al azar. **Normal** coge la ficha tirada cuando le ayuda, tira la que menos le sirve, evita darle al siguiente lo que está juntando, muestra el indicador y cierra en cuanto puede.',
              'Los NotSoBots de sala juegan en el servidor. Juegan en menos de un segundo, no tienen reloj y nunca quedan fuera.',
              'Quien entra en una sala de espera con todos los asientos ocupados ocupa el sitio del NotSoBot más nuevo. Nadie entra durante una partida.',
              'Los NotSoBots nunca puntúan. Si juegas solo con NotSoBots, la partida no suma puntos y cuenta como partida en solitario en tu historial.',
              'Cuando alguien queda fuera a mitad de partida con tres o cuatro asientos, un NotSoBot **Fácil** sigue jugando su atril, con su nombre: **NotSoBot (mano de mochi)**. Sigue contando como fuera.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas, mirar y puntos',
          blocks: [
            {kind: 'text', text: 'Las salas funcionan igual que en Flag Guesser: del servidor o globales, con contraseña o solo para mirar, el anfitrión y quien la creó, quitar gente e invitaciones. Mira [las salas de Flag Guesser](guide:flag-guesser#rooms) para los detalles.'},
            {kind: 'list', items: [
              'Una sala tiene hasta cuatro asientos. Los demás miran la partida en directo, sin ver el atril de nadie.',
              'Con dos jugadores, el primer puesto suma **12** a tus [puntos de juego](guide:game-points) y el segundo **3**. Con tres o cuatro, los puestos van de **12** para el primero a **3** para el último. Una partida con menos de 8 robos y tiradas no suma, pero cuenta en tu historial.',
              'Tu historial de Okey cuenta tus puestos, las manos que cerraste, tus cierres con okey y con siete parejas, las veces que mostraste el indicador y tu cierre más rápido en turnos.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'Las flechas recorren las filas de tu atril, e **Inicio** y **Fin** saltan a los extremos de una fila. **Enter** o **Espacio** levanta una ficha y la deja en el hueco al que te muevas; **Escape** la devuelve. **D** roba del centro, **L** coge la ficha de la izquierda, **T** tira la ficha levantada, **F** cierra con ella y **S** muestra el indicador.'},
              {label: 'Mando', value: 'La cruceta o el stick izquierdo mueven, **A** pulsa y **B** devuelve la ficha. **Start** es **Rendirse**, que antes pregunta.'},
            ]},
          ],
        },
      ],
    },
    'sudoku': {
      title: 'Sudoku',
      summary: 'Completa una cuadrícula 9×9 con 1–9 sin repetir en filas, columnas ni bloques 3×3. Juega el Diario, escala en marcadores o compite en sala.',
      quick: [
        'Cada fila, columna y bloque 3×3 debe incluir los dígitos **1–9** una sola vez.',
        'Cada tablero tiene solución única por lógica; usa **Notas** para apuntar candidatos.',
        'Juega el **Diario** (igual para todo el mundo cada día UTC) o elige entre **Fácil, Medio, Difícil, Experto y Maestro**.',
        'En sala multijugador todos corren el mismo 9×9 a la vez: cada fallo suma **+10 s** sin eliminarte.',
      ],
      sections: [
        {id: 'starting', title: 'Cómo empezar', blocks: [{kind: 'text', text: 'Abre **Sudoku** en Juegos para jugar en solitario, probar el Diario, ver los Marcadores de velocidad o entrar a una sala.'}]},
        {id: 'playing', title: 'Cómo jugar', blocks: [{kind: 'text', text: 'Elige un número **1–9** en la barra (o toca uno del tablero) y toca cualquier casilla vacía para colocarlo. Los choques se resaltan al instante.'}]},
        {id: 'notes-and-hints', title: 'Notas y pistas', blocks: [{kind: 'text', text: 'Mantén pulsado o haz clic derecho en una casilla para añadir o quitar una **Nota** de tu número activo (incluso en modo Llenar), o cambia el selector **Llenar | Notas** (**N**). **Pista (H)** muestra el siguiente paso lógico.'}]},
        {id: 'difficulties', title: 'Dificultades', blocks: [{kind: 'text', text: 'Cinco niveles calibrados de **Fácil** a **Maestro**.'}]},
        {id: 'leaderboards', title: 'Marcadores de velocidad', blocks: [{kind: 'text', text: 'Con sesión iniciada tus jugadas se verifican en servidor para los rankings Diario, Semanal e Histórico.'}]},
        {id: 'race', title: 'Carrera en sala', blocks: [{kind: 'text', text: 'Hasta 32 jugadores y NotSoBots compiten en vivo. Quien termina antes puede ver a los demás en vivo.'}]},
        {id: 'settings', title: 'Ajustes de sala', blocks: [{kind: 'text', text: 'El anfitrión elige dificultad, número de tableros (1, 3 o 5) y límite de tiempo.'}]},
        {id: 'rooms', title: 'Salas y puntos', blocks: [{kind: 'text', text: 'Las carreras en sala otorgan [puntos de juego](guide:game-points).'}]},
        {id: 'keys', title: 'Teclado y mando', blocks: [{kind: 'text', text: 'Elige **1–9**, muévete con **Flechas / WASD**, **Enter / Espacio** para colocar, **M / F** para nota, **N** (Llenar/Notas), **Z** (Deshacer), **Retroceso / 0** (Borrar), **H** (Pista) y **P** (Pausa).'}]},
      ],
    },
    'clear-ground': {
      title: 'Minesweeper',
      summary: 'Excava un terreno sin pisar ninguna mina. Todos los tableros se resuelven solo con lógica. Compite con tus amigos o juega el del día.',
      quick: [
        'Un número dice cuántas minas tocan esa casilla, contando las ocho de alrededor. Cava todas las casillas sin mina para despejar el terreno.',
        'Toca para cavar. Mantén pulsado, haz clic derecho o cambia a **Bandera** para poner una bandera en una casilla que sabes que es una mina.',
        'Toca un número con todas sus banderas puestas para cavar de golpe las demás casillas de alrededor.',
        'En una carrera todos cavan el mismo tablero desde una zona segura ya abierta (o tableros separados desde su primera excavación). Una mina cuesta 10 segundos y sigues jugando. Gana quien despeja antes.',
        'Todos los tableros se despejan con lógica desde la primera excavación hasta la última casilla: nunca hay un 50/50 a ciegas.',
        'En las salas de carrera, despejar un tablero suma a tus [puntos de juego](guide:game-points), más cuanto mayor es el terreno y por cada jugador al que ganas.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar',
          blocks: [
            {kind: 'text', text: 'Minesweeper se juega en la Actividad de Discord de NotSoBot y en notsogames.com, a solas o en salas de carrera.'},
            {kind: 'steps', items: [
              'Usa `/games play` en un canal, o pulsa **Mess Around** en NotSoBot en el lanzador de apps de Discord y elige **Games**.',
              'En la pestaña de juegos, elige **Minesweeper**.',
              'Pulsa **Jugar solo** para un tablero tuyo o el del día, o **Partida rápida**, **Nueva sala** o **Jugar** en una sala para competir con otras personas.',
            ]},
          ],
        },
        {
          id: 'digging',
          title: 'Cavar y los números',
          blocks: [
            {kind: 'text', text: 'El terreno empieza cubierto de césped. Al cavar una casilla se levanta el césped y se ve el suelo: un número, o nada si ninguna mina la toca. Una casilla sin nada alrededor cava también a sus vecinas, así que una sola excavación puede abrir toda una zona.'},
            {kind: 'text', text: 'Un número cuenta las minas de las ocho casillas de alrededor, esquinas incluidas. Combina lo que dicen los números: un 1 junto a una sola casilla oculta significa que esa casilla es una mina, y un número con todas sus minas marcadas significa que sus otras casillas son seguras.'},
            {kind: 'tip', text: 'A solas (y en las salas de carrera con tablero **Separado**), tu primera excavación siempre abre terreno. En un tablero **Compartido**, esa zona inicial ya viene cavada para todos.'},
          ],
        },
        {
          id: 'pegs',
          title: 'Banderas',
          blocks: [
            {kind: 'list', items: [
              'Toca la bandera de arriba a la izquierda y luego una casilla tapada para poner o quitar una bandera. Los símbolos de mina en todas las casillas tapadas indican que el modo Bandera está activo. También puedes mantener pulsada una casilla o usar el botón derecho.',
              'Toca la bombilla para ver un contorno rojo alrededor de una zona que puedes resolver.',
              'Pellizca o toca la lupa para ampliar. Arrastra para desplazarte y toca el nivel de zoom para ver todo el terreno.',
              'El contador de arriba son las minas que quedan menos tus banderas.',
              'Toca un número con tantas banderas alrededor como su número y se cavan todas las demás casillas ocultas de alrededor. Si una bandera estaba mal, esa excavación pisa una mina.',
              'Las banderas son opcionales. Despejar un tablero sin ninguna cuenta.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'Las flechas mueven el cursor, **Enter** o **Espacio** cava (o toca un número), **M** o **F** pone una bandera.'},
              {label: 'Mando', value: 'La cruceta o el stick izquierdo mueven, **A** cava, **X** pone una bandera, **Y** cambia entre Cavar y Bandera.'},
            ]},
          ],
        },
        {
          id: 'no-guess',
          title: 'Nunca a ciegas',
          blocks: [
            {kind: 'text', text: 'Cada tablero de Minesweeper se comprueba antes de que lo veas: desde el inicio, siempre hay al menos una casilla que los números (y la cuenta de minas que quedan) demuestran segura, hasta la última casilla. Nunca tienes que elegir entre dos casillas a suerte.'},
            {kind: 'text', text: 'Así que una mina siempre es un error de lectura, nunca mala suerte. A veces, cerca del final, la prueba necesita la cuenta de minas que quedan.'},
          ],
        },
        {
          id: 'solo',
          title: 'Jugar solo y el del día',
          blocks: [
            {kind: 'text', text: '**Jugar solo** en la lista de salas, con Minesweeper elegido, pregunta qué tablero: un tamaño de terreno (**Mediano** primero) o el **del día**. Se juega en tu navegador.'},
            {kind: 'facts', items: [
              {label: 'Pequeño', value: '9×9, 10 minas.'},
              {label: 'Mediano', value: '16×16, 40 minas.'},
              {label: 'Alto', value: '12×20, 40 minas, pensado para móviles.'},
              {label: 'Grande', value: '30×16, 99 minas. En una pantalla alta se gira de lado.'},
              {label: 'Extra grande', value: '30×24, 160 minas.'},
              {label: 'Del día', value: 'Un tablero mediano al día, el mismo para todos, con su primera zona ya cavada. Cambia a medianoche UTC.'},
            ]},
            {kind: 'list', items: [
              'Pisar una mina termina el tablero. **Intentar otra vez** juega el mismo tablero desde el principio.',
              'Un tablero que dejas a medias se guarda en este dispositivo: abre el mismo tamaño otra vez y pulsa **Continuar**.',
              'Tus tableros despejados, tu mejor tiempo por tamaño y el tiempo de cada tablero del día se guardan en tu cuenta si has iniciado sesión. Los tableros a solas no suman puntos de juego.',
            ]},
          ],
        },
        {
          id: 'race',
          title: 'Salas de carrera',
          blocks: [
            {kind: 'text', text: 'En una sala de carrera, todos empiezan en el mismo momento en el mismo tablero **Compartido** con una zona segura ya cavada. El anfitrión puede cambiar **Tablero** a **Separado** para que cada jugador tenga su propio tablero preparado alrededor de su primera excavación.'},
            {kind: 'list', items: [
              'Pisar una mina suma **10 segundos** a tu tiempo y muestra la mina. Sigues cavando.',
              'Un tablero termina cuando todos lo han despejado o se acaba su tiempo **Estándar**: 2 minutos el pequeño, 5 el mediano y el alto, 10 el grande y 15 el extra grande. Con tiempo **Sin límite** (solo en salas de servidor), no hay cuenta atrás y tras 3 minutos sin tocar no se espera al jugador.',
              'Cuando despejas tu tablero, toca a cualquier jugador arriba para ver su tablero y sus banderas en directo. Quienes miran ven los tableros en directo en modo **Separado**, y solo el progreso durante un tablero **Compartido**.',
              'Los puestos van por tiempo con las penalizaciones incluidas. Quien no termina se ordena por cuánto cavó. Después de cada tablero, toca cualquier fila para ver el tablero, las minas y las banderas erróneas de ese jugador.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [
            {kind: 'text', text: 'Solo el anfitrión los cambia, antes de empezar una partida o al terminar una.'},
            {kind: 'facts', items: [
              {label: 'Terreno', value: '**Pequeño**, **Mediano** (por defecto), **Alto**, **Grande** o **Extra grande**.'},
              {label: 'Tableros', value: '**1** (por defecto), **3** o **5** tableros por partida.'},
              {label: 'Tablero', value: '**Compartido** (por defecto, el mismo tablero y zona inicial para todos) o **Separado** (un tablero propio desde tu primera excavación).'},
              {label: 'Tiempo límite', value: '**Estándar** (por defecto, según el tamaño) o **Sin límite** (sin cuenta atrás; no disponible en salas globales).'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas, NotSoBot y puntos',
          blocks: [
            {kind: 'text', text: 'Las salas funcionan igual que las de Flag Guesser: de este servidor o globales, con contraseña o solo para mirar, el anfitrión y el creador, quitar personas e invitaciones. Mira [las salas de Flag Guesser](guide:flag-guesser#rooms) para los detalles.'},
            {kind: 'list', items: [
              'El anfitrión puede añadir hasta tres NotSoBots (**Fácil** o **Normal**) a la carrera. Cada uno cava a ritmo constante siguiendo su propio camino, y el Fácil pisa una mina de vez en cuando. Los NotSoBots nunca puntúan.',
              'Despejar un tablero da **2** en el pequeño, **4** en el mediano o el alto, **8** en el grande y **12** en el extra grande, más **2** por cada jugador que quedó por detrás de ti. Esa puntuación va a tus [puntos de juego](guide:game-points) cuando han jugado al menos dos personas.',
              'Tu historial de Minesweeper cuenta los tableros despejados, tu mejor tiempo por tamaño y los tableros despejados sin banderas.',
            ]},
          ],
        },
      ],
    },
    'checkers': {
      title: 'Checkers',
      summary: 'Dos jugadores mueven fichas en diagonal y saltan las del otro. Cómetelas todas o déjalo sin jugada. Americano 8×8, Reyes voladores o Internacional 10×10, y un Puzle diario.',
      quick: [
        'Dos jugadores se turnan para mover una ficha una casilla en diagonal hacia delante, solo de hueco en hueco.',
        'Salta una ficha rival que esté al lado de la tuya, hasta la casilla vacía de detrás, para comértela. Si puedes comer, tienes que hacerlo, y un salto sigue mientras pueda.',
        'Una ficha que llega a la última fila se convierte en rey (lleva una corona): los reyes también mueven y saltan hacia atrás.',
        'Cómete todas las fichas del otro lado, o déjalo sin ninguna jugada, para ganar.',
        'Tablas: ofrecidas y aceptadas, la misma posición tres veces, o un tramo largo sin comer y moviendo solo reyes.',
        'Juega solo contra NotSoBot en Fácil, Normal o Difícil, o resuelve el Puzle diario.',
        'Ganar suma 12 a tus [puntos de juego](guide:game-points), unas tablas 6 y perder 3. Las partidas contra NotSoBot no suman.',
      ],
      ruleSets: {
        american: [
          'El tablero es de 8×8 y las fichas solo están en sus huecos (una casilla de cada dos). Cada uno empieza con 12 fichas; quien mueve primero juega con las fichas crema.',
          'En tu turno, mueve una ficha una casilla en diagonal hacia delante. Tócala y luego toca adónde va.',
          'Si una ficha rival está al lado de la tuya con una casilla vacía detrás, sáltala para comértela. Comer es obligatorio: las fichas que pueden comer llevan un anillo blanco.',
          'Después de un salto, si la misma ficha puede saltar otra vez, sigue. Vale cualquier línea de saltos, no tiene que ser la más larga.',
          'Llega a la última fila y tu ficha se corona rey: mueve y salta una casilla en cualquier diagonal. Cómete todas sus fichas o déjalo bloqueado para ganar.',
        ],
        flying: [
          'Damas americanas en el tablero de 8×8, con un giro: los reyes vuelan.',
          'Las fichas mueven una casilla en diagonal hacia delante, comen saltando y tienen que comer cuando pueden. Un salto sigue mientras pueda.',
          'Una ficha que llega a la última fila se corona y su jugada termina ahí.',
          'Un rey se desliza cualquier distancia por una diagonal y come una ficha a cualquier distancia: cae en cualquier casilla vacía detrás de ella.',
          'Las fichas comidas en un salto se quedan en el tablero hasta que termina la jugada: no puedes saltar una dos veces y cortan el paso. Cómete todas sus fichas o déjalo bloqueado para ganar.',
        ],
        international: [
          'El tablero es de 10×10 y cada uno empieza con 20 fichas. Quien mueve primero juega con las fichas crema.',
          'Las fichas mueven una casilla en diagonal hacia delante, pero comen hacia delante y hacia atrás.',
          'Tienes que comer cuando puedes, y tienes que hacer el salto que come más fichas. Las fichas comidas se quedan en el tablero hasta que termina la jugada.',
          'Una ficha se corona solo cuando su jugada termina en la última fila. Los reyes vuelan: se deslizan cualquier distancia y comen a distancia.',
          'Cómete todas sus fichas o déjalo bloqueado para ganar.',
        ],
      },
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [
            {kind: 'text', text: 'Checkers se juega en salas en la Actividad de Discord de NotSoBot y en notsogames.com, como [Flag Guesser](guide:flag-guesser).'},
            {kind: 'steps', items: [
              'Usa `/games play` en un canal, o pulsa **Mess Around** en NotSoBot desde el lanzador de apps de Discord y elige **Games**.',
              'En la pestaña Juegos, elige **Checkers**.',
              'Pulsa **Jugar** en una sala con un jugador esperando, usa **Partida rápida**, crea la tuya con **Nueva sala**, o pulsa **Jugar solo** para jugar contra NotSoBot o el Puzle diario.',
              'Cuando hay dos jugadores en la sala (o el anfitrión añade un NotSoBot), el anfitrión pulsa **Empezar partida**. Quien llegue después mira.',
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Mover',
          blocks: [
            {kind: 'text', text: 'Tu lado siempre está abajo del tablero. En tu turno, toca una de tus fichas: se levanta, y las casillas adonde puede ir muestran un punto (un paso) o un anillo (un salto). Toca una para moverla allí. También puedes arrastrar la ficha a su casilla.'},
            {kind: 'text', text: 'Con teclado o mando, las flechas (o la cruceta) van por los huecos, **Intro** o **Espacio** (o **A**) cogen una ficha y la dejan, y **Escape** (o **B**) la devuelve.'},
            {kind: 'text', text: 'Tus fichas se ven junto a tu nombre arriba, con cuántas te quedan: crema con un anillo, o marrón rojizo con un punto. Quien mueve primero juega con las fichas crema.'},
            {kind: 'tip', text: '**Rendirse**, la bandera de arriba de la pantalla (en un teléfono, en el menú ⋮; con mando, **Start**), termina la partida como derrota para ti. Antes te lo pregunta, en un cuadro con **Seguir jugando**.'},
          ],
        },
        {
          id: 'capturing',
          title: 'Comer fichas',
          blocks: [
            {kind: 'text', text: 'Cuando una ficha rival está en diagonal junto a una tuya y la casilla de detrás está vacía, puedes saltarla y quitarla del tablero.'},
            {kind: 'list', items: [
              'Comer es obligatorio. Cuando puedes comer, solo las fichas que pueden llevan un anillo blanco, y la línea bajo el tablero lo dice.',
              'Un salto sigue mientras la misma ficha pueda saltar otra vez: toca cada casilla de llegada por orden, o suelta la ficha directamente donde terminan sus saltos. Una cruz marca cada ficha que se va a comer.',
              'En Americano y Reyes voladores vale cualquier línea de saltos. En Internacional tienes que hacer la que come más.',
            ]},
          ],
        },
        {
          id: 'kings',
          title: 'Reyes',
          blocks: [
            {kind: 'text', text: 'Una ficha que llega a la fila del fondo se corona: muestra una corona y se apoya sobre otra ficha. Los reyes mueven y saltan en todas las diagonales.'},
            {kind: 'list', items: [
              '**Americano:** un rey mueve una casilla cada vez y salta una ficha que tenga justo al lado.',
              '**Reyes voladores** e **Internacional:** un rey se desliza cualquier distancia por una diagonal libre, y come una ficha a cualquier distancia, cayendo en cualquier casilla vacía detrás de ella.',
              'En 8×8, una ficha coronada en mitad de un salto se para ahí. En 10×10, solo se corona si su jugada termina en la última fila.',
            ]},
          ],
        },
        {
          id: 'rules',
          title: 'Las tres reglas',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Americano', value: 'La de siempre. 8×8, 12 fichas cada uno, las fichas comen solo hacia delante, los reyes mueven una casilla, cualquier línea de saltos.'},
              {label: 'Reyes voladores', value: 'Nuestro giro al Americano: todo igual, pero los reyes vuelan y comen a distancia.'},
              {label: 'Internacional', value: '10×10, 20 fichas cada uno, las fichas comen también hacia atrás, reyes voladores, y es obligatorio el salto que come más.'},
            ]},
          ],
        },
        {
          id: 'ending',
          title: 'Ganar',
          blocks: [
            {kind: 'list', items: [
              'Cómete todas las fichas del otro lado, o déjalo sin ninguna jugada legal en su turno, y ganas.',
              'Quedarte sin tiempo dos veces seguidas, irte más de 15 segundos o rendirte pierde la partida.',
            ]},
            {kind: 'text', text: 'En **Jugar otra vez**, juegan los mismos dos y mueve primero el otro.'},
          ],
        },
        {
          id: 'draws',
          title: 'Tablas',
          blocks: [
            {kind: 'list', items: [
              '**Ofrecer tablas** bajo el tablero. El otro jugador ve **Aceptar** y **Rechazar**; hacer una jugada también la rechaza. Puedes ofrecer una vez cada 10 jugadas tuyas.',
              'La misma posición, con el mismo jugador por mover, por tercera vez son tablas.',
              'En 8×8, 40 jugadas cada uno sin comer ninguna ficha y sin mover ninguna ficha sin coronar son tablas. En 10×10, 25 jugadas cada uno solo de reyes.',
            ]},
          ],
        },
        {
          id: 'clock',
          title: 'El reloj de turno',
          blocks: [
            {kind: 'text', text: 'Cada turno tiene un reloj, 60 segundos por defecto (un salto largo necesita mirarse). Cuando se acaba, se juega una jugada por ti, la que menos pierde. Es un aviso: una segunda vez seguida y pierdes la partida. Mover tú lo borra.'},
            {kind: 'text', text: 'Una sala puede quitar el reloj, pero las salas globales siempre juegan con uno: con **Ninguno**, usan 30 segundos.'},
          ],
        },
        {
          id: 'daily',
          title: 'El Puzle diario',
          blocks: [
            {kind: 'text', text: 'Cada día hay una posición nueva, la misma para todos (cambia a medianoche UTC): encuentra la victoria. Ábrelo desde **Jugar solo** con Checkers elegido, en **Puzle diario**.'},
            {kind: 'list', items: [
              'Estás abajo y te toca mover. Gana en las jugadas que indica: cómete todas las fichas o deja al otro lado bloqueado.',
              'Solo una primera jugada gana. Una jugada que no gana a tiempo dice “Esa no” y vuelve atrás; cuenta como intento fallido. Después de tres, puedes pedir la ficha de la primera jugada.',
              'El otro lado siempre juega su mejor defensa. Después de la primera jugada, vale cualquier jugada que siga ganando a tiempo.',
              'Tus días resueltos e intentos se guardan con tus victorias contra NotSoBot, en tu cuenta si has iniciado sesión.',
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jugar contra NotSoBot',
          blocks: [
            {kind: 'text', text: '**Jugar solo** en la lista de salas, con Checkers elegido, empieza al momento una partida contra NotSoBot, con cualquiera de las tres reglas. Va en tu navegador: sin sala ni reloj de turno.'},
            {kind: 'list', items: [
              '**Fácil** mira un par de jugadas por delante y a veces juega al azar. **Normal** mira más lejos. **Difícil** piensa todo lo lejos que puede en un momento.',
              'Una partida que dejas a medias se guarda en ese dispositivo: abre Jugar solo con los mismos ajustes y pulsa **Continuar**.',
              'Las partidas contra NotSoBot no suman puntos de juego ni cuentan en tu historial. Tus victorias contra cada nivel y regla se guardan, en tu cuenta si has iniciado sesión.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [
            {kind: 'text', text: 'Solo el anfitrión los cambia, antes de empezar una partida o cuando termina.'},
            {kind: 'facts', items: [
              {label: 'Reglas', value: '**Americano** (por defecto), **Reyes voladores** o **Internacional**.'},
              {label: 'Reloj de turno', value: 'Ninguno, 15, 30 o 60 (por defecto) segundos.'},
              {label: 'NotSoBot', value: 'Solo en **Jugar solo**, en lugar del reloj: **Fácil**, **Normal** (por defecto) o **Difícil**.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas, mirar y puntos',
          blocks: [
            {kind: 'text', text: 'Las salas funcionan igual que las de Flag Guesser: de este servidor o globales, con contraseña o solo para mirar, el anfitrión y el creador, quitar gente e invitaciones. Mira [las salas de Flag Guesser](guide:flag-guesser#rooms) para los detalles.'},
            {kind: 'list', items: [
              'Una sala tiene dos asientos. Los demás miran la partida en directo.',
              'El anfitrión puede llenar el asiento libre con un NotSoBot (Fácil o Normal). Una partida contra uno no suma puntos.',
              'Ganar suma 12 a tus [puntos de juego](guide:game-points), unas tablas 6 y perder 3. Una partida que termina en menos de 10 jugadas no suma, pero cuenta en tu historial.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'Las flechas se mueven entre las casillas, **Enter** o **Espacio** coge una ficha y la deja, y **Escape** la devuelve.'},
              {label: 'Mando', value: 'La cruceta se mueve entre las casillas, **A** coge una ficha y la deja, y **B** la devuelve. **Start** es **Rendirse**, que antes pregunta.'},
            ]},
          ],
        },
      ],
    },
    'chess': {
      title: 'Ajedrez',
      summary: 'Dos jugadores alternan jugadas en 64 casillas para dar jaque mate al rey rival. Ajedrez estándar o Chess960 con relojes Fischer Bullet, Blitz, Rápido y Clásico, más modo solo contra NotSoBot.',
      quick: [
        'Las blancas mueven primero y luego los jugadores alternan moviendo una pieza (o enrocando rey y torre juntos).',
        'Atacar al rey rival es jaque: debes salir del jaque de inmediato, y ninguna jugada puede dejar a tu propio rey en jaque.',
        'El jaque mate (rey en jaque sin jugada legal) gana al instante.',
        'Jugadas especiales: enroque (también moviendo el rey sobre su torre en Chess960), captura al paso y coronación de peón en la última fila.',
        'Tablas: ahogado, triple repetición, regla de 50 jugadas, material insuficiente, tiempo agotado contra material insuficiente para dar mate o tablas acordadas.',
        'Elige controles Bullet, Blitz, Rápido (10 | 5 por defecto), Clásico o Sin reloj, o juega solo contra NotSoBot en Fácil, Normal o Difícil.',
        'Ganar suma 12 a tus [puntos de juego](guide:game-points), unas tablas 6 y perder 3. Partidas de menos de 10 medias jugadas o contra NotSoBot no suman.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [
            {kind: 'text', text: 'El Ajedrez se juega en salas en la Actividad de Discord de NotSoBot y en notsogames.com, como [Flag Guesser](guide:flag-guesser).'},
            {kind: 'steps', items: [
              'Usa `/games play` en un canal, o pulsa **Mess Around** en NotSoBot desde Discord y elige **Games**.',
              'En la pestaña Juegos, elige **Ajedrez**.',
              'Pulsa **Jugar** en una sala abierta, usa **Partida rápida**, crea la tuya con **Nueva sala** o pulsa **Jugar solo** contra NotSoBot.',
              'Con dos jugadores en la sala (o un NotSoBot añadido), el anfitrión pulsa **Empezar partida**. Quien entre después mira en directo.',
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Mover y controles',
          blocks: [
            {kind: 'text', text: 'Tus piezas quedan abajo del tablero (se gira automáticamente si juegas con negras). Toca o arrastra una pieza para ver sus destinos legales y toca o suelta para mover.'},
            {kind: 'text', text: 'Con teclado o mando, las flechas o la cruceta recorren las casillas, **Intro** / **Espacio** (o **A**) coge y suelta una pieza, y **Escape** (o **B**) cancela.'},
            {kind: 'text', text: 'La ventaja de material y las piezas capturadas salen junto a cada nombre, y la tira superior muestra la notación algebraica (`e4`, `Cf3`, `O-O`).'},
          ],
        },
        {
          id: 'special',
          title: 'Enroque, al paso y coronación',
          blocks: [
            {kind: 'list', items: [
              '**Enroque:** ni el rey ni la torre elegida pueden haberse movido, las casillas intermedias deben estar libres y el rey no puede estar en jaque ni atravesar o caer en jaque.',
              '**Captura al paso:** cuando un peón avanza dos casillas junto a un peón enemigo, ese peón puede capturarlo al paso solo en la jugada siguiente.',
              '**Coronación:** al llegar un peón a la última fila, elige dama, torre, alfil o caballo en el selector que aparece en la casilla.',
            ]},
          ],
        },
        {
          id: 'chess960',
          title: 'Chess960 (Ajedrez aleatorio de Fischer)',
          blocks: [
            {kind: 'text', text: 'Elige **Chess960** en los ajustes para sortear una de las 960 posiciones simétricas de Scharnagl: alfiles en distinto color, rey entre ambas torres y peones en las filas 2 y 7.'},
            {kind: 'text', text: 'Para enrocar en Chess960, mueve o arrastra el rey directamente sobre la torre con la que quieras enrocar (o a la casilla de destino del rey cuando no haya ambigüedad). El rey siempre acaba en `c` o `g` y la torre en `d` o `f`.'},
          ],
        },
        {
          id: 'clocks',
          title: 'Controles de tiempo e incremento Fischer',
          blocks: [
            {kind: 'text', text: 'Cada jugador tiene su reloj en minutos más segundos añadidos tras cada jugada (**10 | 5 Rápido** por defecto). Si alguien se desconecta en una sala, su reloj se pausa durante el margen de reconexión.'},
            {kind: 'facts', items: [
              {label: 'Bullet', value: '`1 | 0`, `1 | 1`, `2 | 1`'},
              {label: 'Blitz', value: '`3 | 0`, `3 | 2`, `5 | 0`, `5 | 3`'},
              {label: 'Rápido', value: '`10 | 0`, `10 | 5` (por defecto), `15 | 10`'},
              {label: 'Clásico', value: '`30 | 0`, `30 | 20`'},
              {label: 'Sin reloj', value: 'Disponible en salas privadas; en salas globales se juega a `10 | 5` Rápido.'},
            ]},
          ],
        },
        {
          id: 'ending',
          title: 'Ganar y caída de bandera',
          blocks: [
            {kind: 'list', items: [
              '**Jaque mate** gana al instante.',
              '**Tiempo agotado:** pierdes si tu reloj llega a 0:00, salvo que tu rival no tenga material suficiente para dar mate (rey solo, rey y caballo o rey y alfil), en cuyo caso son tablas.',
              'Rendirse o ausentarse más allá del tiempo de gracia pierde la partida. **Jugar otra vez** intercambia blancas y negras.',
            ]},
          ],
        },
        {
          id: 'draws',
          title: 'Tablas',
          blocks: [
            {kind: 'list', items: [
              '**Acuerdo:** pulsa **Ofrecer tablas** (como máximo una vez cada 10 jugadas tuyas). Hacer una jugada rechaza la oferta pendiente.',
              '**Ahogado:** sin jugadas legales disponibles y sin estar en jaque.',
              '**Triple repetición:** misma posición, turno, derechos de enroque y captura al paso legal tres veces.',
              '**Regla de 50 jugadas:** 50 jugadas por bando (100 medias jugadas) sin movimiento de peón ni captura.',
              '**Material insuficiente:** R contra R, R+C contra R, R+A contra R o R+A contra R+A en casillas del mismo color.',
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jugar contra NotSoBot',
          blocks: [
            {kind: 'text', text: '**Jugar solo** abre una partida local en tu navegador contra NotSoBot (**Fácil**, **Normal** o **Difícil**) en Estándar o Chess960, con blancas, negras o aleatorio. Puedes usar **Deshacer** o retomarla después con **Continuar**.'},
            {kind: 'text', text: 'Las partidas contra NotSoBot no suman puntos de juego, pero tus victorias por variante y nivel se guardan en tu cuenta.'},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [
            {kind: 'text', text: 'Solo el anfitrión cambia los ajustes de la sala en el lobby o al acabar la partida.'},
            {kind: 'facts', items: [
              {label: 'Variante', value: '**Estándar** (por defecto) o **Chess960**.'},
              {label: 'Control de tiempo', value: 'Bullet (`1|0`–`2|1`), Blitz (`3|0`–`5|3`), Rápido (`10|0`, `10|5` por defecto, `15|10`), Clásico (`30|0`, `30|20`) o **Sin reloj** (solo salas privadas).'},
              {label: 'NotSoBot', value: 'En **Jugar solo**: **Fácil**, **Normal** (por defecto) o **Difícil**, y color Blancas / Negras / Aleatorio.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas, mirar y puntos',
          blocks: [
            {kind: 'text', text: 'Las salas funcionan como en Flag Guesser: de servidor o globales, con contraseña o solo para mirar, control del anfitrión e invitaciones. Mira [las salas de Flag Guesser](guide:flag-guesser#rooms).'},
            {kind: 'list', items: [
              'Cada sala tiene dos asientos; quienes lleguen después ven la partida en directo.',
              'El anfitrión puede llenar el asiento libre con un NotSoBot (Fácil o Normal); esas partidas no suman puntos.',
              'Ganar suma 12 a tus [puntos de juego](guide:game-points), unas tablas 6 y perder 3. Las partidas de menos de 10 medias jugadas no suman puntos pero sí cuentan en tus estadísticas.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'Las flechas se mueven entre las casillas, **Enter** o **Espacio** coge una pieza y la deja, y **Escape** cancela. Cuando un peón corona, **Arriba** y **Abajo** eligen la pieza.'},
              {label: 'Mando', value: 'La cruceta o el stick izquierdo se mueven entre las casillas, **A** coge una pieza y la deja, y **B** cancela. **Start** es **Rendirse**, que antes pregunta.'},
            ]},
          ],
        },
      ],
    },
    'cup-toss': {
      title: 'Cup Toss',
      summary: 'Dos jugadores se turnan para lanzar una pelota por la mesa a los vasos rojos del otro lado. Encesta en todos los suyos antes de que encesten en los tuyos.',
      quick: [
        'Dos jugadores se turnan para lanzar una pelota por la mesa a los vasos rojos del otro lado, dos lanzamientos por turno.',
        'Tira de la pelota hacia atrás y suelta, o deslízala hacia los vasos: elige lo que prefieras en Ajustes o junto a la mesa. Una pelota que cae en un vaso se lo lleva.',
        'Encesta los dos lanzamientos de un turno y tienes las **pelotas de vuelta**: dos lanzamientos más, mientras sigas encestando los dos.',
        'Una vez por partida, al empezar tu turno o de un par de pelotas de vuelta, con 6, 4, 3 o 2 vasos a los que apuntar, **Reordenar** los junta en una forma compacta.',
        'Dos reglas de la casa que una sala (o Jugar solo) puede activar: **Rebote vale dos** e **Islas**: canta un vaso que no toca a ningún otro, mételo y te llevas un segundo vaso.',
        'Encesta en su último vaso y tienen su **redención**: lanzan hasta que fallen. Si también vacían los tuyos, hay **prórroga** con tres vasos cada uno; si no, ganas.',
        'Juega solo contra NotSoBot en Fácil, Normal o Difícil, en tu navegador.',
        'Ganar suma 12 a tus [puntos de juego](guide:game-points), un empate 6 y perder 3. Las partidas contra NotSoBot no suman.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [
            {kind: 'text', text: 'Cup Toss se juega en salas en la Actividad de Discord de NotSoBot y en notsogames.com, como [Flag Guesser](guide:flag-guesser).'},
            {kind: 'steps', items: [
              'Usa `/games play` en un canal, o pulsa **Mess Around** en NotSoBot en el lanzador de apps de Discord y elige **Juegos**.',
              'En la pestaña Juegos, elige **Cup Toss**.',
              'Pulsa **Jugar** en una sala con un jugador esperando, usa **Partida rápida**, crea la tuya con **Nueva sala**, o pulsa **Jugar solo** para jugar contra NotSoBot.',
              'Cuando hay dos jugadores en la sala (o el anfitrión añade un NotSoBot), el anfitrión pulsa **Empezar partida**. Quien llegue después mira.',
            ]},
            {kind: 'text', text: 'La mesa se dibuja en 3D, así que necesita un navegador o dispositivo con WebGL activado.'},
          ],
        },
        {
          id: 'throwing',
          title: 'Lanzar',
          blocks: [
            {kind: 'text', text: 'En tu lanzamiento miras la mesa desde tu lado, con la pelota quieta cerca de abajo. Hay dos formas de lanzar; elige una en **Lanzamiento**, en los **Ajustes** de la Actividad, o con el interruptor bajo la mesa.'},
            {kind: 'facts', items: [
              {label: 'Deslizar', value: 'Desliza hacia un vaso y levanta el dedo en movimiento. Con un gesto corto la pelota rebota. Con uno más largo y rápido llega a la última fila.'},
              {label: 'Tirar hacia atrás', value: 'Pulsa sobre la pelota o cerca, tira hacia atrás, lejos de los vasos, y suelta. El ángulo apunta (tira abajo a la izquierda para lanzar a la derecha) y la distancia es la fuerza.'},
            ]},
            {kind: 'text', text: 'Con teclado, **Izquierda** y **Derecha** apuntan, mantén **Espacio** o **Intro** para cargar (la fuerza sube y luego vuelve a bajar) y suelta para lanzar. Con mando, el stick izquierdo apunta, mantén **A** para cargar y suelta para lanzar.'},
            {kind: 'text', text: 'Un medidor corto junto a la pelota muestra la fuerza y una marca en la mesa muestra la puntería, pero ninguna línea dice dónde caerá: cada lanzamiento tiene un pequeño temblor, más cuanto más fuerte.'},
            {kind: 'tip', text: '**Rendirse**, la bandera de arriba de la pantalla (en un teléfono, en el menú ⋮; con mando, **Start**), termina la partida como derrota tuya. Antes te lo pregunta, en un cuadro con **Seguir jugando**.'},
          ],
        },
        {
          id: 'cups',
          title: 'Vasos y fallos',
          blocks: [
            {kind: 'text', text: 'Cada lado tiene un grupo de vasos rojos al fondo de la mesa, 10 en filas de 4, 3, 2 y 1 (o 6 en filas de 3, 2 y 1), con la punta hacia el centro. Lanzas a los vasos del otro lado; cuando lanzan ellos, la vista gira hasta su lado y ves venir su pelota hacia los tuyos.'},
            {kind: 'list', items: [
              'Una pelota que cae dentro de un vaso lo hunde: el vaso se quita para el resto de la partida. Los huecos se quedan donde están.',
              'Una pelota que rebota en un borde, se sale de la mesa, se queda parada en ella o cae en tus propios vasos es un fallo.',
              'Tu nombre arriba muestra cuántos vasos te quedan, con un pequeño dibujo de los tuyos.',
            ]},
          ],
        },
        {
          id: 'balls-back',
          title: 'Pelotas de vuelta',
          blocks: [
            {kind: 'text', text: 'Un turno son dos lanzamientos. Encesta los dos y tienes las pelotas de vuelta: dos lanzamientos más, en seguida. Sigue así mientras encestes los dos de cada par. Las dos pelotas entre los nombres muestran en cuál de los dos estás.'},
          ],
        },
        {
          id: 'rerack',
          title: 'Reordenar',
          blocks: [
            {kind: 'text', text: 'Una vez por partida cada uno, al empezar tu turno o de un par de pelotas de vuelta (no en la redención), puedes pedir reordenar: los vasos que quedan en el grupo al que lanzas se juntan en una forma compacta al fondo, sin huecos por los que se cuele la pelota.'},
            {kind: 'list', items: [
              'Con 10 vasos se puede reordenar con 6, 4, 3 o 2 vasos; con 6 vasos, con 4, 3 o 2.',
              'Los vasos quedan en triángulo (6 y 3), en rombo (4) o en una línea que te apunta (2).',
              'Pulsa **Reordenar** bajo la mesa, **R** en el teclado o **Y** en el mando. Cuando no se puede, el botón dice por qué.',
            ]},
          ],
        },
        {
          id: 'redemption',
          title: 'Redención',
          blocks: [
            {kind: 'text', text: 'Encestar en el último vaso del otro lado no gana en seguida. Tienen su redención: lanzan una y otra vez hasta que fallen.'},
            {kind: 'list', items: [
              'Si fallan antes de vaciar tus vasos, ganas.',
              'Si encestan en todos los vasos que te quedan, la partida va a la prórroga.',
            ]},
          ],
        },
        {
          id: 'overtime',
          title: 'Prórroga y cómo ganar',
          blocks: [
            {kind: 'text', text: 'En la prórroga los dos grupos vuelven a empezar con tres vasos cada uno, en triángulo. Lanza primero el lado que tuvo la redención, y se juega igual: dos lanzamientos por turno, pelotas de vuelta y redención al final. Puede haber otra prórroga.'},
            {kind: 'list', items: [
              'Vacía el otro grupo (y aguanta su redención) para ganar.',
              'Quedarte sin tiempo dos veces seguidas, salir más de 15 segundos o rendirte pierde la partida.',
            ]},
            {kind: 'text', text: 'En **Jugar otra vez**, los mismos dos vuelven a jugar y quien perdió lanza primero.'},
          ],
        },
        {
          id: 'house-rules',
          title: 'Reglas de la casa',
          blocks: [
            {kind: 'text', text: 'Dos reglas opcionales, desactivadas salvo que los ajustes de la sala (o de Jugar solo) las activen. El vaso de más lo elige quien lanzó, de los vasos a los que lanza.'},
            {kind: 'list', items: [
              '**Rebote vale dos.** Una pelota que rebota en la mesa y luego entra se lleva su vaso y uno más.',
              '**Islas.** Un vaso que no toca a ningún otro vaso en pie es una isla. Una vez por partida, antes de lanzar, pulsa **Isla** (**I** en un teclado, **X** en un mando) y elígela. Si metes ese vaso, te llevas un segundo; si metes otro, cuenta como siempre. **Retirar** deshace el canto antes de lanzar.',
              'Para elegir un vaso, tócalo (los que puedes elegir se iluminan), o usa **Izquierda** y **Derecha** con **Enter**, o el stick y **A** en un mando. Si se te acaba el tiempo, se lleva por ti el vaso más suelto del fondo.',
              'Si el vaso de más sería el último en pie, se lo lleva al momento.',
            ]},
          ],
        },
        {
          id: 'clock',
          title: 'El reloj por lanzamiento',
          blocks: [
            {kind: 'text', text: 'Cada lanzamiento tiene un reloj, 15 segundos por defecto. Si se acaba, se lanza por ti una pelota floja que falla. Es un aviso: una segunda vez seguida y pierdes la partida. Lanzar tú mismo borra el aviso.'},
            {kind: 'text', text: 'Una sala puede quitar el reloj, pero las salas globales siempre juegan con uno: con **Sin reloj**, usan 30 segundos. Mientras un jugador se reconecta, su reloj espera.'},
          ],
        },
        {
          id: 'solo',
          title: 'Jugar contra NotSoBot',
          blocks: [
            {kind: 'text', text: '**Jugar solo** en la lista de salas, con Cup Toss elegido, empieza al momento una partida contra NotSoBot, con 10 o 6 vasos. Va en tu navegador: sin sala ni reloj por lanzamiento. En tu primera partida lanzas tú primero; después, quien perdió.'},
            {kind: 'list', items: [
              '**Fácil** lanza a cualquier vaso, falla a menudo y nunca reordena. **Normal** apunta al vaso de delante y reordena cuando quedan 4 o menos. **Difícil** apunta donde los vasos están más juntos, así que un casi puede acabar dentro, y encesta más de la mitad de sus lanzamientos.',
              'Sus lanzamientos tienen el mismo temblor que los tuyos: la misma mesa, la misma pelota.',
              'Una partida que dejas a medias se guarda en ese dispositivo: abre Jugar solo con los mismos ajustes y pulsa **Continuar**.',
              'Las partidas contra NotSoBot no suman puntos de juego ni cuentan en tu historial. Tus victorias contra cada nivel y número de vasos se guardan, en tu cuenta si has iniciado sesión.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [
            {kind: 'text', text: 'Solo el anfitrión los cambia, antes de que empiece una partida o después de que termine.'},
            {kind: 'facts', items: [
              {label: 'Vasos', value: '**10** (por defecto) o **6** por lado.'},
              {label: 'Reloj por lanzamiento', value: 'Sin reloj, 15 (por defecto), 30 o 60 segundos por lanzamiento.'},
              {label: 'NotSoBot', value: 'Solo en **Jugar solo**, en lugar del reloj: **Fácil**, **Normal** (por defecto) o **Difícil**.'},
            ]},
            {kind: 'text', text: 'Tirar hacia atrás o Deslizar es un ajuste tuyo, no de la sala: cada jugador lanza a su manera.'},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas, mirar y puntos',
          blocks: [
            {kind: 'text', text: 'Las salas funcionan igual que las de Flag Guesser: de este servidor o globales, con contraseña o solo para mirar, el anfitrión y el creador, quitar gente e invitaciones. Mira [las salas de Flag Guesser](guide:flag-guesser#rooms) para los detalles.'},
            {kind: 'list', items: [
              'Una sala tiene dos asientos. Los demás miran la partida en directo, desde detrás de quien lanza.',
              'El anfitrión puede llenar el asiento libre con un NotSoBot (Fácil o Normal). Una partida contra uno no suma puntos.',
              'Ganar suma 12 a tus [puntos de juego](guide:game-points), un empate 6 y perder 3. Una partida que termina en menos de 12 lanzamientos no suma, pero cuenta en tu historial.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: '**Izquierda** y **Derecha** (o **A** y **D**) apuntan. Mantén **Espacio** o **Enter** para cargar y suelta para lanzar; **Escape** cancela la carga. **R** es **Reordenar** e **I** canta **Isla**. Al elegir un vaso, Izquierda y Derecha pasan de uno a otro y Enter o Espacio lo elige.'},
              {label: 'Mando', value: 'El stick izquierdo o la cruceta apuntan. Mantén **A** para cargar y suelta para lanzar. **Y** es **Reordenar** y **X** canta **Isla**. Al elegir un vaso, el stick mueve, **A** elige y **B** lo deja. **Start** es **Rendirse**, que pregunta antes.'},
            ]},
          ],
        },
      ],
    },
    'dots-and-boxes': {
      title: 'Dots & Boxes',
      summary: 'De dos a cuatro jugadores trazan líneas por turnos entre clavijas. Cierra una caja para quedártela y vuelve a trazar. Gana quien tenga más cajas.',
      quick: [
        'En tu turno, traza una línea entre dos clavijas vecinas, en horizontal o en vertical: toca entre ellas.',
        'Traza el cuarto lado de una caja y es tuya, marcada con el número de tu asiento, y vuelves a trazar. Una línea puede cerrar dos cajas a la vez.',
        'No se puede pasar. Al final de la partida cada línea regala cajas a alguien, así que entrega la cadena más corta que puedas.',
        'Cuando todas las líneas están trazadas, gana quien tenga más cajas.',
        'De dos a cuatro asientos. El anfitrión puede llenar los libres con NotSoBots, o puedes jugar solo contra uno a tres.',
        'Con dos jugadores, una victoria suma 12 a tus [puntos de juego](guide:game-points), un empate 6 y una derrota 3. Con tres o cuatro, de 12 para el primero a 3 para el último.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [
            {kind: 'text', text: 'Dots & Boxes se juega en salas en la Actividad de Discord de NotSoBot y en notsogames.com, como [Flag Guesser](guide:flag-guesser).'},
            {kind: 'steps', items: [
              'Usa `/games play` en un canal, o pulsa **Mess Around** en NotSoBot en el lanzador de apps de Discord y elige **Juegos**.',
              'En la pestaña Juegos, elige **Dots & Boxes**.',
              'Pulsa **Jugar** en una sala con jugadores esperando, usa **Partida rápida**, crea la tuya con **Nueva sala**, o pulsa **Jugar solo** para jugar contra NotSoBot.',
              'Cuando haya de dos a cuatro asientos ocupados, el anfitrión pulsa **Empezar juego**: personas, o personas y [NotSoBots](guide:dots-and-boxes#bots). Todos los que estén en la sala reciben asiento; quien llegue después mira.',
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Trazar líneas',
          blocks: [
            {kind: 'text', text: 'El tablero es un cuadrado de clavijas. En tu turno, toca en cualquier punto entre dos clavijas vecinas, en horizontal o en vertical, y se incrusta una línea del color de tu asiento. Pasa el puntero por un hueco (o mantenlo pulsado) y la línea se ve tenue primero; si cerraría una caja, la caja también se tiñe.'},
            {kind: 'text', text: 'Con teclado, las flechas se mueven entre los huecos, **Intro** o **Espacio** traza e **Inicio** salta a una caja que puedes cerrar. Un mando funciona igual: la cruceta o el stick mueven y **A** traza. **Start** es **Rendirse**, que antes pregunta.'},
            {kind: 'tip', text: 'Cada asiento tiene un color y un número. El número está junto a tu nombre arriba y marcado en cada caja que cierras, así que el tablero se lee sin los colores.'},
          ],
        },
        {
          id: 'boxes',
          title: 'Cerrar cajas',
          blocks: [
            {kind: 'list', items: [
              'La línea que traza el cuarto lado de una caja la cierra: la caja es tuya, haya trazado quien haya trazado los otros tres.',
              'Cerrar una caja significa que vuelves a trazar enseguida. Cierra otra y sigues, mientras sigas cerrando.',
              'Una línea entre dos cajas que ya tienen tres lados cada una cierra las dos a la vez.',
              'Una línea que no cierra nada termina tu turno.',
            ]},
          ],
        },
        {
          id: 'chains',
          title: 'Cadenas',
          blocks: [
            {kind: 'text', text: 'Al principio, traza líneas que no den a una caja su tercer lado. Tarde o temprano no queda ninguna, y cada línea le regala algo al siguiente: una cadena de cajas que puede cerrar una tras otra.'},
            {kind: 'list', items: [
              'Cuando tengas que regalar cajas, entrega la cadena más corta.',
              'Cuando te lleves una cadena larga, puedes dejar sus dos últimas cajas al otro jugador con una línea por el medio. Se lleva dos y luego tiene que abrirte la siguiente cadena.',
              'No se puede pasar, así que quien controla las últimas cadenas largas suele ganar.',
            ]},
          ],
        },
        {
          id: 'winning',
          title: 'Ganar',
          blocks: [
            {kind: 'list', items: [
              'La partida termina cuando todas las líneas están trazadas. Gana quien tenga más cajas; los demás se ordenan por sus cajas, y un empate comparte el puesto.',
              'Quedarte sin tiempo dos veces seguidas, irte más de 15 segundos o rendirte te deja fuera. Con dos jugadores eso pierde la partida. Con tres o cuatro, tus cajas se quedan en el tablero, los demás siguen y tú quedas último.',
              'Gana el último jugador que sigue en la partida.',
            ]},
            {kind: 'text', text: 'En **Jugar otra vez**, traza primero quien quedó último.'},
          ],
        },
        {
          id: 'clock',
          title: 'El reloj del turno',
          blocks: [
            {kind: 'text', text: 'Cada línea tiene un reloj, 15 segundos por defecto. Si se acaba, se traza por ti una línea segura, una que no regala ninguna caja si la hay. Es un aviso: una segunda vez seguida y quedas fuera. Trazar una línea tú mismo lo borra.'},
            {kind: 'text', text: 'Una sala puede quitar el reloj, pero las salas globales siempre juegan con uno: con **Sin reloj**, usan 30 segundos.'},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [
            {kind: 'text', text: 'Solo el anfitrión los cambia, antes de que empiece una partida o después de que termine.'},
            {kind: 'facts', items: [
              {label: 'Tablero', value: '**3×3**, **4×4** (por defecto), **5×5** o **6×6** cajas. Con tres o cuatro jugadores, 5×5 o 6×6 da a todos más líneas.'},
              {label: 'Reloj del turno', value: 'Sin reloj, 15 (por defecto), 30 o 60 segundos por línea.'},
              {label: 'NotSoBots', value: 'En **Jugar solo**, en lugar del reloj: de uno a tres, en **Fácil**, **Normal** (por defecto) o **Difícil**. En una sala, el anfitrión los añade en la sala de espera ([asientos de NotSoBot](guide:dots-and-boxes#bots)).'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jugar contra NotSoBot',
          blocks: [
            {kind: 'text', text: '**Jugar solo** en la lista de salas, con Dots & Boxes elegido, empieza al momento una partida contra uno a tres NotSoBots. Se juega en tu navegador: sin sala y sin reloj.'},
            {kind: 'list', items: [
              '**Fácil** se lleva casi todas las cajas que ve y si no traza en cualquier sitio seguro. **Normal** se lleva todas las cajas, regala la cadena más corta y cuenta las cadenas. **Difícil** además mantiene el control al final dejándote las dos últimas cajas de una cadena, y calcula el final exacto.',
              'Las partidas contra NotSoBot no suman a tus puntos de juego, a tu récord ni a tus estadísticas de Dots & Boxes. Tus victorias en cada nivel se guardan en tu cuenta si has iniciado sesión.',
            ]},
          ],
        },
        {
          id: 'bots',
          title: 'Asientos de NotSoBot en las salas',
          blocks: [
            {kind: 'text', text: 'Los asientos libres de una sala se pueden llenar con NotSoBots, para que dos amigos jueguen una partida de tres asientos o alguien empiece sin esperar. En la sala de espera, el anfitrión elige **Fácil** o **Normal** y pulsa **Añadir NotSoBot**. El botón en la fila de un NotSoBot lo quita.'},
            {kind: 'list', items: [
              'Los NotSoBots de sala juegan en el servidor, en la sala, donde todos los ven. Cada línea tarda alrededor de un segundo, algo menos la siguiente caja de una cadena, para que puedas seguirla. No tienen reloj y nunca quedan fuera.',
              'Quien entre en una sala de espera con todos los asientos ocupados toma el sitio del NotSoBot más nuevo. Nadie entra durante una partida.',
              'Los NotSoBots nunca puntúan: ni puntos, ni récord, ni estadísticas. Los jugadores solo se ordenan entre sí. Solo con NotSoBots, la partida no suma puntos y cuenta como partida en solitario en tu récord.',
              'Los NotSoBots de sala juegan en **Fácil** o **Normal**. **Difícil** solo está en **Jugar solo**, en tu navegador.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas, mirar y puntos',
          blocks: [
            {kind: 'text', text: 'Las salas funcionan igual que las de Flag Guesser: de este servidor o globales, con contraseña o solo para mirar, el anfitrión y el creador, quitar personas e invitaciones. Mira [las salas de Flag Guesser](guide:flag-guesser#rooms) para los detalles.'},
            {kind: 'list', items: [
              'Una sala tiene hasta cuatro asientos. Todos los demás miran la partida en directo.',
              'Con dos jugadores, una victoria suma **12** a tus [puntos de juego](guide:game-points), un empate **6** y una derrota **3**. Con tres, **12**, **8** y **3** por puesto; con cuatro, **12**, **9**, **6** y **3**. Los empatados en un puesto comparten el mejor, y una partida en la que todos empatan da **6** a cada uno. Una partida con menos de la mitad de las líneas del tablero trazadas no suma nada, pero cuenta en tu récord. Igual que una partida con un invitado en cualquier asiento (alguien que juega sin iniciar sesión): nadie gana puntos, y los récords de quienes iniciaron sesión la cuentan.',
              'Si el creador de la sala o un moderador quita a un jugador a mitad de partida, ese jugador queda fuera y nadie gana puntos por la partida. No puedes quitar a un jugador contra el que juegas: ríndete o cierra la sala.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'Las flechas se mueven entre los huecos, **Enter** o **Espacio** traza una línea, e **Inicio** salta a una caja que puedes cerrar.'},
              {label: 'Mando', value: 'La cruceta o el stick izquierdo se mueven entre los huecos y **A** traza. **Start** es **Rendirse**, que antes pregunta.'},
            ]},
          ],
        },
      ],
    },
    'sea-battle': {
      title: 'Sea Battle',
      summary: 'Dos jugadores esconden diez barcos cada uno y se turnan para disparar a las aguas del otro. Un acierto vuelve a disparar. Hunde toda la flota primero.',
      quick: [
        'Primero, coloca tus diez barcos: uno de 4 casillas, dos de 3, tres de 2 y cuatro de una. Van en línea recta, de lado o hacia abajo, y nunca se tocan, ni siquiera en una esquina. **Mezclar** los coloca por ti.',
        'Después os turnáis para disparar a una casilla de las aguas del otro. Un aro abierto es agua, una marca ámbar con una cruz es tocado.',
        'Un acierto te deja volver a disparar; un fallo pasa el turno.',
        'Acierta en todas las casillas de un barco y se hunde: se oscurece, y el agua a su alrededor queda marcada, porque ahí no puede haber otro barco.',
        'Gana quien hunda primero los diez barcos del otro. En una sala **Salvo**, cada turno dispara una vez por cada barco que te queda a flote.',
        'Ganar suma 12 a tus [puntos de juego](guide:game-points), empatar 6, perder 3.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [
            {kind: 'text', text: 'Sea Battle se juega en salas en la Actividad de Discord de NotSoBot y en notsogames.com, como [Flag Guesser](guide:flag-guesser).'},
            {kind: 'steps', items: [
              'Usa `/games play` en un canal, o pulsa **Mess Around** en NotSoBot en el lanzador de apps de Discord y elige **Games**.',
              'En la pestaña de juegos, elige **Sea Battle**.',
              'Pulsa **Jugar** en una sala con alguien esperando, usa **Partida rápida**, crea la tuya con **Nueva sala** o pulsa **Jugar solo** para jugar contra NotSoBot.',
              'Con los dos puestos ocupados (una persona o un [NotSoBot](guide:sea-battle#bots)), el anfitrión pulsa **Empezar juego**. Los demás en la sala miran.',
            ]},
          ],
        },
        {
          id: 'placing',
          title: 'Colocar tu flota',
          blocks: [
            {kind: 'text', text: 'Los dos jugadores colocan a la vez. Tus aguas son la cuadrícula grande, de diez por diez casillas, con A a J arriba y 1 a 10 al lado. Tus barcos esperan en una bandeja debajo.'},
            {kind: 'list', items: [
              'La flota siempre es la misma: un barco de 4 casillas, dos de 3, tres de 2 y cuatro de una.',
              'Arrastra un barco de la bandeja a tus aguas, o tócalo y luego toca una casilla. Arrastra un barco colocado para moverlo, y tócalo para girarlo entre de lado y hacia abajo.',
              'Los barcos no pueden tocarse, ni siquiera en una esquina. Un sitio que tocaría o pisaría otro barco muestra un halo rojo y no acepta el barco.',
              '**Mezclar** coloca toda la flota al azar, **Vaciar** devuelve todos los barcos a la bandeja.',
              'Pulsa **Listo** cuando los diez estén colocados. El puesto del otro jugador dice **Colocando** o **Listo**, y la batalla empieza en cuanto los dos están listos.',
            ]},
            {kind: 'tip', text: 'Con reloj de turno, colocar también tiene reloj: 60 segundos. Cuando se acaba, quien no tenga flota recibe una al azar y empieza la batalla.'},
          ],
        },
        {
          id: 'firing',
          title: 'Disparar',
          blocks: [
            {kind: 'text', text: 'En tu turno, la cuadrícula grande muestra las aguas del otro jugador. Toca una casilla para dispararle. Tu flota es la cuadrícula pequeña de debajo; tócala para verla en grande hasta que cambie el turno. En el turno del otro, la cuadrícula grande pasa a tu flota para que veas caer sus disparos. En una pantalla ancha, las dos cuadrículas están una al lado de la otra.'},
            {kind: 'list', items: [
              'Un aro blanco abierto es agua: ahí no hay nada.',
              'Un disco ámbar con una cruz oscura es tocado.',
              'Un acierto te deja volver a disparar enseguida. Un fallo pasa el turno.',
              'El último disparo deja un contorno blanco en su casilla.',
              'No puedes disparar a una casilla que ya se conoce.',
            ]},
            {kind: 'text', text: 'Con teclado, las flechas mueven la mira, **Intro** o **Espacio** dispara y **Tab** pasa de una cuadrícula a otra. Con mando es igual: la cruceta o el stick apuntan, **A** dispara, **LB** y **RB** cambian las cuadrículas. Al colocar, **R** o **Y** gira un barco y **S** o **X** mezcla. **Start** es **Rendirse**, que antes pregunta.'},
          ],
        },
        {
          id: 'sinking',
          title: 'Hundir barcos',
          blocks: [
            {kind: 'list', items: [
              'Cuando todas las casillas de un barco han recibido un acierto, se hunde. Se ve como una sola barra oscura y chamuscada, así que sabes su tamaño.',
              'Las casillas alrededor de un barco hundido quedan marcadas como agua (un puntito), porque los barcos nunca se tocan. No hace falta disparar ahí.',
              'El recuento de su flota, junto a la cuadrícula pequeña, muestra qué tamaños siguen a flote.',
            ]},
          ],
        },
        {
          id: 'salvo',
          title: 'Salas Salvo',
          blocks: [
            {kind: 'text', text: 'En una sala con **Salvo**, cada turno dispara una vez por cada barco que te queda a flote (nunca más que las casillas que quedan por disparar). Toca esas casillas (cada una lleva un número; tócala otra vez para quitarla) y pulsa **Disparar**, o **F** con teclado, **X** con mando.'},
            {kind: 'list', items: [
              'Todos los disparos caen a la vez. Los barcos que hunden se hunden después de toda la salva.',
              'El turno siempre pasa, aciertes o no.',
              'A medida que se hunden tus barcos, tus salvas se encogen.',
            ]},
          ],
        },
        {
          id: 'winning',
          title: 'Ganar',
          blocks: [
            {kind: 'list', items: [
              'Gana el primero que hunda los diez barcos del otro.',
              'Quedarte sin tiempo dos veces seguidas, irte más de 15 segundos o rendirte hace que pierdas la partida.',
            ]},
            {kind: 'text', text: 'Al final se ven las dos flotas, con los barcos que nadie encontró. En **Jugar otra vez**, dispara primero quien perdió.'},
          ],
        },
        {
          id: 'clock',
          title: 'El reloj de turno',
          blocks: [
            {kind: 'text', text: 'Cada turno tiene un reloj, 30 segundos por defecto, y un acierto empieza uno nuevo. Cuando se acaba, se dispara por ti a una casilla al azar (una salva entera en una sala Salvo). Es un aviso: una segunda vez seguida y pierdes. Disparar tú lo borra.'},
            {kind: 'text', text: 'Una sala puede quitar el reloj, pero las salas globales siempre juegan con uno: con **Ninguno**, usan 30 segundos.'},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [
            {kind: 'text', text: 'Solo el anfitrión los cambia, antes de que empiece una partida o cuando termina.'},
            {kind: 'facts', items: [
              {label: 'Disparos', value: '**Clásico** (por defecto): un disparo por turno, y un acierto vuelve a disparar. **Salvo**: un disparo por cada barco que te queda a flote, y el turno siempre pasa.'},
              {label: 'Reloj de turno', value: 'Ninguno, 15, 30 (por defecto) o 60 segundos por turno.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jugar contra NotSoBot',
          blocks: [
            {kind: 'text', text: '**Jugar solo** en la lista de salas, con Sea Battle elegido, empieza al momento una partida contra NotSoBot, Clásico o Salvo. Se juega en tu navegador: sin sala y sin reloj de turno.'},
            {kind: 'list', items: [
              '**Fácil** dispara al azar hasta que acierta y entonces termina ese barco. **Normal** además dispara en damero según el barco más pequeño que queda y se salta casillas donde no cabe ningún barco. **Difícil** calcula dónde podría estar aún cada barco que queda y dispara a la casilla más probable.',
              'Las partidas contra NotSoBot no suman a tus puntos de juego, a tus victorias ni a tus estadísticas de Sea Battle. Tus victorias en cada nivel se guardan en tu cuenta si has iniciado sesión.',
            ]},
          ],
        },
        {
          id: 'bots',
          title: 'NotSoBot en las salas',
          blocks: [
            {kind: 'text', text: 'El puesto libre de una sala puede ocuparlo NotSoBot, así puedes empezar sin esperar. En la sala de espera, el anfitrión elige **Fácil** o **Normal** y pulsa **Añadir NotSoBot**. El botón de su fila lo quita.'},
            {kind: 'list', items: [
              'Los NotSoBots de sala juegan en el servidor, donde todos los ven. Cada disparo tarda alrededor de un segundo. No tienen reloj de turno.',
              'Quien entra en una sala de espera con los dos puestos ocupados ocupa el lugar de NotSoBot. Nadie entra durante una partida.',
              'Una partida contra un NotSoBot no suma puntos y cuenta como partida en solitario en tu historial. **Difícil** solo está en **Jugar solo**, en tu navegador.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas, mirar y puntos',
          blocks: [
            {kind: 'text', text: 'Las salas funcionan igual que las de Flag Guesser: de este servidor o globales, con contraseña o solo para mirar, el anfitrión y el creador, quitar a gente e invitaciones. Mira [las salas de Flag Guesser](guide:flag-guesser#rooms) para los detalles.'},
            {kind: 'list', items: [
              'Una sala tiene dos puestos. Los demás miran la partida en directo: las aguas de los dos jugadores y cada disparo, pero nunca un barco que no se haya hundido.',
              'Ganar suma **12** a tus [puntos de juego](guide:game-points), empatar **6** y perder **3**. Una partida con menos de 20 disparos en total no suma nada, pero cuenta en tu historial. Igual que una partida con un invitado en cualquier puesto (alguien que juega sin iniciar sesión).',
              'Si el creador de la sala o un moderador quita a un jugador a mitad de partida, ese jugador pierde, y nadie recibe puntos por la partida.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'Las flechas mueven la mira, **Enter** o **Espacio** dispara y **Tab** pasa de una cuadrícula a otra. En una sala con Salvo, **F** dispara la salva. Al colocar, Enter o Espacio coge un barco y lo deja, **R** lo gira, **S** mezcla y **Escape** devuelve el barco que llevas.'},
              {label: 'Mando', value: 'La cruceta o el stick izquierdo apuntan y **A** dispara. En una pantalla estrecha, **LB** y **RB** cambian las cuadrículas. En una sala con Salvo, **X** dispara la salva. Al colocar, **Y** gira un barco y **X** mezcla. **Start** es **Rendirse**, que antes pregunta.'},
            ]},
          ],
        },
      ],
    },
    'darts': {
      title: 'Darts',
      summary: 'Dos jugadores alternan tandas de tres dardos en una diana 3D. Descuenta desde 501 o 301 con cierre doble, cierra números en Cricket o recorre Alrededor del reloj.',
      quick: [
        'Cada turno te da una tanda de tres dardos seguidos.',
        'Con **Deslizar**, desliza hacia la diana. Con **Apuntar**, pulsa la diana, estabiliza la mira y suelta. Puedes cambiar de estilo junto a la diana o en Ajustes.',
        '**501** (por defecto) y **301** descuentan hasta cero. Hay que cerrar con un **doble** o la **diana interior** (50). Bajar de cero, quedar en 1 o llegar a 0 sin doble es **pasarse** y revierte la tanda.',
        '**Cricket** consiste en cerrar **20, 19, 18, 17, 16, 15 y Centro** (tres marcas cada uno: triple suma 3, doble 2, centro exterior 1, centro interior 2) mientras sumas puntos en los que tu rival aún no cerró.',
        '**Reloj** avanza del **1** al **20** en orden y termina en el **centro**.',
        'Ganar suma 12 [puntos de juego](guide:game-points), empatar 6 y perder 3 (con al menos 12 dardos puntuados contra otra persona).',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [
            {kind: 'text', text: 'Darts se juega en salas de la Actividad de Discord de NotSoBot y en notsogames.com, igual que [Flag Guesser](guide:flag-guesser).'},
            {kind: 'steps', items: [
              'Usa `/games play` en un canal o abre NotSoBot desde el lanzador de apps de Discord y entra en **Juegos**.',
              'Elige **Darts** en la pestaña Juegos.',
              'Siéntate en un puesto libre, pulsa **Partida rápida** o crea tu sala con **Nueva sala**.',
              'Cuando ambos puestos están ocupados (con personas o NotSoBots), quien hospeda pulsa **Empezar partida**. Quien entre después mira.',
            ]},
            {kind: 'text', text: 'La diana y el vuelo del dardo se dibujan en 3D, así que necesitas tener WebGL activado en tu navegador.'},
          ],
        },
        {
          id: 'throwing',
          title: 'Lanzar',
          blocks: [
            {kind: 'text', text: 'Cada turno consta de **tres dardos**. Un golpe directo contra el alambre puede rebotar y quedar fuera con cero puntos.'},
            {kind: 'facts', items: [
              {label: 'Deslizar (por defecto)', value: 'Desliza hacia la diana. Inclina el gesto para apuntar a izquierda o derecha. Un gesto más largo o rápido apunta más alto.'},
              {label: 'Apuntar', value: 'Pulsa sobre la diana para sacar la retícula, mantén para afirmar el pulso, arrastra al segmento deseado y suelta.'},
            ]},
            {kind: 'text', text: 'Puedes cambiar entre **Deslizar** y **Apuntar** en cualquier momento bajo la diana o en **Ajustes**. Las teclas de cada uno están en [Teclado y mando](guide:darts#keys).'},
            {kind: 'tip', text: '**Rendirse** (la bandera arriba o **Start** en mando) termina la partida como derrota tras confirmar.'},
          ],
        },
        {
          id: '501-and-301',
          title: '501 y 301',
          blocks: [
            {kind: 'text', text: 'Ambos jugadores empiezan en **501** (o **301**) y restan cada dardo puntuado hasta llegar exactamente a **0**.'},
            {kind: 'list', items: [
              '**Cierre doble:** el dardo final que te deja en 0 debe entrar en un anillo **doble** o en la **diana interior** (50).',
              '**Pasarse:** si bajas de 0, quedas en **1** o llegas a 0 sin doble ni diana interior, se anulan todos los dardos de esa tanda y vuelves al marcador previo.',
              '**Entrada doble (opcional):** al activarla en **301** o **501**, tus tiros no empiezan a descontar hasta acertar un doble o el centro interior.',
            ]},
          ],
        },
        {
          id: 'cricket',
          title: 'Cricket',
          blocks: [
            {kind: 'text', text: 'En Cricket solo cuentan los números **15 a 20** y el **centro**. Acertar suma marcas:'},
            {kind: 'list', items: [
              'Un **simple** suma 1 marca, un **doble** suma 2 y un **triple** suma 3 (cierra de golpe). El **centro exterior** suma 1; el **interior** suma 2.',
              '**3 marcas** cierran ese número (`/` → `×` → `⊗` en el marcador).',
              'Cuando cierras un número, cada marca extra suma puntos (**20**, **19**, …, **25** en centro) mientras tu rival siga por debajo de 3 marcas ahí.',
              'Ganas el leg si cierras los siete objetivos y tienes al menos los mismos puntos que tu rival.',
            ]},
          ],
        },
        {
          id: 'clock',
          title: 'Alrededor del reloj',
          blocks: [
            {kind: 'text', text: 'Acierta los números del **1 al 20** en orden estricto y remata en el **centro** (tanto anillo verde como rojo ganan).'},
            {kind: 'list', items: [
              'Con **Dobles y triples saltan** activado (por defecto), un doble en tu objetivo avanza **2** pasos y un triple avanza **3**.',
              'Los saltos nunca pasan del centro: el centro siempre hay que acertarlo para ganar.',
            ]},
          ],
        },
        {
          id: 'legs',
          title: 'Legs y duración',
          blocks: [
            {kind: 'text', text: 'Las partidas pueden ser a **1 leg**, **Al mejor de 3** (primero en llegar a 2) o **Al mejor de 5** (primero en llegar a 3). Quien pierde un leg empieza lanzando el siguiente.'},
          ],
        },
        {
          id: 'checkout',
          title: 'Guía de cierre',
          blocks: [
            {kind: 'text', text: 'Con **Guía de cierre** activada en **501** o **301** (y habiendo abierto si hay Entrada doble), verás junto a la tanda la ruta óptima para cerrar marcadores de **2 a 170** según los dardos que te queden.'},
          ],
        },
        {
          id: 'clock-timer',
          title: 'Reloj por tiro',
          blocks: [
            {kind: 'text', text: 'El anfitrión elige **15 s** (por defecto), **30 s**, **60 s** o **Sin reloj** (las salas globales usan al menos **30 s**). Si se agota el tiempo cae un tiro flojo fuera; dos agotamientos seguidos pierden la partida.'},
          ],
        },
        {
          id: 'solo',
          title: 'Jugar contra NotSoBot',
          blocks: [
            {kind: 'text', text: 'Pulsa **Jugar solo** en Darts para entrenar contra NotSoBot en tu navegador en nivel **Fácil** (~35 de media), **Normal** (~55) o **Difícil** (~75). En salas también puedes invitar bots Fácil o Normal.'},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Reglas', value: '501 (por defecto), 301, Cricket o Reloj.'},
              {label: 'Duración', value: '1 leg (por defecto), Al mejor de 3 o Al mejor de 5.'},
              {label: 'Entrada doble', value: 'Desactivada por defecto (disponible en 501 y 301).'},
              {label: 'Dobles y triples saltan', value: 'Activado por defecto (disponible en Reloj).'},
              {label: 'Reloj por tiro', value: 'Sin reloj, 15 s (por defecto), 30 s o 60 s.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos',
          blocks: [
            {kind: 'text', text: 'Victoria: **12**, empate: **6**, derrota: **3** [puntos de juego](guide:game-points) cuando la partida alcanza al menos **12 dardos anotados** contra otra persona. Las partidas solo o contra NotSoBots no suman puntos.'},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'Con **Deslizar**, **Izquierda** y **Derecha** (o **A** y **D**) apuntan; mantén **Espacio** o **Enter** para dar fuerza y suelta para lanzar. Con **Apuntar**, las flechas (o **WASD**) mueven la mira; mantén Espacio o Enter para estabilizarla y suelta para lanzar. **Escape** cancela en los dos.'},
              {label: 'Mando', value: 'El stick izquierdo o la cruceta apuntan (también arriba y abajo con **Apuntar**). Mantén **A** y suelta para lanzar. **Start** es **Rendirse**, que pregunta antes.'},
            ]},
          ],
        },
      ],
    },
    'star-cluster-ball': {
      title: 'Star Cluster Ball',
      summary: 'Dos jugadores lanzan esferas cuesta arriba por una mesa de madera inclinada 5° hacia tres arcos de siete bolsillos. Encaja junto a otra bola para ×2 o cierra un hueco entre dos para ×3.',
      quick: [
        'Rueda cuesta arriba desde tu carril con **Tirachinas** (tira hacia atrás detrás de tu bola y suelta) o **Deslizar** (desliza hacia arriba). Pulsa **Cenital** o `V` cuando quieras ver los huecos desde arriba.',
        'Hay tres arcos cuesta arriba de **1**, **2** y **3** puntos base (`7` bolsillos cada uno). Un arco vacío paga **1× Apertura**; justo al lado de una bola paga **2× Vecina**; en el hueco entre dos bolas paga **3× Hueco**.',
        'Encaja **Apertura**, **2× Vecina**, **3× Hueco** o empuja una bola dentro y **vuelves a tirar**. Una bola **Aislada 1×** en una fila ocupada o un fallo pasa el turno.',
        'Una bola detenida sobre la madera fuera de un bolsillo queda **posada**: tu bola posada te mantiene en turno, y si un rival empuja una bola posada tuya a un bolsillo, los puntos son para su dueño.',
        'En **2 mitades** (por defecto), ambos cambian de carril de salida y de color al descanso. Un empate pasa a **desempate** alternado a muerte súbita.',
        'Ganar suma 12 [puntos de juego](guide:game-points), empatar 6 y perder 3 (al menos 8 tiros puntuados contra otra persona).',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [
            {kind: 'text', text: 'Star Cluster Ball se juega en salas en la Actividad de Discord de NotSoBot y en notsogames.com, como [Flag Guesser](guide:flag-guesser).'},
            {kind: 'steps', items: [
              'Usa `/games play` en un canal o abre NotSoBot en el lanzador de Discord y elige **Juegos**.',
              'Elige **Star Cluster Ball** en la pestaña Juegos.',
              'Siéntate en una plaza libre, pulsa **Partida rápida** o crea tu sala con **Nueva sala**.',
              'Cuando haya dos asientos llenos (con personas o un NotSoBot), el anfitrión pulsa **Iniciar partida**. Quien entre después mira.',
            ]},
            {kind: 'text', text: 'Ambos jugadores comparten una mesa inclinada de 5° dividida en la línea de salida entre un carril **izquierdo** y uno **derecho**.'},
          ],
        },
        {
          id: 'rolling',
          title: 'Lanzar y apuntar',
          blocks: [
            {kind: 'text', text: 'Deslízate lateralmente dentro de tu carril para elegir el punto de salida y suelta la bola cuesta arriba. La gravedad devuelve los tiros cortos por la rampa; los tiros con ángulo rebotan en las bandas laterales y divisores metálicos.'},
            {kind: 'facts', items: [
              {label: 'Tirachinas (por defecto)', value: 'Pulsa detrás de la bola, arrastra hacia atrás para dar fuerza y ángulo por el carril, y suelta.'},
              {label: 'Deslizar', value: 'Desliza por el carril para apuntar y luego hacia arriba sin levantar el dedo. Un gesto más largo o rápido llega a los huecos superiores.'},
              {label: 'Vista cenital (V)', value: 'Pulsa el botón de vista bajo el marcador (o la tecla V) para mirar desde arriba los 21 bolsillos.'},
            ]},
            {kind: 'text', text: 'Con teclado, `←` / `→` mueven tu posición en el carril, **Q** / **E** giran la dirección, y mantienes **Espacio** para cargar y sueltas para lanzar. Cambia entre **Tirachinas** y **Deslizar** bajo la mesa o en Ajustes.'},
            {kind: 'tip', text: 'El anfitrión puede elegir entre **Línea corta** (por defecto), **Arco completo** (muestra la curva por gravedad) o **Desactivada**.'},
          ],
        },
        {
          id: 'scoring',
          title: 'Arcos y bonos de racimo',
          blocks: [
            {kind: 'text', text: 'Los tres arcos tienen **7 bolsillos** escalonados cuesta arriba con valores **1**, **2** y **3**. Todas las bolas ya encajadas en la mesa son compartidas: las del rival también te habilitan jugadas ×2 y ×3.'},
            {kind: 'list', items: [
              '**Apertura (1× base):** encajar en un arco vacío suma 1× puntos del arco y te da **otro tiro**.',
              '**Vecina (2× base):** caer justo al lado de una bola encajada multiplica por **2×** (`2`, `4` o `6`) y **continúa tu turno**.',
              '**Hueco (3× base):** colar la bola en el espacio vacío entre dos bolas multiplica por **3×** (`3`, `6` o `9`) y **continúa tu turno**.',
              '**Aislada (1× base):** caer a dos o más huecos de distancia en un arco que ya tiene bola suma 1× y **termina tu turno**.',
              '**Fallo:** si la bola rueda rampa abajo sin entrar, no puntúa y **termina tu turno** (en modo Clásico vuelve a la caja de retorno).',
            ]},
            {kind: 'tip', text: 'Durante tu turno, los bolsillos vacíos con bono **2×** o **3×** brillan en color sobre el tablero.'},
          ],
        },
        {
          id: 'perched',
          title: 'Bolas posadas',
          blocks: [
            {kind: 'text', text: 'Una bola que se detiene frenada sobre la rampa fuera de los bolsillos queda **posada**.'},
            {kind: 'list', items: [
              'Si tu propia bola recién tirada se queda **posada**, **sigues tirando** para poder rematarla o aprovecharla.',
              'Si golpeas una **bola posada del rival** y la metes en un bolsillo, los puntos se suman al **dueño de esa bola posada**.',
              'Empujar tu propia bola posada a un bolsillo te da los puntos y mantiene tu racha.',
            ]},
          ],
        },
        {
          id: 'economy',
          title: 'Suministro y Campana',
          blocks: [
            {kind: 'facts', items: [
              {label: '12 bolas fijas (por defecto)', value: 'Cada jugador tiene 12 bolas por mitad. Cuando se tiran las 24 bolas (o se llenan los 21 bolsillos), termina la mitad.'},
              {label: 'Clásico + Campana', value: 'Ambos comparten una reserva inferior de 12 bolas: los fallos vuelven a la caja y encajar la última bola hace sonar la Campana que cierra la mitad al instante.'},
            ]},
          ],
        },
        {
          id: 'halves',
          title: 'Mitades y desempate',
          blocks: [
            {kind: 'text', text: 'La partida normal dura **2 mitades** (o **1 mitad** para partidas rápidas). Tras la 1.ª mitad la mesa se limpia y ambos intercambian carril izquierdo/derecho y color de bola.'},
            {kind: 'text', text: 'Si el marcador termina empatado al final, se juega un **desempate** a muerte súbita donde ambos alternan tiros hasta romper la igualdad.'},
          ],
        },
        {
          id: 'clock',
          title: 'Reloj por tiro',
          blocks: [
            {kind: 'text', text: 'El anfitrión elige **Sin reloj**, **15 s**, **30 s** (por defecto) o **60 s** por tiro (las salas globales exigen al menos 30 s). Si se agota el tiempo, lanza recto cuesta arriba; dos seguidos pierden la partida.'},
          ],
        },
        {
          id: 'solo',
          title: 'Jugar contra NotSoBot',
          blocks: [
            {kind: 'text', text: 'Pulsa **Jugar solo** en Star Cluster Ball para enfrentarte sin conexión a NotSoBot en **Fácil**, **Normal** o **Difícil**. En salas también puedes añadir un NotSoBot.'},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Duración', value: '2 mitades (por defecto, con cambio de lado) o 1 mitad.'},
              {label: 'Suministro', value: '12 bolas fijas (por defecto) o Clásico + Campana.'},
              {label: 'Guía de tiro', value: 'Línea corta (por defecto), Arco completo o Desactivada.'},
              {label: 'Reloj por tiro', value: 'Sin reloj, 15 s, 30 s (por defecto) o 60 s.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos',
          blocks: [
            {kind: 'text', text: 'Victoria: **12**, empate: **6**, derrota: **3** [puntos de juego](guide:game-points) cuando se juegan al menos **8 tiros** contra otra persona. Las salas globales contra bots ajustan puntos por dificultad; las de servidor y el modo solo no suman.'},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: '**Izquierda** y **Derecha** (o **A** y **D**) te mueven por tu carril, y **Q** y **E** giran el ángulo. Mantén **Espacio** o **Enter** para cargar y suelta para lanzar. **V** cambia la cámara.'},
              {label: 'Mando', value: 'El stick izquierdo o la cruceta te mueven por tu carril, y el stick derecho o **LB** y **RB** giran el ángulo. Mantén **A** para cargar y suelta para lanzar. **Start** es **Rendirse**, que pregunta antes.'},
            ]},
          ],
        },
      ],
    },
    'bowling': {
      title: 'Bolos',
      summary: 'Lanza por 39 tablas de arce con patrones reales de aceite. Juega de 2 a 4 personas por turnos o simultáneamente con barreras opcionales, o practica solo hasta 300.',
      quick: [
        'Elige **Deslizar** (desliza hacia arriba para tirar) o **Barra** (ajusta línea, efecto y suelta en el medidor). Pulsa `V` o **Bolos** en cualquier momento para ver de cerca los bolos restantes.',
        'Lee el **patrón de aceite**: **Casa** ayuda a meter las bolas con efecto al pocket, **Plano** premia la precisión pura y **Seco** hace girar la bola antes.',
        'Derriba los 10 bolos en la bola 1 para un **Pleno (`X`)** (suma las 2 siguientes bolas) o remata en la bola 2 para **Semipleno (`/`)** (suma la siguiente bola). La 10.ª entrada da hasta **3 bolas**.',
        'El anfitrión puede elegir **Turnos** o ritmo **Simultáneo** para lanzar todos a la vez cada entrada, además de **Barreras** opcionales (`0` puntos online con barreras).',
        'Los empates pasan a un **desempate a 1 bola** a muerte súbita. Juega **Práctica solo (0)** hasta 300 o contra 1–3 NotSoBots.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [
            {kind: 'text', text: 'Bolos se juega en salas de 2 a 4 jugadores (personas o NotSoBots) en la Actividad de Discord y en notsogames.com.'},
            {kind: 'steps', items: [
              'Abre **Juegos** en NotSoBot o entra a **Salas** en notsogames.com y elige **Bolos**.',
              'Únete a una plaza libre, pulsa **Partida rápida** o crea sala con **Nueva sala**.',
              'Con 2–4 plazas llenas, el anfitrión pulsa **Iniciar partida**.',
            ]},
            {kind: 'text', text: 'Pulsa **Jugar solo** para entrar a Práctica solo (0 rivales, récord de 300) o jugar contra 1 a 3 NotSoBots.'},
          ],
        },
        {
          id: 'rolling',
          title: 'Controles y puntería',
          blocks: [
            {kind: 'text', text: 'Empieza en el centro o desliza la bola a un lado. Levanta el dedo para dejarla ahí o continúa el gesto para lanzar.'},
            {kind: 'facts', items: [
              {label: 'Deslizar (por defecto)', value: 'Desliza hacia los bolos. Un gesto más largo y rápido da más velocidad. Traza una curva al final para dar efecto o ajústalo con el dial antes de lanzar.'},
              {label: 'Barra', value: 'Desliza a los lados para colocarte y ajusta el efecto. Mantén pulsado el botón o **Espacio** y suelta al alcanzar la potencia que quieras.'},
              {label: 'Vista de bolos (V)', value: 'Pulsa **Bolos** (o V) para acercar la cámara a los bolos que quedan en pie.'},
            ]},
            {kind: 'text', text: 'Elige el estilo de tiro junto a la pista o en Ajustes.'},
          ],
        },
        {
          id: 'scoring',
          title: 'Puntuación y splits',
          blocks: [
            {kind: 'list', items: [
              '**Pleno (`X`):** Los 10 bolos en la primera bola. Suma 10 más las dos bolas siguientes.',
              '**Semipleno (`/`):** Limpiar todos los bolos en la segunda bola. Suma 10 más la siguiente bola.',
              '**Split (`○`):** Dejar bolos separados sin el bolo 1 en pie (como el `7–10`). Rematarlo cuenta como split convertido.',
              '**10.ª entrada (o 5.ª):** Pleno otorga 2 bolas extra y semipleno 1 bola extra, hasta un máximo de **300** (o **150** a 5 entradas).',
            ]},
          ],
        },
        {
          id: 'oil',
          title: 'Patrones de aceite',
          blocks: [
            {kind: 'text', text: 'Cada patrón cambia dónde desliza la bola antes de agarrar el arce seco del fondo:'},
            {kind: 'facts', items: [
              {label: 'Casa (por defecto)', value: 'Centro aceitado y bordes más secos: ayuda a volver hacia el pocket 1–3.'},
              {label: 'Plano', value: 'Aceite parejo a lo ancho — exige velocidad constante y buena lectura.'},
              {label: 'Seco', value: 'Poco aceite en toda la pista: la bola muerde y curva mucho antes.'},
            ]},
          ],
        },
        {
          id: 'bumpers',
          title: 'Barreras',
          blocks: [
            {kind: 'text', text: 'Activar **Barreras** levanta rieles laterales para que las bolas desviadas reboten hacia el centro en lugar de caer a la canaleta. Las partidas con barreras otorgan **0 puntos de juego online**.'},
          ],
        },
        {
          id: 'pace',
          title: 'Turnos vs Simultáneo',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Turnos (por defecto)', value: 'Orden clásico: cada jugador completa su entrada antes del siguiente.'},
              {label: 'Simultáneo', value: 'Todos juegan la entrada actual al mismo tiempo y la pista avanza cuando todos terminan o vence el tiempo.'},
            ]},
          ],
        },
        {
          id: 'rolloff',
          title: 'Desempate a muerte súbita',
          blocks: [
            {kind: 'text', text: 'Si hay empate en el primer puesto al final, los empatados juegan un **desempate a 1 bola** (hasta 5 rondas) sobre un juego completo de bolos.'},
          ],
        },
        {
          id: 'clock',
          title: 'Reloj de turno',
          blocks: [
            {kind: 'text', text: 'El anfitrión elige **Ninguno**, **20 s**, **30 s** (por defecto) o **45 s**. Si expira el reloj, se registra un lanzamiento automático a canaleta (0 bolos).'},
          ],
        },
        {
          id: 'solo',
          title: 'Práctica solo y NotSoBots',
          blocks: [
            {kind: 'text', text: 'Elige **Solo (0)** para practicar libremente y superar tu récord hasta 300, o añade **1 a 3 NotSoBots** en **Fácil** (~100), **Normal** (~155) o **Difícil** (~205).'},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Duración', value: '10 entradas (por defecto, máx. 300) o 5 entradas (máx. 150).'},
              {label: 'Ritmo', value: 'Turnos (por defecto) o Simultáneo.'},
              {label: 'Patrón de aceite', value: 'Casa (por defecto), Plano o Seco.'},
              {label: 'Barreras', value: 'No (por defecto) o Barreras activas (0 puntos).'},
              {label: 'Guía de mira', value: 'Corta (por defecto), Curva o Apagada.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos',
          blocks: [
            {kind: 'text', text: 'Las partidas de sala sin barreras suman [puntos de juego](guide:game-points) por posición final a partir de **4 lanzamientos**. Con **Barreras** activadas o en modo solo offline otorgan `0` puntos.'},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: '**Izquierda** y **Derecha** (o **A** y **D**) mueven tu tabla de salida, **Arriba** y **Abajo** cambian el ángulo, y **Q** y **E** cambian el efecto. Mantén **Espacio** o **Enter** para cargar y suelta para lanzar. **V** cambia la vista de los bolos.'},
              {label: 'Mando', value: 'El stick izquierdo o la cruceta mueven tu tabla de salida, el stick derecho cambia el ángulo, y **LB** y **RB** cambian el efecto. Mantén **A** para cargar y suelta para lanzar. **Start** es **Rendirse**, que pregunta antes.'},
            ]},
          ],
        },
      ],
    },
    'cornhole': {
      title: 'Cornhole',
      summary: 'Lanza bolsas de doble cara Lisa y Frena a 27 pies de distancia. Juega 1v1 o Dobles 2v2 a 21 puntos con cancelación, Bust-21 y viento por ronda.',
      quick: [
        'Cada lado lanza **4 bolsas** por ronda alternando turnos. Quien tiene el **honor** abre la ronda y conserva el turno si hay empate.',
        'Alterna entre cara **Lisa** (lona rápida que desliza y empuja bolsas rivales) y **Frena** (gamuza que clava al caer) antes de cada tiro.',
        'Suma **3 pts** por cada bolsa en el hoyo (directa o empujada después) y **1 pt** por cada bolsa que quede sobre la tabla sin tocar el suelo.',
        'Con **Cancelación**, solo el equipo con mayor puntaje de ronda suma la diferencia (`|A - B|`). Activa **Bust-21** para bajar a `15` (u `11` a 15 pts) al pasarse.',
        'Elige **Deslizar** o **Mira y barra**. Pulsa `V` o **Tabla** en cualquier momento para inspeccionar los bloqueos junto al hoyo.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [
            {kind: 'text', text: 'Cornhole admite **1v1 Individual** (2 plazas) y **Dobles 2v2** (4 plazas, compañeros en asientos 1 y 3 contra 2 y 4).'},
            {kind: 'steps', items: [
              'Abre **Juegos** en NotSoBot o entra a **Salas** en notsogames.com y elige **Cornhole**.',
              'Únete a una plaza libre, añade NotSoBots o pulsa **Partida rápida**.',
              'Ajusta meta (**21** o **15**), puntuación (**Cancelación** o **Directa**), **Bust-21**, **Viento** y **Dobles 2v2**, y pulsa **Empezar**.',
            ]},
            {kind: 'text', text: 'Pulsa **Jugar solo** para jugar **Vs NotSoBot** (1v1 o Dobles 2v2) o **Práctica solo** para mejorar tu promedio PPR.'},
          ],
        },
        {
          id: 'pitch',
          title: 'Pista y equipamiento',
          blocks: [
            {kind: 'text', text: 'Las tablas oficiales de `2×4 pies` (`10°` de inclinación) están separadas **27 pies** con un hoyo de **6 pulgadas** centrado a `9 pulgadas` del borde superior. Si una bolsa toca el césped antes de subir a la tabla cuenta **0** y se retira enseguida.'},
          ],
        },
        {
          id: 'bag-sides',
          title: 'Caras Lisa y Frena',
          blocks: [
            {kind: 'text', text: 'Con **Caras Lisa y Frena** activadas, cambia la cara de la bolsa antes de lanzar:'},
            {kind: 'facts', items: [
              {label: 'Lisa', value: 'Lona rápida de baja fricción: desliza recto hacia el hoyo y empuja bolsas bloqueadoras.'},
              {label: 'Frena', value: 'Gamuza de alta fricción: frena en seco al tocar madera para plantar bloqueos delante del hoyo.'},
            ]},
          ],
        },
        {
          id: 'scoring',
          title: 'Cancelación y Bust-21',
          blocks: [
            {kind: 'list', items: [
              '**En el hoyo (`3 pts`):** Entra limpia (**Airmail**), deslizando (**Slide**) o empujada por otra bolsa (**Empuje**).',
              '**En tabla (`1 pt`):** Permanece sobre la tabla al terminar la ronda sin haber tocado tierra.',
              '**Cancelación (por defecto):** Solo el lado con más puntos suma la diferencia `Mayor - Menor`; si empatan, ninguno suma.',
              '**Bust-21:** Si está activo y pasas la meta (`21` o `15`), vuelves a **15** (o **11**). Si está desactivado, llegar o pasar gana al instante.',
            ]},
          ],
        },
        {
          id: 'doubles',
          title: 'Dobles 2v2',
          blocks: [
            {kind: 'text', text: 'Con **Dobles 2v2** y **4 jugadores**, los asientos `1 y 3` juegan contra `2 y 4` desde extremos opuestos en cada ronda, compartiendo marcador de equipo.'},
          ],
        },
        {
          id: 'controls',
          title: 'Controles',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Deslizar (por defecto)', value: 'Desliza a los lados para colocarte y luego hacia el hoyo para lanzar. Con un gesto corto la bolsa cae cerca del borde delantero. Uno más largo y rápido la lleva más lejos.'},
              {label: 'Mira y barra', value: 'Arrastra en el campo para apuntar o usa **A/D** y **W/S**. Toca una vez para iniciar la barra y otra para lanzar. También puedes pulsar **Espacio** dos veces.'},
              {label: 'Vista de tabla (V)', value: 'Pulsa **Lanzador / Tabla** (o `V`) para ver de cerca el hoyo y los bloqueos.'},
            ]},
          ],
        },
        {
          id: 'wind',
          title: 'Viento',
          blocks: [
            {kind: 'text', text: 'El anfitrión elige **Sin viento**, **Brisa** (suave, por defecto) o **Ventoso**. El viento se mantiene constante durante los 8 lanzamientos de cada ronda y rota en la siguiente.'},
          ],
        },
        {
          id: 'clock',
          title: 'Reloj de turno',
          blocks: [
            {kind: 'text', text: 'Opciones: **Sin límite**, **20 s**, **30 s** (por defecto) o **45 s**. Si se agota, se ejecuta un tiro automático fuera de blanco.'},
          ],
        },
        {
          id: 'solo',
          title: 'Práctica solo y NotSoBots',
          blocks: [
            {kind: 'text', text: 'Juega **Vs NotSoBot** (1v1 o Dobles 2v2 en Fácil, Normal o Difícil) o **Práctica solo** para sumar rondas seguidas y guardar tus victorias y mejor PPR.'},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos',
          blocks: [
            {kind: 'text', text: 'Las partidas en salas contra jugadores humanos o NotSoBots globales suman [puntos de juego](guide:game-points) según la clasificación tras jugar al menos **4 tiros puntuados**.'},
          ],
        },
      ],
    },
    'lawn-darts': {
      title: 'Dardos de Jardín',
      summary: 'Lanza dardos blandos con cuatro aletas hacia aros clavados en el césped. Juega Clásico por cancelación a 21 o Diana a 5/7 rondas en 1v1 o Dobles 2v2.',
      quick: [
        'Los equipos alternan lanzamientos desde detrás de la línea de falta: **2 dardos** por ronda en **Clásico** o **3** en **Diana**.',
        'Los tiros altos caen verticalmente y se clavan en el césped; los tiros bajos patinan al tocar tierra.',
        'Clásico suma **3 pts** dentro del aro (`+5` opcional con bono de Diana) y **1 pt** al más cercano dentro de `3.5 m`.',
        'Activa **Bust-21** para volver a `15` (o `10` en partidas a 15) si te pasas. Pulsa `V` para ver el aro de cerca.',
      ],
      sections: [
        {id: 'starting', title: 'Empezar una partida', blocks: [{kind: 'text', text: 'Elige modo **Clásico** (a 21 o 15) o **Diana** (5 o 7 rondas), **Dobles 2v2** y **Viento** en Salas o en **Jugar solo**.'}]},
        {id: 'throwing', title: 'Lanzamiento', blocks: [{kind: 'text', text: 'Dardos seguros de punta blanda redondeada: más parábola los clava en seco; tiros planos patinan sobre la hierba.'}]},
        {id: 'modes', title: 'Clásico y Diana', blocks: [{kind: 'text', text: '**Clásico** enfrenta rondas de 2 dardos con cancelación hasta 21 o 15; **Diana** juega 5 o 7 rondas fijas de 3 dardos con anillos 5 / 3 / 1.'}]},
        {id: 'scoring', title: 'Aros, cancelación y Bust-21', blocks: [{kind: 'text', text: 'Dentro del aro vale 3 pts (5 en la diana interior con el bono), o 1 pt por el dardo más cercano dentro de 3.5 m. Bust-21 penaliza pasarse de la meta.'}]},
        {id: 'doubles', title: 'Dobles 2v2', blocks: [{kind: 'text', text: 'Con **Dobles 2v2** y 4 plazas, los asientos 1 y 3 juegan contra 2 y 4 alternando rondas.'}]},
        {id: 'controls', title: 'Controles', blocks: [{kind: 'facts', items: [{label: 'Deslizar / Barra', value: 'Desliza a los lados para colocarte y luego hacia el aro. Un gesto más largo o rápido llega más lejos. Con la barra, toca una vez para empezar y otra para lanzar.'}, {label: 'Vista Aros (V)', value: 'Pulsa `V` para alternar la cámara entre Lanzador y los Aros.'}]}]},
        {id: 'wind', title: 'Viento', blocks: [{kind: 'text', text: 'Sin viento, Brisa o Ventoso. El viento cambia entre rondas y se mantiene fijo dentro de cada ronda.'}]},
        {id: 'clock', title: 'Reloj de turno', blocks: [{kind: 'text', text: 'Opciones: Sin límite, 20 s, 30 s o 45 s por tiro.'}]},
        {id: 'solo', title: 'Práctica solo y NotSoBots', blocks: [{kind: 'text', text: 'Juega **Vs NotSoBot** (1v1 o Dobles 2v2) o **Práctica solo** en tu navegador.'}]},
        {id: 'rooms', title: 'Salas y puntos', blocks: [{kind: 'text', text: 'Partidas de sala con al menos **4 tiros puntuados** otorgan [puntos de juego](guide:game-points).'}]},
      ],
    },
    'bocce': {
      title: 'Bocce',
      summary: 'Rueda bolas Punto y eleva tiros Volo spock sobre grava con bandas de roble. Lanza el Palino, usa la vista Medir y compite hasta 12 o 16 puntos.',
      quick: [
        'Quien tiene el honor lanza el **Palino** amarillo más allá de la línea central (2 intentos).',
        'Alterna entre **Rodar** (`Punto`) y **Spock** (`Volo`, `Q`/`E`) para acercarte o golpear bolas rivales.',
        'Siempre lanza el bando que está **Fuera** (más lejos del Palino) hasta ponerse **Dentro** o agotar bolas.',
        'Al cerrar la ronda, solo quien está **Dentro** suma **1 pt por cada bola** más cercana que la mejor rival (`+1` extra con **Bono Beso**).',
      ],
      sections: [
        {id: 'starting', title: 'Empezar una partida', blocks: [{kind: 'text', text: 'Elige meta (**12** o **16**), cancha (**Estándar 18 m** o **Compacta 12 m**), **Bono Beso** y **Dobles 2v2**.'}]},
        {id: 'pallino', title: 'Lanzamiento del Palino', blocks: [{kind: 'text', text: 'Si dos lanzamientos seguidos fallan o tocan la pared trasera, el Palino se centra automáticamente.'}]},
        {id: 'shots', title: 'Punto (Rodar) y Volo (Spock)', blocks: [{kind: 'text', text: 'Usa **Rodar** para arrimarte suavemente con efecto por la grava o **Spock** para volar y desplazar el grupo.'}]},
        {id: 'scoring', title: 'Turnos y puntuación', blocks: [{kind: 'text', text: 'Solo suma quien queda más cerca del Palino al final de la ronda. Si el Palino sale fuera de pista, la ronda es nula.'}]},
        {id: 'measure', title: 'Vista Medir (M)', blocks: [{kind: 'text', text: 'Pulsa **Medir** (`M`) en tu turno para ver las distancias exactas en milímetros hasta el Palino.'}]},
        {id: 'doubles', title: 'Dobles 2v2', blocks: [{kind: 'text', text: 'En Dobles 2v2 cada jugador tiene 2 bolas por ronda en extremos alternos.'}]},
        {id: 'controls', title: 'Controles', blocks: [{kind: 'facts', items: [{label: 'Deslizar / Barra', value: 'Desliza a los lados para colocarte. Elige **Rodar** o **Spock** con **Q/E**. Desliza suavemente hacia la bola pequeña o con fuerza para apartar otra bola. Con la barra, toca una vez para empezar y otra para lanzar.'}, {label: 'Medir (M)', value: 'Pulsa `M` para abrir la vista aérea con calibres.'}]}]},
        {id: 'clock', title: 'Reloj de turno', blocks: [{kind: 'text', text: 'Opciones: Sin límite, 20 s, 30 s o 45 s por tiro.'}]},
        {id: 'solo', title: 'Práctica solo y NotSoBots', blocks: [{kind: 'text', text: 'Compite contra **NotSoBot** en 1v1 o Dobles 2v2 o entrena en **Práctica solo**.'}]},
        {id: 'rooms', title: 'Salas y puntos', blocks: [{kind: 'text', text: 'Partidas con al menos **4 bolas rodadas** otorgan [puntos de juego](guide:game-points).'}]},
      ],
    },
    'kubb': {
      title: 'Kubb (Ajedrez Vikingo)',
      summary: 'Lanza bastones cilíndricos de abedul para derribar los kubbs de campo y de base del rival, ejecuta el Inkast y derriba al Rey coronado al final.',
      quick: [
        'Cada lado empieza con **5 kubbs de base** y el **Rey** con corona de 4 puntas en el centro.',
        'Debes derribar todos los **kubbs de campo** del rival antes de sus **kubbs de base**; si tiras uno de base antes de tiempo vuelve a levantarse.',
        'En **Inkast**, devuelve los kubbs derribados al campo rival (2 intentos antes de un kubb de penalización).',
        'Los kubbs de campo en pie adelantan tu **línea de ventaja** más cerca del centro.',
        'Cuando ya no queden kubbs rivales en pie, derriba al **Rey** — tirarlo antes hace perder al instante.',
      ],
      sections: [
        {id: 'starting', title: 'Empezar una partida', blocks: [{kind: 'text', text: 'Elige tamaño de campo (**Estándar 5×8 m** o **Corto 4×6 m**), **Inkast** (**Clásico** o **Colocación rápida**), **Apertura 2-4-6** y **Dobles 2v2**.'}]},
        {id: 'pieces', title: 'Piezas de madera y campo', blocks: [{kind: 'text', text: 'Bloques cuadrados de abedul con ranura tallada, seis bastones cilíndricos, estacas de esquina y un Rey cuadrado con corona de 4 picos en V.'}]},
        {id: 'turn-order', title: 'Bastones, campo primero y ventaja', blocks: [{kind: 'text', text: 'Con **Apertura 2-4-6**, el turno 1 lanza 2 bastones, el 2 lanza 4 y luego 6. Si quedan kubbs de campo de tu lado, avanzas tu línea de tiro hasta el más cercano al centro.'}]},
        {id: 'inkast', title: 'Inkast y penalización', blocks: [{kind: 'text', text: 'Devuelve los kubbs tumbados al campo contrario en 2 intentos o recibe un kubb de penalización colocado por tu rival.'}]},
        {id: 'king', title: 'Derribar al Rey', blocks: [{kind: 'text', text: 'Solo cuando hayas limpiado los 5 de base y todos los de campo rivales puedes lanzar al **Rey** para ganar.'}]},
        {id: 'doubles', title: 'Dobles 2v2', blocks: [{kind: 'text', text: 'Asientos 1 y 3 contra 2 y 4 alternan turnos en equipo.'}]},
        {id: 'controls', title: 'Controles', blocks: [{kind: 'facts', items: [{label: 'Deslizar / Barra', value: 'Desliza a los lados para alinear dos bloques y luego hacia ellos. Un gesto más largo o rápido llega más lejos. Con la barra, toca una vez para empezar y otra para lanzar.'}, {label: 'Vistas (V / M)', value: 'Pulsa `V` para alternar **Lanzador / Campo** y `M` para el **Mapa táctico** (toca para colocar en Inkast rápido o penalización).'}]}]},
        {id: 'wind', title: 'Viento', blocks: [{kind: 'text', text: 'Sin viento, Brisa o Ventoso. El viento rota en cada turno.'}]},
        {id: 'clock', title: 'Reloj de turno', blocks: [{kind: 'text', text: 'Opciones: Sin límite, 20 s, 30 s o 45 s por tiro.'}]},
        {id: 'solo', title: 'Jugar contra NotSoBot', blocks: [{kind: 'text', text: 'Enfréntate a NotSoBot en **Jugar solo** (1v1 o Dobles 2v2) directo en tu navegador.'}]},
        {id: 'rooms', title: 'Salas y puntos', blocks: [{kind: 'text', text: 'Partidas con al menos **4 tiros puntuados** suman [puntos de juego](guide:game-points).'}]},
      ],
    },
    'bingo': {
      title: 'Bingo',
      summary: 'Cada uno juega sus propios cartones contra un mismo cantor. Marca los números según salen y canta BINGO el primero: cartones de 75 bolas con una figura que completar, o cartones de 90 con líneas y cartón lleno.',
      quick: [
        'El cantor saca bolas numeradas del bombo una a una. **Toca un número de tus cartones** cuando lo canten para marcarlo. Los números cantados quedan en el carril para que puedas comprobarlos.',
        'Completa la figura de la ronda en cualquier cartón y pulsa **¡BINGO!** La primera llamada válida abre una ventana breve en la que se suman los demás que terminaron a tiempo.',
        'Ganar una ronda de 75 bolas vale **3 puntos**. En 90 bolas, una línea vale **1**, dos líneas **2** y el cartón lleno **3**.',
        'Cantar BINGO con un cartón sin terminar es un **falso BINGO**: con el bloqueo activado, ese cartón no juega las **3 bolas** siguientes.',
        'Juega hasta **4 cartones** a la vez. Elige cuántos en el vestíbulo y pasa de uno a otro deslizando o tocando durante la ronda.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [
            {kind: 'steps', items: [
              'Abre **Juegos** en NotSoBot o entra en **Salas** en notsogames.com y elige **Bingo**.',
              'Elige **75 bolas** o **90 bolas**, el modo de **Figura**, el número de **Rondas** y la **Velocidad del cantor**, y pulsa **Empezar partida**.',
              'Escoge cuántos cartones quieres (**de 1 a 4**). Cada jugador elige los suyos y los NotSoBots completan la sala.',
            ]},
            {kind: 'text', text: 'Las salas admiten hasta **32 jugadores**. Pulsa **Jugar solo** para una sala de NotSoBots en tu navegador o para el **Cartón diario**.'},
          ],
        },
        {
          id: 'variants',
          title: '75 bolas y 90 bolas',
          blocks: [
            {kind: 'facts', items: [
              {label: '75 bolas', value: 'Un cartón de 5×5 bajo B-I-N-G-O (B 1-15, I 16-30, N 31-45, G 46-60, O 61-75). El centro es libre. La ronda indica una figura y gana el primer cartón que la completa.'},
              {label: '90 bolas', value: 'Un cartón de 3×9 con 15 números y huecos, un rango de números por columna. La ronda reparte tres premios en orden: **una línea**, **dos líneas** y **cartón lleno**. El juego continúa tras cada premio hasta que alguien canta el cartón lleno.'},
            ]},
          ],
        },
        {
          id: 'patterns',
          title: 'Figuras (75 bolas)',
          blocks: [
            {kind: 'list', items: [
              '**Línea:** cualquier fila, columna o diagonal.',
              '**Cuatro esquinas:** las cuatro casillas de las esquinas.',
              '**X:** las dos diagonales.',
              '**Marco:** las 16 casillas del borde.',
              '**Sello postal:** cualquier bloque de 2×2 en una esquina.',
              '**Cartón lleno:** todas las casillas del cartón.',
            ]},
            {kind: 'text', text: 'El centro libre cuenta siempre como marcado. El contador de cada cartón indica cuántas casillas **faltan** para la figura actual.'},
          ],
        },
        {
          id: 'draft',
          title: 'Elección de figura',
          blocks: [
            {kind: 'text', text: 'Con **Elección de figura** activada (lo predeterminado), la ronda 1 juega una **línea**. Después, **quien cantó primero en una ronda elige la figura de la siguiente** de una lista corta durante el resumen, sin poder repetir la que acaba de jugarse. Si se acaban los 10 segundos, se usa la siguiente figura de la rotación.'},
            {kind: 'text', text: '**Rotativa** juega Línea, Cuatro esquinas, X, Marco, Sello postal y Cartón lleno, en ese orden, y vuelve a empezar. **Fija** juega la misma figura en cada ronda, elegida en **Reglas de la casa**.'},
          ],
        },
        {
          id: 'daubing',
          title: 'Marcar',
          blocks: [
            {kind: 'text', text: 'Toca una casilla (o pulsa `Intro` sobre ella) cuyo número ya se haya cantado para marcarla. Una casilla **no** cantada no admite marca. Puedes marcar tarde mientras el número ya haya salido, pero la ronda no te espera.'},
            {kind: 'text', text: 'Con el **Marcado automático** (una regla de la casa, desactivada de serie) cada número cantado se marca solo en todos tus cartones y solo te queda cantar BINGO.'},
          ],
        },
        {
          id: 'claiming',
          title: 'Cantar BINGO',
          blocks: [
            {kind: 'text', text: 'Pulsa **¡BINGO!** en un cartón que complete la figura. La primera llamada válida abre una **ventana de reclamación** que dura hasta que toque la siguiente bola. Cualquier otro cartón que ya estuviera completo en esa bola se suma a la misma victoria, y cada ganador recibe los puntos completos.'},
            {kind: 'text', text: 'La llamada se comprueba con las bolas cantadas al abrirse la ventana, así que un número posterior no la salva. Si el **Bloqueo por falso BINGO** está activado, cantar con un cartón sin terminar lo bloquea durante 3 bolas. Tus otros cartones siguen jugando.'},
          ],
        },
        {
          id: 'speed',
          title: 'Velocidad del cantor',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Tranquila', value: 'Una bola cada 6 segundos.'},
              {label: 'Normal', value: 'Una bola cada 4 segundos.'},
              {label: 'Rápida', value: 'Una bola cada 2,5 segundos.'},
            ]},
            {kind: 'text', text: 'Si nadie canta antes de la última bola, la ronda termina 15 segundos después sin ganador.'},
          ],
        },
        {
          id: 'voice',
          title: 'Voz del cantor',
          blocks: [
            {kind: 'text', text: 'Cada bola se canta en voz alta en tu idioma (inglés, español o portugués). Desactívalo en **Sonido > Voz del cantor** en Ajustes. Las bolas siguen apareciendo en el carril y en el tablero de números.'},
          ],
        },
        {
          id: 'house-rules',
          title: 'Reglas de la casa',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Figura fija', value: 'La figura que se juega cada ronda cuando Figura es **Fija**.'},
              {label: 'Marcado automático', value: 'Los números cantados se marcan solos en todos tus cartones. Desactivado de serie.'},
              {label: 'Bloqueo por falso BINGO', value: 'Un falso BINGO bloquea ese cartón durante 3 bolas. Activado de serie.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jugar solo',
          blocks: [
            {kind: 'text', text: 'Elige **Sala de bingo** para jugar contra entre 5 y 20 NotSoBots de distintos niveles con las mismas reglas y ajustes que en una sala, o el **Cartón diario**. Los NotSoBots marcan a su ritmo, fallan algún número en Fácil y cantan BINGO en cuanto terminan.'},
          ],
        },
        {
          id: 'daily',
          title: 'Cartón diario',
          blocks: [
            {kind: 'text', text: 'Cada día UTC trae un **cartón lleno de 75 bolas**, igual para todos y a velocidad Normal. Marca los 24 números con el **menor número de bolas** posible. Tu mejor marca, tu precisión al marcar y tu racha diaria se guardan en tu cuenta.'},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos',
          blocks: [
            {kind: 'text', text: 'Las partidas en sala dan [puntos de juego](guide:game-points) según tu puntuación final. Los récords de Bingo registran rondas ganadas, cartones llenos totales, tu BINGO más rápido y tu precisión al marcar.'},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'Las flechas se mueven por tu cartón y **Espacio** o **Enter** marca la casilla. **Tab** y **Mayús+Tab** pasan al cartón siguiente y al anterior. **B** canta ¡BINGO! y **C** abre el tablero de números cantados.'},
              {label: 'Mando', value: 'La cruceta o el stick izquierdo se mueven por tu cartón y **A** marca. **B** o **Y** cantan ¡BINGO!, **X** abre el tablero de números cantados, y **LB** y **RB** pasan al cartón anterior y al siguiente.'},
            ]},
          ],
        },
      ],
    },
    'pool': {
      title: 'Pool',
      summary: 'Dos jugadores, o dos equipos de dos, se turnan en una mesa de billar vista desde arriba. Mete tu grupo y luego la 8 en la tronera que cantes, o juega a bola 9 y mete la 9.',
      quick: [
        'Dos jugadores (o dos equipos de dos) se turnan en la mesa. Tu turno sigue mientras metas una bola tuya con un tiro válido.',
        'Arrastra sobre el paño para apuntar. Para tirar, lleva el taco hacia atrás o arrastra hacia abajo la barra de fuerza junto a la mesa y suelta.',
        'Toca la pequeña bola blanca bajo la mesa para dar efecto al tiro: arriba para que siga, abajo para que vuelva, a un lado para efecto lateral.',
        '**Bola 8** (por defecto): la primera bola que metas tras el saque te da las **lisas** (1-7) o las **rayadas** (9-15). Mete todas las tuyas, luego canta una tronera y mete la 8 en ella.',
        '**Bola 9**: golpea siempre primero la bola de número más bajo de la mesa. Mete la 9 con un tiro válido para ganar.',
        'Una falta (meter la blanca, no tocar ninguna bola, tocar primero la que no toca, que nada llegue a una banda) da al otro lado **bola en mano**: en la bola 8 ponen la blanca detrás de la línea de cabecera (un ajuste de la sala o de jugar solo permite cualquier punto de la mesa); en la bola 9, en cualquier punto de la mesa.',
        'Ganar suma 12 a tus [puntos de juego](guide:game-points), un empate 6 y perder 3. Las partidas contra NotSoBot no suman.',
      ],
      ruleSets: {
        '8ball': [
          'Tú (o tu equipo) y el otro lado os turnáis en la mesa: la bola blanca y 15 bolas numeradas. Tu turno sigue mientras metas una de las tuyas.',
          'Arrastra sobre el paño para apuntar el taco, luego tira de él hacia atrás desde la blanca y suelta (o arrastra la barra de fuerza). Tu tiro tiene que tocar primero una de tus bolas.',
          'Tras el saque la mesa está abierta: la primera bola que metas te da las **lisas** (1-7, de un solo color) o las **rayadas** (9-15, con una franja de color), y el otro lado se queda las demás.',
          'Meter la blanca, no tocar nada o tocar primero una de las suyas es falta: tienen **bola en mano** y ponen la blanca detrás de la línea de cabecera (o donde quieran, si el ajuste Bola en mano de la partida lo permite).',
          'Mete todas las tuyas, luego canta una tronera y mete la 8 negra en ella para ganar. La 8 antes de tiempo, en otra tronera o con la blanca detrás pierde.',
        ],
        '9ball': [
          'Tú (o tu equipo) y el otro lado os turnáis en la mesa: la bola blanca y las bolas del 1 al 9. Tu turno sigue mientras metas cualquier bola con un tiro válido.',
          'Arrastra sobre el paño para apuntar el taco, luego tira de él hacia atrás desde la blanca y suelta (o arrastra la barra de fuerza).',
          'La blanca tiene que tocar primero la bola de número más bajo de la mesa. Lo que entre después cuenta, vaya donde vaya.',
          'Meter la blanca, no tocar nada o tocar primero otra bola es falta: el otro lado tiene **bola en mano**. Tres faltas seguidas pierden la ronda.',
          'Mete la 9 con un tiro válido, incluso en el saque, para ganar.',
        ],
      },
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [
            {kind: 'text', text: 'Pool se juega en salas en la Actividad de Discord de NotSoBot y en notsogames.com, como [Flag Guesser](guide:flag-guesser).'},
            {kind: 'steps', items: [
              'Usa `/games play` en un canal, o pulsa **Mess Around** en NotSoBot en el lanzador de apps de Discord y elige **Juegos**.',
              'En la pestaña Juegos, elige **Pool**.',
              'Pulsa **Jugar** en una sala con un puesto libre, usa **Partida rápida**, o crea la tuya con **Nueva sala**.',
              'Cuando hay dos jugadores en la sala (cuatro con **Dobles**), o el anfitrión ha ocupado los puestos libres con NotSoBots, el anfitrión pulsa **Empezar partida**. Quien llegue después mira.',
            ]},
            {kind: 'text', text: 'Ves la mesa entera desde arriba, con bandas y troneras: tumbada a lo ancho cuando la pantalla es ancha, y a lo alto en un teléfono, con el lado desde el que sacas abajo. Se dibuja en 3D, así que necesita un navegador o dispositivo con WebGL activado.'},
          ],
        },
        {
          id: 'shooting',
          title: 'Tirar',
          blocks: [
            {kind: 'text', text: 'Arrastra alrededor de la blanca para girar el taco desde su ángulo actual. Un clic o un toque deja la mira en su sitio. Para afinar la puntería, mantén **Mayús** al arrastrar o deja un dedo quieto y arrastra con otro.'},
            {kind: 'text', text: 'La barra junto a la mesa muestra la fuerza en ambos casos. Cuanto más arrastres, más fuerte será el tiro. Suelta para tirar o vuelve al punto de partida para cancelar.'},
            {kind: 'facts', items: [
              {label: 'Tirar hacia atrás', value: 'Pulsa sobre el taco y arrástralo hacia atrás, alejándolo de la blanca.'},
              {label: 'Barra de fuerza', value: 'Arrastra hacia abajo la barra junto a la mesa.'},
            ]},
            {kind: 'text', text: 'Con teclado, **Izquierda** y **Derecha** apuntan (fino con **Mayús**), mantén **Espacio** o **Intro** para cargar (la fuerza sube y luego vuelve a bajar) y suelta para tirar. Con mando, el stick izquierdo apunta y el derecho apunta fino; mantén **A** para cargar y suelta para tirar, y **B** vuelve atrás.'},
            {kind: 'text', text: 'Cada tiro tiene un pequeño temblor, más cuanto más fuerte, así que una línea perfecta no es una bola metida segura.'},
            {kind: 'tip', text: '**Rendirse**, la bandera de arriba de la pantalla (en un teléfono, en el menú ⋮; con mando, **Start**), termina la partida como derrota tuya. Antes te lo pregunta, en un cuadro con **Seguir jugando**.'},
          ],
        },
        {
          id: 'spin',
          title: 'Efecto',
          blocks: [
            {kind: 'text', text: 'La pequeña bola blanca bajo la mesa es donde la punta del taco la golpeará. Toca un punto de ella, o arrastra el punto, antes de tirar; el centro es sin efecto.'},
            {kind: 'list', items: [
              'Arriba: **seguir**. La blanca sigue rodando después de tocar una bola.',
              'Abajo: **retroceso**. La blanca vuelve hacia ti.',
              'Izquierda o derecha: **efecto lateral**. Cambia el ángulo con el que la blanca sale de una banda.',
              'El efecto vuelve al centro después de cada tiro.',
              'Con teclado, **S** pasa las flechas al efecto (púlsala otra vez para apuntar); con mando, **X**.',
            ]},
          ],
        },
        {
          id: 'eight-ball',
          title: 'Bola 8',
          blocks: [
            {kind: 'text', text: 'Bola 8 son las reglas por defecto. Las 15 bolas empiezan en un triángulo al fondo, con la 8 negra en el medio. El saque es desde detrás de la línea que cruza el lado cercano (la línea de cabecera): pon ahí la blanca y tira.'},
            {kind: 'list', items: [
              '**Un saque válido** mete una bola o lleva al menos cuatro bolas a una banda. Si no, elige el otro lado: **Recolocar** y sacar ellos, o **Jugar así** desde donde están las bolas.',
              'La 8 metida en el saque: las bolas se vuelven a colocar y saca el mismo lado.',
              '**Mesa abierta:** tras el saque, la primera bola metida con un tiro válido elige tu grupo, **lisas** (1-7, de un solo color) o **rayadas** (9-15, con una franja de color), y el otro lado se queda las demás. Las bolas metidas en el saque no eligen.',
              'Tu turno sigue mientras metas una de las tuyas. Con la mesa abierta, se puede tocar primero cualquier bola menos la 8.',
              'Bajo tu nombre están las bolas de tu grupo que siguen en la mesa. Cuando caen todas, la 8 es tuya.',
              'Solo se canta la 8: las demás bolas cuentan entren donde entren.',
            ]},
            {kind: 'text', text: 'Para tirar a la 8, primero **canta una tronera**: toca una de las seis troneras (con teclado pulsa **1** a **6**; con mando, **Y** las recorre). Mete ahí la 8 para ganar la ronda.'},
            {kind: 'text', text: 'Meter la 8 antes de vaciar tu grupo, en otra tronera que la cantada, o con la blanca entrando también, pierde la ronda.'},
          ],
        },
        {
          id: 'nine-ball',
          title: 'Bola 9',
          blocks: [
            {kind: 'text', text: 'Con **Reglas** en **Bola 9**, en la mesa solo están las bolas del 1 al 9, en un rombo con la 1 delante y la 9 en el medio.'},
            {kind: 'list', items: [
              'La blanca tiene que tocar primero la **bola de número más bajo** de la mesa. Las bolas que quedan se ven bajo los nombres, de menor a mayor.',
              'Cualquier bola metida con un tiro válido mantiene tu turno, entre donde entre: no se canta nada.',
              'Mete la **9** con un tiro válido para ganar la ronda, también en el saque, e incluso cuando otra bola la empuja dentro.',
              'Tres faltas seguidas pierden la ronda. Tus faltas seguidas se ven junto a tu nombre.',
              'Una 9 metida en una falta vuelve a su punto al fondo de la mesa.',
            ]},
          ],
        },
        {
          id: 'fouls',
          title: 'Faltas y bola en mano',
          blocks: [
            {kind: 'text', text: 'Esto es falta, con las dos reglas:'},
            {kind: 'list', items: [
              'La blanca entra en una tronera.',
              'La blanca no toca ninguna bola.',
              'La primera bola que toca no es una que puedas tocar: una del otro lado, la 8 antes de vaciar tu grupo, o en bola 9 cualquiera que no sea la más baja.',
              'No entra nada y ninguna bola llega a una banda después de que la blanca toque una.',
              'Se acaba el reloj de tiro.',
            ]},
            {kind: 'text', text: 'Tras una falta el otro lado tiene **bola en mano**: pone la blanca donde no toque otra bola: en la bola 8, detrás de la línea de cabecera, la misma del saque, salvo que la regla de la casa **Bola en mano** esté en Donde quieras; en la bola 9, en cualquier punto de la mesa. Arrastra la blanca adonde la quieras; se ve apagada donde no puede ir, y los controles de tiro vuelven cuando está colocada. Con teclado, **P** pasa las flechas a moverla.'},
            {kind: 'text', text: 'Las bolas metidas en una falta se quedan dentro, salvo que la 8 pierde la ronda, y en bola 9 la 9 vuelve a su punto.'},
          ],
        },
        {
          id: 'aim-guide',
          title: 'La guía de puntería',
          blocks: [
            {kind: 'text', text: 'La **Guía de puntería** de la sala es la misma para jugadores y espectadores. Si apuntas a una bola que no puedes tocar primero, la línea cambia a ámbar y llega hasta el punto de contacto. La guía oculta las trayectorias de ambas bolas tras el choque.'},
            {kind: 'text', text: 'Con la guía activa, junto al mensaje de turno verás el número de la primera bola que tocarás. Para consultar el número de cualquier bola, pasa el cursor por encima o mantenla pulsada.'},
            {kind: 'facts', items: [
              {label: 'Completa', value: 'Por defecto. Una línea desde la blanca hasta la primera bola o banda que tocaría, una bola fantasma donde se encontrarían, y líneas cortas hacia donde irán esa bola y la blanca después.'},
              {label: 'Corta', value: 'Solo la línea y la bola fantasma.'},
              {label: 'Desactivada', value: 'Solo el taco.'},
            ]},
          ],
        },
        {
          id: 'doubles',
          title: 'Dobles',
          blocks: [
            {kind: 'text', text: 'Con **Dobles** activado y cuatro sentados, se juega dos contra dos. Los equipos van por asiento, uno sí y uno no: el **Equipo Estrella** y el **Equipo Luna**, cada uno con su marca junto a los nombres de sus jugadores.'},
            {kind: 'list', items: [
              'Los compañeros se turnan en la mesa por entradas: una entrada dura mientras el equipo siga metiendo, y la siguiente entrada del equipo es del otro compañero. La mesa va por turnos: primero de Estrella, primero de Luna, segundo de Estrella, segundo de Luna.',
              'El grupo, las faltas seguidas y la bola en mano son del equipo.',
              'Los puestos libres pueden ser NotSoBots. Una partida solo suma puntos cuando hay personas en los dos equipos.',
            ]},
          ],
        },
        {
          id: 'races',
          title: 'Carreras',
          blocks: [
            {kind: 'text', text: 'Con **Carrera** en 2 o 3, una partida son varias rondas: el primer lado que gane esas rondas gana la partida. El saque va por turnos, y entre rondas la mesa muestra unos segundos cómo terminó la última. Las rondas ganadas se ven junto a los nombres.'},
          ],
        },
        {
          id: 'clock',
          title: 'El reloj de tiro',
          blocks: [
            {kind: 'text', text: 'Cada tiro tiene un reloj, 45 segundos por defecto. Cuando se acaba, es falta: el otro lado tiene bola en mano. Es un aviso: una segunda vez seguida y pierdes la partida (en Dobles, NotSoBot ocupa tu puesto). Tirar tú lo borra.'},
            {kind: 'text', text: 'Una sala puede quitar el reloj, pero las salas globales siempre juegan con uno. Mientras un jugador se reconecta, su reloj espera.'},
          ],
        },
        {
          id: 'solo',
          title: 'Jugar contra NotSoBot',
          blocks: [
            {kind: 'text', text: '**Jugar solo** en la lista de salas, con Pool elegido, empieza al momento una partida contra NotSoBot: bola 8 o bola 9, una sola ronda o una carrera a 2 o 3, y **Dobles** si quieres (tú y un compañero NotSoBot contra dos NotSoBots). Va en tu navegador: sin sala, sin reloj de tiro y con **Reglas de la casa** para la guía de tiro (Desactivada es el modo difícil) y la bola en mano de la bola 8. En tu primera partida sacas tú; después, el lado que perdió.'},
            {kind: 'list', items: [
              '**Fácil** mete alrededor de un tercio de lo que intenta. **Normal** mete alrededor de la mitad y juega para su siguiente tiro. **Difícil** mete tres de cada cuatro, prueba bandas, coloca la blanca para el siguiente tiro y juega una defensa cuando no hay nada.',
              'Sus tiros van en la misma mesa que los tuyos y con las mismas reglas: sus faltas te dan bola en mano.',
              'Una partida que dejas a medias se guarda en ese dispositivo: abre Jugar solo con los mismos ajustes y pulsa **Continuar**.',
              'Las partidas contra NotSoBot no suman puntos de juego ni cuentan en tu historial. Tus victorias contra cada nivel y reglas se guardan, en tu cuenta si has iniciado sesión. Rendirse cuenta como derrota.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [
            {kind: 'text', text: 'Solo el anfitrión los cambia, antes de que empiece una partida o después de que termine.'},
            {kind: 'facts', items: [
              {label: 'Reglas', value: '**Bola 8** (por defecto) o **Bola 9**.'},
              {label: 'Carrera', value: '**1** ronda (por defecto), **2** o **3**.'},
              {label: 'Reloj de tiro', value: 'Ninguno, 30, 45 (por defecto) o 60 segundos por tiro.'},
              {label: 'Guía de puntería', value: '**Completa** (por defecto), **Corta** o **Desactivada**.'},
              {label: 'Bola en mano', value: 'Solo bola 8. **Detrás de la línea** (por defecto) o **Donde quieras**: dónde va la blanca tras una falta. La bola 9 es siempre en cualquier sitio.'},
              {label: 'Dobles', value: 'Desactivado por defecto. Dos contra dos; necesita cuatro sentados.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas, mirar y puntos',
          blocks: [
            {kind: 'text', text: 'Las salas funcionan igual que las de Flag Guesser: de este servidor o globales, con contraseña o solo para mirar, el anfitrión y el creador, quitar a gente e invitaciones. Mira [las salas de Flag Guesser](guide:flag-guesser#rooms) para los detalles.'},
            {kind: 'list', items: [
              'Una sala tiene dos puestos, o cuatro con Dobles. Los demás miran la partida en directo.',
              'El anfitrión puede ocupar los puestos libres con NotSoBots (Fácil o Normal). Nunca reciben puntos.',
              'Ganar suma **12** a tus [puntos de juego](guide:game-points), empatar **6** y perder **3**. Una partida que termina con menos de 6 tiros en total no suma nada, pero cuenta en tu historial. Igual que una partida con personas en un solo lado, o con un invitado en un puesto (alguien que juega sin iniciar sesión).',
              'Irte más de 15 segundos, o rendirte, pierde la partida. Si el creador de la sala o un moderador quita a un jugador a mitad de partida, ese jugador pierde, y nadie recibe puntos por la partida.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: '**Izquierda** y **Derecha** apuntan, con **Mayús** más fino. Mantén **Espacio** o **Enter** para cargar y suelta para tirar; **Escape** cancela. **S** abre el efecto, donde las flechas mueven la punta del taco y Espacio o Enter vuelve. **P** mueve la bola en mano: las flechas la mueven y Espacio o Enter la deja. Para cantar una tronera, pulsa de **1** a **6**, o **Arriba** y **Abajo**.'},
              {label: 'Mando', value: 'El stick izquierdo o la cruceta apuntan, y el stick derecho apunta más fino. Mantén **A** para cargar y suelta para tirar; **B** cancela. **X** abre el efecto e **Y** pasa a la siguiente tronera al cantar. Con bola en mano, **B** empieza a moverla y **A** la deja. **Start** es **Rendirse**, que pregunta antes.'},
            ]},
          ],
        },
      ],
    },
    'mahjong': {
      title: 'Mahjong',
      summary: 'Mahjong clásico de Hong Kong para 4 jugadores: roba, canta Chow/Pung/Kong y reúne faan suficientes para ganar.',
      quick: [
        'Cuatro asientos juegan una **Ronda del Este** o una partida **Completa** de 4 vientos. Quien reparte empieza con **14 fichas** y los demás con **13**.',
        'Cada Flor (`1f`–`4f`) o Estación (`5f`–`8f`) robada se aparta sola y se repone desde el fondo del muro.',
        'Forma **4 grupos + 1 pareja** (Chow = escalera del mismo palo, Pung = trío igual, Kong = póker de 4), o **Siete parejas** (si está activo) / **Trece huérfanos**.',
        'Al descartar alguien, cualquiera puede cantar **Ganar** (`W`), **Pung** (`P`) o **Kong** (`K`). Solo el jugador siguiente en turno puede cantar **Chow** (`C`).',
        'Para ganar hace falta alcanzar al menos el **faan mínimo** de la sala (por defecto **3 faan**, con tope de **10** o **13**).',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una mesa',
          blocks: [
            {kind: 'text', text: 'El Mahjong de Hong Kong siempre sienta **4 jugadores** (personas o NotSoBots). Completa los asientos libres con NotSoBots o invita amigos y pulsa **Empezar**.'},
          ],
        },
        {
          id: 'tiles',
          title: 'Las 144 fichas',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Palos (108)', value: 'Caracteres (`1m`–`9m`), Círculos (`1p`–`9p`) y Bambú (`1s`–`9s`), cuatro copias de cada una.'},
              {label: 'Vientos (16)', value: 'Este, Sur, Oeste, Norte (`1z`–`4z`), cuatro copias de cada uno.'},
              {label: 'Dragones (12)', value: 'Blanco, Verde, Rojo (`5z`–`7z`), cuatro copias de cada uno.'},
              {label: 'Bonos (8)', value: 'Cuatro Flores (`1f`–`4f`) y cuatro Estaciones (`5f`–`8f`), con reposición automática.'},
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Turnos y descartes',
          blocks: [
            {kind: 'steps', items: [
              'Tu turno roba automáticamente una ficha del muro (14 en mano + combinaciones abiertas).',
              'Si completas una mano ganadora puedes cantar **Ganar** (`W`) por autorrobo (*Zi Mo*), declarar un **Kong** (`K`) o descartar una ficha.',
              'Los descartes quedan visibles en tu zona y abren una breve ventana para cantos.',
            ]},
          ],
        },
        {
          id: 'claims',
          title: 'Cantos y prioridad',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Ganar (Sek Wu)', value: 'Máxima prioridad; si cantan varios a la vez, gana el más cercano en orden de turno.'},
              {label: 'Pung / Kong', value: 'Se pueden cantar sobre el descarte de cualquier rival.'},
              {label: 'Chow (Seung)', value: 'Solo puede cantarlo el jugador situado justo después en turno.'},
              {label: 'Robar el Kong', value: 'Si alguien amplía un Pung abierto a Kong, quien complete mano con esa ficha puede ganarla.'},
            ]},
          ],
        },
        {
          id: 'winning',
          title: 'Faan mínimo y victoria',
          blocks: [
            {kind: 'text', text: 'Tu mano debe alcanzar el **faan mínimo** de la sala (`1` o `3`).'}
          ],
        },
        {
          id: 'faan',
          title: 'Valores habituales de faan',
          blocks: [
            {kind: 'facts', items: [
              {label: '1 faan', value: 'Mano común (*Ping Wu*), Autorrobo (*Zi Mo*), Mano oculta, Trío de Dragón, Viento propio, Viento de ronda, Flor/Estación propia, Sin bonos.'},
              {label: '2 faan', value: 'Las cuatro flores o las cuatro estaciones.'},
              {label: '3 faan', value: 'Todo tríos (*Deoi Deoi Wu*), Un palo con honores (*Wan Jat Sik*).'},
              {label: '4–7 faan', value: 'Siete parejas (4, si está activo), Tres dragones pequeños (5), Un solo palo puro (7).'},
              {label: 'Mano límite (tope)', value: 'Tres grandes dragones, Cuatro vientos, Solo honores, Solo extremos, Trece huérfanos, Nueve puertas, Cuatro tríos ocultos, Cuatro Kongs.'},
            ]},
          ],
        },
        {
          id: 'flowers',
          title: 'Flores y Estaciones',
          blocks: [
            {kind: 'text', text: 'El orden de asiento coincide con los números de viento (**Este = 1**, **Sur = 2**, **Oeste = 3**, **Norte = 4**). Tener tu Flor o Estación da **+1 faan** cada una; no tener ningún bono también da **+1 faan**.'},
          ],
        },
        {
          id: 'helper',
          title: 'Ayuda de esperas y Auto-pasar',
          blocks: [
            {kind: 'text', text: 'Cuando está activa, la **Ayuda de esperas** muestra las fichas que completan tu mano, cuántas quedan ocultas y su faan. Puedes usar **Auto-pasar** para omitir Chows o cantos automáticamente.'},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes de la sala',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Duración', value: 'Ronda del Este (por defecto) o Completa (4 vientos).'},
              {label: 'Faan mínimo', value: '1 o 3 faan (por defecto).'},
              {label: 'Tope de faan', value: 'Límite de 10 faan (por defecto) o 13 faan.'},
              {label: 'Siete parejas', value: 'No (por defecto) o Sí (4 faan).'},
              {label: 'Ayuda de esperas', value: 'Sí (por defecto) o No.'},
              {label: 'Relojes', value: 'Ventana de canto (4 s / 6 s / 10 s) y Reloj de turno (Sin reloj / 15 s / 30 s / 60 s).'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jugar solo',
          blocks: [
            {kind: 'text', text: 'Juega una mesa completa de 4 asientos en tu navegador contra tres NotSoBots (**Fácil**, **Normal** o **Difícil**) con guardado automático.'},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos de juego',
          blocks: [
            {kind: 'text', text: 'Todas las salas sientan 4 jugadores. Los puntos de juego reparten **12 / 9 / 6 / 3** según la posición final cuando hay al menos dos personas.'},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: '**Izquierda** y **Derecha** recorren tu mano. **Enter** o **Espacio** elige una ficha y otra pulsación la descarta; **Escape** la suelta. Cuando se ofrece un canto, **W** gana, **K** es Kong, **P** es Pung, **C** es Chow, y **Espacio** o **Escape** pasa. En tu turno, **W** gana con tu propio robo y **K** declara un Kong.'},
              {label: 'Mando', value: 'En tu turno, la cruceta o el stick izquierdo mueven, **A** pulsa y **B** vuelve. **Start** es **Rendirse**, que antes pregunta.'},
            ]},
          ],
        },
      ],
    },
    'riichi': {
      title: 'Riichi Mahjong',
      summary: 'Auténtico Mahjong Riichi japonés para 4 jugadores con cincos rojos, seguimiento de furiten, dora/ura-dora, puntuación han/fu y modo Entrenador.',
      quick: [
        'Cuatro asientos empiezan con **25,000 puntos** en partida **Este (`Tonpuusen`)** o **Sur (`Hanchan`)**. Usa **136 fichas** (sin flores ni estaciones).',
        'Toda mano ganadora necesita al menos **1 Yaku** (Dora y Cincos rojos suman han solo si ya tienes Yaku). Cantar **Chi**/**Pon**/**Kan abierto** abre tu mano.',
        'Declara **Riichi** con mano cerrada en tenpai apostando **1,000 puntos**: suma **+1 han**, desbloquea **Ura-dora** y fija tu mano hasta ganar o empatar.',
        'Cuidado con **Furiten**: no puedes ganar por **Ron** si alguna espera está en tus descartes o si dejaste pasar una ficha ganadora.',
        'Usa **Reglas y esperas** (o **Entrenador** en salas privadas/solo) y la tabla de **Yaku** integrada para aprender esperas y descartes seguros.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una mesa',
          blocks: [
            {kind: 'text', text: 'Riichi Mahjong sienta **4 jugadores** (personas o NotSoBots), cada uno con **25,000 puntos**. Llena asientos libres con NotSoBots o invita amigos y pulsa **Empezar**.'},
          ],
        },
        {
          id: 'tiles',
          title: 'Las 136 fichas y Cincos rojos',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Palos (108)', value: 'Caracteres (`1m`–`9m`), Círculos (`1p`–`9p`) y Bambú (`1s`–`9s`), cuatro copias de cada.'},
              {label: 'Cincos rojos (Aka Dora)', value: 'Por defecto hay un `5m`, `5p` y `5s` rojo (`+1 han` dora al usarlo). Se puede desactivar.'},
              {label: 'Vientos y Dragones (28)', value: 'Este, Sur, Oeste, Norte (`1z`–`4z`) y Dragón Blanco, Verde, Rojo (`5z`–`7z`), cuatro de cada.'},
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Turnos, cantos y Kuikae',
          blocks: [
            {kind: 'steps', items: [
              'Robas del muro vivo automáticamente (las últimas **14 fichas** forman el muro muerto de Dora y reposición de Kan).',
              'Arma 4 grupos + 1 pareja, **Siete parejas** (`Chiitoitsu`) o **Trece huérfanos** (`Kokushi Musou`).',
              'Canta **Ron** (`R`), **Pon** (`P`) o **Kan abierto** (`K`) a cualquiera; canta **Chi** (`C`) solo al jugador a tu izquierda.',
              'Regla **Kuikae**: tras cantar **Chi** o **Pon**, no puedes descartar enseguida la misma ficha ni el extremo contrario.',
            ]},
          ],
        },
        {
          id: 'riichi',
          title: 'Declarar Riichi e Ippatsu',
          blocks: [
            {kind: 'text', text: 'Con **mano cerrada**, al menos **1,000 puntos** y **4+ fichas** en el muro vivo, activa **Riichi** antes de descartar en **tenpai**. La ficha de 1,000 pts va al centro para el próximo ganador.'},
            {kind: 'list', items: [
              '**Ippatsu (`+1 han`):** Gana antes de tu siguiente descarte sin cantos intermedios.',
              '**Doble Riichi (`2 han`):** Declara Riichi en tu primer descarte sin cantos previos.',
            ]},
          ],
        },
        {
          id: 'yaku',
          title: 'Requisito de Yaku',
          blocks: [
            {kind: 'text', text: 'Toda mano en Riichi necesita **al menos 1 Yaku** para ganar. Pulsa **Yaku** sobre la mesa en cualquier momento para ver los 42 Yaku y sus han cerrada/abierta.'},
          ],
        },
        {
          id: 'furiten',
          title: 'Reglas de Furiten',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Furiten de descarte', value: 'Una de tus esperas está en tus propios descartes — **solo Tsumo**.'},
              {label: 'Furiten temporal', value: 'Dejaste pasar un descarte ganador — Ron queda bloqueado hasta tu próximo descarte.'},
              {label: 'Furiten de Riichi', value: 'Dejar pasar una ficha ganadora bajo Riichi te deja en furiten permanente esa mano (**solo Tsumo**).'},
            ]},
          ],
        },
        {
          id: 'dora',
          title: 'Dora y Ura-dora',
          blocks: [
            {kind: 'text', text: 'La ficha siguiente tras cada indicador Dora revelado suma **+1 han** cada una (se revelan más tras cada Kan). Ganar bajo Riichi destapa **Ura-dora**.'},
          ],
        },
        {
          id: 'scoring',
          title: 'Han, Fu, Límites y empates especiales',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Límites', value: 'Mangan (`2,000` base), Haneman (`3,000`), Baiman (`4,000`), Sanbaiman (`6,000`), Kazoe/Yakuman (`8,000`).'},
              {label: 'Honba', value: 'Victorias del repartidor o empates añaden contadores Honba de **+300 pts** por ficha.'},
              {label: 'Nagashi Mangan', value: 'Si al agotarse el muro solo descartaste extremos/honores no cantados, ganas Mangan (si está activo).'},
              {label: 'Empates abortivos', value: 'Incluye **Nueve Extremos**, **Cuatro Vientos**, **Cuatro Riichis**, **Cuatro Kans** y **Triple Ron**.'},
            ]},
          ],
        },
        {
          id: 'helper',
          title: 'Ayuda de reglas y Entrenador',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Reglas y esperas', value: 'Resalta descartes en tenpai, conteo de esperas, avisos sin yaku, furiten y glosario interactivo (salas globales).'},
              {label: 'Entrenador', value: 'Añade descartes óptimos (shanten/ukeire), peligro (`Segura`, `Suji`, `Una oportunidad`, `Riesgo`) y resumen tras entregar puntos (salas privadas y solo).'},
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes de la sala',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Duración y Cincos rojos', value: '**Este** (por defecto) o **Sur** (`Hanchan`); **3 cincos rojos** o Ninguno.'},
              {label: 'Reglas de casa', value: '**Tanyao abierto** (Sí), **Doble Yakuman** (No) y **Nagashi Mangan** (Sí).'},
              {label: 'Ritmo y Ayuda', value: 'Rápido (`5s+20s`), Normal (`10s+40s`), Relajado (`20s+90s`) o Sin reloj (privadas). Salas globales limitan ayuda a **Reglas y esperas**.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jugar solo',
          blocks: [
            {kind: 'text', text: 'Juega una mesa de 4 asientos en tu navegador contra tres NotSoBots (**Fácil**, **Normal** o **Difícil**) con modo Entrenador y guardado automático.'},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos de juego',
          blocks: [
            {kind: 'text', text: 'Todas las salas sientan 4 jugadores. Los puntos de juego reparten **12 / 9 / 6 / 3** según la posición final cuando hay al menos dos personas.'},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: '**Izquierda** y **Derecha** recorren tu mano. **Enter** o **Espacio** elige una ficha y otra pulsación la descarta; **Escape** la suelta. Cuando se ofrece un canto, **R** es Ron, **K** es Kan, **P** es Pon, **C** es Chi, y **Espacio** o **Escape** pasa. En tu turno, **T** es Tsumo, **R** activa o quita el Riichi y **K** es Kan.'},
              {label: 'Mando', value: 'En tu turno, la cruceta o el stick izquierdo mueven, **A** pulsa y **B** vuelve. **Start** es **Rendirse**, que antes pregunta.'},
            ]},
          ],
        },
      ],
    },
    'rummage': {
      title: 'Rummage',
      summary: 'Encuentra objetos ocultos en dioramas ilustrados antes que nadie. Juega Carrera, Revuelta, Juego libre o el reto diario UTC.',
      quick: [
        'Cada ronda esconde entre **6 y 14 objetivos** entre señuelos en cinco escenarios (**Escritorio**, **Ático**, **Cocina**, **Playa** o **Espacio**).',
        'En **Carrera**, todos buscan en el mismo diorama a la vez; gana quien termine antes con bonos por primer hallazgo.',
        'En **Revuelta**, el tablero es compartido: el primer toque reclama cada objeto y fallar bloquea **1,5 segundos**.',
        'Haz zoom (`1×–2.6×`) con pellizco, rueda o `+/-` y arrastra para revisar detrás de muebles y accesorios.',
        'En Carrera, fallar suma **3 segundos** y tu única **Pista** suma **15 segundos**. Completar salas suma [puntos de juego](guide:game-points).',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar',
          blocks: [
            {kind: 'text', text: 'Rummage se juega en la Actividad de Discord y en notsogames.com — solo contra el reloj, en el **Diario UTC** o en salas.'},
            {kind: 'steps', items: [
              'Elige **Rummage** en el catálogo.',
              'Pulsa **Jugar solo** para el Diario UTC o juego libre, o abre una sala para competir en **Carrera** o **Revuelta**.',
            ]},
          ],
        },
        {
          id: 'modes',
          title: 'Carrera y Revuelta',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Carrera (por defecto)', value: 'Todos buscan a la vez en su propia copia del diorama. Quien encuentre antes cada objeto gana un bono.'},
              {label: 'Revuelta', value: 'Un único tablero compartido: el primer toque reclama el objeto y da puntos (más racha). Un fallo bloquea 1,5 s.'},
            ]},
          ],
        },
        {
          id: 'clues',
          title: 'Estilos de pistas',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Siluetas', value: 'Muestra la silueta de cada objeto buscado en la barra inferior.'},
              {label: 'Nombres', value: 'Lista los nombres exactos de los objetivos.'},
              {label: 'Temático', value: 'Agrupa objetivos por color, categoría o el intruso sin ambigüedades.'},
            ]},
          ],
        },
        {
          id: 'controls',
          title: 'Zoom y controles',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Táctil y ratón', value: 'Toca o haz clic para reclamar. Pellizca o usa la rueda para acercar hasta `2.6×` y arrastra para moverte.'},
              {label: 'Teclado y mando', value: 'Flechas o stick izquierdo mueven la mira, `Enter`/`A` toca, `H`/`Y` pide pista, `+`/`-`/`0` ajusta el zoom.'},
            ]},
          ],
        },
        {
          id: 'hints',
          title: 'Pistas y penalizaciones',
          blocks: [
            {kind: 'list', items: [
              'En **Carrera** y **Solo**, cada toque fallido añade **3 segundos**.',
              'Puedes usar **1 Pista** por ronda (+**15 segundos**) para iluminar la zona de un objetivo.',
              'En **Revuelta** no hay pistas y fallar bloquea tus toques durante **1,5 segundos**.',
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Solo y Diario UTC',
          blocks: [
            {kind: 'text', text: 'El **Diario UTC** cambia cada medianoche UTC con el mismo escenario, pistas y semilla para todos. Tus récords y rachas se guardan en tu cuenta.'},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes de la sala',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Modo y Pistas', value: '**Carrera** o **Revuelta**; **Siluetas**, **Nombres** o **Temático**.'},
              {label: 'Escenario y Tamaño', value: '**Aleatorio** o fijo; **Rápido** (6), **Estándar** (10) o **Repleto** (14) objetivos.'},
              {label: 'Rondas y Bots', value: '**1**, **3** o **5** rondas. Hasta 3 NotSoBots (**Fácil** o **Normal**) pueden unirse sin sumar puntos.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Puntuación',
          blocks: [
            {kind: 'text', text: 'Carrera premia completar el tablero, superar rivales y hallazgos iniciales. Revuelta suma puntos por cada captura y un bono al ganador hacia tus [puntos de juego](guide:game-points).'},
          ],
        },
      ],
    },
    'word-duel': {
      title: 'Word Duel',
      summary: 'Compite por descifrar la palabra de 5 letras en 6 intentos. Juega en Duelo compartido, Sprint contrarreloj o el Diario UTC.',
      quick: [
        'Cada intento marca aciertos exactos en **verde** (con rombo en la esquina) y letras en otro lugar en **ámbar** (con aro).',
        'En **Duelo**, todos buscan la misma palabra en **1, 3 o 5 rondas**; menos intentos y mayor velocidad suman bonos.',
        'En **Sprint**, encadena tantas palabras de una cola compartida como puedas en **90–180 s**.',
        'Los rivales solo ven tu patrón de colores sin letras hasta el final de la ronda.',
        'Activa el **Modo difícil** para fijar las letras verdes exactas y reutilizar las pistas amarillas.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar',
          blocks: [
            {kind: 'text', text: 'Word Duel funciona en la Actividad de Discord y en notsogames.com — solo en el **Diario UTC**, contra NotSoBot o en salas de hasta 32 jugadores.'},
            {kind: 'steps', items: [
              'Elige **Word Duel** en el catálogo de juegos.',
              'Pulsa **Jugar solo** para el Diario UTC, partidas **vs NotSoBot** o **Sprint**, o abre una sala.',
            ]},
          ],
        },
        {
          id: 'modes',
          title: 'Duelo y Sprint',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Duelo (por defecto)', value: 'Todos adivinan la misma palabra secreta de 5 letras en hasta 6 intentos. Los intentos sobrantes y llegar 1.º o 2.º dan puntos extra.'},
              {label: 'Sprint', value: 'Una ronda continua frente a una cola compartida de palabras. Cada palabra resuelta suma puntos y pasa al siguiente reto.'},
            ]},
          ],
        },
        {
          id: 'clues',
          title: 'Leer las pistas',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Verde + rombo', value: 'Letra correcta en su sitio exacto.'},
              {label: 'Ámbar + aro', value: 'La letra está en la palabra, pero en otra posición.'},
              {label: 'Gris pizarra', value: 'La letra no aparece en la palabra (o no quedan más repeticiones).'},
            ]},
            {kind: 'tip', text: 'Las mini cuadrículas rivales muestran solo colores y símbolos para que nadie copie letras durante la ronda.'},
          ],
        },
        {
          id: 'hard-mode',
          title: 'Modo difícil',
          blocks: [
            {kind: 'text', text: 'Con el **Modo difícil** activo, cada letra **verde** debe quedarse en la misma columna y todas las letras **ámbar** reveladas deben reutilizarse.'},
          ],
        },
        {
          id: 'controls',
          title: 'Teclado y controles',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado y táctil', value: 'Escribe `A–Z`, pulsa `Enter` para enviar y `Backspace` para borrar, o usa el teclado en pantalla.'},
              {label: 'Mando', value: 'Stick izquierdo o cruceta navegan el teclado, **A** pulsa la tecla, **X** borra y **Y** envía.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Solo, bots y Diario UTC',
          blocks: [
            {kind: 'text', text: 'Jugar solo incluye el **Diario UTC** (con tablero compartible y racha guardada), duelos contra **1 a 3 bots NotSoBot** (**Fácil**, **Normal** o **Difícil**) y **Sprint** individual.'},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes de la sala',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Modo', value: '**Duelo** (1, 3 o 5 rondas) o **Sprint** (1 ronda continua).'},
              {label: 'Reloj y Modo difícil', value: '**90 s**, **120 s** o **180 s** por ronda; **Modo difícil** No o Sí.'},
              {label: 'Bots', value: 'Hasta 3 NotSoBots (**Fácil** o **Normal**) llenan asientos sin sumar puntos.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Puntuación',
          blocks: [
            {kind: 'text', text: 'Duelo premia resolver en menos intentos y velocidad (`8 − intentos` más bonos de podio). Sprint suma puntos por palabra. Terminar salas suma [puntos de juego](guide:game-points).'},
          ],
        },
      ],
    },
    'press-run': {
      title: 'Press Run',
      summary: 'Una carrera de mecanografía en la imprenta. Todos componen el mismo texto y la copia limpia más rápida va primero a la prensa.',
      quick: [
        'Todos reciben el mismo texto, que aparece durante el **3, 2, 1** para que lo leas antes.',
        'Escríbelo en la prueba. Tu carril en la pista se llena con cada letra que compones.',
        'En **Copia limpia** un error te detiene hasta que escribes la letra correcta. En **Borrador** se queda y cuesta **1 segundo**.',
        'Cuando alguien cruza la meta, el resto tiene **15 segundos** para terminar.',
        'Las tildes son opcionales salvo que el anfitrión active **Tildes exactas**. Los signos `¿` y `¡` de apertura se ponen solos.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Cómo empezar',
          blocks: [
            {kind: 'text', text: 'Press Run es una carrera de 1 a 8 jugadores. Elige **Press Run** en la pestaña Juegos y crea una sala o elige **Jugar solo**.'},
            {kind: 'steps', items: [
              'El anfitrión elige modo, texto y largo en la sala de espera, y puede añadir marcadores de NotSoBot.',
              'Todos tocan **Listo** y el anfitrión empieza la carrera.',
              'El texto aparece con una cuenta atrás de **3, 2, 1**. Escribe desde la primera letra en cuanto dé la salida.',
            ]},
          ],
        },
        {
          id: 'typing',
          title: 'La prueba y la pista',
          blocks: [
            {kind: 'facts', items: [
              {label: 'La prueba', value: 'El texto sobre papel. Las letras que compones se oscurecen, el cursor de latón marca la siguiente y la prueba avanza línea a línea.'},
              {label: 'La pista', value: 'Un carril por jugador. Cada carril se llena de tipos a medida que avanza, así ves quién va delante.'},
              {label: 'Velocidad', value: 'Palabras por minuto, contando cada palabra como **5 caracteres** en todos los idiomas. La precisión es la parte de las teclas que fueron correctas.'},
              {label: 'Retroceso', value: 'Borra una letra. Pegar texto está desactivado.'},
            ]},
            {kind: 'tip', text: 'En el móvil el teclado ocupa media pantalla. La pista se encoge y la prueba mantiene tu línea a la vista.'},
          ],
        },
        {
          id: 'modes',
          title: 'Modos',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Copia limpia (por defecto)', value: 'Un error detiene tu cursor hasta que escribes la letra correcta. Gana quien cruza primero.'},
              {label: 'Borrador', value: 'Los errores se quedan en la línea. Cada uno suma **1 segundo** a tu tiempo y con menos de **85%** de precisión no tienes puesto.'},
              {label: 'Eliminación', value: 'Reglas de Copia limpia en una serie. El último de cada carrera queda fuera hasta que queda uno.'},
              {label: 'Errata', value: 'Algunas palabras salen mal de la prensa: al revés, en mayúsculas, manchadas o con una letra doble. Escríbelas como se ven.'},
            ]},
            {kind: 'text', text: '**Muerte súbita** (Copia limpia, Eliminación y Errata): tu primer error termina tu carrera.'},
          ],
        },
        {
          id: 'accents',
          title: 'Tildes e idiomas',
          blocks: [
            {kind: 'text', text: 'Hay textos en inglés, español y portugués, y toda la sala escribe en el mismo idioma. La letra sin tilde vale por la que la lleva (`a` por `á`) salvo que el anfitrión active **Tildes exactas**. Los signos `¿` y `¡` de apertura se ponen solos.'},
          ],
        },
        {
          id: 'solo',
          title: 'Jugar solo',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Práctica', value: 'Corre contra hasta 3 marcadores de NotSoBot (**Fácil**, **Normal** o **Difícil**) en cualquier modo, las veces que quieras.'},
              {label: 'Edición del día', value: 'Un texto al día (UTC) para todos en cada idioma. Tu primera carrera del día cuenta en su tabla.'},
              {label: 'Carrera fantasma', value: 'Corre contra tu mejor carrera en un texto o una de la tabla de hoy, que avanza a tu lado como un fantasma.'},
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes de la sala',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Texto', value: '**Fragmento** (fragmentos originales cortos con puntuación) o **Palabras sueltas** (palabras comunes, sin puntuación).'},
              {label: 'Largo', value: '**Corto** (unas 30 palabras), **Medio** (unas 60) o **Largo** (unas 100).'},
              {label: 'Carreras', value: '1, 3 o 5 carreras en una serie. Eliminación siempre tiene una carrera menos que jugadores.'},
              {label: 'Idioma', value: 'Inglés, español o portugués. Una sala nueva empieza en el idioma de quien la crea.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Puntuación y puntos',
          blocks: [
            {kind: 'text', text: 'Cada carrera paga por puesto: **10, 7, 5, 4, 3, 2, 1**. El reloj de la carrera es el del servidor, y una carrera más rápida de lo que nadie puede escribir no cuenta. Una carrera con dos o más personas da [puntos de juego](guide:game-points).'},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'Escribe el texto tal como está. **Retroceso** quita una letra. No se puede pegar.'},
              {label: 'Mando', value: 'Este juego se juega con teclado y no tiene controles de mando.'},
            ]},
          ],
        },
      ],
    },
    'hangman': {
      title: 'Hangman',
      summary: 'Descubre la palabra oculta antes de completar la figura de tiza. Compite en carrera simultánea, escribe palabras secretas o juega por turnos compartidos.',
      quick: [
        'Cada letra fallida añade un trazo al dibujo (**cabeza, torso, brazo izq., brazo der., pierna izq., pierna der.** — o sombrero y bufanda con **8 intentos**).',
        'Las letras acertadas llenan todos sus espacios al instante; **Resolver palabra** te deja enviar la respuesta completa.',
        'Resolver con **2 o más letras únicas** ocultas otorga el bono **+15 Resolución audaz**; fallar una palabra completa cuesta **1 fallo**.',
        'Juega **Carrera** simultánea, **Anfitrión rotativo** (palabra personalizada + pista opcional) o **Turnos compartidos**.',
        'La etiqueta de categoría se muestra si la sala la activa, con bots NotSoBot y modos en solitario.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar',
          blocks: [
            {kind: 'text', text: 'Hangman funciona en la Actividad de Discord y en notsogames.com — solo en **Racha infinita**, **Diario UTC**, **vs NotSoBot** o **Pasa y juega**, o en salas de **1 a 16 jugadores**.'},
            {kind: 'steps', items: [
              'Elige **Hangman** en el catálogo de juegos.',
              'Pulsa **Jugar solo** o crea/únete a una sala multijugador.',
            ]},
          ],
        },
        {
          id: 'modes',
          title: 'Modos de juego',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Carrera simultánea (por defecto)', value: 'Todos adivinan la misma palabra por separado contra el reloj (**60–120 s**). Menos fallos y mayor rapidez dan más puntos.'},
              {label: 'Anfitrión rotativo', value: 'Cada ronda otro jugador tiene **25 s** para escribir una palabra (**3–24 caracteres**, al menos **3 letras**, espacios o guiones opcionales) y una pista opcional de **32 caracteres**. Los demás corren para descifrarla.'},
              {label: 'Turnos compartidos', value: 'Los jugadores se turnan cada **15 s** en un mismo tablero. Cada casilla descubierta suma **+10**.'},
            ]},
          ],
        },
        {
          id: 'guessing',
          title: 'Letras y Resolución audaz',
          blocks: [
            {kind: 'text', text: 'Pulsa o toca `A–Z` para probar una letra. Cuando falten **2 o más letras únicas**, usa **Resolver** para enviar toda la palabra de golpe por un bono de **+15**; si fallas, suma **1 fallo**.'},
          ],
        },
        {
          id: 'scoring',
          title: 'Puntuación',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Carrera y Anfitrión', value: '**100 pts** base al resolver, **+15** por intento libre, **+15** Resolución audaz y **+25/+10** por 1.º/2.º puesto (o **+5** por letra única descubierta, hasta **30**, si no se resuelve). El anfitrión gana **+25** por jugador que falle más **+5** por fallo provocado (máx. **160**).'},
              {label: 'Turnos compartidos', value: '**+10** por casilla descubierta y **+50** de bono por rematar (**+15** extra si quedaban **>= 2** letras únicas ocultas).'},
            ]},
          ],
        },
        {
          id: 'controls',
          title: 'Teclado y controles',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado y táctil', value: 'Escribe `A–Z` para probar una letra, pulsa **Resolver** para escribir la palabra (`Enter` envía, `Esc` cancela) o toca el teclado en pantalla.'},
              {label: 'Mando', value: 'Cruceta / stick navega el teclado, **A** prueba letra, **Y** abre Resolver.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Modos en solitario y Diario UTC',
          blocks: [
            {kind: 'text', text: 'El modo solo ofrece **Racha infinita** (récord guardado), **Diario UTC** (una palabra diaria con resumen compartible), **vs NotSoBot** (1–3 bots) y **Pasa y juega 2P** local.'},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes de la sala',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Modo, rondas y reloj', value: '**Carrera**, **Anfitrión** o **Turnos** en **3, 5 o 7 rondas** (**60, 90 o 120 s**).'},
              {label: 'Banco e intentos', value: 'Elige entre **9 categorías** (o `Todas`), **Fácil / Medio / Difícil**, **6 u 8 fallos máx.** y mostrar u ocultar la categoría.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Puntos e invitaciones',
          blocks: [
            {kind: 'text', text: 'Terminar partidas en salas suma [puntos de juego](guide:game-points). Puedes añadir bots NotSoBot en Carrera o Turnos.'},
          ],
        },
      ],
    },
    'lentil-sort': {
      title: 'Lentil Sort',
      summary: 'Separa lentejas naranjas y arroz blanco mezclados con palillos de bambú en mesas cooperativas, carreras Versus o partidas individuales.',
      quick: [
        'Empuja las lentejas naranjas hacia la bandeja izquierda y el arroz blanco hacia la derecha sin mezclarlos.',
        'En computadora, arrastra para barrer con los palillos, mantén Shift o clic derecho para cambiar entre Barrer y Picar, y usa la rueda para ajustar la apertura.',
        'En pantalla táctil, arrastra con un dedo en Barrer o Picar, o usa dos dedos para pinzar y mover granos directamente.',
        'Elige Cooperativo para ordenar un mismo tablero en equipo en vivo, o Versus para competir con el mismo montón inicial.',
        'La pureza mide qué tan limpias están las bandejas; llega al **100%** ordenado sin mezclas para completar el tablero.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Cómo empezar',
          blocks: [
            {kind: 'text', text: 'Abre una sala de Lentil Sort en notsogames.com o en Discord con `/games play`, únete a una sala abierta o elige **Jugar solo**.'},
            {kind: 'steps', items: [
              'Elige **Cooperativo** (una mesa compartida para 1–4 jugadores) o **Versus** (carrera con la misma semilla).',
              'Selecciona el tamaño del montón (**Pequeño**, **Clásico**, **Grande** o **Gigante**) en la sala de espera.',
              'Separa todas las lentejas naranjas a la izquierda y el arroz blanco a la derecha.',
            ]},
          ],
        },
        {
          id: 'controls',
          title: 'Controles de palillos',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Ratón', value: 'Arrastra para barrer granos; mantén **clic derecho** o **Shift** para Picar con precisión; usa la rueda para abrir o cerrar los palillos.'},
              {label: 'Un dedo (táctil)', value: 'Arrastra por el tapete en modo **Barrer** o **Picar**, o ajusta la apertura (`Estrecho`, `Medio`, `Ancho`) en la barra inferior.'},
              {label: 'Dos dedos (táctil)', value: 'Apoya dos dedos sobre el tapete para controlar ambas puntas directamente: pellizca para sujetar grupos y suelta sobre una bandeja.'},
            ]},
          ],
        },
        {
          id: 'modes',
          title: 'Salas Cooperativo y Versus',
          blocks: [
            {kind: 'list', items: [
              '**Cooperativo:** Hasta 4 jugadores comparten el mismo tapete en vivo y ven los palillos de cada integrante.',
              '**Versus:** Cada jugador recibe la misma distribución inicial. Quien llegue primero al **100%** limpio gana la carrera.',
              '**Espectadores:** Quienes se unan como espectadores ven todos los palillos y el progreso en tiempo real.',
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Modo solo Zen y Contrarreloj',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Zen', value: 'Ordena a tu ritmo con cronómetro ascendente y mezcla de nuevo cuando quieras.'},
              {label: 'Contrarreloj', value: 'Completa el montón antes de que el tiempo llegue a cero.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Puntos e invitaciones',
          blocks: [
            {kind: 'text', text: 'Lentil Sort es un juego relajado sin apuesta de puntos de juego. Comparte el enlace de sala o invita a tu canal desde la sala de espera.'},
          ],
        },
      ],
    },
    'scratch-offs': {
      title: 'Scratch Offs',
      summary: 'Rasca boletos holográficos de lotería y parodias de NotSoBot/Pip sobre un tapete de corte con monedas, llaves y un estilete metálico, en solitario o en una Mesa de Rasca en vivo.',
      quick: [
        'Elige una herramienta del dock (**Uña**, **Centavo**, **Moneda 25c**, **Llave**, **Estilete metálico**, **Espátula**, **Rodillo de latón**, **Pulidora micro** o **Medallón de oro**) y arrastra para rascar.',
        'Rasca la franja del código de barras en la parte inferior del boleto: **Escanear (S)** solo funciona cuando queda descubierta. **Revelar resto (R)** también la descubre.',
        'Cuando el código de barras esté limpio, pulsa **Escanear (S)** para validar el boleto y cobrar tus premios.',
        'Las herramientas ligeras necesitan 2–3 pasadas en la lámina gruesa de los boletos de $20–$100; la **Llave** y las siguientes cortan mucho más rápido.',
        'Pulsa **B** para limpiar las virutas de lámina del tapete, o abre el **Quiosco (K)** en solitario para comprar boletos y cambiar entre **Banca** y **Zen libre**, probabilidades **Arcade** y **Realistas**, tapetes y el **Boleto diario**.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar a rascar',
          blocks: [
            {kind: 'text', text: 'Abre una mesa de Scratch Offs en notsogames.com o en Discord con `/games play`, únete a una mesa abierta o pulsa **Jugar solo** para ir directo al tapete de corte.'},
            {kind: 'steps', items: [
              'En modo **Banca** empiezas con **$30** de dinero de juego, compras boletos en el Quiosco y gastas tus premios en herramientas y tablas. Si escaneas con menos de **$1**, el **Bote de monedas** gratuito añade **$10**.',
              'En **Zen libre** los 8 boletos, las 9 herramientas y los 5 tapetes están desbloqueados desde el principio y no hay dinero que controlar.',
              'Rasca el boleto y luego rasca del todo la franja del código de barras de abajo (o pulsa **R** para revelar el resto). **Escanear (S)** solo funciona cuando el código de barras está descubierto; hasta entonces el botón está desactivado y **S** muestra “Rasca primero el código de barras”.',
              'Pulsa **Escanear (S)** para validar el boleto y cobrar cualquier premio.',
            ]},
          ],
        },
        {
          id: 'tools',
          title: 'Herramientas, tapetes y atajos',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Herramientas gratis', value: 'La Uña y el Centavo están desbloqueadas desde el inicio.'},
              {label: 'Desbloqueos en Banca', value: 'Moneda 25c $20, Llave $40, Estilete metálico $60, Espátula $150, Rodillo de latón $350, Pulidora micro $750, Medallón de oro $1,500. En Zen y en las mesas todas están abiertas.'},
              {label: 'Tapetes', value: 'El Tapete de corte verde es gratis; Mostrador bodega $50, Fieltro esmeralda $150, Escritorio nogal $350, Pizarra obsidiana $750 en modo Banca.'},
              {label: 'Polvo y código de barras', value: 'Barre las virutas con **B** cuando quieras. Las herramientas bruscas (sobre todo la Llave) frotadas con fuerza sobre el código de barras pueden provocar un aviso de raspón divertido; el boleto sigue siendo escaneable y nunca pierdes un premio real.'},
              {label: 'Teclas', value: '**1–9** eligen herramienta en el orden del dock, **B** limpiar, **S** escanear, **R** revelar resto, **N** siguiente boleto, **K** Quiosco (solo en solitario). Las flechas mueven el cursor de rascado, y mantener **Espacio** mientras te mueves rasca; también funciona el stick de un mando más A o RT.'},
            ]},
          ],
        },
        {
          id: 'cards',
          title: 'Tipos de boleto y probabilidades',
          blocks: [
            {kind: 'list', items: [
              '**$1 Centavos de Suerte:** Combina 3 clásico.',
              '**$2 Suerte de Pip:** Gana a la tirada de Pip en 6 filas o descubre una Corona.',
              '**$5 Crucigrama Cashword y Mega Bingo:** Crucigrama completo de 9×9 y Bingo doble de 5×5 con cantor.',
              '**$10 NotSoBot 10X Glitch, $20 Bono Festivo 200X, $50 Rompe Bóvedas, $100 Diamante Negro VIP:** Boletos de multiplicadores con premios máximos de $5,000, $25,000, $50,000 y $100,000.',
              '**Arcade frente a Realista:** Arcade (~46% de aciertos) es el valor por defecto; Realista (~26% de aciertos, menos premio) está a un interruptor. En solitario el interruptor está en el Quiosco; en una mesa lo decide el anfitrión.',
              '**Boleto diario:** Gratis en el Quiosco. La carta cambia cada día UTC y siempre usa probabilidades Arcade. Tu primer escaneo de cada día paga; las repeticiones de ese día son práctica y pagan $0.',
            ]},
          ],
        },
        {
          id: 'modes',
          title: 'Mesa de Rasca en vivo y Batalla de paquetes',
          blocks: [
            {kind: 'list', items: [
              '**Mesa de Rasca en vivo (cooperativa):** Hasta 6 jugadores sentados (y espectadores ilimitados) comparten un tapete de corte en directo, con reacciones y un **Foco del anfitrión** opcional en el que solo rasca el anfitrión.',
              '**Batalla de paquetes (5x):** Cada jugador rasca un paquete de 5 boletos de la carta de la mesa y compite por el total ganado y el mejor premio, con la clasificación visible en la mesa.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Dinero de juego e invitaciones',
          blocks: [
            {kind: 'text', text: 'Scratch Offs usa solo dinero de juego, sin apuestas con dinero real y sin puntos de juego globales. Usa el botón de invitar de la hoja de la mesa para traer a tus amigos.'},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'Las flechas mueven el cursor de rascar, y mantener **Espacio** mientras te mueves rasca. De **1** a **9** eliges una herramienta. **B** quita el polvo, **S** escanea el código de barras, **R** revela el resto, **N** pasa al siguiente boleto y **K** abre el Quiosco.'},
              {label: 'Mando', value: 'El stick izquierdo mueve el cursor de rascar, y mantener **A** o **RT** rasca. **X** revela el resto, e **Y** escanea el boleto y luego pasa al siguiente.'},
            ]},
          ],
        },
      ],
    },
    'squish-stack': {
      title: 'Squish Stack',
      summary: 'Apunta con el tirachinas, junta gotas iguales y mantén la pila bajo la línea roja. Juega a solas o compite con hasta ocho jugadores.',
      quick: [
        'Toca una de las tres cápsulas de latón. Tira en cualquier punto del pozo en sentido contrario al tiro y suelta. Los puntos muestran la trayectoria.',
        'Dos gotas iguales forman una que vale el doble. Un aro pequeño marca las gotas nuevas. Solo puntúan los números en negrita.',
        'Fusiona gotas para cargar dos espacios de poder. Toca un poder o pulsa **F** o **G** para usarlo. El menú explica cada uno.',
        'Si superas la línea roja durante tres segundos, se acaba la partida. Una fusión reinicia la cuenta atrás.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Primeros pasos',
          blocks: [
            {kind: 'text', text: 'Prueba el modo **Clásico** a solas para jugar sin límite. El **Reto diario** ofrece la misma secuencia inicial hasta la medianoche UTC. El progreso y los récords se guardan por separado para cada giro y ajuste de poderes.'},
          ],
        },
        {
          id: 'controls',
          title: 'Controles',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Pantalla táctil o ratón', value: 'Tira más lejos para lanzar con fuerza. Vuelve al inicio del gesto para cancelar. Si prefieres apuntar al objetivo, elige **Directa** en el menú y arrastra hacia el hueco.'},
              {label: 'Teclado', value: 'Usa **1–3** o **Q/E** para elegir cápsula, **Izquierda/Derecha** para apuntar, **Arriba/Abajo** para la fuerza y **Espacio** o **Enter** para lanzar. **J** sacude, **F/G** o **Z/X** usan poderes, **C** cambia de rival y **R** pide confirmar el reinicio en solitario.'},
              {label: 'Mando', value: 'Apunta y ajusta la fuerza con la palanca izquierda o la cruceta. **LB/RB** cambian la cápsula, **A** lanza, **X/B** usan poderes, **Y** sacude y **LT** cambia de rival.'},
              {label: 'Pegatinas', value: 'Toca la sonrisa o arrastra desde ella hasta una pegatina. Usa **T** y luego **4–9** en el teclado. Elige a un rival para enviársela. A solas solo la ves tú.'},
            ]},
          ],
        },
        {
          id: 'scoring',
          title: 'Fusiones y puntos',
          blocks: [
            {kind: 'text', text: 'Los números iguales se fusionan al tocarse. Dos gotas nuevas de 4 forman un 8 en negrita que vale ocho puntos. Si añades otra de 8, obtienes un 16 que vale dieciséis puntos. Las cadenas aceleran la carga de poderes.'},
          ],
        },
        {
          id: 'twists',
          title: 'Giros físicos',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Clásico', value: 'Fusiones blandas puras bajo gravedad constante.'},
              {label: 'Sacudida', value: 'Seis fusiones llenan el medidor. Toca el rayo para impulsar la pila hacia arriba. Espera diez segundos antes de otra sacudida.'},
              {label: 'Inversión', value: 'Cada 8 lanzamientos, la gravedad tira hacia un lado tras un aviso.'},
            ]},
          ],
        },
        {
          id: 'powerups',
          title: 'Cómo conseguir y usar poderes',
          blocks: [
            {kind: 'text', text: 'Cada fusión suma 1 punto de carga. Un nuevo máximo añade 2. Una segunda fusión antes de 1,4 segundos añade otros 2 y cada fusión posterior de la cadena añade 3. En **Normal** cada poder cuesta 8 puntos y hay que esperar cuatro segundos. En **Caos** cuesta 5 y se esperan 2,5 segundos. Elige **No** para jugar sin poderes.'},
            {kind: 'facts', items: [
              {label: 'Gel comodín', value: 'Tu siguiente tiro duplica una gota al tocarla. El límite empieza en 64 y sube hasta 512.'},
              {label: 'Alfiler', value: 'Perfora una gota nueva, una fusionada de hasta 8 o un trozo de lodo. Conservas los puntos.'},
              {label: 'Pulso imán', value: 'Atrae gotas iguales durante 4 segundos.'},
              {label: 'Rayo reductor', value: 'Encoge la pila durante 4,5 segundos. Las gotas recuperan su tamaño poco a poco.'},
              {label: 'Capa de hierro', value: 'El tiro seleccionado pesa más y penetra más en la pila.'},
              {label: 'Catalizador', value: 'Copia en la cápsula el mayor número expuesto de hasta 64.'},
            ]},
          ],
        },
        {
          id: 'attacks',
          title: 'Ataques y defensa',
          blocks: [
            {kind: 'text', text: 'Apunta al líder, al rival en mayor peligro o a uno al azar. Toca un pozo para fijarlo. Al recibir un aviso tienes al menos dos segundos para hacer una cadena ×2 o usar un escudo. Tras un golpe, el rival tiene un respiro y tu tiro puede desviarse a otro jugador. Si no hay objetivos, conservas el poder.'},
            {kind: 'facts', items: [
              {label: 'Escudo de gel', value: 'Bloquea un ataque en 12 segundos. En Caos devuelve los ataques directos.'},
              {label: 'Lodo', value: 'Suelta dos trozos de lodo sobre un rival. Dos fusiones cercanas o un alfiler eliminan cada trozo.'},
              {label: 'Inflar', value: 'Infla hasta dos gotas grandes de un rival durante 7 segundos.'},
              {label: 'Riel oculto', value: 'Oculta las cápsulas de un rival durante 6 segundos o 3 tiros.'},
              {label: 'Hiperrebote', value: 'Aumenta el rebote de un pozo durante 6 segundos.'},
              {label: 'Resina', value: 'Bloquea una cápsula rival durante 7 segundos.'},
              {label: 'Terremoto', value: 'Sacude todos los pozos rivales hacia un lado y hacia arriba.'},
              {label: 'Viento lateral', value: 'Inclina la gravedad en todos los pozos rivales durante 2 segundos tras un aviso.'},
              {label: 'Lluvia de lodo', value: 'Haz llover lodo en los pozos rivales y aumenta la gravedad durante 4 segundos.'},
            ]},
          ],
        },
        {
          id: 'modes',
          title: 'Modos de sala',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Blitz', value: 'Consigue más puntos antes de que se acabe el tiempo.'},
              {label: 'Supervivencia', value: 'Sé el último jugador con el pozo en juego.'},
              {label: 'Carrera objetivo', value: 'Sé el primero en formar el número elegido.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas e invitaciones',
          blocks: [
            {kind: 'text', text: 'Invita a tus amigos desde la sala. Todos empiezan con las mismas cápsulas. Mira los pozos pequeños para planear tu jugada. Squish Stack guarda récords personales y no otorga puntos de juego globales.'},
          ],
        },
      ],
    },
    'dice-box': {
      title: 'Dice Box',
      summary: 'Tira dos dados, conserva un resultado o esconde la tirada bajo un vaso. Juega a solas o comparte una mesa con hasta 16 jugadores.',
      quick: [
        'Toca **Tirar** para lanzar los dados de la bandeja. El total aparece cuando se detienen.',
        'Usa **+** y **−** junto a cada dado para cambiar la cantidad. Por ejemplo, `2d6` significa dos dados de seis caras.',
        'Toca un dado en el fieltro o su resultado arriba para conservarlo. En la siguiente tirada solo se mueven los dados que quedan debajo de la línea.',
        'Usa **Vaso** para tirar en secreto o **Preajustes** para usar una fórmula.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Tu primera tirada',
          blocks: [
            {kind: 'text', text: 'La primera vez verás dos dados de seis caras. Las caras que ves antes de tirar son una vista previa. Pulsa **Tirar**, toca el fieltro o arrastra y suelta con un gesto rápido. Haz una pausa antes de soltar para que caigan suavemente.'},
            {kind: 'text', text: 'El contador junto a **Limpiar** muestra cuántos dados tienes y cuántos caben. **Limpiar** vacía tu mano. En **Estilo** puedes cambiar la bandeja, los dados, el vaso y las marcas del d6.'},
          ],
        },
        {
          id: 'modes',
          title: 'Conservar un dado y volver a tirar',
          blocks: [
            {kind: 'text', text: 'Si sacas un 6 y un 2, toca el 6 para dejarlo encima de la línea. **Repetir 1** vuelve a lanzar solo el otro dado. El total incluye los dos. Vuelve a tocar el 6 para soltarlo o pulsa **Soltar** para liberar todos los dados.'},
            {kind: 'text', text: 'Si los resultados ocupan varias páginas, usa la flecha a su lado para ver los siguientes. El **Historial** muestra las tiradas anteriores.'},
          ],
        },
        {
          id: 'shaker',
          title: 'Tirar bajo un vaso',
          blocks: [
            {kind: 'text', text: 'Cambia a **Vaso** y arrástralo o toca **Agitar**. Elige **Volcar** para tirar a la vista de todos o **Tirar oculto** para cubrir una nueva tirada.'},
            {kind: 'text', text: 'Mantén pulsado el botón de espiar para mirar tus dados en privado. Al soltar, vuelven a ocultarse. **Revelar** los muestra a toda la mesa. En una sala con vasos individuales, el anfitrión puede usar **Revelar todo**.'},
          ],
        },
        {
          id: 'formulas',
          title: 'Preajustes y fórmulas',
          blocks: [
            {kind: 'text', text: 'Abre **Preajustes** y elige una tirada o escribe una fórmula. Con `2d20kh1+5` tiras dos d20, conservas el mayor y sumas 5. Con `4d6dl1` descartas el menor de cuatro d6. Los resultados tachados no cuentan. **Tirar de nuevo** repite la fórmula. Al cambiar los dados vuelves a las tiradas manuales.'},
            {kind: 'text', text: 'Usa `d%` para sacar un número del 1 al 100. Con dados separados, el d100 indica las decenas y el d10 las unidades. `00` y `0` juntos suman 100. En un d10 sin pareja, el `0` vale 10. En la moneda, el sol vale 2 y la luna vale 1.'},
            {kind: 'text', text: 'En **Deathroll** cada tirada fija el límite de la siguiente. La cadena termina al sacar un 1.'},
          ],
        },
        {
          id: 'rooms',
          title: 'Jugar en grupo',
          blocks: [
            {kind: 'text', text: 'En **Bandeja compartida** se puede tirar libremente, por turnos o solo si eres el anfitrión. En **Vasos de mesa** cada jugador tiene su propio vaso. Elige un jugador para ver sus resultados públicos y vuelve a tu asiento para ver los tuyos. Los espectadores pueden mirar. **Limpiar** solo vacía tu mano. El anfitrión puede abrir el **Historial** y confirmar **Limpiar todas las bandejas** para quitar los dados de todos.'},
          ],
        },
        {
          id: 'challenge',
          title: 'Llegar a 21',
          blocks: [
            {kind: 'text', text: 'En la partida cronometrada de 2 a 8 jugadores, toca un dado para lanzarlo al instante. Debajo verás cuánto puedes sumar. Acércate todo lo que puedas a 21 en 90 segundos. Guarda tus puntos para plantarte. Si te pasas de 21, te quedas con cero.'},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'text', text: 'Usa las flechas o la cruceta para moverte. Pulsa **Intro**, **Espacio** o **A** para activar el control seleccionado. Mantén pulsado para mirar bajo el vaso. Cierra un panel con **Esc** o **B**.'},
            {kind: 'text', text: 'En la bandeja, las teclas del **1** al **9** conservan o sueltan cada dado. **C** cambia entre bandeja y vaso. Mantén **P** para mirar y pulsa **L** para revelar. **R** vacía tu mano.'},
          ],
        },
      ],
    },
    'poker': {
      title: 'Póker',
      summary: 'Cinco variantes clásicas — Texas Hold’em, Baraja Corta, Omaha, 5 cartas (Draw) y Seven Card Stud — para 2 a 6 jugadores en una mesa.',
      quick: [
        'Todos empiezan con **2,000 fichas de mesa**. Son solo para esa partida: nunca son dinero ni pasan entre partidas.',
        'Elige entre cinco variantes: **Texas Hold’em**, **Baraja Corta** (6–A), **Omaha** (usa exactamente dos de tus cuatro cartas privadas), **5 cartas (Draw)** o **Seven Card Stud**.',
        'Juega **Sin límite**, **Límite de bote** o **Límite fijo**, en formato **Eliminación** (ciegas crecientes) o **Número de manos** (10, 20 o 30 manos).',
        'En tu turno, **Retírate**, **Pasa / Iguala** o **Apuesta / Sube** con accesos del bote (`Mín`, `½ bote`, `¾ bote`, `Bote`, `All-in`) o el deslizador. Los botes secundarios se reparten solos.',
        'Si la sala lo permite, la **Ayuda de mano** muestra tu jugada actual y outs bajo tus cartas (puedes ocultarla cuando quieras).',
        '¿Ganaste porque todos se retiraron? Toca tus cartas durante la pausa para enseñar una o ambas a la mesa.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una mesa',
          blocks: [
            {kind: 'text', text: 'El póker sienta de **2 a 6 jugadores** en una sala (personas o NotSoBots). Todos empiezan con **2,000 fichas de mesa**. Las fichas nunca salen de la partida ni tocan tus puntos.'},
            {kind: 'steps', items: [
              'Abre una sala de Póker en notsogames.com o en Discord con `/games play`, o elige **Jugar solo** contra 1–5 NotSoBots en tu navegador.',
              'En la sala de espera, el anfitrión elige **Variante**, **Apuestas**, **Formato**, **Ayuda de mano**, **Showdown** y **Reloj de turno**.',
              'Sienta al menos 2 jugadores (o añade NotSoBots en los asientos libres) y pulsa **Empezar**.',
            ]},
          ],
        },
        {
          id: 'hands',
          title: 'Jerarquía de manos',
          blocks: [
            {kind: 'text', text: 'Las manos de cinco cartas de mayor a menor:'},
            {kind: 'facts', items: [
              {label: 'Escalera real', value: 'A-K-Q-J-10 del mismo palo.'},
              {label: 'Escalera de color', value: 'Cinco cartas seguidas del mismo palo.'},
              {label: 'Póker', value: 'Cuatro cartas del mismo valor y una acompañante.'},
              {label: 'Full', value: 'Un trío más un par.'},
              {label: 'Color', value: 'Cinco cartas cualesquiera del mismo palo.'},
              {label: 'Escalera', value: 'Cinco cartas seguidas de palos mezclados (A-2-3-4-5 es la más baja).'},
              {label: 'Trío', value: 'Tres cartas del mismo valor.'},
              {label: 'Doble par', value: 'Dos pares distintos y una acompañante.'},
              {label: 'Par', value: 'Dos cartas del mismo valor.'},
              {label: 'Carta alta', value: 'La carta más alta si no hay otra jugada.'},
            ]},
            {kind: 'tip', text: 'En **Baraja Corta** (36 cartas, 6–A), el **Color gana al Full**, el Trío gana a la Escalera y **A-6-7-8-9** cuenta como la escalera más baja.'},
          ],
        },
        {
          id: 'variants',
          title: 'Las cinco variantes',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Texas Hold’em', value: 'Dos cartas privadas y cinco comunitarias (Flop 3, Turn 1, River 1). Forma la mejor mano de cinco cartas con cualquier combinación.'},
              {label: 'Baraja Corta (6+)', value: 'Se juega con 36 cartas (sin 2, 3, 4 ni 5). Todos ponen ante y el repartidor pone la ciega. El Color vence al Full.'},
              {label: 'Omaha', value: 'Cuatro cartas privadas y cinco comunitarias. Debes usar exactamente **dos** cartas privadas y **tres** de la mesa.'},
              {label: '5 cartas (Draw)', value: 'Sin cartas comunitarias. Recibes cinco cartas ocultas, apuestas y puedes cambiar de 0 a 5 cartas antes de la ronda final.'},
              {label: 'Seven Card Stud', value: 'Sin cartas comunitarias. Todos ponen ante; se reparten siete cartas (tres boca abajo y cuatro boca arriba) entre la 3.ª y 7.ª calle. La carta descubierta más baja pone el bring-in.'},
            ]},
          ],
        },
        {
          id: 'betting',
          title: 'Apuestas, ciegas y botes secundarios',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Sin límite', value: 'Apuesta o sube cualquier cantidad legal hasta todas tus fichas (all-in).'},
              {label: 'Límite de bote', value: 'La apuesta o subida máxima es el tamaño actual del bote. Por defecto en Omaha.'},
              {label: 'Límite fijo', value: 'Incrementos fijos de apuesta pequeña al inicio y grande (2×) al final, con tope de cuatro apuestas por calle. Por defecto en Seven Card Stud.'},
            ]},
            {kind: 'list', items: [
              '**Eliminación:** las ciegas y antes suben cada 1 o 2 vueltas hasta que un jugador gana todas las fichas.',
              '**Número de manos:** 10, 20 o 30 manos con ciegas fijas; gana quien acabe con más fichas.',
              '**Botes secundarios:** cuando alguien va all-in con menos fichas, la mesa separa automáticamente el bote principal y los secundarios.',
              '**Reparto all-in:** si se cierran las apuestas con jugadores all-in, las cartas se voltean y el resto de la mesa sale carta por carta.',
            ]},
          ],
        },
        {
          id: 'helper',
          title: 'Ayuda de mano y Mostrar carta',
          blocks: [
            {kind: 'text', text: 'La **Ayuda de mano** aparece discretamente bajo tus cartas indicando tu jugada actual, tus outs y, en Omaha, las dos cartas privadas en uso. El anfitrión puede desactivarla para toda la mesa y cada jugador puede ocultarla con el botón **Ayuda**.'},
            {kind: 'text', text: '**Mostrar carta:** si ganas porque todos se retiran, puedes tocar cualquier carta durante la pausa para enseñarla o pulsar **Mostrar cartas**.'},
          ],
        },
        {
          id: 'controls',
          title: 'Controles',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Táctil / ratón', value: 'Toca **Retirarse**, **Pasar / Igualar** o **Apostar / Subir**. Los atajos del bote, el deslizador y el campo numérico se abren dentro de la barra reservada sin mover la mesa. En Draw, toca cartas para cambiarlas.'},
              {label: 'Teclado', value: '`F` Retirarse, `C` Pasar/Igualar, `R` Apostar/Subir. En el panel de subida: `1`–`5` atajos, `Izquierda`/`Derecha` en pasos de 1 CG (`Shift` 5 CG), `Enter` confirmar, `Esc` cancelar. En Draw: flechas, `Espacio` marcar, `Enter` cambiar.'},
              {label: 'Mando', value: 'Cruceta o stick entre botones, atajos y cartas; `A` confirma; `B` cancela.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jugar solo',
          blocks: [
            {kind: 'text', text: '**Jugar solo** abre una mesa de 2 a 6 asientos en tu navegador contra 1–5 NotSoBots (**Fácil**, **Normal** o **Difícil**), sin reloj ni puntos de juego. Las partidas sin terminar se guardan en tu dispositivo para continuar luego.'},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes de la sala',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Variante', value: 'Texas Hold’em (por defecto), Baraja Corta, Omaha, 5 cartas (Draw), Seven Card Stud.'},
              {label: 'Apuestas', value: 'Sin límite, Límite de bote o Límite fijo.'},
              {label: 'Formato', value: 'Eliminación (subida cada 1 o 2 vueltas) o Número de manos (10, 20 o 30).'},
              {label: 'Ayuda de mano', value: 'Permitida (por defecto) o Desactivada.'},
              {label: 'Showdown', value: 'Mostrar todo (por defecto) u Ocultar perdedoras.'},
              {label: 'Reloj de turno', value: '15 s, 30 s (por defecto), 60 s o Sin reloj (las salas globales siempre usan reloj).'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos de juego',
          blocks: [
            {kind: 'list', items: [
              'Una sala sienta de **2 a 6 jugadores**; los demás miran sin ver cartas ocultas.',
              'El anfitrión puede llenar puestos libres con NotSoBots (Fácil o Normal). Las partidas con una sola persona no suman puntos.',
              'Los [puntos de juego](guide:game-points) dependen de tu posición final (hasta **12** por el 1.º, **3** por el último).',
            ]},
          ],
        },
      ],
    },
    'blackjack': {
      title: 'Blackjack',
      summary: 'Seis mesas estilo Las Vegas — Classic Vegas 21, Free House 21, Twin Swap 21, No-Tens 21, Face-Up 21 y Raise-Up 21 — con apuestas paralelas para 1–6 asientos.',
      quick: [
        'Todos empiezan con **1.000 fichas de mesa** (mín. **10**, máx. **500**, pasos de **10**). Las fichas solo valen durante esa partida.',
        'Elige entre **seis modos de casino**: Classic Vegas 21, Free House 21 (dobles/divisiones gratis y 22 empate), Twin Swap 21, No-Tens 21 (baraja de 48 cartas), Face-Up 21 y Raise-Up 21.',
        'Abre **Paralelas** al apostar para añadir **Pares Perfectos**, **21+3**, **Royal 20**, **Quiebra de Banca** o el bono especial de la mesa.',
        'Usa **Pedir**, **Plantarse**, **Doblar**, **Dividir** o **Rendirse / Rescate** según las reglas; activa el botón **Asistente** para ver la jugada recomendada.',
        'Juega solo contra la casa (**Zapato infinito** de 1–3 casillas con conteo Hi-Lo) o en mesas de **Carrera de fichas**, **Torneo Knockout** o **Banca rotativa**.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una mesa',
          blocks: [
            {kind: 'text', text: 'Blackjack sienta de **1 a 6 jugadores** por sala (o juega offline en **Jugar solo**). Todos comienzan con **1.000 fichas** y apuestan entre **10 y 500** por mano.'},
            {kind: 'steps', items: [
              'Abre una sala o elige **Jugar solo** contra la casa (1–3 casillas) o 1–5 NotSoBots.',
              'Selecciona uno de los **seis tipos de juego**, el **formato**, los mazos (`1`, `2` o `6`), regla `S17` o `H17` y **Apuestas paralelas**.',
              'Coloca tu apuesta principal (y paralelas opcionales) y pulsa **Repartir**.',
            ]},
          ],
        },
        {
          id: 'variants',
          title: 'Seis tipos de juego de Las Vegas',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Classic Vegas 21', value: 'Blackjack 3:2, dobla con cualquier mano de 2 cartas, dobla tras dividir, divide hasta 4 manos, seguro 2:1 y rendición tardía.'},
              {label: 'Free House 21', value: 'Doble gratis en 9/10/11 duro y división gratis en cualquier par salvo dieces (marcados con ficha dorada `FREE`). Si la banca se pasa con **22**, todas las manos vivas empatan.'},
              {label: 'Twin Swap 21', value: 'Cada jugador lleva **dos manos iguales** y puede intercambiar una vez las cartas superiores tras el reparto. Blackjack 1:1; 22 de la banca empata.'},
              {label: 'No-Tens 21', value: 'Mazos de 48 cartas sin dieces (se mantienen J/Q/K). El 21 del jugador **siempre gana** al 21 de la banca, permite doblar con cualquier cantidad de cartas, **Rescate doble**, redividir Ases y bonos por 21 de **5/6/7 cartas**, **6-7-8** y **7-7-7**.'},
              {label: 'Face-Up 21', value: 'Ambas cartas de la banca salen **boca arriba**. Blackjack 1:1, la banca gana empates sin blackjack y se permite dividir una vez.'},
              {label: 'Raise-Up 21', value: 'Mazos de 48 cartas. Primero ves la carta visible de la banca para decidir si **subes** hasta un 100 % extra antes de repartir tus cartas, con **seguro 5:2** y rendición en cualquier turno.'},
            ]},
          ],
        },
        {
          id: 'formats',
          title: 'Tres formatos multijugador',
          blocks: [
            {kind: 'list', items: [
              '**Carrera de fichas:** serie fija (`10`, `15` o `20` manos) contra la casa. Gana la pila más alta.',
              '**Torneo Knockout:** requiere 2–6 asientos. Cada 4 manos elimina la pila más baja, con apuestas por turno desde el botón y 1 **Apuesta secreta** por partida.',
              '**Banca rotativa:** requiere 2–6 asientos. Los jugadores rotan como **Banca/Crupiér** cada mano con pagos limitados a la pila del banquero.',
            ]},
          ],
        },
        {
          id: 'side-bets',
          title: 'Apuestas paralelas',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Pares Perfectos', value: 'Evalúa tus dos primeras cartas: Par mixto **5:1**, Par del mismo color **10:1**, Par perfecto **25:1**.'},
              {label: '21 + 3', value: 'Tus dos cartas iniciales más la descubierta de la banca: Color **5:1**, Escalera **10:1**, Trío **30:1**, Escalera de color **40:1**, Trío del mismo palo **100:1**.'},
              {label: 'Royal 20', value: 'Paga por sumar 20 de inicio desde **4:1** hasta **200:1** (Doble Q♥) y **1000:1** si la banca saca Blackjack.'},
              {label: 'Banca se pasa', value: 'Paga según cuántas cartas necesite la banca para pasarse: desde **2:1** (3 cartas) hasta **250:1** (8+ cartas).'},
              {label: 'Bono de variante', value: '**Free House 21** cuenta fichas `FREE` ganadas; **Twin Swap 21** premia parejas/tríos/póker entre tus 4 cartas iniciales; **No-Tens / Raise-Up 21** paga Match the Dealer (4:1 distinto palo / 9:1 mismo palo).'},
            ]},
          ],
        },
        {
          id: 'controls',
          title: 'Controles',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Ratón / táctil', value: 'Toca fichas (`+10`, `+50`, `+100`, `+500`), abre **Paralelas** o pulsa **Repartir**. En tu turno pulsa **Pedir**, **Plantarse**, **Doblar**, **Dividir** o **Rendirse / Rescatar**.'},
              {label: 'Teclado', value: 'En apuestas: `Enter` reparte, `R` repite apuesta, `C` vuelve al mínimo. Jugando: `H` Pedir, `S` Plantarse, `D` Doblar, `P` Dividir, `U` Rendirse / Rescatar.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jugar solo',
          blocks: [
            {kind: 'text', text: '**Jugar solo** incluye **Zapato infinito** contra la casa (1–3 casillas, recarga gratis si bajas de 10 fichas y contador **Hi-Lo** opcional) además de partidas completas de **Carrera de fichas**, **Torneo Knockout** y **Banca rotativa** frente a 1–5 NotSoBots.'},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes de la sala',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Tipo de juego', value: 'Classic Vegas 21, Free House 21, Twin Swap 21, No-Tens 21, Face-Up 21 y Raise-Up 21.'},
              {label: 'Formato', value: 'Carrera de fichas (`10`/`15`/`20` manos), Torneo Knockout o Banca rotativa.'},
              {label: 'Barajas y S17/H17', value: '`1`, `2` o `6` mazos en Classic y regla de la banca en 17 blando.'},
              {label: 'Paralelas y Asistente', value: 'Activa o desactiva apuestas paralelas y el asistente de estrategia.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos de juego',
          blocks: [
            {kind: 'list', items: [
              'Las salas aceptan de **1 a 6 jugadores** en Carrera de fichas, o **2 a 6** en Knockout y Banca rotativa.',
              'Solo las mesas con **2–6 jugadores humanos** otorgan [puntos de juego](guide:game-points) según la clasificación final (hasta **12** para el 1.º y **3** para el último).',
            ]},
          ],
        },
      ],
    },
    'archery': {
      title: 'Tiro con arco',
      summary: 'Duelos simultáneos en galería 3D con escalera de 18 m a 50 m, viento compartido, balanceo en ocho y desempate al centro.',
      quick: [
        'Ambos arqueros disparan las **3 flechas** de cada tanda a la vez: sin esperas entre turnos. Las flechas del rival se clavan en vivo en tu diana.',
        '**Mantén pulsado** para tensar, **arrastra** para apuntar compensando el balanceo en ocho y **suelta** para disparar (suelta fuera de la diana o pulsa `Esc` para cancelar).',
        'Mantén **1,2 s** para alcanzar tensión completa; pasado **4,5 s** la fatiga aumenta el temblor. Soltar antes resta fuerza y hace caer la flecha.',
        'Observa el **indicador de viento** y la veleta en la diana: cada tanda comparte viento base más pequeñas ráfagas por flecha.',
        'Por defecto se juega la **Escalera de distancia** (`18 → 30 → 50 m` en 3 tandas, `18 → 25 → 30 → 40 → 50 m` en 5 tandas).',
        'Si hay empate tras la última tanda se pasa a un **Desempate** de 1 flecha al centro más cercano (hasta 5 rondas).',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar un duelo',
          blocks: [
            {kind: 'text', text: 'Tiro con arco es un **duelo simultáneo para 2 arqueros**. Ambos tiran las mismas 3 flechas por tanda bajo exactamente el mismo viento.'},
            {kind: 'steps', items: [
              'Abre una sala de Tiro con arco en notsogames.com o en Discord con `/games play`, o elige **Jugar solo** contra NotSoBot (**Fácil**, **Normal** o **Difícil**) en tu navegador.',
              'En la sala de espera, elige **Duración** (`3` o `5` tandas), **Distancia** (`Escalera`, `18 m`, `30 m` o `50 m`) y **Reloj de tanda**.',
              'Sienta a otro jugador o a NotSoBot y pulsa **Empezar**.',
            ]},
          ],
        },
        {
          id: 'shooting',
          title: 'Tensar, balanceo y suelta',
          blocks: [
            {kind: 'list', items: [
              '**Curva de tensión:** mantener entre `0` y `1,2 s` sube la potencia del `60 %` al `100 %`. Soltar antes hace caer la flecha por debajo del centro.',
              '**Ventana estable (`1,2–4,5 s`):** tensión máxima con suave balanceo en figura de ocho.',
              '**Fatiga (`4,5 s+`):** el temblor crece rápido hasta la suelta forzosa a los `8 s`.',
              '**Corte de línea:** si el grosor de la flecha (`4,5 mm`) toca la línea interior, cuenta el anillo **superior**.',
            ]},
          ],
        },
        {
          id: 'wind',
          title: 'Leer el viento y la distancia',
          blocks: [
            {kind: 'text', text: 'La mira viene calibrada para tensión completa en cada distancia, pero el **viento lateral** desvía la flecha en proporción al tiempo de vuelo — leve a `18 m`, decisivo a `50 m`.'},
            {kind: 'tip', text: 'Ambos jugadores sufren el **mismo viento base** y las mismas ráfagas por flecha (1, 2 y 3). Mira la veleta sobre la diana antes de tensar.'},
          ],
        },
        {
          id: 'scoring',
          title: 'Anillos de la diana y X',
          blocks: [
            {kind: 'facts', items: [
              {label: 'X / 10 (oro interior)', value: '10 puntos (`X` marca impactos en la mitad interior del 10).'},
              {label: '9 (oro exterior)', value: '9 puntos.'},
              {label: '8 / 7 (carmesí)', value: '8 y 7 puntos.'},
              {label: '6 / 5 (azul)', value: '6 y 5 puntos.'},
              {label: '4 / 3 (oscuro)', value: '4 y 3 puntos.'},
              {label: '2 / 1 (crema)', value: '2 y 1 puntos; fuera del papel puntúa 0.'},
            ]},
          ],
        },
        {
          id: 'shootoff',
          title: 'Desempates al centro',
          blocks: [
            {kind: 'text', text: 'Si el marcador termina empatado tras las tandas reglamentarias, ambos tiran **1 flecha a la vez** a `50 m` (o a la distancia fija elegida). Gana la flecha más cercana al centro físico (hasta 5 rondas en caso de empate exacto).'},
          ],
        },
        {
          id: 'controls',
          title: 'Controles',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Ratón / táctil', value: 'Mantén pulsado para tensar, arrastra para apuntar y suelta en la diana para disparar. Suelta fuera de la diana para cancelar.'},
              {label: 'Teclado', value: 'Mantén `Espacio` para tensar, `Flechas` o `WASD` para apuntar (`Shift` ajuste fino), suelta `Espacio` para tirar o pulsa `Esc` para cancelar.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jugar solo',
          blocks: [
            {kind: 'text', text: '**Jugar solo** enfrenta tu puntería contra NotSoBot (**Fácil**, **Normal** o **Difícil**) en tu navegador, sin reloj ni puntos de juego. Tus victorias se guardan por distancia y nivel.'},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes de la sala',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Duración', value: '3 tandas (por defecto, 9 flechas) o 5 tandas (15 flechas).'},
              {label: 'Distancia', value: 'Escalera (`18→30→50 m` o `18→25→30→40→50 m`), o fija (`18 m`, `30 m`, `50 m`).'},
              {label: 'Reloj de tanda', value: 'Sin reloj, `30 s`, `45 s` (por defecto) o `60 s` (las salas globales sustituyen Sin reloj por `45 s`).'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos de juego',
          blocks: [
            {kind: 'list', items: [
              'Una sala admite **2 jugadores**; los demás ven el duelo en vivo.',
              'Las partidas contra NotSoBot o con menos de **6 flechas** no otorgan puntos.',
              'Los duelos entre dos personas dan **12** puntos al ganador, **6** en empate y **3** al perdedor en [puntos de juego](guide:game-points).',
            ]},
          ],
        },
      ],
    },
    'backwater': {
      title: 'Backwater',
      summary: 'Prospera en un valle pantanoso intercambiando recursos en una ventana común, alzando palafitos y refugios y conteniendo la crecida.',
      quick: [
        'Coloca **2 palafitos** y **2 pasarelas** en los cruces iniciales para recoger tus primeros bienes (**Junco**, **Turba**, **Pez** y **Sal**).',
        'Cada ronda se tiran **2d6**: las parcelas con el número producen bienes; una suma **mayor que 9** desata un **Chubasco** y reduce las manos grandes a la mitad.',
        'Todos comercian a la vez en la **Ventana de trueque** o cambian en el **Muelle** a tasas dinámicas.',
        'El jugador activo construye **Pasarelas**, **Palafitos**, **Refugios** o reclama **Contratos** hacia el objetivo de Prosperidad.',
        'Los **dos ríos** sirven como ruta gratuita de navegación conectada a tu red.',
        'En modo **Aguas altas**, colabora en el **Dique** para frenar la brecha y ganar por contribución tras **18 rondas**.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Despliegue inicial',
          blocks: [
            {kind: 'text', text: 'Cada partida genera un valle de 24 hexágonos con cotas de altura, dos ríos y postes numerados.'},
            {kind: 'steps', items: [
              'En ida y vuelta (`A → B → C → C → B → A`), cada bando coloca un **Palafito** y una **Pasarela** contigua.',
              'Ninguna construcción puede colocarse en una esquina adyacente a otra.',
              'Tu segundo palafito otorga al instante 1 bien por cada parcela vecina.',
            ]},
          ],
        },
        {
          id: 'valley',
          title: 'El valle, los ríos y el chubasco',
          blocks: [
            {kind: 'list', items: [
              '**Cuatro bienes:** Junco, Turba, Pez y Sal. El túmulo central no produce.',
              '**Ríos navegables:** cualquier tramo de río tocado por tu red cuenta como conexión gratuita.',
              '**Chubasco (`> 9`):** no hay producción y quien supere `9` cartas descarta `floor(max / 2)`.',
            ]},
          ],
        },
        {
          id: 'window',
          title: 'Ventana de trueque y Muelle',
          blocks: [
            {kind: 'text', text: 'Tras la tirada, todos negocian en vivo a la vez hasta que pulsan **Listo** o expira el reloj.'},
            {kind: 'list', items: [
              '**Ofertas:** publica hasta `3` ofertas abiertas; los rivales pueden **Aceptar**, **Contraofertar** o marcar **Interés**.',
              '**Muelle dinámico:** intercambia a `3:1`, `4:1` o `5:1` según la oferta y demanda.',
            ]},
          ],
        },
        {
          id: 'building',
          title: 'Construcciones y Contratos',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Pasarela (`1 Junco · 1 Turba`)', value: 'Amplía tu red por cualquier borde terrestre.'},
              {label: 'Palafito (`1 Junco · 1 Turba · 1 Pez`)', value: 'Vale **1 punto** y recoge 1 bien por tirada.'},
              {label: 'Refugio (`2 Turba · 2 Sal`)', value: 'Mejora un palafito a **2 puntos** y produce doble.'},
              {label: 'Contratos (`3 visibles`)', value: 'Envíos y objetivos compartidos de **1–3 puntos**.'},
            ]},
          ],
        },
        {
          id: 'high-water',
          title: 'Modo Aguas altas',
          blocks: [
            {kind: 'text', text: 'El nivel sube `+2` cada ronda (y `+2` extra en chubascos) hasta **24 de brecha**, inundando cotas bajas (`H1–H3`) salvo que se **Drague** (`1 Turba · 1 Junco`).'},
            {kind: 'tip', text: 'Aporta bienes al **Dique** para bajar `-1` el nivel y liderar la victoria si resistís las `18` rondas.'},
          ],
        },
        {
          id: 'crews',
          title: 'Equipos 2v2 y juego solo',
          blocks: [
            {kind: 'list', items: [
              'Activa **Equipos** para emparejar 2 jugadores por bando con propuestas de **4 segundos** y señales privadas en el mapa.',
              'También puedes pulsar **Jugar solo** en el navegador contra 1–3 NotSoBots.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes de la sala',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Modo y meta', value: '**Prosperidad** (`8`, `10` o `12` VP) o **Aguas altas** (18 rondas).'},
              {label: 'Relojes', value: 'Trueque (`20/30/45 s`) y turno (`15/20/30 s`).'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos',
          blocks: [
            {kind: 'list', items: [
              'Admite **2–4 bandos** (hasta **8 personas** en Equipos).',
              'Las partidas sin bots otorgan [puntos de juego](guide:game-points) según tu puesto.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'Las flechas recorren los sitios resaltados y **Enter** o **Espacio** elige uno. **Escape** cancela una construcción o suelta la herramienta. **R** es **Listo** y **E** es **Fin de turno**.'},
              {label: 'Mando', value: '**Start** es **Rendirse**, que antes pregunta. Por ahora no hay nada más en el mando.'},
            ]},
          ],
        },
      ],
    },
    'hold-the-line': {
      title: 'Hold the Line',
      summary: 'Dibuja una línea para proteger a Pip, la rana, de abejas, bombas, rocas, carámbanos, rayos de sol y lava hasta que se acabe el tiempo.',
      quick: [
        'Dibuja una línea en el tablero y pulsa **Empezar**. Pip tiene que aguantar hasta que se acabe el tiempo.',
        'Tu línea gasta la tinta marcada con tiza arriba de la pizarra, y la estrella a mitad de camino es la mitad. **Deshacer** quita la línea y te devuelve su tinta para dibujar otra; después de Empezar es **Reiniciar**.',
        'Al empezar, tu línea cae. Una línea en un perno se balancea en él, y una con un perno en cada punta no se mueve.',
        'Pip tiene 3 corazones. Una picadura de abeja o un instante en un rayo de sol le quita 1, y una bomba 2, salvo que haya algo sólido en medio.',
        'Los pinchos, las minas, los carámbanos, la lava, una roca rodando o caerse del tablero acaban con el intento al momento.',
        'Estrellas: una por aguantar, otra por no perder corazones y otra por usar la mitad de la tinta o menos.',
        'Consigue una estrella en un nivel para abrir el siguiente. Hay 64, en cinco pizarras.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar un nivel',
          blocks: [
            {kind: 'text', text: 'Hold the Line es un rompecabezas para jugar a solas. No hay salas y no suma a tus [puntos de juego](guide:game-points).'},
            {kind: 'list', items: [
              '**En notsogames.com:** abre **Hold the Line** en Juegos, o ve a `notsogames.com/games/hold-the-line`.',
              '**En la Actividad:** usa `/games play` (o pulsa **Trastear** en NotSoBot en el lanzador de apps de Discord y elige **Juegos**) y elige **Hold the Line** en la pestaña Juegos.',
            ]},
            {kind: 'text', text: 'Elige un nivel. Hay 64, todos hechos a mano. Cada uno se abre cuando tienes una estrella en el anterior. Cuando un nivel trae algo nuevo, un consejo sobre el tablero te cuenta qué hace.'},
          ],
        },
        {
          id: 'slates',
          title: 'Pizarras',
          blocks: [
            {kind: 'text', text: 'Los niveles vienen en cinco pizarras, y cada una trae algo nuevo. Una pizarra se abre cuando llegas a su primer nivel, es decir, cuando consigues una estrella en el último nivel de la anterior.'},
            {kind: 'facts', items: [
              {label: 'Primer trazo', value: 'Niveles 1 a 12: abejas, bombas, rocas, pernos, lava, minas y cajas.'},
              {label: 'Ráfagas', value: 'Niveles 13 a 25: ventiladores.'},
              {label: 'Ola de frío', value: 'Niveles 26 a 38: carámbanos y hielo.'},
              {label: 'Rayo de sol', value: 'Niveles 39 a 51: lupas y sus rayos que queman.'},
              {label: 'El suelo cede', value: 'Niveles 52 a 64: suelo agrietado y, al final, todo a la vez.'},
            ]},
          ],
        },
        {
          id: 'drawing',
          title: 'Dibujar tu línea',
          blocks: [
            {kind: 'list', items: [
              'Pulsa en el tablero y arrastra para dibujar una línea, con el ratón, el dedo o un lápiz. Suelta para terminarla.',
              'Tienes una línea por intento, mientras te quede tinta. La marca de tiza arriba de la pizarra muestra cuánta queda, y la estrella a mitad de camino es la mitad.',
              'Una línea no atraviesa el suelo ni a Pip. Se para contra lo que le corte el paso, y si pulsas sobre algo sólido, empieza donde arrastras fuera de ello.',
              'Puedes dibujar sobre la lava, pero una línea que la toca se quema en cuanto pulsas Empezar.',
              '**Deshacer** quita la línea y te devuelve su tinta para dibujar otra. Al pulsar Empezar, el mismo botón pasa a ser **Reiniciar**, que empieza el nivel de nuevo.',
            ]},
            {kind: 'tip', text: 'Con teclado, **Espacio** o **Intro** es Empezar, **Z** es Deshacer y **R** es Reiniciar.'},
          ],
        },
        {
          id: 'go',
          title: 'Pulsar Empezar',
          blocks: [
            {kind: 'text', text: 'Mientras dibujas, nada se mueve. **Empezar** pone en marcha el reloj de la esquina superior derecha y todo cobra vida:'},
            {kind: 'list', items: [
              'Tu línea se vuelve sólida y cae, salvo que la sujete un perno.',
              'Las abejas salen de su colmena y van directas a por Pip.',
              'Cada bomba hace la cuenta atrás del número que lleva y luego explota.',
              'Las rocas ruedan, algunas caen desde arriba al rato, y las cajas y las minas sueltas se vienen abajo.',
              'Los ventiladores soplan, los carámbanos caen, los rayos de sol se encienden y el suelo agrietado cede, algunos solo al rato.',
            ]},
            {kind: 'text', text: 'Pip lo logra si le queda algún corazón cuando el reloj llega a cero. Después de Empezar, tu línea ya no cambia: para rehacerla, pulsa **Reiniciar**, o **Reintentar** cuando acabe el intento.'},
          ],
        },
        {
          id: 'bolts',
          title: 'Pernos',
          blocks: [
            {kind: 'text', text: 'Algunos niveles tienen pernos, pequeños tornillos clavados en el tablero.'},
            {kind: 'list', items: [
              'Empieza o termina una línea cerca de un perno y se engancha a él.',
              'Una línea en un perno gira alrededor de él, pero no cae.',
              'Una línea con un perno en cada punta queda sujeta por los dos y no se mueve: un puente o una pared fija.',
            ]},
          ],
        },
        {
          id: 'hearts',
          title: 'Corazones',
          blocks: [
            {kind: 'text', text: 'Pip empieza cada intento con 3 corazones, en la esquina superior izquierda. Si los pierde todos, se acaba el intento.'},
            {kind: 'facts', items: [
              {label: 'Picadura de abeja', value: '1 corazón. Después de un golpe, Pip parpadea un momento y mientras tanto no le pueden volver a picar.'},
              {label: 'Explosión de bomba', value: '2 corazones, salvo que haya algo sólido entre la bomba y Pip, como una línea. El círculo discontinuo alrededor de una bomba muestra su alcance.'},
              {label: 'Rayo de sol', value: '1 corazón por cada instante que Pip pasa en el rayo de una lupa. Como con una picadura, Pip parpadea después de cada uno.'},
              {label: 'Un golpe fuerte', value: '1 corazón, cuando una caja, una bomba, un trozo de suelo o tu línea cae rápido sobre Pip.'},
            ]},
            {kind: 'text', text: 'Una explosión también aparta todo lo que tiene cerca, Pip incluido, aunque menos si está detrás de una línea.'},
          ],
        },
        {
          id: 'dangers',
          title: 'Qué acaba con un intento',
          blocks: [
            {kind: 'text', text: 'Esto acaba con el intento al momento, da igual cuántos corazones le queden a Pip:'},
            {kind: 'list', items: [
              'Tocar pinchos o una mina con pinchos (pinchan por todos lados).',
              'Caer en la lava.',
              'Un carámbano, cayendo o todavía colgado.',
              'Una roca rodando. Una que ya se paró junto a Pip no hace daño.',
              'Caerse por abajo del tablero.',
            ]},
            {kind: 'tip', text: 'La lava también ayuda: las abejas que entran en ella desaparecen, las rocas, las cajas y las minas se hunden, los carámbanos se derriten, y una bomba que cae dentro explota ahí mismo.'},
          ],
        },
        {
          id: 'hazards',
          title: 'Viento, hielo, rayos de sol y suelo agrietado',
          blocks: [
            {kind: 'text', text: 'Las pizarras siguientes los van trayendo, uno a uno:'},
            {kind: 'list', items: [
              'Los **ventiladores** empujan todo lo que está en su corriente de aire: Pip, las abejas, las rocas y también tu línea. El viento no atraviesa una línea, así que lo que queda detrás está a resguardo. Algunos ventiladores solo soplan un rato.',
              'Los **carámbanos** cuelgan quietos hasta un poco después de Empezar, y luego caen. Si uno toca a Pip, se acaba el intento, pero una línea debajo lo detiene y se hace añicos. Mientras cuelgan son sólidos, así que las líneas se paran contra ellos.',
              'El **hielo** es suelo sin agarre. Tu línea y Pip se deslizan sobre él.',
              'Las **lupas** lanzan un rayo que quema, marcado con tiza mientras dibujas. Cada instante que Pip pasa en él le quita un corazón, las abejas que entran se queman, las bombas explotan y los carámbanos se derriten. Una línea en el rayo da sombra, pero se calienta y, tras un segundo o dos en total, se quema. Algunos rayos se mueven de lado a lado.',
              'El **suelo agrietado** aguanta mientras dibujas, pero cede un poco después de Empezar y se cae. Tiembla justo antes. Una línea entre dos pernos se queda en su sitio cuando el suelo de debajo se cae.',
            ]},
          ],
        },
        {
          id: 'stars',
          title: 'Estrellas',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Aguantó', value: 'A Pip le queda algún corazón cuando se acaba el tiempo.'},
              {label: 'Sin perder corazones', value: 'Pip termina con los 3 corazones.'},
              {label: 'La mitad de la tinta o menos', value: 'Tu línea usó la mitad de la tinta del nivel o menos: es la estrella a mitad de tu tinta.'},
            ]},
            {kind: 'text', text: 'Se guardan tus mejores estrellas de cada nivel, y la lista de niveles muestra tu total. Con una estrella basta para abrir el siguiente, así que puedes volver a por las demás más tarde.'},
          ],
        },
        {
          id: 'progress',
          title: 'Dónde se guarda tu progreso',
          blocks: [
            {kind: 'list', items: [
              '**Con la sesión iniciada:** tus estrellas se guardan en tu cuenta, así que te siguen a otros dispositivos y entre notsogames.com y la Actividad. En la Actividad siempre tienes la sesión iniciada.',
              '**Sin iniciar sesión:** se guardan en este navegador. Si luego inicias sesión en él, pasan a tu cuenta.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: '**Espacio** o **Enter** es Empezar, **Z** es Deshacer, **R** es Reiniciar y **Escape** vuelve al mapa. En el mapa, las flechas recorren las paradas, **Inicio** y **Fin** saltan a sus extremos, y **Re Pág** y **Av Pág** cambian de pizarra.'},
              {label: 'Mando', value: 'Este juego aún no se juega con mando.'},
            ]},
          ],
        },
      ],
    },

    'loose-ends': {
      title: 'Loose Ends',
      summary: 'Une cada par de botones iguales con hilo y cubre todos los cuadros. Tableros sin fin y un puzle nuevo cada día.',
      quick: [
        'Arrastra desde un botón hasta el otro botón igual (mismo color, misma forma) para coserlos.',
        'Los hilos van arriba, abajo, a la izquierda y a la derecha, cuadro a cuadro, y nunca se cruzan, salvo por un ojal.',
        'Desde 7×7, los ojales dejan que dos hilos se crucen, cada uno en línea recta.',
        'El puzle está resuelto cuando todos los pares están unidos y por cada cuadro pasa un hilo.',
        'Si pasas por encima de un hilo, lo cortas. Si retrocedes antes de soltar, vuelve.',
        'Hay tableros de 5×5 a 9×9, cada uno con niveles sin fin que se vuelven más difíciles, y un Puzle del día de 8×8.',
        'Estrellas: una por resolverlo, otra por no usar pistas y otra por dibujar cada hilo de una vez.',
        '**Deshacer** quita tu último hilo. También se juega con las flechas e **Intro**, o con un mando.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar un puzle',
          blocks: [
            {kind: 'text', text: 'Loose Ends es un puzle para jugar a solas. No hay salas y no suma a tus [puntos de juego](guide:game-points).'},
            {kind: 'list', items: [
              '**En notsogames.com:** abre **Loose Ends** en Juegos, o ve a `notsogames.com/games/loose-ends`.',
              '**En la Actividad:** usa `/games play` (o pulsa **Trastear** en NotSoBot en el lanzador de apps de Discord y elige **Juegos**) y elige **Loose Ends** en la pestaña Juegos.',
            ]},
            {kind: 'text', text: 'Después juega el **Puzle del día**, o elige un tamaño en **Tableros** y pulsa **Jugar** para su siguiente nivel.'},
          ],
        },
        {
          id: 'threads',
          title: 'Coser hilos',
          blocks: [
            {kind: 'list', items: [
              'Pulsa en un botón y arrastra hasta el otro botón del mismo color. El hilo te sigue cuadro a cuadro: arriba, abajo, a la izquierda o a la derecha, nunca en diagonal.',
              'Un hilo no puede pasar por un botón de otro color, y se para al llegar a su pareja.',
              'Arrastra hacia atrás por un hilo para acortarlo.',
              'Pulsa en un hilo para seguir desde ese cuadro. Arrastra desde uno de sus botones para rehacerlo desde ahí, o toca el botón sin más para borrarlo.',
              '**Deshacer** quita tu último hilo (o pista), y los hilos que cortó vuelven con él.',
            ]},
            {kind: 'text', text: 'El puzle se resuelve cuando todos los pares están unidos y por cada cuadro pasa un hilo. Casi todos los tableros tienen más de una solución, y vale cualquiera. El texto sobre el tablero muestra cuántos pares están unidos y cuánto está cubierto.'},
            {kind: 'tip', text: 'Un botón no cubre su propio cuadro hasta que su hilo sale de él.'},
          ],
        },
        {
          id: 'crossing',
          title: 'Cuando los hilos se encuentran',
          blocks: [
            {kind: 'text', text: 'Los hilos nunca se cruzan (salvo por un ojal, más abajo). Pasa uno por encima de otro y el otro se corta justo antes del punto por donde lo cruzaste.'},
            {kind: 'text', text: '¿Cambiaste de idea? Retrocede antes de soltar y el hilo cortado vuelve. Una vez que sueltas, el corte se queda, pero **Deshacer** lo trae de vuelta.'},
            {kind: 'text', text: 'Si un hilo no puede ir a un cuadro, el texto sobre el tablero dice por qué: ese cuadro es el botón de otro hilo, el hilo ya está unido o el hilo intentó girar en un ojal.'},
          ],
        },
        {
          id: 'buttonholes',
          title: 'Ojales',
          blocks: [
            {kind: 'text', text: 'Desde **7×7**, y en el Puzle del día, algunos cuadros son ojales: un ojal ribeteado dentro del cuadro. El primer nivel de 7×7 muestra uno solo.'},
            {kind: 'text', text: 'Pueden pasar dos hilos por un ojal, uno de izquierda a derecha y otro de arriba abajo; el que va de lado queda por encima. Un hilo lo cruza en línea recta: no puede girar, empezar ni terminar en un ojal. Con un hilo que pase, el cuadro ya está cubierto.'},
            {kind: 'tip', text: 'Un hilo que pasa por un ojal solo corta a otro que lo cruce en la misma dirección.'},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'Las flechas mueven el cursor. **Intro** o **Espacio** toma el hilo o el botón que hay debajo, las flechas dibujan e **Intro** lo suelta. **Escape** descarta lo que estás dibujando y devuelve lo que cortó. **Z** es Deshacer.'},
              {label: 'Mando', value: 'La cruceta o el stick izquierdo mueven, **A** toma y suelta, **B** descarta lo que estás dibujando, **X** es Deshacer, **Y** es Pista y **Back** es Reiniciar. Sin nada en la mano, **B** pasa a los botones de arriba.'},
            ]},
          ],
        },
        {
          id: 'stars',
          title: 'Estrellas',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Resuelto', value: 'Todos los pares unidos y todos los cuadros cubiertos.'},
              {label: 'Sin pistas', value: 'Resuelto sin pulsar **Pista**.'},
              {label: 'Cada hilo de una vez', value: 'Dibuja un hilo y pasa al siguiente. Corregir el que acabas de dibujar está bien, pero volver a uno que ya dejaste te quita esta estrella. Los hilos que puso una pista no cuentan, así que tienes que dibujar al menos uno tú.'},
            ]},
            {kind: 'text', text: '**Reiniciar** pregunta una vez y luego borra el tablero y te da otra oportunidad de conseguir las tres. No se puede deshacer. Se guardan tus mejores estrellas de cada nivel.'},
          ],
        },
        {
          id: 'hints',
          title: 'Pistas',
          blocks: [
            {kind: 'text', text: '**Pista** coloca un hilo de la solución del propio puzle, el del primer par que aún no está unido. Los hilos que estorban se cortan, y como casi todos los tableros tienen más de una solución, puede que no coincida con la que estás armando. Usa todas las que necesites: cualquier pista te quita la estrella de sin pistas en ese intento. La primera **Pista** de un intento pregunta antes: púlsala otra vez para usarla. Un hilo que puso una pista lleva una pequeña puntada de hilván.'},
          ],
        },
        {
          id: 'boards',
          title: 'Tableros y niveles',
          blocks: [
            {kind: 'list', items: [
              'Hay cinco tamaños de tablero, de 5×5 a 9×9.',
              'Cada tamaño tiene sus propios niveles, y nunca se acaban. Su tarjeta empieza en el nivel siguiente al más alto que hayas resuelto; usa ‹ y › para volver a cualquier nivel resuelto y jugarlo otra vez para conseguir más estrellas. Se guardan tus mejores estrellas de cada nivel, y no pierdes tu avance.',
              'Cada tamaño empieza fácil, con muchos hilos cortos, y se vuelve más difícil hasta más o menos el nivel 40. Los tableros difíciles tienen menos hilos, más largos, y menos jugadas obligadas.',
              'A partir del nivel 40, todos los niveles siguen siendo difíciles, cada uno a su manera.',
              'No hay límite de tiempo ni de movimientos, reinicios o pistas. Una pista solo cuesta la estrella Sin pistas.',
              'Cada nivel es el mismo puzle para todos los que lo juegan.',
              'Cuando resuelves uno, **Siguiente nivel** te lleva directo al próximo.',
            ]},
          ],
        },
        {
          id: 'daily',
          title: 'El Puzle del día',
          blocks: [
            {kind: 'list', items: [
              'Cada día hay un puzle de 8×8, más bien difícil, con ojales, y el mismo para todos.',
              'Llega uno nuevo a medianoche UTC.',
              'Cuando lo resuelves, tus estrellas aparecen a su lado, y **Jugar otra vez** te deja ir a por más.',
              '**Copiar resultado** copia la fecha y tus estrellas (nunca la solución) para pegarlas donde quieras. **Siguiente** abre el siguiente nivel sin resolver del tamaño que jugaste por última vez.',
            ]},
          ],
        },
        {
          id: 'progress',
          title: 'Dónde se guarda tu progreso',
          blocks: [
            {kind: 'list', items: [
              '**Con la sesión iniciada:** tus niveles, estrellas y puzles del día se guardan en tu cuenta, así que te siguen a otros dispositivos y entre notsogames.com y la Actividad. En la Actividad siempre tienes la sesión iniciada.',
              '**Sin iniciar sesión:** se guardan en este navegador. Si luego inicias sesión en él, pasan a tu cuenta.',
              '**Un puzle a medias** se queda como estaba en este navegador: abre otra vez el mismo nivel o Puzle del día y tus hilos siguen ahí.',
            ]},
          ],
        },
      ],
    },

    'lantern-siege': {
      title: 'Lantern Siege',
      summary: '¿En minoría? Convierte las sombras vecinas y protege tu faro durante la respuesta.',
      quick: [
        'Elige una pieza. **Crecer** avanza una casilla y deja una copia. **Saltar** avanza dos y deja un hueco.',
        'Todos los rivales junto al destino cambian de bando. Toca de nuevo para confirmar.',
        'En la campaña, defiende los aros de latón durante el contraataque.',
        'En un duelo, cada bando empieza una vez. Gana quien sume más piezas en dos rondas.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Busca un destino seguro',
          blocks: [
            {kind: 'text', text: 'Elige una pieza tuya y una casilla vacía. Un **signo más** añade una vecina. Un **arco discontinuo** salta dos pasos, incluso en ángulo o sobre otra pieza. Solo el destino convierte enemigos. Los nuevos aliados no convierten a otros.'},
            {kind: 'text', text: 'Mira los contornos y el recuento previsto. ¿Puede el rival caer en el hueco que dejas? Toca otra casilla para comparar.'},
          ],
        },
        {
          id: 'campaign',
          title: 'Mantén el faro encendido',
          blocks: [
            {kind: 'text', text: 'La **Campaña** tiene 30 batallas en cinco regiones. Empiezas con un guardián. Pisa un aro de latón o convierte la sombra que lo defiende. Conserva los faros necesarios a la vez tras la respuesta. En la última batalla necesitas cinco. También ganas si conviertes todas las sombras.'},
            {kind: 'text', text: 'Puedes **saltar sobre un hueco**, pero nadie puede aterrizar en él. Las **agujas violetas** bloquean los saltos. En diagonal, una de las dos rutas debe estar libre de agujas. El arco discontinuo marca los destinos posibles.'},
            {kind: 'text', text: 'Las **casillas agrietadas** caen al saltar desde ellas. Crece para conservarlas. Ambos bandos pueden saltar el hueco que queda. Cambiar de bando no rompe la casilla.'},
            {kind: 'text', text: 'Sin jugadas, se pasa. Tu pase cuesta un movimiento y el rival cuenta como respuesta. Al agotar los movimientos o llenar el tablero, se comprueban los faros tras la respuesta. Pierdes si te quedas sin guardianes. **Deshacer** anula ambas jugadas. En **Batallas** puedes repetir y consultar tus marcas.'},
          ],
        },
        {
          id: 'duels',
          title: 'Puntuación del duelo',
          blocks: [
            {kind: 'text', text: 'Tres piezas por bando, sin faros. Al llenar el tablero, cada pieza vale un punto. Eliminar al último rival da **19 a 0**. Empieza el otro en un tablero nuevo. Suma ambas rondas. Si los totales coinciden, hay empate. En salas, rendirse termina la partida entera.'},
            {kind: 'text', text: 'Tras seis saltos seguidos entre ambos, hay que crecer. Crecer reinicia el contador. Si no tienes jugadas válidas, pasas automáticamente.'},
          ],
        },
        {
          id: 'controls',
          title: 'Controles',
          blocks: [
            {kind: 'text', text: 'Toca una casilla pequeña para ampliarla, arrastra para moverte y usa el botón de zoom para volver. Toca dos veces el destino o pulsa **Mover**. Usa las flechas o la cruceta para moverte, Intro, espacio o A para elegir y confirmar, y Esc o B para volver. En la campaña, X deshace e Y abre Batallas.'},
          ],
        },
      ],
    },
    'zen-fabric-lab': {
      title: 'Zen Fabric Lab',
      summary: 'Estira seis tejidos, descubre figuras doradas o averigua qué hilo hará caer la pesa.',
      quick: [
        '**Taller zen** te deja estirar, rasgar y reparar seis tejidos. Elige **Modos** para probar un reto.',
        'Descubre el 90 % del dorado. Pon alfileres en las costuras rojas para detener el desgarro.',
        'En **Carrera**, termina tres telas antes que los demás. En **Telar compartido**, todos trabajan en la misma tela.',
        'En **No sueltes la pesa**, rompe 12 hilos y espera dos segundos. Si la pesa cae en tu turno, pierdes.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Elige cómo jugar',
          blocks: [
            {kind: 'text', text: 'Abre **Zen Fabric Lab** en Juegos, en la web o en la Actividad. Juega a solas para usar el taller sin reloj, la campaña, el reto diario o la pesa contra NotSoBot. Crea una sala para jugar en grupo.'},
          ],
        },
        {
          id: 'unveil',
          title: 'Descubre y reto diario',
          blocks: [
            {kind: 'text', text: 'Tira suavemente o elige **Mirar** para ver bajo la tela. Un tirón completo la rompe. Un enganche abre una carrera vertical más corta. Mira el recorrido marcado antes de cortar.'},
            {kind: 'text', text: 'Coloca un alfiler sobre la costura roja. Detiene la carrera en esa columna y las dos vecinas. Si rompes la costura, deshaz el corte o vuelve a intentarlo. En ripstop las bandas también frenan el desgarro.'},
            {kind: 'text', text: 'Descubre el 90 % para pasar. Para tres estrellas, haz el 95 % de los cortes dentro del dorado, respeta el límite de tirones y conserva un alfiler. Hay 24 telas en cuatro capítulos. El reto cambia a medianoche UTC. Comparte el resultado sin mostrar el dibujo.'},
            {kind: 'text', text: 'Apunta con las flechas o la cruceta y usa Intro o A. Elige herramientas con 1 a 5 o X. Mira con P o Y. En pantallas táctiles, toca para apuntar, ajusta con las flechas y pulsa **Aplicar**.'},
          ],
        },
        {
          id: 'weight',
          title: 'No sueltes la pesa',
          blocks: [
            {kind: 'text', text: 'De dos a ocho personas juegan por turnos. Tira o engancha hasta llenar el aro. Conserva hilos entre la pesa y el borde. En la pausa de dos segundos pueden romperse más hilos. Agotar el tiempo también cuenta como caída.'},
            {kind: 'text', text: 'En **En aumento**, cae una canica cada cuatro turnos, hasta cuatro pesas. Corta el aro dorado para reducir la meta a la mitad. Con una caída gana quien completó el último turno. En eliminación se retira una persona por caída hasta que queda una.'},
          ],
        },
        {
          id: 'together',
          title: 'Colabora o compite',
          blocks: [
            {kind: 'text', text: 'Hasta seis personas comparten el telar para tirar, fijar, cortar y coser. Cambiar el material borra el trabajo de todos. Quien creó la sala puede ajustar la tela o activar la demostración mientras los demás observan y reaccionan.'},
            {kind: 'text', text: 'En una carrera, hasta ocho personas reciben los mismos dibujos en telas individuales. Encima del telar aparecen las telas completadas, el oro descubierto y las estrellas. Si rompes la costura roja solo repites tu tela actual.'},
          ],
        },
        {
          id: 'materials',
          title: 'Tejidos disponibles',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Organza de Seda', value: 'Tejido traslúcido de filamentos finos que corre en largas carreras verticales.'},
              {label: 'Satén Duquesa', value: 'Brillo nacarado diagonal con pliegues suaves y desgarros limpios al hilo.'},
              {label: 'Punto Acanalado', value: 'Canalé elástico con conos amplios y rebote firme.'},
              {label: 'Sarga en Espiga', value: 'Sarga sastre en zigzag con gran estabilidad estructural.'},
              {label: 'Lino Rústico', value: 'Trama orgánica de lino con nudos irregulares de urdimbre y trama.'},
              {label: 'Ripstop Técnico', value: 'Cuadrícula reforzada 8×8 que frena las carreras en cada costura doble.'},
            ]},
          ],
        },
        {
          id: 'tools',
          title: 'Herramientas',
          blocks: [
            {kind: 'list', items: [
              '**Pellizcar (`1`):** Tira hacia fuera para elevar un cono suave y subir la Tensión de 0% a 100%. Suelta antes para volver intacto o pasa del 100% para rasgar de forma continua. Mantén `Shift` y haz clic para sujetar con una 2.ª mano.',
              '**Enganchar (`2`):** Inicia una carrera vertical limpia en cualquier punto.',
              '**Cortador (`3`):** Desliza para realizar cortes orientados que separan solapas reales.',
              '**Alfiler (`4`):** Toca para fijar o arrastra un pliegue en 3D antes de soltar; toca un alfiler existente para retirarlo.',
              '**Coser (`5`):** Arrastra sobre una rotura para cerrarla físicamente con puntadas doradas.',
              '**Vapor (`6`):** Pasa vapor tibio sobre pliegues o zonas estiradas para relajar la memoria plástica.',
              '**Deshacer (`Z`) y Reiniciar (`R`):** Retrocede hasta doce acciones o coloca una tela nueva.',
            ]},
          ],
        },
        {
          id: 'lab',
          title: 'Ajustes del taller',
          blocks: [
            {kind: 'text', text: 'Pulsa **Ajustar** (`L`) para regular **Gramaje**, **Elasticidad**, **Tendencia a carrera**, **Pretensión**, **Gravedad**, **Origen de brisa**, **Radio de agarre**, **Brisa suave**, **Luz rasante**, **Peso de latón** y **Mapa de tensión** en vivo. Arrastra la veleta 3D para orientar la brisa.'},
            {kind: 'text', text: 'Suelta la esfera **Peso de latón** (`W`) para hundir un bolsillo real en el paño (o verla caer al cortar debajo) y activa el **Mapa de tensión** (`H`) para visualizar la carga del tejido.'},
            {kind: 'text', text: 'Cambia el soporte 3D entre **Telar tensado**, **Bastidor redondo** y **Cortina plisada**, o la placa trasera entre **Lino Alabastro**, **Pizarra Petróleo**, **Tapete de corte** y **Nogal Ahumado**.'},
          ],
        },
        {
          id: 'controls',
          title: 'Controles y atajos',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: '`1–6` herramientas · `[` / `]` o `Shift + Rueda` radio de agarre · `W` peso de latón · `H` mapa de tensión · `Z` / `Ctrl+Z` deshacer · `Shift+Z` / `Ctrl+Y` rehacer · `R` tela nueva · `L` ajustes · `C` / `0` centrar cámara · `Esc` cerrar o soltar 2.ª mano.'},
              {label: 'Cámara 3D', value: 'Arrastra el fondo (o clic derecho / Alt+arrastrar) para rotar suavemente, haz doble clic para centrar y usa la rueda para hacer zoom.'},
            ]},
          ],
        },
      ],
    },

    'twin-stacks': {
      title: 'Twin Stacks',
      summary: 'Mahjong solitario: quita de las pilas parejas de fichas libres iguales hasta vaciar el tablero. Todas las partidas tienen solución.',
      quick: [
        'Quita las fichas por parejas iguales hasta que no quede ninguna.',
        'Solo puedes quitar una ficha **libre**: sin nada encima y con el lado izquierdo o el derecho despejado.',
        'Una pareja son dos fichas idénticas. Cualquier flor va con cualquier flor, y cualquier estación con cualquier estación.',
        'Toca una ficha libre para cogerla y luego toca su pareja. Tócala otra vez para soltarla.',
        '**Deshacer** todas las veces que quieras. **Pista** te muestra una pareja con la que el tablero sigue teniendo solución.',
        'Tres niveles en cada tablero: **Tranquilo**, **Normal** y **Complicado**. Todas las partidas tienen solución.',
        'También se juega con las flechas e **Intro**, o con un mando.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [
            {kind: 'text', text: 'Twin Stacks es Mahjong solitario, un juego de emparejar fichas para jugar a solas. No hace falta saber jugar al Mahjong: solo usa sus fichas. No hay salas y no suma a tus [puntos de juego](guide:game-points).'},
            {kind: 'list', items: [
              '**En notsogames.com:** abre **Twin Stacks** en Juegos, o ve a `notsogames.com/games/twin-stacks`.',
              '**En la Actividad:** usa `/games play` (o pulsa **Trastear** en NotSoBot en el lanzador de apps de Discord y elige **Juegos**) y elige **Twin Stacks** en la pestaña Juegos.',
            ]},
            {kind: 'text', text: 'Después elige un tablero y un nivel y pulsa **Jugar**. ¿Es tu primera vez? Empieza por el tablero más pequeño en **Tranquilo**.'},
          ],
        },
        {
          id: 'free',
          title: 'Fichas libres',
          blocks: [
            {kind: 'text', text: 'Las fichas están amontonadas en pilas de unas cuantas capas. Una ficha está **libre** cuando se cumplen las dos cosas:'},
            {kind: 'list', items: [
              'No tiene nada encima, ni siquiera en parte.',
              'Su lado izquierdo o su lado derecho está despejado: no hay ninguna ficha justo al lado por ese lado, en la misma capa.',
            ]},
            {kind: 'text', text: 'Solo se pueden quitar fichas libres. Las del medio de una fila esperan a que se vayan las de uno de sus extremos, y una ficha bajo una pila espera a que se vacíe lo que tiene encima.'},
            {kind: 'text', text: 'Si tocas una ficha que no está libre, se sacude un poco, se marcan las fichas que le estorban y el texto sobre el tablero dice por qué: **Tapada** o **Los dos lados cerrados**.'},
            {kind: 'tip', text: 'Las fichas que se ven pero aún no están libres salen un poco más apagadas, para que destaquen las libres. Puedes quitarlo en los ajustes.'},
          ],
        },
        {
          id: 'matching',
          title: 'Hacer parejas',
          blocks: [
            {kind: 'steps', items: [
              'Toca una ficha libre para cogerla. Sus parejas libres se marcan.',
              'Toca una de ellas: las dos salen del tablero a la vez.',
              '¿Has cambiado de idea? Toca otra vez la ficha que tienes (o pulsa **Escape**) para soltarla.',
            ]},
            {kind: 'text', text: 'Una pareja son dos fichas con la misma cara: dos 5 de Círculos, dos vientos del Este, dos dragones rojos. Las únicas excepciones son las **flores** y las **estaciones**: hay una de cada, y cualquier flor hace pareja con cualquier otra flor, y cualquier estación con cualquier otra estación.'},
            {kind: 'text', text: 'Quita todas las fichas del tablero y habrás ganado. Verás tu tiempo, las pistas y los deshacer que usaste, y **Nuevo récord** si es tu partida más rápida.'},
          ],
        },
        {
          id: 'tiles',
          title: 'Las fichas',
          blocks: [
            {kind: 'text', text: 'Hay cuatro de cada ficha, salvo las flores y las estaciones. Todas llevan su número en una esquina, así que no hace falta leer los caracteres chinos.'},
            {kind: 'facts', items: [
              {label: 'Círculos', value: 'Círculos, del 1 al 9.'},
              {label: 'Bambúes', value: 'Cañas, del 1 al 9.'},
              {label: 'Caracteres', value: 'Un número con el carácter 萬 debajo, del 1 al 9.'},
              {label: 'Vientos', value: 'Este, Sur, Oeste y Norte.'},
              {label: 'Dragones', value: 'Rojo, verde y blanco.'},
              {label: 'Flores y estaciones', value: 'Cuatro de cada, una ficha de cada una. Solo en el tablero más grande, donde cualquier flor hace pareja con cualquier flor y cualquier estación con cualquier estación.'},
            ]},
          ],
        },
        {
          id: 'helpers',
          title: 'Deshacer, Pista y empezar de nuevo',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Deshacer', value: 'Devuelve tu última pareja. Úsalo todas las veces que quieras, hasta el principio. Así se arregla una pareja que quitaste demasiado pronto.'},
              {label: 'Pista', value: 'Marca una pareja libre con la que el tablero sigue teniendo solución. Nunca te dice que el tablero está perdido.'},
              {label: 'Reiniciar', value: 'La misma partida desde el principio. Pregunta antes.'},
              {label: 'Nueva partida', value: 'Un tablero nuevo con la misma forma y el mismo nivel.'},
            ]},
            {kind: 'text', text: 'Si no quedan parejas libres, te has atascado. No cuenta como derrota: **deshaz** unas cuantas parejas y prueba otro camino, **reinicia** o pide una **Nueva partida**.'},
            {kind: 'tip', text: 'Si vacías un tablero sin pistas ni deshacer, cuenta como una partida limpia.'},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'Las flechas se mueven entre las fichas que ves. **Tab** y **Mayús+Tab** saltan entre las fichas libres (solo a sus parejas cuando tienes una cogida). **Intro** o **Espacio** coge una ficha o hace la pareja. **Escape** la suelta y después vuelve atrás. **Z** o **Retroceso** es Deshacer, **H** es Pista.'},
              {label: 'Mando', value: 'La cruceta o el stick izquierdo mueven, **RB** y **LB** saltan entre fichas libres, **A** coge o empareja, **B** suelta y después vuelve atrás, **X** es Deshacer, **Y** es Pista y **Back** (o **Select**) es Reiniciar, que pregunta antes.'},
            ]},
          ],
        },
        {
          id: 'levels',
          title: 'Tableros y niveles',
          blocks: [
            {kind: 'list', items: [
              'Hay seis tableros, de **Sprout** (72 fichas) a **Full Bloom** (las 144, el único con flores y estaciones).',
              'Cada tablero tiene tres niveles. En **Tranquilo** hay muchos caminos hasta el final, en **Normal** menos y en **Complicado** muy pocos, así que una pareja quitada antes de tiempo pesa más.',
              'Cada partida está hecha para que tenga solución: nunca depende de la suerte. Si te atascas, otro orden habría funcionado, y **Deshacer** te puede llevar de vuelta a él.',
              'No hay límite de tiempo ni de deshacer, pistas o partidas nuevas.',
            ]},
          ],
        },
        {
          id: 'progress',
          title: 'Dónde se guarda tu progreso',
          blocks: [
            {kind: 'list', items: [
              '**Con la sesión iniciada:** los tableros que vacías y tus mejores tiempos en cada tablero y nivel se guardan en tu cuenta, así que te siguen a otros dispositivos y entre notsogames.com y la Actividad. En la Actividad siempre tienes la sesión iniciada.',
              '**Sin iniciar sesión:** se guardan en este navegador. Si luego inicias sesión en él, pasan a tu cuenta.',
              '**Un tablero a medias** se queda en este navegador, uno por tablero y nivel: **Continuar** lo retoma donde lo dejaste.',
            ]},
          ],
        },
      ],
    },

    'tower-of-power': {
      title: 'Tower of Power',
      summary: 'Salta desde la torre de Pip a las torres enemigas, derrota monstruos más débiles para absorber su poder y derrumba cada piso.',
      quick: [
        'Toca **cualquier sala desbloqueada** en cualquier piso de cualquier torre enemiga.',
        'Derrota monstruos estrictamente **más débiles** que el poder actual de Pip (números verdes) para absorber su fuerza. Atacar a uno más fuerte (rojo) falla el nivel.',
        'Cuando Pip salta fuera de una sala enemiga conquistada, ese piso se derrumba y los pisos superiores caen.',
        'Recoge **pociones (`+n`)**, **espadas (`×m`)** y **llaves** para abrir salas con rejas, y evita **venenos (`−n`)** y **cofres malditos (`÷d`)**.',
        'Derrota a todos los monstruos (`💀 x0`) para superar el nivel.',
        'Toca la **bombilla** debajo de la isla para ver una pista óptima.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar un asalto',
          blocks: [
            {kind: 'text', text: 'Tower of Power es un puzle de conquista de torres en solitario. No tiene salas y no suma a tus [puntos de juego](guide:game-points).'},
            {kind: 'list', items: [
              '**En notsogames.com:** abre **Tower of Power** en Juegos, o entra en `notsogames.com/games/tower-of-power`.',
              '**En la Actividad:** abre **Juegos** y elige **Tower of Power** en **Por tu cuenta**.',
            ]},
          ],
        },
        {
          id: 'stalks',
          title: 'Torres y pisos que colapsan',
          blocks: [
            {kind: 'text', text: 'Pip empieza en la torre de un piso a la izquierda (bandera azul), con una o dos torres enemigas a la derecha (banderas rojas), tres desde el capítulo 4 y cuatro en el capítulo 6. Cuando no caben todas, arrastra la escena, desplázate o usa las flechas de sus bordes para recorrerlas.'},
            {kind: 'text', text: 'Puedes saltar directamente a **cualquier sala desbloqueada en cualquier piso**. Al salir de una sala enemiga conquistada, ese piso se derrumba y los pisos de arriba bajan.'},
          ],
        },
        {
          id: 'stops',
          title: 'Monstruos, objetos y rejas',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Monstruos', value: 'Los números verdes son más débiles que Pip y suman su poder al tuyo. Los rojos son demasiado fuertes y bloquean el ataque.'},
              {label: 'Pociones (+n)', value: 'Suman `n` directamente al poder de Pip.'},
              {label: 'Espadas (×m)', value: 'Multiplican el poder de Pip por `m`. Guárdalas hasta después de sumar.'},
              {label: 'Venenos (−n)', value: 'Restan `n` al poder de Pip.'},
              {label: 'Cofres malditos (÷d)', value: 'Dividen el poder de Pip entre `d` (hacia abajo); algunos incluyen una llave dorada.'},
              {label: 'Llaves y salas con rejas', value: 'Recoge una llave dorada para abrir una sala cerrada con candado.'},
            ]},
          ],
        },
        {
          id: 'par',
          title: 'Victoria y estrellas',
          blocks: [
            {kind: 'text', text: 'El nivel termina al instante cuando derrotas a **todos los monstruos (`💀 x0`)**.'},
            {kind: 'facts', items: [
              {label: '3 estrellas', value: 'Completa el nivel con el poder máximo posible sin usar pista.'},
              {label: '2 estrellas', value: 'Completa sin pista (o alcanza el poder máximo usando pista).'},
              {label: '1 estrella', value: 'Completa por debajo del máximo usando pista.'},
            ]},
          ],
        },
        {
          id: 'helpers',
          title: 'Pista y Pausa',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Pista (bombilla)', value: 'Marca la siguiente sala óptima con corchetes amarillos.'},
              {label: 'Pausa (||)', value: 'Reinicia el nivel o vuelve a cualquier nivel desbloqueado.'},
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Flechas (cruceta)', value: 'Mueve el selector entre torres y pisos.'},
              {label: 'Enter / Espacio (A)', value: 'Salta a la sala seleccionada.'},
              {label: 'H (Y)', value: 'Muestra la siguiente sala óptima.'},
              {label: 'R (Select) / Esc', value: 'Reinicia el nivel o abre la pausa.'},
            ]},
          ],
        },
        {
          id: 'progress',
          title: 'Tu progreso',
          blocks: [
            {kind: 'text', text: 'Tu nivel más alto y mejores estrellas se guardan en este navegador y se sincronizan con tu cuenta al iniciar sesión.'},
          ],
        },
      ],
    },

    'head-count': {
      title: 'Head Count',
      summary: 'Guía a la bandada de ranitas de Pip por un arroyo, elige o pisa compuertas matemáticas, esquiva peligros del río y llega a la meta.',
      quick: [
        'Arrastra a izquierda y derecha por el arroyo (o usa **Izquierda/Derecha**, **A/D** o el stick del mando) para guiar a tu grupo.',
        'Las compuertas verdes/azules (**`+n`**, **`×m`**) hacen crecer tu bandada; las rojas (**`−n`**, **`÷d`**) la reducen.',
        'Un grupo ancho que **pisa dos compuertas** se divide en proporción para que cada mitad aplique su lado.',
        'Mantente dentro de los **puentes estrechos** y esquiva **sierras**, **troncos giratorios**, **tortugas** y **bandadas rojas**.',
        'Sube las **escaleras de cascada** o derrota al **jefe del río** al final para superar el nivel con hasta 3 estrellas.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar un recorrido',
          blocks: [
            {kind: 'text', text: 'Head Count es una carrera en solitario de 5 capítulos (50 niveles). No tiene salas y no suma a tus [puntos de juego](guide:game-points).'},
            {kind: 'list', items: [
              '**En notsogames.com:** abre **Head Count** en Juegos, o entra en `notsogames.com/games/head-count`.',
              '**En la Actividad:** abre **Juegos** y elige **Head Count** en **Por tu cuenta**.',
            ]},
          ],
        },
        {
          id: 'steering',
          title: 'Guiar a la bandada',
          blocks: [
            {kind: 'text', text: 'Arrastra en horizontal sobre el arroyo, toca hacia un carril, usa las **flechas** o **A/D**, o guía con el stick izquierdo o cruceta del mando.'},
            {kind: 'text', text: 'Pulsa **R** (o **Y** / **Select** en mando) para reiniciar al instante, o **Esc** para volver al mapa.'},
          ],
        },
        {
          id: 'gates',
          title: 'Compuertas matemáticas y división',
          blocks: [
            {kind: 'text', text: 'Si el 85% o más de tus ranitas pasan por un solo lado, toda la bandada toma esa compuerta. Si un grupo ancho **pisa el centro**, se divide proporcionalmente entre ambos lados.'},
            {kind: 'facts', items: [
              {label: 'Compuertas +n / ×m', value: 'Suman `n` ranitas o multiplican tu bandada por `m`.'},
              {label: 'Compuertas −n / ÷d', value: 'Restan `n` ranitas o dividen tu bandada entre `d` (hacia abajo). Llegar a 0 termina el intento.'},
              {label: 'Compuertas móviles', value: 'Los capítulos avanzados añaden compuertas de bonificación que se deslizan de lado a lado.'},
            ]},
          ],
        },
        {
          id: 'hazards',
          title: 'Peligros del río y rivales',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Bandadas rojas', value: 'Chocan uno contra uno al encontrarse. Enfréntalas solo cuando las superes en número.'},
              {label: 'Puentes estrechos', value: 'Los pilares de piedra estrechan el paso; las ranitas que sobresalen por fuera caen al agua.'},
              {label: 'Sierras y troncos', value: 'Sierras hidráulicas y martillos de madera barren carriles y restan a quien tocan.'},
              {label: 'Tortugas mordedoras', value: 'Patrullan de lado a lado en los tramos avanzados — esquiva su caparazón.'},
            ]},
          ],
        },
        {
          id: 'finish',
          title: 'Escaleras y jefes del río',
          blocks: [
            {kind: 'text', text: 'Los tramos normales terminan en una **cascada en escalones** (`×1` a `×5`). Cada nivel 5 y 10 termina en una poza custodiada por un **Cangrejo**, **Tortuga gigante** o **Rey Cangrejo** que lucha contra tu bandada hasta quedar sin vida.'},
          ],
        },
        {
          id: 'stars',
          title: 'Estrellas',
          blocks: [
            {kind: 'text', text: 'Todos los niveles están verificados para ganar 3 estrellas. La cantidad de ranitas al llegar a la meta decide si obtienes 1, 2 o 3 estrellas.'},
          ],
        },
        {
          id: 'progress',
          title: 'Tu progreso',
          blocks: [
            {kind: 'text', text: 'Tu nivel más alto y mejores estrellas se guardan en este navegador y se sincronizan con tu cuenta al iniciar sesión.'},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: '**Izquierda** y **Derecha** (o **A** y **D**) dirigen, y la primera pulsación empieza la carrera. **R** repite el nivel y **Escape** vuelve al mapa.'},
              {label: 'Mando', value: 'El stick izquierdo o la cruceta dirigen y empiezan la carrera. **Y** o **Select** repiten el nivel.'},
            ]},
          ],
        },
      ],
    },

    'pond-patrol': {
      title: 'Pond Patrol',
      summary: 'Guía a la patrulla de ranitas de Pip por el arroyo, dispara chorros de agua a compuertas de junco sin agrietarlas, rompe vasijas por conchas y vence a los jefes.',
      quick: [
        'Tus ranitas disparan chorros de agua automáticamente; arrastra a izquierda/derecha (o usa **Izquierda/Derecha**, **A/D** o mando) para moverte y apuntar.',
        'Disparar a una **compuerta** sube su bonificación hacia la franja roja rayada; pasarse del límite la **agrieta** y la reinicia.',
        'Las compuertas mejoran tu patrulla (`+n`, `×m`), cadencia (`SPD`), potencia (`PWR`) o arma (`Doble`, `Burbuja`, `Géiser`).',
        'Frena oleadas de escarabajos y rompe **troncos** y **vasijas** para recoger **conchas**.',
        'Gasta tus conchas en la **Tienda de conchas** entre partidas y derrota al **jefe del río** al final de cada nivel.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Cómo empezar',
          blocks: [
            {kind: 'text', text: 'Pond Patrol es una carrera de disparos en solitario de 5 capítulos (50 niveles). No tiene salas y no suma a tus [puntos de juego](guide:game-points).'},
            {kind: 'list', items: [
              '**En notsogames.com:** abre **Pond Patrol** en Juegos, o entra en `notsogames.com/games/pond-patrol`.',
              '**En la Actividad:** abre **Juegos** y elige **Pond Patrol** en **Por tu cuenta**.',
            ]},
          ],
        },
        {
          id: 'shooting',
          title: 'Mover y disparar',
          blocks: [
            {kind: 'text', text: 'Tu patrulla avanza disparando hacia adelante de forma automática. Arrastra en horizontal sobre el arroyo, usa **flechas** o **A/D**, o el mando para alinear tu chorro.'},
            {kind: 'text', text: 'Pulsa **R** (o **Y** / **Select** en mando) para reiniciar al instante, o **Esc** para volver al mapa.'},
          ],
        },
        {
          id: 'gates',
          title: 'Compuertas que se agrietan y armas',
          blocks: [
            {kind: 'text', text: 'Cada compuerta empieza con un valor base y sube con cada impacto. Vigila la barra de carga y la zona roja rayada: un disparo de más la agrieta y vuelve al valor inicial.'},
            {kind: 'facts', items: [
              {label: 'Patrulla y Multiplicador', value: 'Suman ranitas (`+n`) o multiplican tu patrulla (`×m`) al atravesarlas.'},
              {label: 'Compuertas SPD y PWR', value: 'Aumentan la cadencia de disparo o el daño de los chorros durante la partida.'},
              {label: 'Compuertas de arma', value: 'Mejoran de `PEBBLE` a `TWIN` (doble), `BUBBLE` (área) y `GEYSER` (perforante).'},
            ]},
          ],
        },
        {
          id: 'waves',
          title: 'Oleadas, objetos y jefes',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Horda de escarabajos', value: 'Rastreros, esquivos rápidos, acorazados resistentes y ciervos volantes que sueltan conchas extra.'},
              {label: 'Troncos y vasijas', value: 'Rómpelos para ganar conchas; incluso si pierdes la partida, conservas las conchas recogidas.'},
              {label: 'Jefes del río', value: 'Duelo final contra un cangrejo gigante al terminar cada tramo.'},
            ]},
          ],
        },
        {
          id: 'shop',
          title: 'La Tienda de conchas',
          blocks: [
            {kind: 'text', text: 'Abre la **Tienda de conchas** en el mapa para mejorar **Ranitas iniciales**, **Disparo rápido**, **Gotas pesadas** y **Vista de grieta**. Los 50 niveles están verificados para ganar 3 estrellas sin mejoras.'},
          ],
        },
        {
          id: 'stars',
          title: 'Estrellas',
          blocks: [
            {kind: 'text', text: 'Derrotar al jefe completa el nivel; las ranitas supervivientes deciden si consigues 1, 2 o 3 estrellas.'},
          ],
        },
        {
          id: 'progress',
          title: 'Tu progreso',
          blocks: [
            {kind: 'text', text: 'Tu nivel más alto, mejores estrellas, conchas acumuladas y mejoras de tienda se guardan en este navegador y se sincronizan con tu cuenta al iniciar sesión.'},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: '**Izquierda** y **Derecha** (o **A** y **D**) dirigen y apuntan; el disparo es automático. **Espacio**, **Enter** o el primer giro empiezan la carrera. **R** repite el nivel y **Escape** vuelve al mapa.'},
              {label: 'Mando', value: 'El stick izquierdo o la cruceta dirigen y empiezan la carrera. **Y** o **Select** repiten el nivel. En la Tienda de conchas la cruceta mueve, **A** compra y **B** la cierra.'},
            ]},
          ],
        },
      ],
    },

    'tide-clash': {
      title: 'Tide Clash',
      summary: 'Combates abisales de 2–4 jugadores: cambia entre especies asimétricas en el arrecife, desvía tiros con Sifón, estrella rivales contra rocas y devora especímenes vivos en línea o en local.',
      quick: [
        'Juega **Duelo 1v1**, **Frenesí 3–4p**, **Grupos 2v2**, **Salas en Línea** o **Fosa sin fin** (con jefes Ápice cada 3 oleadas).',
        'Activa **Sifón** (`Clic derecho`, `Shift`, `E`, `LT/B` o el botón táctil) para lanzar un chorro direccional que desvía tiros y empuja rivales contra muros.',
        'Entre combates, las fumarolas sueltan **4–6 bio-especímenes flotantes** en la arena: nada y muerde órganos vivos (hasta **Doble festín** en rondas profundas) para injertarlos.',
        'Cada choque desciende por 4 zonas oceánicas y 16 arenas esculpidas hasta que sube el **Hervor térmico** desde el fondo a los 22 segundos.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Cómo empezar',
          blocks: [
            {kind: 'text', text: 'Tide Clash se juega en local para 1–4 jugadores, en **Salas de Fosa en Línea (2–4p)** o en solitario con bots (tus victorias individuales, mejor oleada y Bio-Códice se guardan en tu cuenta; las salas no suman a tus [puntos de juego](guide:game-points)). Apareces en el arrecife inicial: nada a una **Poza de especie** para mutar, abre **En línea** para crear o unirte a una sala, o mantente en el **Vórtice central** para sumergirte.'},
            {kind: 'list', items: [
              '**En notsogames.com:** abre **Tide Clash** en Juegos, o entra en `notsogames.com/games/tide-clash`.',
              '**En la Actividad:** abre **Juegos** y elige **Tide Clash** en **Por tu cuenta**.',
            ]},
          ],
        },
        {
          id: 'combat',
          title: 'Especies, Sifón y Choques contra Muro',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Especies asimétricas', value: '**Rape Linterna** atrae presas al golpear; **Camarón Mantis** lanza cavitación explosiva y embiste; **Medusa Fantasma** tiene doble impulso Fin-Kick; **Erizo Corona** dispara abanico de 3 púas y tiene espinas de contacto.'},
              {label: 'Sifón direccional', value: 'Cono hidráulico de `75°` (`Clic der.` / `Shift` / `E` / `LT`) que devuelve proyectiles (`1.3×` vel.), empuja enemigos y activa órganos del sifón.'},
              {label: 'Choque contra muro', value: 'Empujar a gran velocidad a un rival contra roca o almejas inflige daño extra de impacto.'},
            ]},
          ],
        },
        {
          id: 'drafting',
          title: 'Frenesí de Alimento y Bio-Códice',
          blocks: [
            {kind: 'text', text: 'Entre rondas, la poza de alimento muestra **4–6 bio-especímenes flotantes** (`Mandíbula`, `Sifón`, `Caparazón`, `Nervio`) en tarjetas de concha (`1–6`, mando `LB/RB` + `X` o clic/toque) —incluyendo arcos voltaicos, prismas ctenóforos, rémoras piloto, nubes de tinta, redes de sargazo y escudos de leviatán. En el Abismo Hadal, remontadas y oleadas Ápice obtienes **Doble festín (Elige 2)**. Abre el **Bio-Códice** o pulsa `Tab` para explorar los 40 especímenes.'},
          ],
        },
        {
          id: 'arenas',
          title: 'Descenso, Jefes Ápice y Hervor térmico',
          blocks: [
            {kind: 'text', text: 'Los combates descienden por 16 arenas esculpidas desde el **Arrecife Soleado**, **Bosque Crepuscular** y **Fumarolas Térmicas**, hasta el **Abismo Hadal**. En **Fosa sin fin**, cada 3 oleadas aparece un **Jefe Ápice** acorazado. Tras 22 segundos, un **Hervor térmico** sube desde el fondo.'},
          ],
        },
        {
          id: 'controls',
          title: 'Controles',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado + Ratón', value: '`WASD` nadar 360°, `Espacio` impulso Fin-Kick, Ratón apuntar, `Clic` disparar, `Clic der. / Shift / E` Sifón.'},
              {label: 'Teclado div. (J2)', value: '`Flechas` nadar 360°, `M` impulso, `K` disparar, `L` Sifón.'},
              {label: 'Mandos (1–4)', value: 'Stick izq. nadar 360°, `A` impulso, Stick der. apuntar, `RT/X` disparar, `LT/B` Sifón, `LB/RB` + `X` elegir cápsula, `Start` pausa.'},
              {label: 'Táctil móvil', value: 'Stick izq. nadar 360°, Stick der. apuntar y disparar, botones dedicados de **Impulso** y **Sifón**, toca tarjetas para devorar.'},
            ]},
          ],
        },
      ],
    },

    'pull-through': {
      title: 'Pull Through',
      summary: 'Tira de pasadores y desliza compuertas de dos vías en el orden justo para enfriar lava en puentes de basalto, recoger gemas, vencer lucios y proteger a Pip.',
      quick: [
        'Toca o desliza un pasador dorado hacia su argolla para retirarlo.',
        'Lanza agua del estanque sobre el lodo ardiente para solidificarlo en piedra de basalto porosa.',
        'Mantén la lava lejos de las gemas doradas: el lodo fundido las vaporiza al contacto.',
        'Desliza las compuertas azules entre sus topes para desviar flujos o volver a cerrar un paso.',
        'Supera la cámara sin pistas y dentro del par de tiradas para conseguir las 3 estrellas.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Cómo empezar',
          blocks: [
            {kind: 'text', text: 'Pull Through es un acertijo de física en solitario con 3 capítulos (30 cámaras: Bóvedas Hundidas, Esclusas Móviles y Cisternas Profundas). No tiene salas ni suma a tus [puntos de juego](guide:game-points).'},
            {kind: 'list', items: [
              '**En notsogames.com:** abre **Pull Through** en Juegos, o entra en `notsogames.com/games/pull-through`.',
              '**En la Actividad:** abre **Juegos** y elige **Pull Through** en **Por tu cuenta**.',
            ]},
          ],
        },
        {
          id: 'pins',
          title: 'Tirar pasadores y objetivos',
          blocks: [
            {kind: 'text', text: 'Toca o desliza un pasador dorado para sacarlo de la cámara. Según la cámara, ganas llevando gemas doradas a Pip, derrotando a todos los lucios o manteniendo a Pip y a su amigo a salvo.'},
          ],
        },
        {
          id: 'elements',
          title: 'Agua, lodo ardiente, rocas y lucios',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Agua + lodo ardiente', value: 'El agua enfría la lava en piedra de basalto porosa; más agua atraviesa la piedra superior para enfriar bolsas más profundas.'},
              {label: 'Peligro de lava', value: 'La lava termina el intento si toca a Pip o a un amigo, y destruye las gemas.'},
              {label: 'Rocas y lucios', value: 'Las rocas pesadas aplastan lucios al caer por rampas; evita que un lucio llegue hasta Pip.'},
            ]},
          ],
        },
        {
          id: 'sliders',
          title: 'Compuertas de dos vías',
          blocks: [
            {kind: 'text', text: 'Desde el Capítulo 2, los pasadores azules se deslizan entre dos topes de piedra sin desaparecer. Ábrelos para soltar un flujo y vuelve a deslizarlos para redirigir el siguiente.'},
          ],
        },
        {
          id: 'stars',
          title: 'Estrellas y pistas',
          blocks: [
            {kind: 'text', text: 'Completa una cámara sin pistas y dentro del par para ganar 3 estrellas. Superar el par o usar **Pista** limita la marca a 2 estrellas (o 1 estrella si ocurren ambas cosas).'},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Flechas', value: 'Cambian entre los pasadores activos.'},
              {label: 'Enter o Espacio', value: 'Tira o desliza el pasador seleccionado.'},
              {label: 'H / R / Esc', value: 'Muestra la pista, reinicia la cámara o cierra avisos y vuelve al mapa.'},
            ]},
          ],
        },
        {
          id: 'progress',
          title: 'Tu progreso',
          blocks: [
            {kind: 'text', text: 'Tus cámaras superadas y estrellas se guardan localmente y se sincronizan con tu cuenta al iniciar sesión.'},
          ],
        },
      ],
    },

    'game-points': {
      title: 'Puntos de juego',
      summary: 'Un solo total de puntos para todos los juegos de NotSoBot, con clasificaciones del servidor y globales.',
      quick: [
        'Los puntos de todos los juegos de NotSoBot se suman en un solo total.',
        'Los de Flag Guesser cuentan uno a uno: una bandera que vale 3 suma 3. Letter Trail suma una cuarta parte de su puntuación, redondeada hacia arriba.',
        'Cada juego cuenta hasta 300 puntos al día.',
        'En el chat cuentan al acertar, en la Actividad cuando termina la partida.',
        '`/games points` muestra tu total, `/games leaderboard` los mejores jugadores.',
      ],
      sections: [
        {
          id: 'earning',
          title: 'Ganar puntos',
          blocks: [
            {kind: 'text', text: 'Todos los juegos suman al mismo total. Los puntos de [Flag Guesser](guide:flag-guesser) cuentan uno a uno. En [Letter Trail](guide:letter-trail) se puntúa más en el mismo tiempo, así que cuenta una cuarta parte de su puntuación, redondeada hacia arriba: una partida de 50 suma 13. En [Drop Four](guide:drop-four), ganar suma 12, empatar 6 y perder 3.'},
            {kind: 'list', items: [
              '**En el chat:** cada bandera que aciertas en `/games flag-guesser` cuenta al momento.',
              '**En la Actividad:** tu puntuación cuenta cuando termina la partida: tras la última bandera o ronda, cuando el anfitrión la termina antes, o un minuto después de que todos se hayan ido (cerraron la Actividad, perdieron la conexión) si nadie vuelve. Todos los que tienen puntos los reciben, incluso alguien expulsado a mitad.',
              'Los puntos ganados en un servidor cuentan para la clasificación de ese servidor. Los de una sala global o un MD solo cuentan para la clasificación global.',
            ]},
            {kind: 'tip', text: 'Las puntuaciones finales de una partida en la Actividad dicen cuántos puntos sumó a tu total.'},
          ],
        },
        {
          id: 'daily-limit',
          title: 'El límite diario',
          blocks: [
            {kind: 'text', text: 'Cada juego cuenta hasta 300 puntos por persona al día. El día empieza a medianoche UTC. Pasado el límite, el resto no cuenta. En la Actividad, las puntuaciones finales avisan cuando se llega al límite diario.'},
            {kind: 'text', text: 'Son unas 100 banderas con todos los puntos, o partidas de Letter Trail que suman una puntuación de 1200: de sobra para jugar mucho, y las clasificaciones siguen siendo justas.'},
          ],
        },
        {
          id: 'commands',
          title: 'Ver los puntos en el chat',
          blocks: [
            {kind: 'facts', items: [
              {label: '`/games points`', value: 'El total de alguien, sus puntos por juego, los de esta semana, su puesto en el servidor y en el mundo, y su historial en cada juego de salas (victorias, derrotas, empates, partidas abandonadas, racha y mejores estadísticas; el de Spill por puesto: 1.º, 2.º, 3.º y 4.º). Sin elegir usuario, ves los tuyos.'},
              {label: '`/games leaderboard`', value: 'Los 10 mejores. Elige **dónde**: Servidor (por defecto) o Global, y el **periodo**: Todo el tiempo (por defecto) o Esta semana. Tu puesto sale debajo si no estás entre los 10.'},
            ]},
            {kind: 'text', text: 'En un MD, la clasificación del servidor muestra la global. Las semanas empiezan el lunes a medianoche UTC.'},
          ],
        },
        {
          id: 'activity',
          title: 'Los puntos en la Actividad',
          blocks: [
            {kind: 'list', items: [
              '**Tus puntos** está arriba en la pestaña Juegos: tu total, los puntos de esta semana y tu puesto en el servidor (tu puesto global en un MD).',
              'La **Clasificación** bajo los juegos muestra los mejores jugadores del servidor (de todos en un MD), de esta semana o de siempre.',
            ]},
          ],
        },
      ],
    },

    'retro': {
      title: 'Retro',
      summary: 'Juega a clásicos de consola con tus propios archivos, a solas o en compañía, en notsogames.com o en la Actividad.',
      quick: [
        'Elige o suelta un archivo de juego tuyo, o un .zip que lo tenga dentro, y empieza.',
        'Los juegos que cargas se quedan en **Tus juegos** en este dispositivo para la próxima vez.',
        'Las flechas mueven, X es A, Z es B e Intro es Start. Esc abre el menú.',
        'También funcionan los mandos, y las pantallas táctiles tienen botones en pantalla.',
        'El menú tiene 4 espacios de estados guardados, tus controles y el sonido.',
        '**Jugar en compañía** en un juego crea una sala: versus para 2 a 4 jugadores en NES y SNES, o una multitud de hasta 12 que comparten los mandos en cualquier consola. Cada quien trae su propia copia del mismo archivo.',
        'Tus archivos de juego nunca salen de tu dispositivo. No se sube nada.',
        'Juega solo a juegos que tengas derecho a usar.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Abrir Retro',
          blocks: [
            {kind: 'text', text: 'Retro carga juegos desde archivos que ya tienes, directamente en tu navegador. Juega a solas, o en compañía en uno de tus servidores. No suma a tus puntos de juego.'},
            {kind: 'list', items: [
              '**En notsogames.com:** abre **Retro** en Juegos, o ve a `notsogames.com/games/retro`.',
              '**En la Actividad:** usa `/games play` (o pulsa **Trastear** en NotSoBot en el lanzador de apps de Discord y elige **Juegos**) y elige **Retro** en la pestaña Juegos.',
            ]},
            {kind: 'tip', text: 'Retro no trae ningún juego, los pones tú. Juega solo a juegos que tengas derecho a usar.'},
          ],
        },
        {
          id: 'loading',
          title: 'Cargar un juego',
          blocks: [
            {kind: 'steps', items: [
              'Pulsa **Elige un archivo de juego**, o suelta un archivo en el recuadro de debajo.',
              'El juego empieza al momento y se añade a **Tus juegos**.',
            ]},
            {kind: 'text', text: 'Retro admite juegos de NES, SNES, Game Boy, Game Boy Color y Game Boy Advance.'},
            {kind: 'list', items: [
              'Lee el propio archivo para saber de qué consola es, así que el nombre da igual.',
              'Un .zip también vale. Con un juego dentro, empieza; con varios, se agregan todos a **Tus juegos** para que elijas. También puedes elegir o soltar varios archivos a la vez.',
              'Si un archivo no es un juego que Retro pueda abrir, se rechaza con una línea que explica por qué.',
            ]},
          ],
        },
        {
          id: 'your-games',
          title: 'Tus juegos',
          blocks: [
            {kind: 'list', items: [
              'Cada juego que cargas aparece en **Tus juegos**, con su consola y su tamaño. Pulsa uno para volver a jugarlo.',
              'Conserva el nombre del propio archivo. El mismo archivo cargado dos veces es un solo juego, se llame como se llame.',
              '**Quitar** (la papelera junto a un juego) lo borra de este dispositivo con todas sus partidas.',
            ]},
          ],
        },
        {
          id: 'controls',
          title: 'Controles',
          blocks: [
            {kind: 'text', text: 'Con teclado, estas son las teclas por defecto:'},
            {kind: 'facts', items: [
              {label: 'Moverse', value: 'Flechas'},
              {label: 'A y B', value: '**X** y **Z**'},
              {label: 'Start', value: '**Intro**'},
              {label: 'Select', value: '**Mayús derecha** o **Retroceso**'},
              {label: 'Menú', value: '**Esc**'},
            ]},
            {kind: 'text', text: 'Las consolas con más botones, como L y R o X e Y, también tienen teclas para ellos. **Controles**, en el menú, muestra cada botón de la consola del juego con sus teclas.'},
            {kind: 'text', text: 'Para cambiar una tecla, abre el menú, pulsa **Cambiar** junto a un botón y luego la tecla nueva. Si otro botón tenía esa tecla, pasa a este. **Teclas por defecto** las restablece todas. Esc no se puede cambiar: siempre abre el menú. Tus teclas se guardan en este dispositivo, para todos los juegos.'},
            {kind: 'text', text: 'Los **mandos** también funcionan: conecta uno y pulsa un botón. Retro se guía por dónde está cada botón, así que el botón frontal inferior es B y el derecho es A, con X e Y en el superior y el izquierdo en las consolas que los tienen. La cruceta o el stick izquierdo mueven, los botones superiores son L y R, Start o Menú es Start, y Back o Vista es Select. Solo se pueden cambiar las teclas del teclado.'},
          ],
        },
        {
          id: 'touch',
          title: 'Controles táctiles',
          blocks: [
            {kind: 'text', text: 'En una pantalla táctil, una cruceta y unos botones aparecen bajo el juego.'},
            {kind: 'list', items: [
              'Pulsa entre dos flechas de la cruceta para ir en diagonal.',
              'Desliza de un botón a otro sin levantar el dedo.',
              'Los botones extra, como L y R, solo aparecen cuando la consola del juego los tiene.',
              'Pon el móvil en horizontal y los controles pasan a los lados de la pantalla.',
            ]},
            {kind: 'text', text: 'En el menú, **Controles táctiles** puede ser **Auto** (solo en pantallas táctiles, por defecto), **Sí** o **No**.'},
          ],
        },
        {
          id: 'menu',
          title: 'El menú de pausa',
          blocks: [
            {kind: 'text', text: 'Pulsa **Esc**, o el botón de menú arriba a la derecha, para pausar. El juego espera hasta que pulses **Seguir**.'},
            {kind: 'list', items: [
              '**Estados guardados:** guarda y carga tus 4 espacios.',
              '**Controles:** tus teclas, los botones del mando y los controles táctiles.',
              '**Partidas del juego:** exporta e importa la partida del propio juego, en notsogames.com.',
              '**Sonido:** **Silenciar** y **Volumen**, guardados en este dispositivo.',
              '**Reiniciar juego:** empieza de nuevo. Se pierde todo lo que hayas hecho desde la última vez que el juego guardó; tus estados guardados se mantienen.',
            ]},
            {kind: 'tip', text: 'La X de arriba a la izquierda cierra el juego y te lleva a Tus juegos. Retro guarda tu avance, y la partida del propio juego, así que la próxima vez que lo abras puedes **Continuar** donde lo dejaste o **Empezar de nuevo**. Solo pregunta antes si no pudo guardar tu avance (por ejemplo, si el dispositivo está lleno). En notsogames.com, el botón Atrás del navegador hace lo mismo.'},
          ],
        },
        {
          id: 'saves',
          title: 'Estados guardados y partidas del juego',
          blocks: [
            {kind: 'text', text: 'Retro guarda tres tipos de partidas, todas en este dispositivo:'},
            {kind: 'facts', items: [
              {label: 'Estados guardados', value: 'Una instantánea del juego tal como está ahora, hecha desde el menú. Cada juego tiene 4 espacios, cada uno con una imagen de la pantalla y cuándo se guardó. **Guardar** llena un espacio (y sustituye lo que tenía), **Cargar** te devuelve a él.'},
              {label: 'Partidas del juego', value: 'Las partidas que guarda el propio juego, en los juegos que pueden guardar. Retro las guarda automáticamente cada vez que el juego guarda, y siguen ahí la próxima vez que empiezas el juego.'},
              {label: 'Donde lo dejaste', value: 'Retro también guarda el juego tal como estaba cuando lo cerraste, cuando cambiaste a otra cosa, o cada 30 segundos mientras juegas. No ocupa ninguno de tus 4 espacios. Cuando vuelves a abrir el juego, **Continuar** te lleva ahí y **Empezar de nuevo** abre el juego desde la última vez que guardó. Si el juego guardó por su cuenta después de ese punto, Retro lo avisa y sugiere **Empezar de nuevo**.'},
            ]},
            {kind: 'text', text: 'En notsogames.com, **Exportar partida** descarga la partida del propio juego como un archivo .sav, e **Importar partida** carga una: el juego se reinicia con ella, y sustituye a la que había aquí. La Actividad no tiene exportar ni importar.'},
          ],
        },
        {
          id: 'together',
          title: 'Jugar en compañía',
          blocks: [
            {kind: 'text', text: 'Cualquier juego de Retro se puede jugar en compañía en uno de tus servidores, cada jugador con su propia copia del mismo archivo. El archivo de nadie se sube ni se envía a los demás.'},
            {kind: 'steps', items: [
              'En **Tus juegos**, pulsa **Jugar en compañía** en un juego. Retro crea una sala en tu servidor. En notsogames.com, elige primero el servidor.',
              'Invita a gente a la sala. Cada uno pulsa **Cargar tu copia** y elige su archivo. Retro lo comprueba en su dispositivo: tiene que ser exactamente el mismo archivo que el tuyo. Para mirar también hace falta el archivo.',
              'Elige el **Modo** y cuántos **Mandos** tiene la sala.',
              'Cuando todos aparezcan como **Listo**, empieza la partida.',
            ]},
            {kind: 'facts', items: [
              {label: 'Versus', value: 'Juegos de NES y SNES. Cada jugador tiene su propio mando: de 2 a 4 en la NES, 2 en la SNES. Van a los jugadores en el orden en que entraron, y los demás miran.'},
              {label: 'Multitud', value: 'Cualquier consola. Hasta 12 jugadores forman equipos, uno en cada mando (de 1 a 4 en la NES, 1 o 2 en la SNES, 1 en las demás). Puede empezar solo contigo, y se puede entrar a mitad de partida.'},
            ]},
            {kind: 'text', text: 'En una multitud, **Cómo pulsa cada equipo** decide lo que hace el mando de un equipo:'},
            {kind: 'facts', items: [
              {label: 'Votación', value: 'Un botón se pulsa cuando lo mantiene suficiente parte del equipo. **Votos necesarios** fija cuánta, del 10% al 100%. Unas barras bajo el juego muestran qué parte de tu equipo mantiene cada botón, con una línea donde se pulsa.'},
              {label: 'Reparto', value: 'Los botones se reparten, así que cada jugador tiene algunos, como la cruceta o la A. Los tuyos se muestran bajo el juego.'},
              {label: 'Anarquía', value: 'Cuenta lo que pulse cualquiera. Unas barras bajo el juego muestran lo que pulsa tu equipo.'},
              {label: 'Pasa el mando', value: 'Un jugador de cada equipo tiene el mando, y solo cuenta lo que pulsa él. Con **Pasar** se lo da a alguien de su equipo. El anfitrión puede pasar el mando de cualquier equipo, y **Recuperarlo** en el suyo.'},
            ]},
            {kind: 'list', items: [
              'Los juegos de Game Boy, Game Boy Color y Game Boy Advance tienen un solo mando, así que sus salas son siempre una multitud. Pasa el mando los convierte en un juego de sofá.',
              'Todos juegan la misma partida al mismo tiempo. En versus, si la conexión de alguien va lenta, el juego muestra **Esperando a** esa persona; en una multitud muestra **Esperando la partida**. Si dos copias se desfasan, muestra **Corrigiendo una desincronización…** y vuelve a poner a todos en la partida del anfitrión.',
              'En versus, **Salir** detiene tu mando para los demás y la partida sigue sin ti. En una multitud tu equipo sigue jugando. El anfitrión puede terminar la partida desde el menú de la sala.',
              'Las salas se crean en un servidor, no como salas globales. Jugar en compañía no suma a tus puntos de juego.',
            ]},
            {kind: 'tip', text: 'Cada persona necesita tener derecho a usar el juego al que juega. Retro nunca comparte el archivo, así que cada jugador trae su propia copia.'},
          ],
        },
        {
          id: 'storage',
          title: 'Dónde se guarda',
          blocks: [
            {kind: 'text', text: 'Tus juegos, partidas, estados guardados y ajustes se guardan en este navegador, en este dispositivo. Nunca se suben, así que nadie los ve, ni siquiera nosotros.'},
            {kind: 'text', text: 'Cuando juegas en compañía, tus jugadas y, para corregir una desincronización, el estado guardado del anfitrión llegan a los demás jugadores a través de nuestros servidores. No se guardan, y el archivo del juego nunca se envía.'},
            {kind: 'list', items: [
              'notsogames.com y la Actividad guardan cada uno lo suyo. Un juego cargado en uno no está en el otro.',
              'Las partidas hechas en la Actividad se quedan en Discord, en ese dispositivo. Aún no se pueden pasar a notsogames.com.',
              'Otro dispositivo u otro navegador empieza vacío.',
              'Una ventana privada guarda tus juegos y partidas solo hasta que se cierra la página, y borrar los datos del sitio lo elimina todo. Retro te avisa cuando este navegador no guarda nada.',
            ]},
            {kind: 'tip', text: '¿Quieres una copia de tu progreso? En notsogames.com, exporta la partida del juego y guarda el archivo.'},
          ],
        },
        {
          id: 'sound',
          title: 'Sonido',
          blocks: [
            {kind: 'text', text: 'Algunos móviles y navegadores solo reproducen sonido después de que toques la página. Si un juego empieza sin sonido, tócalo una vez.'},
            {kind: 'text', text: '**Silenciar** y **Volumen** están en el menú, en **Sonido**.'},
          ],
        },
        {
          id: 'source',
          title: 'Emuladores y código',
          blocks: [
            {kind: 'text', text: 'Retro usa emuladores de código abierto en tu navegador. **Emuladores y código**, abajo del todo en Retro, los muestra con sus licencias.'},
            {kind: 'text', text: 'El código del reproductor, con cada cambio que les hicimos a los emuladores, está en [GitHub](https://github.com/NotSoLLC/notsogames.retro).'},
          ],
        },
      ],
    },

    'linux': {
      title: 'Linux',
      summary: 'Una computadora Linux de verdad que funciona en tu dispositivo, con escritorio, terminales, apps y pantalla.',
      quick: [
        'Linux es Alpine Linux sobre un kernel Linux de verdad, funcionando en tu navegador y en tu propio dispositivo.',
        'El primer arranque descarga unos pocos MB. Unas barras muestran cuánto falta.',
        '**Todas las apps**, el primer botón del dock, abre Python, Node.js, editores, juegos y más.',
        'Las terminales ejecutan todo lo instalado: escribe su nombre.',
        'Activa **Guardar mis cambios** y tus archivos se quedan en este dispositivo para la próxima vez.',
        'Dentro de Linux no hay internet, salvo que le des tu propio servidor Wisp.',
        'En la Actividad puedes compartir tu Linux con el servidor.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Abrir Linux',
          blocks: [
            {kind: 'text', text: 'Linux es una computadora de verdad que funciona en tu navegador: Alpine Linux sobre unkernel, el kernel Linux compilado a WebAssembly. Funciona en tu dispositivo, no en nuestros servidores, así que lo que haces en ella se queda contigo.'},
            {kind: 'list', items: [
              '**En notsogames.com:** abre **Linux** en Juegos, o ve a `notsogames.com/apps/linux`.',
              '**En la Actividad:** usa `/games play` (o pulsa **Trastear** en NotSoBot en el lanzador de apps de Discord y elige **Juegos**) y elige **Linux** en la pestaña Juegos.',
            ]},
            {kind: 'text', text: 'El primer arranque descarga el kernel y los primeros MB del sistema. Tres barras lo muestran: el kernel, los archivos del sistema y el arranque. Después, arranca en un momento.'},
          ],
        },
        {
          id: 'desktop',
          title: 'El escritorio',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Barra superior', value: 'A la izquierda, la app que está al frente. A la derecha, los iconos de red y almacenamiento (pulsa uno para abrir sus ajustes), el reloj y el menú de encendido con **Reiniciar** y **Apagar**.'},
              {label: 'Dock', value: 'Abajo: primero **Todas las apps**, luego Terminal, Pantalla, Sistema, Ajustes y, en la Actividad, Personas. Un punto marca las que tienen una ventana abierta.'},
              {label: 'Ventanas', value: 'Arrastra una por su barra de título, cambia su tamaño desde la esquina inferior derecha, y minimízala, maximízala o ciérrala con los botones de su barra de título. Haz doble clic en una barra de título para maximizarla.'},
            ]},
            {kind: 'text', text: 'En un teléfono, una sola ventana ocupa la pantalla a la vez. El dock cambia entre ellas.'},
            {kind: 'text', text: '**Sistema** muestra cuánto tiempo lleva Linux encendido, su memoria y su disco, y el registro de arranque.'},
          ],
        },
        {
          id: 'apps',
          title: 'Apps',
          blocks: [
            {kind: 'text', text: 'Pulsa **Todas las apps** en el dock y luego una app, o escribe para buscar y pulsa Intro. Cada app se abre en su propia terminal, y la terminal se queda cuando la app termina.'},
            {kind: 'facts', items: [
              {label: 'Código', value: 'Python, Node.js, Lua, SQLite y un compilador de C (`gcc` y `make`)'},
              {label: 'Herramientas', value: 'Vim, Nano, Micro, Procesos (`htop`), Uso del disco (`ncdu`), tmux, Calculadora (`bc`)'},
              {label: 'Multimedia', value: 'ffmpeg e ImageMagick'},
              {label: 'Jugar', value: 'Glimmer, NetHack, Lluvia digital, Tren de vapor, Fortuna, Letras grandes'},
            ]},
            {kind: 'text', text: 'Los programas solo se descargan cuando se ejecutan, así que la primera vez que abres uno grande puede tardar un momento. Todo lo instalado también se ejecuta desde una terminal: escribe su nombre, como `python3` o `git`.'},
          ],
        },
        {
          id: 'terminals',
          title: 'Terminales',
          blocks: [
            {kind: 'text', text: 'Cada terminal es una consola propia. Pulsa **Terminal** en el dock para traer una al frente, o el **+** de la barra de título de una terminal para abrir otra, hasta 6.'},
            {kind: 'text', text: 'Cerrar la ventana de una terminal termina su consola, y escribir `exit` cierra la ventana.'},
          ],
        },
        {
          id: 'files',
          title: 'Archivos',
          blocks: [
            {kind: 'text', text: '**Archivos** en el dock muestra las carpetas de Linux, empezando por tu inicio. Haz clic en una carpeta para abrirla, y en un archivo para elegirlo.'},
            {kind: 'list', items: [
              '**Subir** (o soltar archivos en la ventana) copia archivos de tu dispositivo a la carpeta en la que estás, hasta 64 MB cada uno.',
              '**Descargar** guarda un archivo en tu dispositivo. Una carpeta se descarga como un solo `.tar.gz`.',
              'Abre un archivo de texto para cambiarlo en el **Editor** (Ctrl+S guarda), o una imagen para verla. **Nuevo archivo** crea uno vacío y lo abre.',
              '**Terminal aquí** abre una terminal que ya está en esa carpeta.',
              'Con el teclado: flechas para moverte, Enter para abrir, Retroceso para subir, F2 para cambiar el nombre, Supr para eliminar.',
            ]},
          ],
        },
        {
          id: 'screen',
          title: 'La pantalla',
          blocks: [
            {kind: 'text', text: 'Algunos programas dibujan imágenes en vez de texto, como **Glimmer**. La ventana **Pantalla** se abre sola cuando uno empieza a dibujar.'},
            {kind: 'list', items: [
              'Mientras la Pantalla está al frente, tu teclado y tu ratón van al programa que hay en ella.',
              'Algunos navegadores solo reproducen sonido después de que tocas la página: haz clic en la pantalla una vez si empieza sin sonido. **Silenciar** está en la barra de la Pantalla.',
            ]},
          ],
        },
        {
          id: 'saving',
          title: 'Guardar tus archivos',
          blocks: [
            {kind: 'text', text: 'Con **Guardar mis cambios** activado (Ajustes, **Almacenamiento**), tus archivos y lo que cambies se quedan en este navegador en este dispositivo para la próxima vez. Desactivado, Linux empieza de cero cada vez.'},
            {kind: 'list', items: [
              'No se sube nada: tus archivos nunca salen de tu dispositivo y nadie los ve, ni siquiera nosotros.',
              'notsogames.com y la Actividad guardan cada uno los suyos. Otro dispositivo u otro navegador empieza de cero.',
              'Borrar los datos del sitio, o cerrar una ventana privada, los elimina.',
              '**Empezar de cero** en Ajustes borra todo lo que guardaste y empieza con un sistema nuevo.',
            ]},
          ],
        },
        {
          id: 'network',
          title: 'Internet',
          blocks: [
            {kind: 'text', text: 'Linux no tiene internet. Todo lo que hay en **Todas las apps** funciona sin él.'},
            {kind: 'text', text: 'Para conectarte, pega en Ajustes, **Red**, la dirección de un servidor Wisp que tengas o en el que confíes (una dirección `wss://`). Linux la prueba antes de usarla, y se usa a partir del próximo reinicio. La dirección se queda en tu navegador: nunca la vemos, ni tampoco tu tráfico.'},
            {kind: 'tip', text: 'Discord no deja que las Actividades se conecten a otros servidores, así que un servidor Wisp solo funciona en notsogames.com.'},
          ],
        },
        {
          id: 'sharing',
          title: 'Compartir con el servidor',
          blocks: [
            {kind: 'text', text: 'En la Actividad, abre **Personas** en el dock y pulsa **Empezar a compartir**. Cualquiera en las Actividades del servidor puede unirse desde sus propias Personas, ver tus terminales y tu pantalla, y escribir en ellas. Todo pasa en tu Linux.'},
            {kind: 'list', items: [
              '**Solo yo puedo escribir** deja que los demás miren y señalen sin escribir.',
              '**Quitar** saca a alguien, y **Dejar de compartir** lo termina para todos.',
              'Unirte al de otra persona guarda tu propio Linux hasta que sales.',
              '**Invitar** (mientras compartes) envía un enlace o publica en el canal. Quien invites puede entrar aunque **Dejar entrar a gente nueva** esté apagado.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Máquina', value: 'La memoria, el **Modo rápido** (desactívalo si un programa hace cosas raras) y opciones extra del kernel. Se usan a partir del próximo reinicio.'},
              {label: 'Almacenamiento', value: '**Guardar mis cambios** y **Empezar de cero**.'},
              {label: 'Red', value: 'Tu propio servidor Wisp.'},
              {label: 'Escritorio', value: 'El fondo de pantalla y el tamaño del texto de las terminales. Estos cambian al momento.'},
              {label: 'Acerca de', value: 'Qué ejecuta Linux, y sus licencias y código fuente.'},
            ]},
            {kind: 'text', text: 'Cuando un cambio necesita reiniciar, la parte de abajo de Ajustes lo dice, con un botón **Reiniciar**.'},
          ],
        },
        {
          id: 'requirements',
          title: 'Qué necesita',
          blocks: [
            {kind: 'text', text: 'Linux necesita un navegador reciente: Chrome o Edge 137 o más nuevo, Firefox 153 o más nuevo, o Safari 27 o más nuevo. Funciona en Discord en computadora y en iPhone. En un dispositivo que no puede ejecutarlo, Linux dice qué falta.'},
          ],
        },
        {
          id: 'source',
          title: 'Licencias y código fuente',
          blocks: [
            {kind: 'text', text: 'Linux y sus apps son software libre. En Ajustes, **Acerca de**, está **Licencias y código fuente**: qué ejecuta Linux, la licencia de cada parte y dónde está su código fuente completo, y cómo conseguir una copia.'},
          ],
        },
      ],
    },

    'realm-table': {
      title: 'Realm Table',
      summary: 'Prueba un turno, únete a tus amigos o prepara una aventura de 5E. Puedes empezar con un héroe listo y traer tu ficha después.',
      quick: [
        '¿Es tu primera vez? Elige **Prueba un turno**. Sigue la ruta dorada, apunta al trasgo y tira los dados con Ser Rowan.',
        '¿Tienes invitación? Abre el enlace o elige **Unirse a una mesa**. **Jugar en solitario** inicia una partida temporal.',
        '¿Vas a dirigir? Elige **Dirigir una partida** para practicar como DJ, preparar un mapa o abrir una campaña guardada.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Práctica y biblioteca',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Como jugador', value: 'Ve a las huellas, elige al trasgo y tira los dados. Las tiradas son ejemplos. Acertar o fallar gasta una acción. Pasa el turno a Orin para terminar. Elige **Probar sin pistas** para jugar otro turno con el trasgo al otro lado. Tú eliges la ruta. Si fallas, también cuenta.'},
              {label: 'Como DJ', value: 'Coloca al grupo, cambia a la vista del jugador y revela la entrada. Compara las vistas para comprobar que la nota privada de la llave sigue oculta.'},
              {label: 'Vuelve después', value: 'Puedes salir cuando quieras. **Retomar práctica** conserva tu avance en este dispositivo. En la mesa, abre **Más** y elige **Práctica guiada**. Tu héroe y la campaña quedan intactos.'},
            ]},
            {kind: 'text', text: 'Abre **Biblioteca** y elige **Importar ficha**. Usa un PDF con formulario o texto, un JSON de Realm Table o texto con etiquetas. Revisa los campos excluidos, corrige los demás y decide si incluyes las notas privadas antes de guardar un nuevo héroe.'},
            {kind: 'tip', text: 'Usa **Exportar** para guardar un personaje en JSON o un resumen de campaña. Revisa la sinopsis antes de compartirlo. La **Copia del DJ** es privada e incluye mapas completos, fichas ocultas y estadísticas. Las hojas personales van aparte.'},
            {kind: 'text', text: 'Antes de reemplazar un piso guardado, elige **Guardar copia del piso**. En **Biblioteca**, el DJ puede usar **Restaurar piso** con ese archivo o una copia del DJ de hasta 32 MB. Elige un piso y revisa el mapa. Se crea un borrador privado sin fichas, notas, enlaces de escaleras ni áreas reveladas.'},
          ],
        },
        {
          id: 'playing',
          title: 'Juega un turno',
          blocks: [
            {kind: 'steps', items: [
              'Toca una casilla libre o elige **Mover** para ver los destinos válidos. Puedes **Deshacer** el movimiento antes de atacar.',
              'Toca a un enemigo o elige **Atacar** y selecciona un objetivo. Toca su nombre para cambiar de arma, conjuro u objetivo. Revisa la distancia, la cobertura y el coste.',
              'Elige **Tirar ataque** o **Lanzar** cuando quieras actuar. Si hay un obstáculo o el objetivo está lejos, cancela y acércate.',
              'Abre **Más** para consultar la **Ficha**, los conjuros y otras acciones. **Tirar dados** abre el **Historial**, donde puedes introducir una tirada de tu ficha de papel.',
              'Elige **Fin del turno** para dar paso al siguiente personaje.',
            ]},
            {kind: 'tip', text: 'Si el DJ pide **Ventaja** o **Desventaja**, elígela antes de tirar. Las tiradas públicas aparecen en **Historial**.'},
          ],
        },
        {
          id: 'editing',
          title: 'Prepara una mesa',
          blocks: [
            {kind: 'steps', items: [
              'Elige **Dirigir una partida** y luego **Nueva campaña**. Elige la comunidad que guardará la campaña, el mapa inicial y un nombre. En **Más opciones** puedes añadir una sinopsis o un héroe.',
              'Elige **Guardar y preparar**. Preparar el mapa no inicia el combate ni cuenta como sesión. Espera a ver **Guardado** antes de salir.',
              'En **Editar mapa**, usa **Seleccionar** para elegir una ficha o **Importar mapa** para cargar una imagen. Añade **Muros y puertas** y usa **Niebla de guerra** para revelar solo la entrada.',
              'Abre **Más** para ver las **Herramientas del mapa**. Usa **Dibujar y anotar** para las notas, **Iluminación** para cambiar el ambiente y **Escaleras** para conectar pisos. Guarda los secretos en notas privadas del DJ.',
              'Comprueba la **Vista del jugador** antes de mostrar el mapa al grupo. Elige **Listo** para salir del editor.',
            ]},
            {kind: 'tip', text: '¿No tienes comunidad? **Abrir mesa de prueba** crea una mesa temporal. Con **Guardar mapa**, descarga el piso actual o añade un borrador privado a una campaña que dirijas. Guarda cada piso por separado. Las fichas, notas y conexiones entre pisos no se copian.'},
          ],
        },
        {
          id: 'scanning',
          title: 'Convierte una imagen en mapa',
          blocks: [
            {kind: 'steps', items: [
              'En **Elegir**, usa una imagen, un archivo Universal VTT compatible o el ejemplo. Importa desde una campaña para guardar varios pisos juntos.',
              'En **Revisar**, alinea la cuadrícula de cada piso con las casillas impresas. Revisa las paredes ámbar y las puertas azules. Prueba a caminar desde el punto verde y corrige los pasos bloqueados.',
              'Elige **Cuadrícula** para omitir las paredes automáticas o **Imagen** para usar una referencia sin movimiento táctico.',
              'En **Colocar**, guarda el borrador privado. Revela la entrada y comprueba la vista del jugador. En una campaña o sala en vivo, elige **Mostrar al grupo** cuando el mapa esté listo.',
            ]},
            {kind: 'text', text: 'Si solo se guardan algunos pisos, **Reintentar** completa la importación y conecta las escaleras. **Conservar pisos** te permite salir con lo que ya se guardó.'},
            {kind: 'tip', text: '**Borra los secretos de la imagen original.** El grupo recibe la imagen completa, incluso lo que hay bajo la niebla. Añade las pistas privadas como notas del DJ.'},
          ],
        },
        {
          id: 'coop',
          title: 'Invita al grupo',
          blocks: [
            {kind: 'steps', items: [
              'Las salas vinculadas a una campaña guardada requieren invitación. Abre el piso correcto, elige **Invitar al grupo** y envía el enlace en privado con **Invitar**. Quien lo reciba puede reenviarlo.',
              'Los jugadores pueden usar un héroe listo o elegir uno de la bóveda en **Grupo**. También pueden usar una ficha de papel y tirar dados manualmente.',
              'El DJ elige **Iniciar mesa** cuando todo el grupo está listo. Ahí se cuenta la sesión de campaña. Usa **Iniciar combate** por separado cuando empiece el encuentro.',
            ]},
            {kind: 'text', text: 'Para jugar una partida abierta de **Dungeon Delve**, elige **Unirse a una mesa** y luego **Buscar mesa**. Elige una sala con una plaza libre.'},
            {kind: 'text', text: 'Si llegas tarde, elige **Ocupar asiento**. Cuando el DJ pida una prueba, elige **Tirar prueba** una vez. Fuera de combate, **Usar escaleras** en una casilla enlazada mueve a todo el grupo. Elige **Volver a la mesa** para regresar a una sala activa.'},
            {kind: 'text', text: 'Si falla el guardado, usa **Reintentar guardado**. Si otro cambio se guardó antes, elige **Descargar registro del piso** antes de salir. El registro privado sirve para comparar y no permite restaurar el piso. Abre la campaña para ver la última versión.'},
            {kind: 'tip', text: 'Usa **Retomar mesa** para preparar la próxima partida. Las partidas en solitario y las mesas de prueba terminan al salir.'},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'En el mapa', value: 'Mueve el cursor con las flechas. Pulsa `Enter` para elegir una casilla y `Esc` para volver a los controles.'},
              {label: 'Atajos del DJ', value: '`E` alterna entre jugar y editar el mapa. Mantén `V` para ver como jugador. Deshaz un cambio con `Ctrl+Z` o `Cmd+Z` en Mac.'},
              {label: 'Mando', value: 'Usa la cruceta para moverte, **A** para elegir y **B** para volver. Como DJ, pulsa **Y** para cambiar de modo.'},
            ]},
          ],
        },
      ],
    },
    'tic-tac-toe': {
      title: 'Tres en Raya',
      summary: 'Tres formas de alinear tres: Clásico al mejor de N con variante Desvanecer, Cubos anidados y Metatablero 9×9.',
      quick: [
        'Coloca X u O por turnos.',
        'Clásico juega al mejor de 1, 3 o 5; **Desvanecer** borra tu marca más antigua al colocar la cuarta.',
        'Anidado apila tamaños S, M y L; descubrir una línea rival pierde al instante.',
        'Metatablero envía al rival al minitablero correspondiente a tu casilla.',
      ],
      sections: [
        {id: 'starting', title: 'Empezar una partida', blocks: [{kind: 'text', text: 'Crea una sala para 2 jugadores o reta a NotSoBot y Pasa y Juega.'}]},
        {id: 'classic', title: 'Clásico y Desvanecer', blocks: [{kind: 'text', text: 'Consigue tres en raya. En **Desvanecer**, solo conservas 3 marcas activas a la vez.'}]},
        {id: 'nested', title: 'Cubos anidados', blocks: [{kind: 'text', text: 'Coloca piezas desde tu reserva o desliza una pieza superior sobre un espacio libre o más pequeño.'}]},
        {id: 'ultimate', title: 'Metatablero 9×9', blocks: [{kind: 'text', text: 'Gana minitableros para reclamar el tablero grande.'}]},
        {id: 'settings', title: 'Ajustes', blocks: [{kind: 'facts', items: [{label: 'Modos', value: 'Clásico, Anidado, Metatablero'}]}]},
        {id: 'rooms', title: 'Salas y puntos', blocks: [{kind: 'text', text: 'Las partidas puntuadas requieren al menos 8 jugadas (5 en Mejor de 1).'}]},
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'Las flechas se mueven entre las casillas, **Inicio** y **Fin** saltan a la primera y a la última, y **Enter** o **Espacio** juega la casilla. **Escape** suelta la pieza elegida en Anidado, y sale del tablero pequeño en Ultimate.'},
              {label: 'Mando', value: 'La cruceta o el stick izquierdo se mueven entre las casillas y **A** pone tu marca. En Anidado, abajo desde el tablero llega a tus vasos, donde izquierda y derecha eligen un tamaño y **A** lo toma. **Start** es **Rendirse**, que antes pregunta.'},
            ]},
          ],
        },
      ],
    },

    'reversi': {
      title: 'Reversi',
      summary: 'Encierra fichas rivales entre las tuyas en línea recta o diagonal en tableros 8×8 o 6×6.',
      quick: [
        'Coloca una ficha encerrando al menos una línea de fichas rivales.',
        'Todas las fichas encerradas se voltean a tu color.',
        'Si no tienes jugadas válidas, el turno pasa automáticamente.',
        'Gana quien tenga más fichas al terminar.',
      ],
      sections: [
        {id: 'starting', title: 'Inicio', blocks: [{kind: 'text', text: 'Elige tablero 8×8 o 6×6 rápido. Oscuras mueven primero.'}]},
        {id: 'playing', title: 'Encierres y volteos', blocks: [{kind: 'text', text: 'Los puntos guía marcan cada casilla legal.'}]},
        {id: 'corners', title: 'Esquinas y bordes', blocks: [{kind: 'text', text: 'Las esquinas nunca se pueden voltear una vez ocupadas.'}]},
        {id: 'passing', title: 'Pase automático', blocks: [{kind: 'text', text: 'Cuando un jugador no tiene capturas, su turno pasa al otro.'}]},
        {id: 'settings', title: 'Ajustes', blocks: [{kind: 'facts', items: [{label: 'Tamaños', value: '8×8 o 6×6'}]}]},
        {id: 'rooms', title: 'Salas y puntos', blocks: [{kind: 'text', text: 'Mínimo de 14 movimientos en 8×8 o 10 en 6×6 para puntuar.'}]},
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'Las flechas se mueven entre las casillas y **Enter** o **Espacio** coloca una ficha.'},
              {label: 'Mando', value: 'La cruceta o el stick izquierdo se mueven entre las casillas y **A** coloca tu ficha. **Start** es **Rendirse**, que antes pregunta.'},
            ]},
          ],
        },
      ],
    },

    'president': {
      title: 'Presidente',
      summary: 'Suelta tu mano en grupos de un mismo valor que suben. Quien sale primero es presidente la mano siguiente; quien sale último, el becario.',
      quick: [
        'El 3 de tréboles sale en la primera mano: juega una carta, una pareja, un trío o un póker de un valor.',
        'Responde con el mismo número de cartas de un valor más alto, o pasa. Después de pasar aún puedes jugar cuando te vuelva el turno.',
        'Cuando todos los demás pasan seguidos, las cartas se retiran y quien jugó último sale con lo que quiera.',
        'Cada mano paga puestos: un punto por cada asiento que terminas por delante. Gana quien más sume tras la última mano.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [{kind: 'text', text: 'Juegan de tres a seis; los asientos de NotSoBot completan la mesa. Se reparten todas las cartas, así que algunos asientos tienen una más. El 2 es el valor más alto, luego el as y así hasta el 3.'}],
        },
        {
          id: 'playing',
          title: 'Jugar una baza',
          blocks: [{kind: 'steps', items: ['Selecciona las cartas en tu mano (toca o arrastra por encima) y pulsa Jugar.', 'Gana a la mesa con tantas cartas de un valor más alto, o pasa. Pasar no es definitivo: si alguien juega después de ti, el turno vuelve a ti.', 'Una baza acaba cuando todos los demás que tienen cartas pasan seguidos desde la última jugada. Quien jugó último sale en la siguiente; si acaba de salir, sale el siguiente asiento con cartas.']}],
        },
        {
          id: 'exchange',
          title: 'Títulos e intercambio',
          blocks: [
            {kind: 'text', text: 'Desde la segunda mano el orden de salida da títulos: Presidente, Vicepresidente, Ciudadano, Secretario y Becario. Antes de jugar, el becario da al presidente sus dos cartas más altas y el presidente le devuelve dos cualesquiera; con cuatro o más asientos, el secretario y el vicepresidente cambian una carta igual. Sale el becario.'},
            {kind: 'tip', text: 'Los títulos pasan a la revancha, así que su primera mano también empieza con intercambio.'},
          ],
        },
        {
          id: 'revolution',
          title: 'Revolución (regla de la casa)',
          blocks: [{kind: 'text', text: 'Con Revolución activada, jugar un póker da la vuelta a los valores: el 3 gana al 4 y el 2 es el más bajo. Otro póker los devuelve; la mano siguiente empieza en el orden normal.'}],
        },
        {
          id: 'helper',
          title: 'La ayuda de jugadas',
          blocks: [{kind: 'text', text: 'La fila sobre tu mano recorre las jugadas que puedes hacer ahora, de la más barata a la más cara. Recorrerlas selecciona una jugada; nunca la juega. La línea sobre la mesa dice por qué una selección no vale.'}],
        },
        {
          id: 'keys',
          title: 'Teclas y mando',
          blocks: [{kind: 'facts', items: [{label: 'Flechas', value: 'Recorre tu mano; arriba y abajo cambian de fila'}, {label: 'Espacio o A', value: 'Selecciona o quita una carta'}, {label: 'Intro o X', value: 'Juega la selección'}, {label: 'P o Y', value: 'Pasa'}, {label: '[ y ] o LB y RB', value: 'Jugada anterior y siguiente'}, {label: 'S o Select', value: 'Ordena por valor o por combinación'}, {label: 'Escape o B', value: 'Quita la selección'}]}],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [{kind: 'facts', items: [{label: 'Manos', value: '3, 5 (por defecto) o 7'}, {label: 'Reloj de turno', value: '30 s por defecto, 15 s, 60 s, o sin reloj en salas de servidor. Un turno agotado pasa, o sale con tu carta más baja'}, {label: 'Revolución', value: 'Desactivada por defecto'}, {label: 'Pasar es definitivo', value: 'Desactivado por defecto. Activado, quien pasa se queda fuera el resto de la baza'}]}],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos',
          blocks: [{kind: 'text', text: 'Los puestos pagan puntos de juego según los totales finales. NotSoBot nunca gana puntos para las personas.'}],
        },
      ],
    },

    'big-two': {
      title: 'Big Two',
      summary: 'Sube con cartas sueltas, parejas, tríos y jugadas de cinco. Cada carta que tengas cuando alguien sale es penalización.',
      quick: [
        'El 3 de diamantes sale y debe ir en la primera jugada.',
        'Gana a la mesa con el mismo tipo de jugada, más alta. Las jugadas de cinco ganan a jugadas de cinco más bajas.',
        'Los palos desempatan: diamantes, tréboles, corazones, picas (el más alto). El 2 es el valor más alto.',
        'La mano acaba cuando alguien sale; los demás suman un punto de penalización por carta. Gana el total más bajo.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [{kind: 'text', text: 'Juegan de dos a cuatro; los asientos de NotSoBot completan la mesa. Cada uno recibe 13 cartas; con menos de cuatro asientos el resto queda sin repartir y sin ver. Si el 3 de diamantes no se repartió, sale la carta más baja repartida. En las manos siguientes sale quien ganó la anterior.'}],
        },
        {
          id: 'playing',
          title: 'Jugar una baza',
          blocks: [{kind: 'steps', items: ['Sal con una carta, una pareja, un trío o una jugada de cinco.', 'Responde con el mismo tipo y número de cartas que le gane, o pasa. Si alguien juega después de ti, puedes volver a jugar cuando te llegue el turno.', 'Cuando todos los demás pasan seguidos, quien jugó último sale con lo que quiera.']}],
        },
        {
          id: 'five-card',
          title: 'Jugadas de cinco',
          blocks: [
            {kind: 'list', items: ['Escalera: cinco valores seguidos, de 3-4-5-6-7 a 10-J-Q-K-A. Ninguna escalera lleva un 2.', 'Color: cinco de un palo, comparado primero por el palo (picas el más alto) y luego por la carta más alta y las siguientes.', 'Full: un trío y una pareja, comparado por el trío.', 'Póker y una carta cualquiera, comparado por el póker.', 'Escalera de color: comparada por la carta más alta y luego su palo.']},
            {kind: 'text', text: 'Cada tipo gana a todos los que están por encima en esta lista.'},
          ],
        },
        {
          id: 'scoring',
          title: 'Penalizaciones',
          blocks: [{kind: 'facts', items: [{label: 'De 1 a 9 cartas', value: 'Un punto cada una'}, {label: 'De 10 a 12 cartas', value: 'Dos puntos cada una'}, {label: '13 cartas', value: 'Tres puntos cada una'}]}],
        },
        {
          id: 'helper',
          title: 'La ayuda de jugadas',
          blocks: [{kind: 'text', text: 'La fila sobre tu mano recorre las jugadas que puedes hacer ahora, de la más barata a la más cara. Recorrerlas selecciona una jugada; nunca la juega. La línea sobre la mesa dice por qué una selección no vale.'}],
        },
        {
          id: 'keys',
          title: 'Teclas y mando',
          blocks: [{kind: 'facts', items: [{label: 'Flechas', value: 'Recorre tu mano; arriba y abajo cambian de fila'}, {label: 'Espacio o A', value: 'Selecciona o quita una carta'}, {label: 'Intro o X', value: 'Juega la selección'}, {label: 'P o Y', value: 'Pasa'}, {label: '[ y ] o LB y RB', value: 'Jugada anterior y siguiente'}, {label: 'S o Select', value: 'Ordena por valor o por combinación'}, {label: 'Escape o B', value: 'Quita la selección'}]}],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [{kind: 'facts', items: [{label: 'Manos', value: '1 (por defecto), 3 o 5'}, {label: 'Reloj de turno', value: '30 s por defecto, 15 s, 60 s, o sin reloj en salas de servidor. Un turno agotado pasa, o sale con tu carta más baja'}, {label: 'Pasar es definitivo', value: 'Desactivado por defecto. Activado, quien pasa se queda fuera el resto de la baza'}]}],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos',
          blocks: [{kind: 'text', text: 'Con una mano, los puestos van por quién tiene menos cartas; con más, por el total de penalización más bajo. Los puestos pagan puntos de juego; NotSoBot nunca gana puntos para las personas.'}],
        },
      ],
    },

    'whist': {
      title: 'Whist',
      summary: 'El clásico juego de bazas por parejas: la última carta del que reparte marca el triunfo y cada baza pasada la sexta puntúa.',
      quick: [
        'Juegan cuatro en dos equipos; los compañeros se sientan enfrente.',
        'La última carta del que reparte se pone boca arriba: su palo es el triunfo de la mano.',
        'Sigue el palo de salida si puedes. Si no, juega cualquier carta, un triunfo para ganarla.',
        'Tu equipo suma un punto por cada baza pasada la sexta. Gana el primer equipo que llegue a 5.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [{kind: 'text', text: 'El Whist necesita cuatro asientos: Empezar llena los vacíos con NotSoBots. Los asientos de enfrente son compañeros, marcados con la misma estrella o luna. Cada uno recibe 13 cartas. La última carta del que reparte se ve en el hueco del triunfo hasta que la juega.'}],
        },
        {
          id: 'playing',
          title: 'Jugar una baza',
          blocks: [{kind: 'steps', items: ['Sale el jugador a la izquierda del que reparte, con cualquier carta.', 'Por turno, cada uno sigue el palo de salida si puede; si no, juega cualquier carta.', 'Gana la baza el triunfo más alto o, si no hay triunfo, la carta más alta del palo de salida.', 'Quien gana la baza sale en la siguiente.']}],
        },
        {
          id: 'scoring',
          title: 'Puntuación',
          blocks: [{kind: 'text', text: 'Tras 13 bazas, cada equipo cuenta las suyas. Las seis primeras no puntúan; cada baza pasada la sexta vale un punto. La puntuación se ve entre manos y reparte el siguiente.'}],
        },
        {
          id: 'winning',
          title: 'Ganar',
          blocks: [{kind: 'text', text: 'El primer equipo que llega al objetivo (5 o 7) gana el juego. Al mejor de tres, la puntuación vuelve a cero tras cada juego y dos juegos ganan la partida.'}],
        },
        {
          id: 'keys',
          title: 'Teclas y mando',
          blocks: [{kind: 'facts', items: [{label: 'Flechas', value: 'Moverse por tu mano, arriba y abajo entre sus filas'}, {label: 'Intro, Espacio o A', value: 'Levantar una carta y luego jugarla'}, {label: 'L o Y', value: 'Mantener para ver la última baza'}]}],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [{kind: 'facts', items: [{label: 'Jugar a', value: '5 (por defecto) o 7 puntos'}, {label: 'Partida', value: 'Un juego (por defecto) o al mejor de tres, en Reglas de la casa'}, {label: 'Reloj del turno', value: '30 s por defecto, 15 s, 60 s o sin reloj en salas de servidor. Si se acaba, se juega tu carta válida más baja'}]}],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos',
          blocks: [{kind: 'text', text: 'Los puestos dan puntos de juego como una partida de dos equipos. Un equipo de NotSoBots nunca gana puntos para las personas.'}],
        },
      ],
    },

    'truco': {
      title: 'Truco',
      summary: 'Tres cartas y la oportunidad de farolear. Juega al Argentino, Paulista o Mineiro, hasta con seis jugadores en el Argentino.',
      quick: [
        'Juega mano a mano, en parejas o, en el Argentino, en dos tríos.',
        'Cada uno recibe tres cartas. No hace falta seguir el palo: juega cualquier carta y gana dos de tres bazas para llevarte la mano.',
        'Sube lo que vale la mano en tu turno con Truco, o retírate para no mostrar tus cartas.',
        'El Argentino tiene Envido. El Paulista usa una vira para definir las manillas. El Mineiro tiene cuatro manillas fijas.',
        'Juega solo contra NotSoBot en Fácil, Normal o Difícil.',
        'Los puestos dan [puntos de juego](guide:game-points) como partida individual o por equipos. NotSoBot nunca gana puntos para las personas.',
      ],
      ruleSets: {
        argentino: [
          'Tres cartas españolas cada uno. Juega cualquiera: no se sigue palo y dos de tres bazas ganan la mano.',
          'Las más altas: 1♠, 1♣, 7♠, 7♦, luego 3, 2, 1♥/1♦, 12, 11, 10, 7♥/7♣, 6, 5, 4.',
          'En tu primer turno puedes cantar Envido por puntos extra con tus dos mejores cartas del mismo palo (10, 11 y 12 valen 0, más 20 por par).',
          'Canta Truco en tu turno para subir a 2, Retruco a 3 y Vale cuatro a 4. Responde Quiero, No quiero o sube.',
          'El Argentino se juega a 30 o 15 puntos. Con seis jugadores, desde los 5 puntos hasta que falten 5, alternen redondas y pica-pica.',
        ],
        paulista: [
          'Tres cartas francesas cada uno y una vira boca arriba. El valor justo encima de la vira son las cuatro manilhas (♣ > ♥ > ♠ > ♦).',
          'Las demás van de 3 (la más alta) a 2, A, K, J, Q, 7, 6, 5, 4.',
          'No hay envido. Dos de tres bazas ganan la mano.',
          'Canta Truco en tu turno para subir a 3, Seis a 6, Nove a 9 y Doze a 12. Responde Aceitar, Correr o sube.',
          'El primero en llegar a 12 puntos gana el juego. Con 11, mira tus cartas y elige Jogar por 3 o Correr por 1.',
        ],
        mineiro: [
          'Las más altas son 4♣ > 7♥ > A♠ > 7♦, en ese orden. No hay vira. Las demás se ordenan 3 > 2 > A > K > J > Q > 7 > 6 > 5 > 4.',
          'Cada mano vale 2. Sube a 4 con Truco, luego a 6 con Seis, a 10 con Dez y a 12 con Doze.',
          'Con la subida a ocho, los valores son 4, 8 y 12. Aceitar acepta el canto. Correr concede al rival el valor anterior.',
          'Con 10 puntos, los compañeros pueden ver sus cartas entre sí. Elige Jogar para disputar 4 o Correr para ceder 2. No se puede subir.',
          'Con 10 iguales, elige una carta boca abajo. Se revela al jugarla. No hay señas ni subidas. Gana quien llega a 12.',
        ],
      },
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [{kind: 'text', text: 'Invita amigos o añade NotSoBots antes de empezar. Juega mano a mano, en parejas con tu compañero enfrente o en dos tríos que se sientan intercalados en el Argentino. Se reparten tres cartas por jugador de una baraja de 40. Puedes jugar cualquier palo.'}],
        },
        {
          id: 'playing',
          title: 'Jugar una mano',
          blocks: [{kind: 'steps', items: ['Sale el jugador a la derecha del que reparte (mano) con cualquier carta.', 'Cada baza es para la carta más alta. Si ambos lados empatan en la más alta, la baza queda parda.', 'Gana dos bazas para llevarte la mano. Si se empata la primera, decide la segunda; si empata otra, gana quien se llevó la primera.', 'Si empatan las tres bazas, en el Argentino gana el equipo del mano. En el Paulista y el Mineiro nadie suma.']}],
        },
        {
          id: 'argentino',
          title: 'Truco Argentino',
          blocks: [{kind: 'list', items: ['Las cartas españolas ordenan de mayor a menor: **1♠ > 1♣ > 7♠ > 7♦ > 3 > 2 > 1♥/1♦ > 12 > 11 > 10 > 7♥/7♣ > 6 > 5 > 4**.', 'Una mano sin cantar vale 1 punto. En tu turno canta **Truco** (2); el otro lado responde **Quiero**, **No quiero** (entrega la mano) o sube con **Retruco** (3) y **Vale cuatro** (4).', 'El lado que subió no vuelve a subir hasta que responda el rival. Cantar **Mazo** en tu turno cierra la mano con el valor actual.', 'El primer lado en llegar a 30 puntos (o 15) gana la partida.']}],
        },
        {
          id: 'pica-pica',
          title: 'Seis jugadores y pica-pica',
          blocks: [{kind: 'list', items: ['Con seis jugadores en el Argentino, los dos equipos se sientan intercalados. En la **redonda** juegan los seis.', 'Si el equipo que va ganando tiene de 5 a 24 puntos en una partida a 30, o de 5 a 9 en una a 15, el siguiente reparto es **pica-pica**. Luego se alterna con redondas. Cuando faltan 5 puntos solo se juegan redondas.', 'En un solo reparto se juegan tres duelos. El mano juega contra el de enfrente y siguen las otras dos parejas por turno. Solo pueden jugar y cantar los dos del duelo. No hay señas.', 'Cada duelo suma directamente al equipo. La **Falta envido** aceptada vale 6 puntos en total. La partida termina en cuanto un equipo llega a la meta.']}],
        },
        {
          id: 'envido',
          title: 'Envido y Flor',
          blocks: [{kind: 'list', items: ['En Argentino, antes de jugar tu carta de la primera baza y antes de responder un Truco abierto, puedes cantar **Envido** (2), **Real envido** (3) o **Falta envido** (los puntos que le faltan al líder).', 'Tu envido suma tus dos cartas más altas del mismo palo más 20 (10, 11 y 12 valen 0), o tu carta más alta si las tres son de distinto palo. Los empates son del mano.', 'Si se cantó Truco antes del envido, el que responde puede cantar envido primero: se resuelve el envido y luego sigue el Truco.', 'Con **Flor** activada en Reglas de la casa, tres cartas del mismo palo cantan 3 puntos (o 6 si ambos lados tienen flor) en lugar del envido.', 'Con **Contraflor**, si ambos tienen flor, pueden jugar por 4 o subir a 6 (**T**). **Al resto** (**R**) apuesta lo que le falta al puntero para ganar. Al achicarse se ceden 3 en la flor, 4 en el aumento o 6 si se cantó al resto después de la contraflor.']}],
        },
        {
          id: 'paulista',
          title: 'Truco Paulista',
          blocks: [{kind: 'list', items: ['Usa 40 cartas francesas ordenadas **3 > 2 > A > K > J > Q > 7 > 6 > 5 > 4**, más la **vira** boca arriba junto al pozo en cada mano.', 'El valor inmediatamente superior a la vira (del 3 pasa al 4) son las cuatro **manilhas**, ordenadas por palo: **tréboles (♣) > corazones (♥) > picas (♠) > diamantes (♦)**.', 'Los cantos suben de tres en tres: **Truco** (3), **Seis** (6), **Nove** (9) y **Doze** (12), respondidos con **Aceitar** o **Correr**. No hay envido.', 'Los juegos van a 12 puntos, a un juego o al mejor de tres.']}],
        },
        {
          id: 'eleven',
          title: 'Mão de onze',
          blocks: [{kind: 'text', text: 'En Paulista, cuando un lado llega a 11 puntos, mira sus cartas antes de jugar y elige **Jogar** (jugar la mano por 3 puntos) o **Correr** (dar 1 punto al rival). Si ambos están en 11, la mano vale 1 punto sin truco. Con **Mano de hierro a ciegas**, nadie ve las cartas hasta que se juegan.'}, {kind: 'text', text: 'Si se permite **Jugar tapado**, a partir de la segunda baza levanta una carta y pulsa el ojo tachado (**C**). Pierde contra toda carta descubierta y queda oculta. Esta opción se desactiva en una mano a ciegas.'}],
        },
        {
          id: 'mineiro',
          title: 'Truco Mineiro',
          blocks: [{kind: 'list', items: ['Las más altas son **4♣ > 7♥ > A♠ > 7♦**, en ese orden. No hay vira. Las demás se ordenan **3 > 2 > A > K > J > Q > 7 > 6 > 5 > 4**.', 'Cada mano vale 2. Sube a 4 con **Truco**, luego a 6 con **Seis**, a 10 con **Dez** y a 12 con **Doze**.', 'Con la subida a ocho, los valores son 4, 8 y 12. **Aceitar** acepta el canto. **Correr** concede al rival el valor anterior.', 'Con 10 puntos, los compañeros pueden ver sus cartas entre sí. Elige **Jogar** para disputar 4 o **Correr** para ceder 2. No se puede subir.', 'Con 10 iguales, elige una carta boca abajo. Se revela al jugarla. No hay señas ni subidas. Gana quien llega a 12.']}],
        },
        {
          id: 'keys',
          title: 'Teclas y mando',
          blocks: [{kind: 'facts', items: [{label: 'Flechas o cruceta', value: 'Recorre tu mano y los botones de canto'}, {label: 'Intro, Espacio o A', value: 'Levanta una carta y luego juégala'}, {label: 'T', value: 'Cantar Truco o subir'}, {label: 'Q', value: 'Quiero o Aceitar'}, {label: 'N', value: 'No quiero, Correr o Mazo'}, {label: 'E, luego 1, 2 o 3', value: 'Abrir cantos de Envido (E o Esc vuelve)'}, {label: 'F', value: 'Cantar Flor (si está activa)'}, {label: 'L o Y', value: 'Mantener para ver la última baza'}, {label: 'R', value: 'Cantar Contraflor al resto'}, {label: 'S, luego 1–4', value: 'Hacer una seña al equipo'}, {label: 'C', value: 'Jugar la carta elegida boca abajo cuando se permita'}]}],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [{kind: 'facts', items: [{label: 'Reglas', value: 'Argentino, Paulista o Mineiro'}, {label: 'Puntos para ganar', value: '30 o 15 en el Argentino. Las variantes brasileñas se juegan a 12, a un juego o al mejor de tres.'}, {label: 'Reglas de la casa', value: 'El Argentino ofrece Flor y Contraflor. El Paulista permite jugar a ciegas con 11 iguales. El Mineiro ofrece la subida a ocho. En ambos brasileños se puede activar el juego tapado desde la segunda baza.'}, {label: 'Señas de equipo', value: 'Una vez por mano, en tu turno, toca la mano o pulsa S y elige del 1 al 4 para avisar a tu equipo si tienes la mejor carta, un tres, un siete o nada.'}, {label: 'Reloj del turno', value: '30 segundos por defecto, 15, 60 o sin reloj en salas de servidor.'}]}],
        },
        {
          id: 'solo',
          title: 'Jugar solo',
          blocks: [{kind: 'text', text: 'Elige Fácil, Normal o Difícil y juega contra NotSoBots. El Argentino admite dos, cuatro o seis jugadores. El Paulista y el Mineiro admiten dos o cuatro. En solitario se guardan tus victorias, sin reloj ni puntos de juego.'}],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos',
          blocks: [{kind: 'text', text: 'Los puestos dan [puntos de juego](guide:game-points) como partida individual o por equipos. NotSoBot nunca gana puntos para las personas.'}],
        },
      ],
    },

    'dou-dizhu': {
      title: 'Dou Dizhu',
      summary: 'Tres jugadores, un terrateniente contra dos campesinos: puja por tres cartas más y quédate sin cartas antes que nadie.',
      quick: [
        'Cada jugador puja una vez, 1, 2 o 3, o pasa. Quien más puja es el terrateniente y se lleva las tres cartas de la mesa, a la vista de todos.',
        'El terrateniente sale. Supera la mesa con una jugada del mismo tipo y tamaño, más alta, o pasa.',
        'Una bomba (cuatro iguales) gana a todo salvo a una bomba más alta o al cohete. El cohete (los dos comodines) gana a todo.',
        'El terrateniente gana si se queda sin cartas primero; los campesinos ganan juntos cuando lo hace cualquiera de los dos.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [{kind: 'text', text: 'Juegan exactamente tres; los asientos de NotSoBot completan la mesa. La baraja tiene 54 cartas con dos comodines. Cada uno recibe 17 cartas y tres quedan boca abajo en la mesa. Las cartas van del 3 (la más baja) al as, luego el 2, el comodín pequeño y el comodín grande. Los palos no cuentan.'}],
        },
        {
          id: 'auction',
          title: 'La subasta',
          blocks: [{kind: 'steps', items: ['El primero en pujar cambia en cada reparto. En una sola vuelta, cada jugador puja 1, 2 o 3, por encima de la puja anterior, o pasa.', 'Una puja de 3 cierra la subasta al momento. Si no, gana la puja más alta.', 'El ganador es el terrateniente: las tres cartas se ponen boca arriba y pasan a su mano, 20 cartas contra 17 y 17.', 'Si los tres pasan, se reparte de nuevo. Tras tres repartos anulados, el primero en pujar es el terrateniente con 1.']}],
        },
        {
          id: 'playing',
          title: 'Jugar una baza',
          blocks: [{kind: 'steps', items: ['El terrateniente sale con cualquier combinación.', 'Por turnos, cada jugador la supera con el mismo tipo y el mismo número de cartas, más alto, o pasa. Pasar no es definitivo: puedes jugar cuando el turno vuelva.', 'Cuando los otros dos pasan seguidos, el último que jugó sale con lo que quiera.', 'El reparto termina en cuanto alguien juega su última carta.']}],
        },
        {
          id: 'combos',
          title: 'Combinaciones',
          blocks: [{kind: 'list', items: ['Carta suelta, pareja, trío.', 'Trío con una carta o trío con una pareja. El trío decide el valor.', 'Escalera de cinco o más cartas sueltas; tres o más parejas seguidas. Ni el 2 ni los comodines entran en una escalera.', 'Avión: dos o más tríos seguidos, solos, con una carta suelta por trío o con una pareja por trío.', 'Póker con dos cartas sueltas o póker con dos parejas. No es una bomba.']}],
        },
        {
          id: 'bombs',
          title: 'Bombas y el cohete',
          blocks: [{kind: 'text', text: 'Cuatro iguales son una bomba: gana a cualquier jugada que no sea una bomba, y una bomba más alta gana a una más baja. Los dos comodines juntos son el cohete, que gana a todo. Cada bomba y el cohete doblan el reparto.'}],
        },
        {
          id: 'scoring',
          title: 'Puntuación',
          blocks: [{kind: 'list', items: ['El reparto vale la puja ganadora, doblada por cada bomba y por el cohete.', 'Primavera: el terrateniente se queda sin cartas y ningún campesino jugó una carta. El reparto se dobla.', 'Antiprimavera: un campesino se queda sin cartas y el terrateniente solo jugó su primera salida. El reparto se dobla.', 'Si gana el terrateniente, suma el doble del reparto y cada campesino lo pierde una vez. Si ganan los campesinos, cada uno lo suma una vez y el terrateniente lo pierde dos veces.', 'Gana el total más alto tras el último reparto.']}],
        },
        {
          id: 'helper',
          title: 'La ayuda de jugadas',
          blocks: [{kind: 'text', text: 'La fila sobre tu mano recorre las jugadas que puedes hacer ahora. Toca antes una o dos cartas y recorre solo las jugadas que llevan esos valores, la más grande primero, así un avión con sus alas sale en un par de toques. Recorrer selecciona una jugada; nunca la juega. La línea sobre la mesa dice por qué una selección no vale.'}],
        },
        {
          id: 'keys',
          title: 'Teclas y mando',
          blocks: [{kind: 'facts', items: [{label: 'Flechas', value: 'Recorre tu mano; arriba y abajo cambian de fila'}, {label: 'Espacio o A', value: 'Selecciona o quita una carta'}, {label: 'Intro o X', value: 'Juega la selección'}, {label: 'P o Y', value: 'Pasa'}, {label: '[ y ] o LB y RB', value: 'Jugada anterior y siguiente'}, {label: 'S o Select', value: 'Ordena por valor o por combinación'}, {label: 'Escape o B', value: 'Quita la selección'}, {label: '1, 2 o 3', value: 'Pujar en la subasta (P pasa)'}]}],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [{kind: 'facts', items: [{label: 'Repartos', value: '3, 6 (por defecto) o 9'}, {label: 'Reloj de turno', value: '30 s por defecto, 15 s, 60 s, o sin reloj en salas de servidor. Un turno agotado pasa, o sale con tu carta más baja'}]}],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos',
          blocks: [{kind: 'text', text: 'Los puestos pagan puntos de juego según los totales finales. NotSoBot nunca gana puntos para las personas.'}],
        },
      ],
    },

    'tien-len': {
      title: 'Tiến Lên',
      summary: 'El juego vietnamita de subir: sueltas, grupos, escaleras y parejas seguidas, con cortes que tumban un 2.',
      quick: [
        'El 3 de picas sale y debe ir en la primera jugada.',
        'Gana a la mesa con el mismo tipo y largo de jugada, más alta. Decide la carta más alta, primero el valor y luego el palo.',
        'Palos de menor a mayor: picas, tréboles, diamantes, corazones. El 2 es el valor más alto y nunca va en una escalera.',
        'Los cortes ganan a los 2: tres parejas seguidas o un póker ganan a un 2 suelto; cuatro parejas seguidas ganan a una pareja de 2.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [{kind: 'text', text: 'Juegan de dos a cuatro; los asientos de NotSoBot completan la mesa. Cada uno recibe 13 cartas. Si el 3 de picas no se repartió, sale la carta más baja repartida. En las manos siguientes sale quien ganó la anterior.'}],
        },
        {
          id: 'playing',
          title: 'Jugar una baza',
          blocks: [{kind: 'steps', items: ['Sal con una carta, una pareja, un trío, un póker, una escalera de tres o más valores, o tres o más parejas seguidas.', 'Responde con el mismo tipo y largo que le gane, o pasa. Un pase dura hasta que acaba la baza.', 'Cuando todos los demás pasan, quien jugó último sale con lo que quiera.']}],
        },
        {
          id: 'chops',
          title: 'Cortes',
          blocks: [{kind: 'list', items: ['Tres parejas seguidas ganan a un 2 suelto.', 'Un póker gana a un 2 suelto o a tres parejas seguidas.', 'Cuatro parejas seguidas ganan a un 2 suelto, a una pareja de 2, a un póker, a tres parejas seguidas o a cuatro parejas seguidas más bajas.']}],
        },
        {
          id: 'instant',
          title: 'Victorias al repartir',
          blocks: [{kind: 'text', text: 'Con esta regla activada, recibir cuatro 2, un dragón (una carta de cada valor del 3 al as) o seis parejas gana la mano al momento: quien lo tiene queda primero y los demás empatan detrás.'}],
        },
        {
          id: 'scoring',
          title: 'Puntuación',
          blocks: [{kind: 'text', text: 'Cada mano paga puestos: un punto por cada asiento que terminas por delante. Gana quien más sume tras la última mano.'}],
        },
        {
          id: 'helper',
          title: 'La ayuda de jugadas',
          blocks: [{kind: 'text', text: 'La fila sobre tu mano recorre las jugadas que puedes hacer ahora, de la más barata a la más cara. Recorrerlas selecciona una jugada; nunca la juega. La línea sobre la mesa dice por qué una selección no vale.'}],
        },
        {
          id: 'keys',
          title: 'Teclas y mando',
          blocks: [{kind: 'facts', items: [{label: 'Flechas', value: 'Recorre tu mano; arriba y abajo cambian de fila'}, {label: 'Espacio o A', value: 'Selecciona o quita una carta'}, {label: 'Intro o X', value: 'Juega la selección'}, {label: 'P o Y', value: 'Pasa'}, {label: '[ y ] o LB y RB', value: 'Jugada anterior y siguiente'}, {label: 'S o Select', value: 'Ordena por valor o por combinación'}, {label: 'Escape o B', value: 'Quita la selección'}]}],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [{kind: 'facts', items: [{label: 'Manos', value: '1, 3 (por defecto) o 5'}, {label: 'Reloj de turno', value: '30 s por defecto, 15 s, 60 s, o sin reloj en salas de servidor. Un turno agotado pasa, o sale con tu carta más baja'}, {label: 'Victorias al repartir', value: 'Activadas por defecto'}]}],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos',
          blocks: [{kind: 'text', text: 'Los puestos pagan puntos de juego según los totales finales. NotSoBot nunca gana puntos para las personas.'}],
        },
      ],
    },

    'martial-grid': {
      title: 'Tablero Marcial 5×5',
      summary: 'Duelo táctico en 5×5 con 5 cartas de postura rotatorias: captura al Maestro o pisa su Santuario.',
      quick: [
        'Se reparten 5 de 16 cartas de postura: 2 por jugador y 1 carta central de cambio.',
        'Elige una carta y mueve una pieza según sus saltos relativos.',
        'Al mover, la carta usada se intercambia con la carta central.',
        'Gana capturando al **Maestro** rival o llevando el tuyo a su **Santuario**.',
      ],
      sections: [
        {id: 'starting', title: 'Preparación', blocks: [{kind: 'text', text: 'Cada lado comienza con 1 Maestro en su Santuario y 4 Estudiantes.'}]},
        {id: 'stances', title: 'Posturas y rotación', blocks: [{kind: 'text', text: 'Las mini-cuadrículas muestran cada salto desde tu vista.'}]},
        {id: 'winning', title: 'Formas de ganar', blocks: [{kind: 'text', text: 'Captura al Maestro enemigo o pisa su casilla de Santuario dorada.'}]},
        {id: 'passing', title: 'Pase y repetición', blocks: [{kind: 'text', text: 'Solo puedes pasar si ninguna carta tiene movimiento válido. Tres repeticiones empatan.'}]},
        {id: 'settings', title: 'Ajustes', blocks: [{kind: 'facts', items: [{label: 'Reloj', value: '30s por defecto'}]}]},
        {id: 'rooms', title: 'Salas y bots', blocks: [{kind: 'text', text: 'Disponible en salas, contra NotSoBot y en Pasa y Juega.'}]},
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'Las flechas se mueven entre las casillas, **Enter** o **Espacio** elige una pieza, una casilla o una carta de postura, y **Escape** suelta la pieza.'},
              {label: 'Mando', value: 'La cruceta o el stick izquierdo se mueven entre las casillas y **A** elige una pieza y después la casilla a la que va. Abajo desde el tablero llega a tus cartas de postura, donde izquierda y derecha eligen una y **A** la toma. **Start** es **Rendirse**, que antes pregunta.'},
            ]},
          ],
        },
      ],
    },

    'wall-maze': {
      title: 'Laberinto de Muros',
      summary: 'Alcanza la fila opuesta antes que tu rival mientras colocas muros sin encerrar ningún camino.',
      quick: [
        'En tu turno mueve tu peón o coloca un muro.',
        'Salta sobre el peón rival si está contiguo, o desvíate en diagonal si un muro lo bloquea por detrás.',
        'Los muros cruzan dos casillas y nunca pueden superponerse ni cruzarse.',
        'Está prohibido cerrar por completo el camino de cualquier peón.',
      ],
      sections: [
        {id: 'starting', title: 'Carrera a la meta', blocks: [{kind: 'text', text: 'Cada peón parte del centro de su borde hacia la fila contraria.'}]},
        {id: 'moving', title: 'Pasos y saltos', blocks: [{kind: 'text', text: 'Usa **Mover** para resaltar cada casilla alcanzable.'}]},
        {id: 'walls', title: 'Muros y vista previa', blocks: [{kind: 'text', text: 'Toca **Colocar Muro**, gira **H / V**, previsualiza en la intersección y pulsa **Confirmar**.'}]},
        {id: 'settings', title: 'Ajustes', blocks: [{kind: 'facts', items: [{label: 'Tableros', value: '9×9 (10 muros) o 7×7 (6 muros)'}]}]},
        {id: 'rooms', title: 'Salas y puntos', blocks: [{kind: 'text', text: 'Requiere al menos 6 movimientos en total para puntuar.'}]},
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'Las flechas mueven tu peón, o el muro mientras colocas uno. **W** cambia entre mover y colocar un muro, **R** gira el muro, **Enter** lo confirma y **Escape** vuelve a mover.'},
              {label: 'Mando', value: '**X** cambia entre mover y colocar un muro, **Y** gira el muro, **A** lo confirma y **B** vuelve a mover. **Start** es **Rendirse**, que antes pregunta.'},
            ]},
          ],
        },
      ],
    },

    'chute-sort': {
      title: 'Ordena Conductos',
      summary: 'Desliza rachas de fichas iguales, aparca piezas clave en bolsillos y descubre fichas ocultas bajo Par.',
      quick: [
        'Mueve una racha contigua igual hacia un conducto vacío o con el mismo símbolo arriba.',
        'Las fichas boca abajo `?` se revelan automáticamente al quedar descubiertas.',
        'Guarda hasta una ficha suelta en cada **Bolsillo** libre.',
        'Completa un conducto lleno y revelado para bloquearlo.',
      ],
      sections: [
        {id: 'starting', title: 'Empezar', blocks: [{kind: 'text', text: 'Cada reparto está verificado como resoluble.'}]},
        {id: 'sliding', title: 'Rachas y volteos', blocks: [{kind: 'text', text: 'Al mover, tantas fichas iguales como quepan se deslizan al destino.'}]},
        {id: 'pockets', title: 'Bolsillos y Deshacer', blocks: [{kind: 'text', text: 'Deshaz libremente o solicita una Pista.'}]},
        {id: 'presets', title: 'Modos y Par', blocks: [{kind: 'facts', items: [{label: 'Rápido', value: '7×8, 6 tipos, 2 bolsillos'}, {label: 'Clásico', value: '10×12, 9 tipos, 2 bolsillos'}, {label: 'Ajustado', value: '10×12, 9 tipos, 1 bolsillo'}]}]},
        {id: 'daily', title: 'Reto diario UTC', blocks: [{kind: 'text', text: 'Un nuevo tablero Clásico compartido cada medianoche UTC.'}]},
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'De **1** a **9** y **0** eligen una canaleta o mueven a ella, y **P** es el bolsillo. Las flechas mueven el cursor y **Enter** o **Espacio** actúa. **Z** o **Retroceso** deshace, **H** da una pista, **R** reinicia y **Escape** borra lo que elegiste.'},
              {label: 'Mando', value: 'Este juego aún no se juega con mando.'},
            ]},
          ],
        },
      ],
    },

    'cinch': {
      title: 'Cinch',
      summary: 'Traza un lazo desde el cabrestante de latón alrededor de cada canica sorteando estacas de hierro, poleas, pozos, minas con púas y pestillos de tensión.',
      quick: [
        'Arrastra desde el cabrestante alrededor de todas las canicas y vuelve al carrete o pulsa **Cinch**.',
        'Deja las estacas cuadradas **fuera** del lazo: atrapar una dentro traba el cordón.',
        'Rodea por fuera las poleas de latón para desviar el tiro lejos de los pozos.',
        'Levanta el dedo para pausar y seguir desde la punta, o retrocede por tu trazo para recoger cordón.',
        'Completa sin pistas y por debajo del **Par** de longitud para ganar 3 estrellas.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar un tablero',
          blocks: [
            {kind: 'text', text: 'Cinch es un rompecabezas de lazos en solitario. No suma [puntos de juego](guide:game-points).'},
            {kind: 'list', items: [
              '**En notsogames.com:** abre **Cinch** desde Juegos o ve a `notsogames.com/games/cinch`.',
              '**En la Actividad:** abre **Juegos** y elige **Cinch** en **Por tu cuenta**.',
            ]},
          ],
        },
        {
          id: 'drawing',
          title: 'Trazar y recoger',
          blocks: [
            {kind: 'list', items: [
              'Pulsa en el cabrestante de latón (o en el tablero) y arrastra para rodear las canicas.',
              'Soltar el dedo a mitad de camino pausa el trazo para seguir desde la punta, retroceder o pulsar **Cinch**.',
              'Si un intento se traba, el tablero conserva la posición final y **Retrazar** deja una guía fantasma.',
            ]},
          ],
        },
        {
          id: 'obstacles',
          title: 'Estacas, poleas, pozos, minas y pestillos',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Estacas de hierro', value: 'Postes de alta fricción que bloquean el cordón si quedan encerrados.'},
              {label: 'Poleas de latón', value: 'Rodillos suaves que desvían el tiro si pasas por su exterior.'},
              {label: 'Pozos y minas con púas', value: 'Los pozos tragan las canicas y las minas rompen el intento al menor contacto.'},
              {label: 'Ágatas pesadas y compuertas', value: 'Las ágatas más grandes exigen pasar en fila por los pasos estrechos.'},
              {label: 'Pestillos de tensión', value: 'Presionar el cordón contra el poste de resorte desliza la compuerta abierta.'},
            ]},
          ],
        },
        {
          id: 'modes',
          title: 'Capítulos, Taller y Lazo diario',
          blocks: [
            {kind: 'text', text: 'Supera 48 tableros en 4 capítulos, tableros infinitos verificados en **Taller** (**Rápido**, **Clásico**, **Enredado**) o el **Lazo diario** cada medianoche UTC.'},
          ],
        },
        {
          id: 'stars',
          title: 'Estrellas y pistas',
          blocks: [
            {kind: 'facts', items: [
              {label: '1 estrella', value: 'Recoge todas las canicas en el cabrestante.'},
              {label: '2 estrellas', value: 'Resuelve sin usar **Pista**, o supera el Par usando una pista.'},
              {label: '3 estrellas', value: 'Resuelve sin pistas y dentro de la marca Par de longitud.'},
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'Las flechas mueven el cursor (**Mayús** para precisión). **Retroceso** o **Z** recoge/retraza, **Espacio** o **Intro** cierra y recoge, **H** pide pista, **R** reinicia y **Esc** vuelve a los tableros.'},
              {label: 'Mando', value: 'La palanca o cruceta mueve el cursor, **A** recoge o avanza, **B** retrocede, **X** pide pista y **Y** reinicia.'},
            ]},
          ],
        },
        {
          id: 'progress',
          title: 'Dónde se guarda tu progreso',
          blocks: [
            {kind: 'text', text: 'Con tu cuenta sincronizas capítulos, estrellas, marcas de Taller y rachas diarias entre notsogames.com y la Actividad; como invitado se guarda en este navegador.'},
          ],
        },
      ],
    },

    'peg-solitaire': {
      title: 'Solitario de clavijas',
      summary: 'Salta clavijas unas sobre otras y quítalas del tablero hasta que quede una, en el triángulo de 15 agujeros o en la cruz de 33.',
      quick: [
        'Salta con una clavija sobre otra vecina, en línea recta, hasta el agujero vacío justo detrás.',
        'La clavija saltada sale del tablero. La partida acaba cuando no queda ningún salto.',
        'Si queda una sola clavija, está resuelto.',
        'Varios saltos seguidos con la misma clavija son un **barrido**. El par cuenta barridos.',
      ],
      sections: [
        {id: 'starting', title: 'Saltar', blocks: [{kind: 'text', text: 'Elige una clavija y sáltala sobre otra vecina, en línea recta, hasta el agujero vacío justo detrás. La clavija saltada sale del tablero. Cuando no queda ningún salto, la partida acaba: si queda una sola clavija, está resuelto. **Deshacer** no tiene límite.'}]},
        {id: 'boards', title: 'Los dos tableros', blocks: [
          {kind: 'facts', items: [{label: 'Triángulo', value: '15 agujeros en filas de 1 a 5, saltos en seis direcciones'}, {label: 'Cruz', value: '33 agujeros, saltos en cuatro direcciones, empieza con el centro vacío'}]},
          {kind: 'text', text: 'Todos los comienzos del triángulo tienen solución. Los tres comienzos interiores solo pueden acabar en un agujero cada uno, y nunca en el suyo.'},
        ]},
        {id: 'sweeps', title: 'Barridos y par', blocks: [
          {kind: 'text', text: 'Un barrido son varios saltos seguidos con la misma clavija, y el par cuenta barridos. En el triángulo, el mínimo depende del agujero que empieza vacío:'},
          {kind: 'facts', items: [{label: 'En medio de un lado', value: '9 barridos'}, {label: 'Una esquina o junto a una', value: '10 barridos'}, {label: 'Uno de los tres interiores', value: '11 barridos'}]},
        ]},
        {id: 'goals', title: 'Objetivos', blocks: [{kind: 'facts', items: [{label: 'Resolver', value: 'Que quede una clavija, desde cada comienzo'}, {label: 'Di el agujero', value: 'Acaba en el agujero que se indica'}, {label: 'De vuelta a casa', value: 'Acaba en el agujero que empezó vacío'}, {label: 'Atasco', value: 'Deja atascadas tantas clavijas como puedas: 8 desde una esquina, 10 desde un comienzo interior'}, {label: 'En par', value: 'Cumple el objetivo dentro del par'}]}]},
        {id: 'help', title: 'Estrellas, la lámpara y las pistas', blocks: [
          {kind: 'list', items: ['Una estrella por cumplir el objetivo.', 'Otra por no usar pistas, con la lámpara apagada.', 'Otra por acabar en par.']},
          {kind: 'text', text: 'El interruptor **Ayuda** enciende la lámpara, que muestra si la partida aún puede cumplir su objetivo. Con ella encendida, una partida gana dos estrellas como máximo. **Pista** muestra un salto que mantiene vivo el objetivo, y cuesta la estrella de no usar pistas.'},
        ]},
        {id: 'daily', title: 'Objetivo diario', blocks: [{kind: 'text', text: 'Un objetivo diario nuevo cada día UTC, el mismo para todos.'}]},
        {id: 'keys', title: 'Teclas', blocks: [{kind: 'facts', items: [{label: 'Flechas', value: 'Moverse por los agujeros'}, {label: 'Intro o Espacio', value: 'Elegir una clavija y saltar'}, {label: 'Esc', value: 'Soltar la clavija'}, {label: 'Z', value: 'Deshacer'}, {label: 'H', value: 'Pista'}, {label: 'R', value: 'Reiniciar'}]}]},
      ],
    },

    'patience': {
      title: 'Solitario',
      summary: 'Tres solitarios en una mesa: Klondike, Araña y Celdas libres. Nuestro programa comprueba que cada reparto se puede ganar antes de dártelo.',
      quick: [
        'Elige un juego, su ajuste y la dificultad, y pulsa **Jugar**.',
        'Toca una carta para levantarla con las que tiene encima. Cada sitio adonde puede ir queda marcado: toca uno para moverla.',
        'Toca otra vez la carta levantada para enviarla a su mejor sitio: primero una base, si no, el único sitio donde cabe.',
        '**Deshacer** no tiene límite. La **pista** nunca mira las cartas boca abajo.',
        'Lleva todas las cartas a su sitio para ganar.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Elegir un juego',
          blocks: [
            {kind: 'facts', items: [{label: 'Klondike', value: 'Siete columnas y un mazo para robar. De 1 o de 3'}, {label: 'Araña', value: 'Dos barajas, diez columnas y ocho escaleras que completar. 1, 2 o 4 palos'}, {label: 'Celdas libres', value: 'Todas las cartas a la vista desde el principio, con 4, 3 o 2 celdas'}]},
            {kind: 'text', text: 'Los repartos de Klondike y Araña vienen en tres niveles: **Tranquilo**, **Normal** y **Difícil**. Todos se pueden ganar; el nivel dice con qué frecuencia los gana alguien que no ve las cartas boca abajo. Cuando los repartos de un ajuste no se reparten entre los niveles, hay un solo grupo.'},
          ],
        },
        {
          id: 'klondike',
          title: 'Klondike',
          blocks: [
            {kind: 'text', text: 'El reparto abierto muestra las 28 cartas de las columnas y el orden del mazo. Solo puedes mover series descendentes de colores alternos. Los récords de reparto abierto se guardan por separado para robar de 1 o de 3. El diario conserva el reparto habitual.'},
            {kind: 'list', items: ['Baja en las columnas alternando colores: un 6 rojo sobre un 7 negro.', 'Cualquier escalera abierta y en orden se mueve junta. Una carta boca abajo que queda arriba se da la vuelta sola.', 'Solo un rey, o una escalera que empieza en rey, va a una columna vacía.', 'Toca el mazo para pasar 1 o 3 cartas al descarte. Solo se juega la de arriba del descarte. Con el mazo vacío, el descarte vuelve a darse la vuelta, todas las veces que quieras.', 'Sube las cuatro bases por palo, del as al rey. La carta de arriba de una base puede volver a la mesa.']}],
        },
        {
          id: 'spider',
          title: 'Araña',
          blocks: [{kind: 'list', items: ['Cualquier carta va sobre otra de un valor más, sea del palo que sea.', 'Solo se mueve junta una escalera de un solo palo y en orden. Una columna vacía acepta cualquier carta o escalera.', 'Toca el mazo para repartir una carta en cada columna. No se puede repartir con una columna vacía.', 'Una escalera completa del rey al as de un solo palo sale de la mesa sola. Completa las ocho para ganar.', 'En un teléfono estrecho, usa las flechas laterales para elegir una columna. Las flechas arriba y abajo cambian el número de cartas. Toca Tomar, elige una columna marcada y toca Poner. Vuelve a la columna de origen para cancelar.']}],
        },
        {
          id: 'freecell',
          title: 'Celdas libres',
          blocks: [{kind: 'list', items: ['Baja en las columnas alternando colores. Una columna vacía acepta cualquier carta.', 'Cada celda libre guarda una carta.', 'Una escalera se mueve en una sola jugada cuando hay sitio para moverla carta a carta por las celdas y las columnas vacías.']}],
        },
        {
          id: 'help',
          title: 'Envíos seguros, pistas y Terminar',
          blocks: [
            {kind: 'text', text: 'Los **envíos seguros** (activados de serie, en Más) llevan una carta a su base solos cuando nada en juego puede necesitarla. Nunca cuentan como jugadas.'},
            {kind: 'text', text: 'La **pista** marca una buena jugada o te dice que robes o repartas. **Terminar** juega el resto por ti cuando ya solo quedan jugadas a las bases. En Celdas libres la **lámpara** (en Más) dice si el reparto aún se puede ganar; con ella encendida, la victoria no es limpia.'},
          ],
        },
        {
          id: 'records',
          title: 'Récords',
          blocks: [{kind: 'text', text: 'Cada juego, ajuste y nivel guarda sus victorias, mejor tiempo, menos jugadas, victorias limpias (sin pistas ni deshacer) y mejor racha. Cuenta como jugada cada movimiento, robo o reparto que haces; el tiempo empieza con tu primera jugada.'}],
        },
        {
          id: 'daily',
          title: 'Reparto diario',
          blocks: [{kind: 'text', text: 'Un reparto al día, el mismo para todos, y el juego cambia según el día de la semana. Cambia a medianoche UTC.'}],
        },
        {
          id: 'keys',
          title: 'Teclas',
          blocks: [{kind: 'facts', items: [{label: 'Flechas', value: 'Recorrer los montones'}, {label: 'Intro o Espacio', value: 'Levantar y luego dejar en un sitio marcado'}, {label: 'Esc', value: 'Devolver'}, {label: 'Z', value: 'Deshacer'}, {label: 'H', value: 'Pista'}, {label: 'D', value: 'Robar o repartir'}, {label: 'F', value: 'Terminar'}]}],
        },
      ],
    },

    'rummy': {
      title: 'Rummy',
      summary: 'Roba, descarta y forma tríos y escaleras. Tres reglas: Gin (por defecto), Rummy 500 y Rummy indio.',
      quick: [
        'Las combinaciones son tríos (tres o cuatro del mismo número) y escaleras (tres o más seguidas del mismo palo).',
        'En tu turno, roba del mazo o del descarte y luego descarta una carta.',
        'Gin: llama cuando tus cartas sueltas sumen 10 o menos, o haz gin sin ninguna. 500: baja combinaciones a la mesa y súmalas. Indio: declara con dos escaleras, una de ellas pura.',
        'Cada paso del turno tiene reloj. Si se acaba, la jugada se hace por ti.',
        'Juega a solas contra NotSoBots en Fácil, Normal o Difícil.',
        'Los puestos dan [puntos de juego](guide:game-points): uno por cada asiento que terminas por delante. Los NotSoBots nunca ganan puntos para las personas.',
      ],
      ruleSets: {
        gin: [
          'Dos jugadores, diez cartas cada uno. Forma tríos (tres o cuatro del mismo número) y escaleras (tres o más seguidas del mismo palo). Los ases son bajos.',
          'Se ofrece la primera carta vista: tómala o pasa. Luego, en cada turno, roba del mazo o toma la de arriba del descarte, y descarta una carta.',
          'Las cartas fuera de combinación son sueltas: los números valen su número, las figuras 10, los ases 1.',
          'Con 10 o menos sueltas, llama: el otro coloca lo que encaje en tus combinaciones y la cuenta más baja suma la diferencia. Sin ninguna suelta es gin, que vale 25 más.',
          'Si llamas y te ganan en sueltas, es un contragolpe: suman 25 más. Gana quien llega primero a la meta.',
        ],
        '500': [
          'De dos a cuatro jugadores. Forma tríos y escaleras y bájalos a la mesa durante tu turno. Los ases van abajo o arriba, nunca las dos cosas.',
          'Roba del mazo, o toma cualquier carta del descarte abierto junto con todas las que tiene encima. La más profunda que tomes se juega en el acto.',
          'Baja combinaciones y añade cartas sueltas a las combinaciones de cualquiera, luego descarta. Jugar tu última carta termina la mano.',
          'Sumas lo que bajaste: ases 15, números su valor, dieces y figuras 10. Lo que te quede en la mano resta.',
          'Gana quien llega primero a la meta.',
        ],
        indian: [
          'De dos a seis jugadores, trece cartas cada uno, dos barajas con comodines. Una carta que se voltea al repartir es el comodín cortado: todas las de su número son comodines.',
          'En cada turno, roba del mazo o del descarte y descarta una carta.',
          'Para declarar, ordena las trece en combinaciones con al menos dos escaleras. Una debe ser pura, sin comodín.',
          'Cuando alguien declara, los demás cuentan sus cartas sueltas, hasta 80. Una cuenta baja es buena.',
          'En tu turno puedes retirarte de una mala mano con una cuenta fija. En un pool, llega al límite y quedas fuera. Gana el último que queda.',
        ],
      },
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [{kind: 'text', text: 'El anfitrión elige las reglas en la sala: Gin para dos, Rummy 500 para dos a seis, Rummy indio para dos a seis. Empezar llena los asientos vacíos con NotSoBots. Se reparte una mano a cada uno, una carta boca arriba abre el descarte y el resto es el mazo.'}],
        },
        {
          id: 'melds',
          title: 'Tríos y escaleras',
          blocks: [
            {kind: 'list', items: ['Un **trío** son tres o cuatro cartas del mismo número, cada una de un palo distinto.', 'Una **escalera** son tres o más cartas seguidas del mismo palo, como 4, 5 y 6 de corazones.', 'En Gin los ases solo van abajo. En 500 e Indio un as puede ir antes del 2 o después del rey, nunca las dos cosas en una escalera.']},
            {kind: 'tip', text: 'Con la ayuda de combinaciones activada, las cartas que ya forman combinación se subrayan con su color. Ordenar las agrupa.'},
          ],
        },
        {
          id: 'gin',
          title: 'Gin',
          blocks: [
            {kind: 'steps', items: ['La primera carta vista se ofrece al jugador que no repartió y luego al que repartió. Tómala o pasa.', 'En cada turno, roba del mazo o toma la de arriba del descarte y luego descarta. No puedes devolver la carta que acabas de tomar del descarte.', 'Con las sueltas en el límite o por debajo, elige una carta y pulsa Llamar: va boca abajo y se muestra tu mano.', 'El otro jugador coloca las cartas que encajen en tus combinaciones. La cuenta más baja suma la diferencia.']},
            {kind: 'facts', items: [{label: 'Sueltas', value: 'Ases 1, números su valor, dieces y figuras 10'}, {label: 'Gin', value: 'Sin sueltas: 25 extra, y no se colocan cartas'}, {label: 'Gran gin', value: 'Las once combinadas tras robar, si el anfitrión lo activa: 31 extra'}, {label: 'Contragolpe', value: 'Las sueltas del que llama no son más bajas: el otro suma la diferencia más 25'}, {label: 'Mano nula', value: 'Solo quedan dos cartas en el mazo: nadie suma'}]},
          ],
        },
        {
          id: 'five-hundred',
          title: 'Rummy 500',
          blocks: [
            {kind: 'text', text: 'Con cinco o seis jugadores se usan dos barajas. Los comodines opcionales son dos por baraja y valen 15 puntos cada uno. La escalera empieza lo más abajo posible y cada comodín conserva su lugar.'},
            {kind: 'text', text: 'Con **Vista previa**, toca una carta enterrada para ver con qué cartas puedes jugarla. Toca de nuevo o pulsa **Tomar** para robar.'},
            {kind: 'text', text: 'Con **¡Rummy!**, cualquiera salvo quien descartó puede cantar antes del próximo robo. Pulsa **R** para tomar las primeras cartas jugables del descarte. Se bajan solas, en una combinación o sobre la mesa, sin usar cartas de tu mano. Termina tu turno y el juego sigue desde ti.'},
            {kind: 'steps', items: ['Roba del mazo, o toca una carta del descarte abierto para tomarla con todo lo que tiene encima.', 'La carta más profunda que tomaste debe ir enseguida a una combinación o sobre una de la mesa.', 'Elige tres o más cartas y pulsa Bajar, o elige una y pulsa Colocar para añadirla a una combinación de la mesa.', 'Descarta para terminar tu turno. Jugar tu última carta, bajando o descartando, termina la mano.']},
            {kind: 'facts', items: [{label: 'Ases', value: '15, o 1 en la parte baja de una escalera'}, {label: '2 a 9', value: 'Su valor'}, {label: '10, J, Q, K', value: '10 cada una'}, {label: 'Puntos', value: 'Las cartas que bajaste, menos las que te quedan en la mano'}, {label: 'Mazo vacío', value: 'Toma del descarte o termina la mano ahí'}]},
          ],
        },
        {
          id: 'indian',
          title: 'Rummy indio',
          blocks: [
            {kind: 'text', text: 'Dos barajas y dos comodines impresos. Tras repartir se corta una carta del mazo: su número es comodín en esta mano, en todos los palos. Si la carta cortada es un comodín impreso, los ases son comodines. Los comodines impresos siempre lo son.'},
            {kind: 'steps', items: ['Roba y luego descarta. Cuando tu mano esté lista, elige la carta con la que terminas y pulsa Declarar.', 'Tus otras trece cartas deben formar combinaciones con al menos dos escaleras, una de ellas pura (sin comodín en su lugar). Una declaración que no sirve se rechaza, así que no pierdes nada.', 'Los demás cuentan sus cartas sueltas con su mejor orden, hasta 80. Quien declara cuenta 0.']},
            {kind: 'facts', items: [{label: 'Cuenta', value: 'Ases y figuras 10, números su valor, comodines 0'}, {label: 'Retirarse', value: 'Antes de tu primer robo 20, después 40 (Pool 201: 25 y 50)'}, {label: 'Pool 101 / 201', value: 'Llega al límite y quedas fuera. Gana el último que queda'}, {label: 'Un reparto', value: 'Una sola mano: gana la cuenta más baja'}]},
          ],
        },
        {
          id: 'helper',
          title: 'Ayuda de combinaciones',
          blocks: [{kind: 'text', text: 'Activada por defecto. Subraya tus combinaciones, muestra tus sueltas o tu cuenta mientras juegas y añade Ordenar, que agrupa tu mano en sus combinaciones. El anfitrión puede desactivarla en Reglas de la casa para una partida más difícil.'}],
        },
        {
          id: 'keys',
          title: 'Teclas y mando',
          blocks: [{kind: 'facts', items: [{label: 'Flechas', value: 'Moverte por tu mano'}, {label: 'Espacio o A', value: 'Elegir una carta, o más para una combinación'}, {label: 'Enter', value: 'El botón encendido: robar, descartar, llamar y lo demás'}, {label: 'Esc', value: 'Soltar las cartas elegidas'}, {label: 'T', value: 'Ordenar tu mano'}]}],
        },
        {
          id: 'clock',
          title: 'Reloj de turno',
          blocks: [{kind: 'text', text: 'Cada paso del turno corre con el reloj. Si se acaba, se pasa la carta vista, se roba del mazo o se descarta la carta que menos te ayuda. El reloj nunca llama, declara ni se retira por ti.'}],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [{kind: 'facts', items: [{label: 'Reglas', value: 'Gin (por defecto), Rummy 500 o Rummy indio'}, {label: 'Partida', value: 'Gin: 100 (por defecto), 50 o una mano. 500: 500 (por defecto), 250 o una mano. Indio: Pool 101 (por defecto), Pool 201 o un reparto'}, {label: 'Llamar con', value: 'Gin: 10 o menos (por defecto), o el valor de la primera carta vista'}, {label: 'Gran gin', value: 'Gin, desactivado por defecto, en Reglas de la casa'}, {label: 'Ayuda de combinaciones', value: 'Activada por defecto, en Reglas de la casa'}, {label: 'Reloj de turno', value: '30 s por defecto, 15 s, 60 s, o sin reloj en salas de servidor'}]}],
        },
        {
          id: 'solo',
          title: 'Jugar a solas',
          blocks: [{kind: 'text', text: 'Juega cualquiera de las reglas en tu navegador contra NotSoBots en Fácil, Normal o Difícil, con los asientos que permiten esas reglas. Difícil juega el Gin con más cuidado, fijándose en lo que tomas y tiras. Las partidas a solas no tienen reloj ni dan puntos, pero se guardan tus victorias.'}],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos',
          blocks: [{kind: 'text', text: 'Los puestos dan [puntos de juego](guide:game-points): uno por cada asiento que terminas por delante. Los NotSoBots nunca ganan puntos para las personas.'}],
        },
      ],
    },

    'chinchon': {
      title: 'Chinchón',
      summary: 'El rummy español con 40 o 48 cartas. Cierra con pocos puntos sueltos, no pases de 100, o gana de golpe con un Chinchón.',
      quick: [
        'Siete cartas cada uno de una baraja española. Las combinaciones son tríos de tres o cuatro del mismo número y escaleras de tres o más del mismo palo.',
        'En tu turno, roba del mazo o del descarte y luego descarta.',
        'Cierra cuando tu mano lo permita: los demás colocan lo que encaje y cuentan lo que les queda. Las siete combinadas suman menos 10.',
        'Pasa de 100 y quedas fuera. Gana el último que queda. Las siete en una escalera del mismo palo es un Chinchón y gana la partida.',
        'Juega a solas contra NotSoBots en Fácil, Normal o Difícil.',
        'Los puestos dan [puntos de juego](guide:game-points): uno por cada asiento que terminas por delante. Los NotSoBots nunca ganan puntos para las personas.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [{kind: 'text', text: 'De dos a cuatro jugadores. Empezar llena los asientos vacíos con NotSoBots. La baraja española normal tiene 40 cartas. Elige 48 en Reglas de la casa para añadir el 8 y el 9 de cada palo. Cada uno recibe siete cartas, una carta abre el descarte boca arriba y el resto es el mazo.'}],
        },
        {
          id: 'melds',
          title: 'Tríos y escaleras',
          blocks: [{kind: 'list', items: ['Un **trío** son tres o cuatro cartas del mismo número.', 'Una **escalera** son tres o más cartas seguidas del mismo palo. El orden es del 1 al 7 (al 9 con 48 cartas), luego sota, caballo y rey.', 'Las escaleras no dan la vuelta: después del rey nunca va el 1.']}],
        },
        {
          id: 'playing',
          title: 'Tu turno',
          blocks: [{kind: 'steps', items: ['Roba del mazo o toma la carta de arriba del descarte.', 'Descarta una carta, o cierra si tu mano lo permite.', 'Cuando se acaba el mazo, se da la vuelta al descarte para formar uno nuevo, dejando su carta de arriba.']}],
        },
        {
          id: 'closing',
          title: 'Cerrar',
          blocks: [
            {kind: 'text', text: 'Tras robar, elige una carta y pulsa Cerrar cuando tu mano lo permita. Esa carta va boca abajo y se muestran tus combinaciones. Los demás colocan las cartas que encajen en tus combinaciones y cuentan lo que les queda en la mano.'},
            {kind: 'facts', items: [{label: 'Una carta menor de 5', value: 'Todo ligado salvo como mucho una carta, que valga 4 o menos. La regla habitual en España, y la de las salas creadas en español'}, {label: 'Puntos sueltos', value: 'Tus cartas sueltas suman el límite o menos (5, o 3), sean cuantas sean. La de los demás idiomas'}]},
            {kind: 'tip', text: 'El anfitrión elige la regla para cerrar en Reglas de la casa. La ficha junto al mazo muestra la que está en juego.'},
          ],
        },
        {
          id: 'scoring',
          title: 'Puntos',
          blocks: [{kind: 'facts', items: [{label: '1 a 9', value: 'Su valor'}, {label: 'Sota, caballo, rey', value: '10, 11 y 12'}, {label: 'Quien cierra', value: 'Sus cartas sueltas, o menos 10 con las siete combinadas'}, {label: 'Fuera', value: 'Más de 100 puntos. Gana el último que queda'}]}],
        },
        {
          id: 'chinchon',
          title: 'Chinchón',
          blocks: [{kind: 'text', text: 'Cierra con las siete cartas en una escalera del mismo palo, sin comodín, y es un Chinchón: ganas la partida al momento, sean cuales sean los puntos.'}],
        },
        {
          id: 'jokers',
          title: 'Comodines',
          blocks: [{kind: 'text', text: 'Desactivados por defecto. Con comodines, entran dos al mazo. Un comodín sustituye a cualquier carta en una combinación, pero si te pillan con uno suelto en la mano vale 50.'}],
        },
        {
          id: 'keys',
          title: 'Teclas y mando',
          blocks: [{kind: 'facts', items: [{label: 'Flechas', value: 'Moverte por tu mano'}, {label: 'Espacio o A', value: 'Elegir una carta'}, {label: 'Enter', value: 'El botón encendido: robar, descartar o cerrar'}, {label: 'Esc', value: 'Soltar la carta elegida'}, {label: 'T', value: 'Ordenar tu mano'}]}],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [{kind: 'facts', items: [{label: 'Reloj de turno', value: '30 s por defecto, 15 s, 60 s, o sin reloj en salas de servidor'}, {label: 'Regla para cerrar', value: 'Una carta menor de 5, o puntos sueltos. Una sala nueva empieza con la del idioma de quien la crea: una carta en español, puntos en los demás'}, {label: 'Cerrar con', value: 'Solo con la regla de puntos: 5 o menos (por defecto), o 3 o menos, en Reglas de la casa'}, {label: 'Comodines', value: 'Desactivados por defecto, en Reglas de la casa'}, {label: 'Cartas', value: 'Baraja española (por defecto) o francesa. Solo cambia el dibujo'}, {label: 'Ayuda de combinaciones', value: 'Activada por defecto, en Reglas de la casa'}]}],
        },
        {
          id: 'solo',
          title: 'Jugar a solas',
          blocks: [{kind: 'text', text: 'Juega en tu navegador contra uno a tres NotSoBots en Fácil, Normal o Difícil. Las partidas a solas no tienen reloj ni dan puntos, pero se guardan tus victorias.'}],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos',
          blocks: [{kind: 'text', text: 'Los puestos dan [puntos de juego](guide:game-points): uno por cada asiento que terminas por delante. Los NotSoBots nunca ganan puntos para las personas.'}],
        },
      ],
    },

    'canasta': {
      title: 'Canasta',
      summary: 'Dos barajas, doses y comodines que valen por cualquier carta. Forma canastas de siete, pelea por el pozo y llega a la meta antes que la otra pareja.',
      quick: [
        'Juega con dos o tres por separado, o con cuatro en parejas. Empezar llena los asientos libres con NotSoBots.',
        'En tu turno, roba del mazo o toma todo el pozo, baja si quieres y descarta una carta.',
        'Un juego son tres o más cartas del mismo valor. Los doses y los comodines valen por cualquier carta. Siete o más cartas forman una canasta.',
        'Tu pareja necesita una canasta antes de cerrar. Con dos jugadores necesitas dos.',
        'Gana la primera pareja en llegar a 2.500. Juega solo contra NotSoBots en Fácil, Normal o Difícil.',
        'Los puestos pagan [puntos de juego](guide:game-points): uno por cada asiento que dejas atrás. La pareja comparte puesto. Los NotSoBots nunca ganan puntos para personas.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [{kind: 'text', text: 'La Canasta usa 108 cartas: dos barajas y cuatro comodines. Con cuatro jugadores cada uno recibe 11 cartas y los compañeros se sientan enfrente. Con tres jugadores cada uno recibe 13 cartas y lleva su propia puntuación. Con dos, se reparten 15. En ambas partidas se roban dos cartas del mazo por turno. Una carta abre el pozo boca arriba.'}],
        },
        {
          id: 'melds',
          title: 'Juegos y canastas',
          blocks: [{kind: 'list', items: ['Un **juego** son tres o más cartas del mismo valor, del cuatro al as. Los palos no importan.', '**Los doses y los comodines valen por cualquier carta.** Un juego necesita al menos dos cartas naturales y admite tres comodines como mucho.', 'Tu pareja tiene un juego por valor. Las demás cartas de ese valor se suman a él, tuyas o de tu compañero.', 'Siete o más cartas son una **canasta**: limpia sin comodines (un anillo junto a su cuenta), mixta con alguno (un punto).']}, {kind: 'tip', text: 'Tu mano va apilada por valor. Toca una pila para elegir una carta y otra vez para elegir otra. Bajar pone en la mesa todo lo elegido, un juego por valor. Toca uno de tus juegos en la mesa para sumarle las cartas elegidas.'}],
        },
        {
          id: 'first-meld',
          title: 'Tu primera bajada',
          blocks: [{kind: 'text', text: 'La primera vez que tu pareja baja en una mano, las cartas de esa jugada deben sumar un mínimo que crece con tu puntuación.'}, {kind: 'facts', items: [{label: 'Menos de 0', value: '15 puntos'}, {label: 'De 0 a 1.495', value: '50 puntos'}, {label: 'De 1.500 a 2.995', value: '90 puntos'}, {label: '3.000 o más', value: '120 puntos'}]}],
        },
        {
          id: 'pile',
          title: 'Tomar el pozo',
          blocks: [{kind: 'list', items: ['Puedes tomar todo el pozo si bajas su carta de arriba en el acto: con dos cartas naturales de ese valor de tu mano, con una natural y un comodín, o sobre un juego de ese valor que tu pareja ya tenga.', 'El pozo está **congelado** cuando contiene un comodín o un tres rojo, y para tu pareja hasta que haya bajado. Un pozo congelado pide dos cartas naturales del valor de arriba de tu mano.', 'Un comodín o un tres negro arriba bloquea el pozo para el siguiente jugador.']}, {kind: 'tip', text: 'Toca el pozo para tomarlo. Sin nada elegido, el juego usa tus cartas naturales de ese valor. Elige antes otros valores para bajarlos en la misma jugada cuando tu primera bajada necesita más puntos.'}],
        },
        {
          id: 'threes',
          title: 'Treses rojos y negros',
          blocks: [{kind: 'list', items: ['Los **treses rojos** van boca arriba a la mesa en cuanto recibes uno, y robas otra carta. Cada uno vale 100 para tu pareja, los cuatro 800. Restan si tu pareja no llega a bajar.', 'Los **treses negros** bloquean el pozo al descartarlos. Solo los baja quien cierra, tres o cuatro juntos y sin comodines.']}],
        },
        {
          id: 'going-out',
          title: 'Cerrar',
          blocks: [{kind: 'text', text: 'Cierras al jugar tu última carta, bajándola o descartándola. Tu pareja necesita antes una canasta, o dos en una partida de dos jugadores. Sin eso nunca puedes quedarte con una carta o ninguna. Cerrar vale 100, o 200 si bajas toda tu mano en un solo turno sin haber bajado nada antes, con una canasta entre esas cartas.'}, {kind: 'text', text: 'Cuando el mazo se acaba, quien tiene el turno toma el pozo o termina la mano. Si la carta de arriba entra en un juego suyo y el pozo no está congelado, debe tomarlo.'}],
        },
        {
          id: 'scoring',
          title: 'Puntuación',
          blocks: [{kind: 'facts', items: [{label: 'Comodín', value: '50'}, {label: 'Dos, as', value: '20'}, {label: 'Del rey al ocho', value: '10'}, {label: 'Del siete al cuatro, tres negro', value: '5'}, {label: 'Canasta limpia', value: '500'}, {label: 'Canasta mixta', value: '300'}, {label: 'Cerrar', value: '100, o 200 de mano'}, {label: 'Tres rojo', value: '100 cada uno, 800 los cuatro'}]}, {kind: 'text', text: 'Una mano suma tus juegos y premios menos las cartas que quedan en las manos de tu pareja.'}],
        },
        {
          id: 'keys',
          title: 'Teclas y mando',
          blocks: [{kind: 'facts', items: [{label: 'Flechas', value: 'Moverte por tu mano'}, {label: 'Espacio o A', value: 'Elegir una carta de la pila'}, {label: 'Enter', value: 'El botón encendido: robar, tomar, bajar o descartar'}, {label: 'M, D', value: 'Bajar, descartar'}, {label: 'Esc', value: 'Devolver las cartas elegidas'}]}],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [{kind: 'facts', items: [{label: 'Partida', value: 'A 2.500 (por defecto), a 5.000 o una mano'}, {label: 'Puntos del pozo', value: 'Muestra el valor de los descartes junto al número de cartas.'}, {label: 'Pedir permiso para cerrar', value: 'En parejas, después de robar, elige las combinaciones que dejen como máximo un descarte. Toca la pregunta o pulsa A. Si te dicen que sí, cierras al instante. Si te dicen que no, guarda una carta tras descartar.'}, {label: 'Reloj de turno', value: '60 s por defecto, 15 s, 30 s, o sin reloj en salas de servidor'}]}],
        },
        {
          id: 'solo',
          title: 'Jugar solo',
          blocks: [{kind: 'text', text: 'Juega en tu navegador contra un NotSoBot, o con cuatro asientos y un NotSoBot de compañero, en Fácil, Normal o Difícil. Las partidas en solitario no tienen reloj ni dan puntos, pero tus victorias se guardan.'}],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos',
          blocks: [{kind: 'text', text: 'Los puestos pagan [puntos de juego](guide:game-points): uno por cada asiento que dejas atrás. La pareja comparte puesto. Los NotSoBots nunca ganan puntos para personas.'}],
        },
      ],
    },

    'buraco': {
      title: 'Buraco',
      summary: 'El rummy brasileño por parejas. Baja escaleras por palo, vacía tu mano para recoger el muerto y cierra con una canasta limpia.',
      quick: [
        'Dos jugadores mano a mano, o cuatro en dos parejas. Empezar llena los asientos libres con NotSoBots.',
        'En tu turno, roba del mazo o toma todo el pozo, baja escaleras si quieres y descarta una carta. El pozo es tuyo solo si su carta de arriba va directo a una escalera.',
        'Una escalera son tres o más cartas seguidas del mismo palo. Los doses son comodín, uno por escalera. Siete o más es una canasta.',
        'Vacía tu mano y recoges el muerto de tu pareja, una mano extra de once cartas.',
        'Cierra con tu muerto tomado y una canasta limpia en la mesa. Gana la primera pareja en llegar a 1.500.',
        'Los puestos pagan [puntos de juego](guide:game-points): uno por cada asiento que dejas atrás. La pareja comparte puesto. Los NotSoBots nunca ganan puntos para personas.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [{kind: 'text', text: 'El Buraco usa 104 cartas: dos barajas sin comodines. Cada jugador recibe 11 cartas. Otras dos manos de 11, los muertos, esperan boca abajo junto al mazo. El pozo empieza vacío. Si está abierto, toca el ojo o pulsa P para ver los descartes desde el más reciente.'}],
        },
        {
          id: 'runs',
          title: 'Escaleras y canastas',
          blocks: [{kind: 'list', items: ['Una **escalera** son tres o más cartas seguidas del mismo palo. Los grupos del mismo valor son opcionales en Reglas de la casa.', 'El as va abajo, antes del dos, o arriba, después del rey, y una escalera completa puede llevar uno en cada punta.', '**Los doses son comodín**, uno como mucho por escalera. El dos del mismo palo también puede ir en su sitio natural, debajo del tres.', 'Siete o más cartas son una **canasta**: limpia sin comodín (un anillo junto a su cuenta), sucia con uno (un punto). Una escalera sucia se vuelve limpia si llega la carta que su dos reemplazaba y el dos es del mismo palo.']}, {kind: 'tip', text: 'Elige las cartas de tu mano y pulsa Bajar para poner una escalera nueva. Toca una de tus escaleras en la mesa para sumarle las cartas elegidas.'}],
        },
        {
          id: 'pile',
          title: 'Tomar el pozo',
          blocks: [{kind: 'text', text: 'En lugar de robar, puedes llevarte todo el pozo a la mano, pero solo si bajas la carta de arriba en el acto. Úsala con otras cartas de tu mano o del pozo, o añádela a una combinación de tu lado. Si es un comodín, debe ir en una combinación nueva.'}, {kind: 'list', items: ['Tomar pozo queda apagado, y la línea sobre tu mano dice por qué, cuando no puedes bajar la carta superior.', 'Después de tomar el pozo, su carta de arriba queda elegida. Tiene que bajar antes de que bajes otra cosa o descartes.', 'Si se te acaba el tiempo antes, la carta se baja por ti.']}],
        },
        {
          id: 'morto',
          title: 'El muerto',
          blocks: [{kind: 'list', items: ['El primer jugador de una pareja que juega su última carta toma un muerto. Cada pareja toma solo uno.', 'Si vacías la mano bajando, lo recoges en el acto y sigues jugando.', 'Si la vacías descartando, juegas con el muerto en tu siguiente turno.', 'Si el mazo se acaba con un muerto en espera, ese muerto pasa a ser el nuevo mazo.']}],
        },
        {
          id: 'going-out',
          title: 'Cerrar',
          blocks: [{kind: 'text', text: 'Cierras al jugar tu última carta cuando tu pareja ya tomó su muerto y tiene una canasta limpia en la mesa. Hasta entonces nunca puedes quedarte con una carta o ninguna, salvo que un muerto te espere. La mano también termina cuando se acaban el mazo y los muertos.'}],
        },
        {
          id: 'scoring',
          title: 'Puntuación',
          blocks: [{kind: 'facts', items: [{label: 'As', value: '15'}, {label: 'Dos, del rey al ocho', value: '10'}, {label: 'Del siete al tres', value: '5'}, {label: 'Canasta limpia', value: '200'}, {label: 'Canasta sucia', value: '100'}, {label: 'Escalera limpia de 13 o 14', value: '500 o 1.000'}, {label: 'Cerrar', value: '100'}, {label: 'Muerto sin tomar', value: 'Menos 100'}]}, {kind: 'text', text: 'Una mano suma tus escaleras y premios menos las cartas que quedan en las manos de tu pareja.'}],
        },
        {
          id: 'keys',
          title: 'Teclas y mando',
          blocks: [{kind: 'facts', items: [{label: 'Flechas', value: 'Moverte por tu mano'}, {label: 'Espacio o A', value: 'Elegir una carta'}, {label: 'Enter', value: 'El botón encendido: robar, tomar, bajar o descartar'}, {label: 'M, D', value: 'Bajar, descartar'}, {label: 'Esc', value: 'Devolver las cartas elegidas'}]}],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [{kind: 'facts', items: [{label: 'Partida', value: 'A 1.500 (por defecto) o a 3.000'}, {label: 'Pozo cerrado', value: 'Solo se ve la carta superior. Se permiten grupos y el cierre con cualquier canasta. Puedes cambiar ambas reglas.'}, {label: 'Grupos de iguales', value: 'Baja tres o más cartas del mismo valor con un comodín como máximo. Una canasta de doses vale 1.000 puntos.'}, {label: 'Apertura de 75 puntos', value: 'Al alcanzar la mitad de la meta, elige juntas tus primeras combinaciones. Deben sumar al menos 75 puntos.'}, {label: 'Reloj de turno', value: '60 s por defecto, 15 s, 30 s, o sin reloj en salas de servidor'}, {label: 'Canasta limpia para cerrar', value: 'Activada por defecto. Sin ella vale cualquier canasta, en Reglas de la casa'}, {label: 'Comodines', value: 'Desactivados por defecto. Con ellos entran cuatro comodines, en Reglas de la casa'}]}],
        },
        {
          id: 'solo',
          title: 'Jugar solo',
          blocks: [{kind: 'text', text: 'Juega en tu navegador contra un NotSoBot, o con cuatro asientos y un NotSoBot de compañero, en Fácil, Normal o Difícil. Las partidas en solitario no tienen reloj ni dan puntos, pero tus victorias se guardan.'}],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos',
          blocks: [{kind: 'text', text: 'Los puestos pagan [puntos de juego](guide:game-points): uno por cada asiento que dejas atrás. La pareja comparte puesto. Los NotSoBots nunca ganan puntos para personas.'}],
        },
      ],
    },

    'spades': {
      title: 'Picas',
      summary: 'Apuesta las bazas que hará tu equipo, con las picas siempre como triunfo. Cumple tu apuesta, arriesga un Nil y vigila los sacos—o juega Call Break cada uno por su cuenta.',
      quick: [
        'Cuatro jugadores en dos equipos sentados enfrente; las picas siempre triunfan.',
        'Cada jugador apuesta de 1 a 13 bazas (o Nil para 0). Las apuestas de la pareja suman el contrato del equipo.',
        'Sigue el palo de salida si puedes; no se puede salir con picas hasta que caiga una, salvo que solo tengas picas.',
        'Cumple el contrato para sumar 10 puntos por baza apostada más 1 por cada extra (saco). Gana quien llegue a 300; en Call Break cada uno va por su cuenta.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [{kind: 'text', text: 'Las Picas sientan a cuatro jugadores: Empezar llena los asientos vacíos con NotSoBots. En Parejas, los asientos de enfrente juegan juntos (marcados con la misma estrella o luna). Se reparten las 52 cartas, 13 cada uno, del **2** (baja) al **A** (alta), con picas siempre como triunfo.'}],
        },
        {
          id: 'bidding',
          title: 'Apuestas',
          blocks: [{kind: 'text', text: 'Las apuestas empiezan a la izquierda del que reparte y dan una vuelta. Elige de **1** a **13** bazas, o **Nil** (**0**) si está activo en Parejas (tu mano orienta con tus bazas seguras). Las apuestas de la pareja que no son Nil forman el contrato del equipo; el Nil puntúa aparte.'}],
        },
        {
          id: 'playing',
          title: 'Jugar una baza',
          blocks: [{kind: 'steps', items: ['Sale quien está a la izquierda del que reparte con cualquier carta que no sea pica, salvo si solo tiene picas.', 'Por turno, sigue el palo de salida si puedes; si no, juega cualquier carta, incluida una pica para fallar.', 'No se puede salir con picas hasta que alguien juegue una (picas rotas), salvo que el que sale solo tenga picas.', 'Gana la pica más alta o la carta más alta del palo de salida. Quien gana sale en la siguiente.']}],
        },
        {
          id: 'scoring',
          title: 'Puntuación (Parejas)',
          blocks: [{kind: 'list', items: ['**Contrato cumplido:** Suma **10 puntos** por baza apostada más **1 punto** por cada baza extra (**saco**).', '**No cumplido:** Pierdes **10 puntos** por baza apostada.', '**Nil (0):** Suma **+100** si quien apostó Nil no hace ninguna baza, o **-100** si hace una o más. Sus bazas no ayudan a su compañero y cuentan como sacos.', '**Sacos:** Con **Sacos** activado, cada 10 sacos acumulados restan **100 puntos** y quitan 10 de tu cuenta de sacos.']}],
        },
        {
          id: 'call-break',
          title: 'Call Break',
          blocks: [{kind: 'text', text: "Se puja y se juega en sentido horario. La persona a la izquierda de quien reparte puja primero y sale en la primera baza."}, {kind: 'list', items: ['Cambia **Juego** a **Call Break** para jugar cuatro cada uno por su cuenta durante **5** (por defecto) o **10** manos.', 'Las picas siempre triunfan y pueden salir en cualquier momento. Cada jugador apuesta de **1** a **8**.', '**Hay que ganar si se puede:** Si puedes superar la mejor carta del palo de salida (sin picas en la baza), debes hacerlo. Si no tienes ese palo, debes jugar pica (superando las picas en mesa si puedes).', 'Cumplir tu apuesta suma **apuesta + 0,1** por baza extra; fallar resta **-apuesta**.']}],
        },
        {
          id: 'winning',
          title: 'Ganar',
          blocks: [{kind: 'text', text: 'En Parejas gana el primer equipo que llegue a **300** (o **500**); caer a **-200** o menos hace perder al instante. Si ambos superan la meta en la misma mano, gana la puntuación más alta (el empate juega otra mano). En Call Break gana el total más alto al terminar las manos.'}],
        },
        {
          id: 'keys',
          title: 'Teclas y mando',
          blocks: [{kind: 'facts', items: [{label: 'Arriba / Abajo', value: 'Ajustar tu apuesta (N apuesta Nil en Parejas; Intro confirma)'}, {label: 'Flechas o cruceta', value: 'Moverse por tu mano, arriba y abajo entre filas'}, {label: 'Intro, Espacio o A', value: 'Levantar una carta y luego jugarla (Esc o B la devuelve)'}, {label: 'L', value: 'Mantener para ver la última baza'}, {label: 'Start', value: 'Rendirse'}]}],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [{kind: 'facts', items: [{label: 'Juego', value: 'Parejas (por defecto) o Call Break'}, {label: 'Jugar a', value: 'Parejas: 300 (por defecto) o 500 puntos'}, {label: 'Manos', value: 'Call Break: 5 (por defecto) o 10 manos'}, {label: 'Reglas de la casa (Parejas)', value: 'Nil activado por defecto; Sacos activados por defecto'}, {label: 'Reloj del turno', value: '30 s por defecto, 15 s, 60 s o sin reloj en salas de servidor. Si se acaba al apostar, vale la cuenta de NotSoBot; al jugar, tu carta válida más baja'}]}],
        },
        {
          id: 'solo',
          title: 'Jugar solo',
          blocks: [{kind: 'text', text: 'Juega contra tres NotSoBots (**Fácil**, **Normal** o **Difícil**) en tu navegador en Parejas o Call Break, sin reloj ni puntos de juego. Al rendirte, un NotSoBot Fácil termina tu mano y puedes saltar al final; tus victorias se guardan por nivel.'}],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos',
          blocks: [{kind: 'text', text: 'Parejas paga [puntos de juego](guide:game-points) como partida de dos equipos; Call Break paga por puesto del 1.º al 4.º. Las partidas con menos de 8 cartas jugadas no suman, y NotSoBot nunca gana puntos para las personas.'}],
        },
      ],
    },

    'hearts': {
      title: 'Corazones',
      summary: 'Pasa tres cartas, esquiva cada corazón y la reina de picas, o llévate los 26 puntos para hacer pleno. Gana la puntuación más baja.',
      quick: [
        'Cuatro jugadores, cada uno por su cuenta. Cada corazón suma 1 punto y la reina de picas suma 13.',
        'Antes de jugar, pasa tres cartas (izquierda, derecha, enfrente y sin pase cada cuarta mano).',
        'El 2 de tréboles abre la primera baza. No se pueden jugar corazones ni la reina de picas en la primera baza, ni salir con corazón hasta que caiga uno.',
        'Cuando alguien llega a 100 puntos gana la puntuación más baja, salvo que alguien se lleve los 26 puntos en una mano.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [{kind: 'text', text: 'Corazones sienta a cuatro jugadores, cada uno por su cuenta: Empezar llena los asientos vacíos con NotSoBots. Se reparten las 52 cartas, 13 cada uno, del **2** (baja) al **A** (alta), sin palo de triunfo.'}],
        },
        {
          id: 'passing',
          title: 'El pase',
          blocks: [{kind: 'text', text: 'Al empezar cada mano todos eligen tres cartas a la vez: mano 1 pasa a la **izquierda**, mano 2 a la **derecha**, mano 3 **enfrente** y mano 4 **sin pase** (repitiendo el ciclo). Las cartas que te pasan quedan marcadas hasta que se juega la primera baza.'}],
        },
        {
          id: 'playing',
          title: 'Jugar una baza',
          blocks: [{kind: 'steps', items: ['Quien tiene el **2♣** sale con él en la primera baza.', 'En la primera baza nadie puede jugar corazones ni la **Q♠**, salvo si no tiene otras cartas.', 'Sigue el palo de salida si puedes; si no, juega cualquier carta.', 'No se puede salir con corazones hasta que se haya jugado uno antes (corazones rotos), salvo que solo tengas corazones. La **Q♠** puede salir en cualquier momento.', 'La carta más alta del palo de salida gana la baza y sale en la siguiente.']}],
        },
        {
          id: 'scoring',
          title: 'Puntuación y llevarse todo',
          blocks: [{kind: 'list', items: ['Cada **corazón** ganado suma **1 punto**; la **reina de picas (Q♠)** suma **13 puntos** (26 por mano).', '**Llevarse todo:** Quien hace los 26 puntos en una sola mano evita sumarlos: por defecto cada rival suma **26 puntos**, o con **Te restas 26** en Reglas de la casa, se restan **26** a tu total.']}],
        },
        {
          id: 'winning',
          title: 'Ganar',
          blocks: [{kind: 'text', text: 'La partida termina cuando alguien alcanza el límite (**100** por defecto o **50**). Gana el total más bajo; si hay empate en el primer puesto, se juega otra mano.'}],
        },
        {
          id: 'keys',
          title: 'Teclas y mando',
          blocks: [{kind: 'facts', items: [{label: 'Pase', value: 'Las flechas recorren tu mano; Espacio, Intro o A eligen tres cartas (Esc o B limpia); Intro las pasa'}, {label: 'Flechas o cruceta', value: 'Moverse por tu mano, arriba y abajo entre filas'}, {label: 'Intro, Espacio o A', value: 'Levantar una carta y luego jugarla (Esc o B la devuelve)'}, {label: 'L', value: 'Mantener para ver la última baza'}, {label: 'Start', value: 'Rendirse'}]}],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [{kind: 'facts', items: [{label: 'Termina en', value: '100 (por defecto) o 50 puntos'}, {label: 'Llevarse todo', value: 'A los demás (por defecto) o Te restas 26, en Reglas de la casa'}, {label: 'Reloj del turno', value: '30 s por defecto, 15 s, 60 s o sin reloj en salas de servidor. Si se acaba al pasar, van las tres de NotSoBot; al jugar, tu carta válida más baja'}]}],
        },
        {
          id: 'solo',
          title: 'Jugar solo',
          blocks: [{kind: 'text', text: 'Juega contra tres NotSoBots (**Fácil**, **Normal** o **Difícil**) en tu navegador, sin reloj ni puntos de juego. Al rendirte, un NotSoBot Fácil termina la mano y puedes saltar al final; tus victorias se guardan por nivel.'}],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos',
          blocks: [{kind: 'text', text: 'Los puestos dan [puntos de juego](guide:game-points) por posición del 1.º (menor puntuación) al 4.º. Las partidas con menos de 8 cartas jugadas no suman, y NotSoBot nunca gana puntos para las personas.'}],
        },
      ],
    },

    'euchre': {
      title: 'Euchre',
      summary: 'Veinticuatro cartas, dos jotas por encima del triunfo. Pide la carta vuelta, juega solo y gana tres de cinco bazas.',
      quick: [
        'Cuatro jugadores en dos equipos sentados enfrente, con 24 cartas (del 9 al A), cinco cada uno y una carta vuelta sobre el pozo.',
        'Elige el triunfo: pide el palo de la carta vuelta en la primera ronda (el que reparte la toma y descarta una), o nombra otro palo en la segunda.',
        'La jota del triunfo (bower derecho) y la otra jota del mismo color (bower izquierdo) son los dos triunfos más altos.',
        'Haz 3 o 4 bazas para sumar 1 punto, las 5 para 2 (4 si juegas solo), o pierde y da 2 a los defensores. Gana el primero que llegue a 10.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [{kind: 'text', text: 'Euchre sienta a cuatro jugadores: Empezar llena los asientos vacíos con NotSoBots. Los asientos de enfrente son compañeros, marcados con la misma estrella o luna. Solo se usan **9, 10, J, Q, K, A** de cada palo (24 cartas): cinco para cada uno y cuatro en el pozo con la superior boca arriba.'}],
        },
        {
          id: 'trump',
          title: 'Elegir el triunfo',
          blocks: [{kind: 'steps', items: ['Ronda 1 (desde la izquierda del que reparte): **Pedir** el palo de la carta vuelta como triunfo, o **Paso**. Si se pide, quien reparte suma la carta vuelta a su mano y descarta una boca abajo—salvo si la pidió su compañero jugando **Solo**, en cuyo caso quien reparte descansa esa mano.', 'Ronda 2 (si todos pasan en la ronda 1, la carta vuelta se tapa): nombra cualquiera de los otros tres palos o di **Paso**.', 'Con **Obligar al que reparte** activo (por defecto), si los tres primeros pasan en la ronda 2, quien reparte debe nombrar un palo. Desactivado, cuatro pasos pasan el reparto al siguiente.', 'Puedes marcar **Solo** al pedir o nombrar triunfo para jugar sin tu compañero por doble puntuación al ganar las cinco.']}],
        },
        {
          id: 'ranks',
          title: 'Orden de cartas y bowers',
          blocks: [{kind: 'list', items: ['**Palo de triunfo (de mayor a menor):** **Bower derecho** (jota del triunfo) > **Bower izquierdo** (otra jota del mismo color: **♠↔♣** o **♥↔♦**) > **A > K > Q > 10 > 9**.', '**Palo del bower izquierdo:** El bower izquierdo cuenta como **triunfo**, no como su palo impreso, tanto al seguir palo como al ganar bazas.', '**Los otros palos:** **A > K > Q > J > 10 > 9**.']}],
        },
        {
          id: 'playing',
          title: 'Jugar una baza',
          blocks: [{kind: 'text', text: 'Sale el jugador a la izquierda del que reparte (saltando al compañero si alguien va **Solo**). Sigue el palo de salida si puedes (recordando que el bower izquierdo es triunfo), o juega cualquier carta. Gana el triunfo más alto o la carta más alta del palo de salida; quien gana sale en la siguiente de las cinco bazas.'}],
        },
        {
          id: 'scoring',
          title: 'Puntuación',
          blocks: [{kind: 'list', items: ['**Cumplido (3 o 4 bazas):** Quienes eligieron suman **1 punto**.', '**Marcha (las 5 bazas):** Suman **2 puntos**, o **4 puntos** jugando **Solo**.', '**Euchre (menos de 3 bazas):** Los defensores suman **2 puntos**.']}],
        },
        {
          id: 'winning',
          title: 'Ganar',
          blocks: [{kind: 'text', text: 'Gana el primer equipo que llegue a **10** (o **5**) puntos. Quien reparte rota en sentido horario tras cada mano.'}],
        },
        {
          id: 'keys',
          title: 'Teclas y mando',
          blocks: [{kind: 'facts', items: [{label: 'Elegir el triunfo', value: '1–4 eligen palos (1 ♠, 2 ♥, 3 ♦, 4 ♣), G alterna Solo, P pasa'}, {label: 'Flechas o cruceta', value: 'Moverse por tu mano, arriba y abajo entre filas'}, {label: 'Intro, Espacio o A', value: 'Elegir descarte, o levantar y jugar carta (Esc o B la devuelve)'}, {label: 'L', value: 'Mantener para ver la última baza'}, {label: 'Start', value: 'Rendirse'}]}],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [{kind: 'facts', items: [{label: 'Jugar a', value: '10 (por defecto) o 5 puntos'}, {label: 'Obligar al que reparte', value: 'Activado por defecto, en Reglas de la casa'}, {label: 'Reloj del turno', value: '30 s por defecto, 15 s, 60 s o sin reloj en salas de servidor. Si se acaba al elegir, pasas (o sale el palo de NotSoBot si te obligan); al jugar, tu carta válida más baja'}]}],
        },
        {
          id: 'solo',
          title: 'Jugar solo',
          blocks: [{kind: 'text', text: 'Juega contra tres NotSoBots (**Fácil**, **Normal** o **Difícil**) en tu navegador, sin reloj ni puntos de juego. Al rendirte, un NotSoBot Fácil termina la mano y puedes saltar al final; tus victorias se guardan por nivel.'}],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos',
          blocks: [{kind: 'text', text: 'Los puestos dan [puntos de juego](guide:game-points) como partida de dos equipos. Las partidas con menos de 8 cartas jugadas no suman, y un equipo de NotSoBots nunca gana puntos para las personas.'}],
        },
      ],
    },

    'chinese-checkers': {
      title: 'Damas chinas',
      summary: 'Lleva tus fichas de punta a punta de la estrella de seis puntas. Avanza un hueco o encadena saltos hasta llenar la meta.',
      quick: [
        'De dos a seis jugadores empiezan en una punta de la estrella y compiten por llenar la punta de enfrente.',
        'En tu turno mueves una ficha: un paso a un hueco vacío contiguo, o una cadena de saltos.',
        'Cada salto pasa sobre una ficha contigua de cualquier color hasta el hueco vacío detrás. Sigue saltando mientras puedas y para donde quieras.',
        'No se captura nada ni se puede terminar dentro de la salida de otro jugador. Gana quien llene primero su meta.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [{kind: 'text', text: 'Las Damas chinas juegan de **2 a 6** jugadores en la estrella (**Estrella completa**: 121 huecos, 10 fichas cada uno; **Estrella pequeña**: 73 huecos, 6 fichas cada uno). Tu salida siempre aparece abajo y tu meta arriba. Cada asiento tiene su color y símbolo propio, y quien crea la sala puede llenar asientos libres con NotSoBots **Fácil** o **Normal**.'}],
        },
        {
          id: 'playing',
          title: 'Mover y saltar',
          blocks: [{kind: 'steps', items: ['Elige una de tus fichas para ver los huecos que alcanza.', 'Puedes dar **un paso** a un hueco vacío contiguo, o **saltar** por encima de una ficha contigua (de cualquier color) al hueco vacío justo detrás.', 'Encadena tantos saltos como quieras sin pasar dos veces por el mismo hueco y detente tras cualquier salto. Nunca se capturan fichas.', 'En pantallas táctiles pequeñas, el primer toque acerca el tablero; completa tu jugada o pulsa **Todo el tablero** para alejarlo.']}],
        },
        {
          id: 'rules',
          title: 'Reglas de la casa',
          blocks: [{kind: 'list', items: ['**Prohibido aparcar:** Una ficha puede cruzar la punta de salida de otro jugador al saltar, pero nunca acabar su turno en ella (salvo que sea tu meta).', '**Meta bloqueada:** Cuando todos los huecos de tu meta están ocupados y hay al menos una ficha tuya dentro, las fichas ajenas que lleven allí **3** turnos propios cuentan como si llenaran tu meta.', '**Salir de casa:** Pasados **30** turnos, cada ficha que siga en tu salida suma **10** puntos de penalización a tu distancia si la partida se atasca.']}],
        },
        {
          id: 'winning',
          title: 'Ganar y atascos',
          blocks: [{kind: 'text', text: 'Gana quien llene primero su punta meta. Con tres o más jugadores, el resto sigue jugando por los puestos hasta quedar una persona (o solo NotSoBots). Si todos llegan a **150** turnos, no quedan jugadas o vence el límite de 25 minutos, los puestos se deciden por distancia restante a la meta (más la penalización por seguir en casa).'}],
        },
        {
          id: 'clock',
          title: 'Reloj del turno',
          blocks: [{kind: 'text', text: 'Las salas privadas usan **30 s** por defecto (o **Sin reloj**, **15 s**, **60 s**; las globales aplican **30 s** si se deja Sin reloj). Si se acaba el tiempo mueve NotSoBot; dos veces seguidas pierdes.'}],
        },
        {
          id: 'daily',
          title: 'Puzle diario',
          blocks: [{kind: 'text', text: 'Cada día a medianoche UTC sale un tablero en estrella completa: lleva tus 10 fichas a la punta superior en los menos movimientos posibles frente al **Par**, saltando sobre fichas grises fijas. Incluye **Deshacer** (los movimientos cuentan) y **Empezar de nuevo**, con racha y mejor marca guardadas.'}],
        },
        {
          id: 'solo',
          title: 'Jugar a solas',
          blocks: [{kind: 'text', text: 'Juega en tu navegador con **2 a 6** jugadores contra NotSoBots (**Fácil**, **Normal** o **Difícil**) en estrella completa o pequeña. Sin reloj ni puntos de juego; se guardan tus primeros puestos por dificultad.'}],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [{kind: 'facts', items: [{label: 'Tablero', value: 'Estrella completa (121 huecos, 10 fichas — por defecto) o Estrella pequeña (73 huecos, 6 fichas)'}, {label: 'Reloj del turno', value: '30 s por defecto, Sin reloj, 15 s o 60 s'}, {label: 'Opciones solo', value: 'Jugadores (2–6) y NotSoBot (Fácil, Normal, Difícil)'}]}],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos',
          blocks: [{kind: 'text', text: 'Los puestos pagan [puntos de juego](guide:game-points) de 12 al primero hasta 3 al último (6 si empatan todos). Las partidas de menos de 8 movimientos no suman, y NotSoBot nunca gana puntos para las personas.'}],
        },
        {
          id: 'keys',
          title: 'Teclas y mando',
          blocks: [{kind: 'facts', items: [{label: 'Flechas o cruceta', value: 'Moverse entre fichas disponibles y huecos alcanzables (Abajo al fondo sale del tablero)'}, {label: 'Intro, Espacio o A', value: 'Elegir ficha y mover al hueco marcado'}, {label: 'Esc o B', value: 'Soltar la ficha elegida'}, {label: 'Start', value: 'Rendirse'}]}],
        },
      ],
    },

    'chinese-chess': {
      title: 'Ajedrez chino',
      summary: 'Generales, carros y cañones en nueve columnas y un río. Gana el jaque mate y el ahogado; en Revelado las piezas empiezan boca abajo.',
      quick: [
        'Las piezas van sobre las intersecciones de un tablero de 9×10 con un río central. Mueve primero el rojo.',
        'Mantén al general y sus dos consejeros dentro del palacio de 3×3 y no dejes a los dos generales frente a frente en una columna libre.',
        'Gana el jaque mate, y dejar al rival sin jugada legal (ahogado) también gana.',
        'Juega Estándar (boca arriba) o Revelado (todas menos los generales empiezan boca abajo y se descubren al mover).',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [{kind: 'text', text: 'El Ajedrez chino (Xiangqi) enfrenta a dos jugadores en **9 columnas** y **10 filas** divididas por un **río** central, con un **palacio de 3×3 con diagonales** en cada fondo. El rojo sale primero. Junto al tablero puedes girarlo, alternar en tu pantalla entre **Símbolos** y **Caracteres**, ver ventaja material y capturas, y leer las jugadas en **notación WXF** (como **H2+3**).'}],
        },
        {
          id: 'pieces',
          title: 'Piezas y movimientos',
          blocks: [{kind: 'list', items: ['**General:** Avanza 1 punto en ortogonal dentro del palacio. Los dos generales nunca pueden mirarse por una columna abierta.', '**Consejero:** Avanza 1 punto en diagonal dentro del palacio.', '**Elefante:** Avanza 2 puntos en diagonal, se bloquea si hay pieza en el punto medio y nunca cruza el río.', '**Caballo:** Avanza 1 punto recto y 1 en diagonal hacia fuera; queda bloqueado si hay cualquier pieza en ese primer paso recto.', '**Carro:** Mueve cualquier distancia en línea recta horizontal o vertical.', '**Cañón:** Mueve igual que el carro, pero captura saltando sobre **exactamente una** pieza hasta la pieza rival situada detrás.', '**Soldado:** Avanza 1 punto hacia delante; tras cruzar el río también puede mover 1 punto a los lados (nunca hacia atrás).']}],
        },
        {
          id: 'reveal',
          title: 'Revelado (Jieqi)',
          blocks: [{kind: 'text', text: 'En **Revelado**, todas las piezas salvo los generales empiezan boca abajo, barajadas en los 15 puntos iniciales de cada bando. Una pieza boca abajo mueve como la pieza del punto que ocupa y después se descubre como su pieza real. Una vez descubiertos, los **consejeros** pueden salir del palacio y los **elefantes** cruzar el río. Las piezas capturadas boca abajo permanecen ocultas hasta el final.'}],
        },
        {
          id: 'ending',
          title: 'Jaque mate, ahogado y jaque perpetuo',
          blocks: [{kind: 'list', items: ['**Jaque mate** gana, y **ahogado** (dejar al rival sin jugada legal) también gana.', '**Jaque perpetuo:** Repetir una posición por tercera vez habiendo dado jaque un bando en todas sus jugadas del ciclo hace perder a quien dio jaque.', '**Por tiempo:** Quedarse sin tiempo pierde, salvo que el rival no tenga piezas capaces de dar jaque (tablas).']}],
        },
        {
          id: 'draws',
          title: 'Tablas',
          blocks: [{kind: 'text', text: 'La partida es tablas por **triple repetición** (sin jaque perpetuo unilateral), **60 jugadas** cada bando sin capturas o **material insuficiente** cuando ningún lado puede dar jaque.'}],
        },
        {
          id: 'clock',
          title: 'Control de tiempo',
          blocks: [{kind: 'text', text: 'Las salas ofrecen Bala (**1|0**, **1|1**, **2|1**), Blitz (**3|0**, **3|2**, **5|0**, **5|3**), Rápida (**10|0**, **10|5**, **15|10** por defecto), Clásica (**30|0**, **30|20**) o **Sin reloj** en salas privadas (las globales usan **15|10**). El reloj se pausa si tu rival se desconecta.'}],
        },
        {
          id: 'solo',
          title: 'Jugar solo',
          blocks: [{kind: 'text', text: 'Juega en tu navegador contra NotSoBot (**Fácil**, **Normal** o **Difícil**) con **Rojo**, **Negro** o **Aleatorio**, en Estándar o Revelado, con **Deshacer**, partidas guardadas (**Continuar**), sin reloj y sin puntos de juego.'}],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [{kind: 'facts', items: [{label: 'Variante', value: 'Estándar (por defecto) o Revelado'}, {label: 'Control de tiempo', value: '15|10 por defecto, ritmos de reloj o Sin reloj en salas privadas'}, {label: 'Caras de las piezas', value: 'Símbolos (por defecto) o Caracteres, guardado en tu pantalla'}]}],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos',
          blocks: [{kind: 'text', text: 'Ganar suma **12** [puntos de juego](guide:game-points), empatar **6** y perder **3**; las partidas de menos de **10** jugadas no suman. El anfitrión puede invitar o añadir un NotSoBot Fácil o Normal.'}],
        },
        {
          id: 'keys',
          title: 'Teclas y mando',
          blocks: [{kind: 'facts', items: [{label: 'Flechas o cruceta', value: 'Moverse por los 9×10 puntos (Abajo al fondo sale del tablero)'}, {label: 'Intro, Espacio o A', value: 'Elegir pieza y mover al punto marcado'}, {label: 'Esc o B', value: 'Soltar la pieza elegida'}, {label: 'Start', value: 'Rendirse'}]}],
        },
      ],
    },

    'four-field-kono': {
      title: 'Kono de cuatro campos',
      summary: 'Dieciséis puntos, ocho fichas cada uno y el tablero lleno. Salta sobre una ficha tuya para capturar la suya y déjalo con una ficha o sin movimiento.',
      quick: [
        'Los 16 puntos de la cuadrícula de 4×4 empiezan llenos: ocho fichas hueso abajo y ocho arcilla arriba. Sale hueso.',
        'Avanza un punto en línea recta (arriba, abajo, izquierda o derecha) hasta un punto vacío; nunca en diagonal.',
        'Captura saltando en línea recta sobre una ficha tuya contigua hasta caer sobre una ficha rival justo detrás.',
        'Capturar nunca es obligatorio. Gana dejando al rival con una ficha o sin movimiento legal.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [{kind: 'text', text: 'Dos jugadores se enfrentan en una cuadrícula de **4×4 puntos** (16 cruces). **Hueso** (dos filas inferiores) sale primero frente a **Arcilla** (dos filas superiores). Como todos los puntos empiezan ocupados, la primera jugada siempre es una captura.'}],
        },
        {
          id: 'playing',
          title: 'Pasos y capturas',
          blocks: [{kind: 'list', items: ['**Paso:** Mueve una ficha un punto en ortogonal (arriba, abajo, izquierda o derecha) a un punto vacío. Nunca en diagonal.', '**Captura:** Salta en ortogonal por encima de una ficha tuya contigua hasta una ficha rival situada justo detrás, retirándola del tablero.', 'Solo se hace un salto por turno (sin cadenas) y capturar nunca es obligatorio. **Marcas de captura** (activas por defecto) añaden un anillo a las fichas que pueden capturar.']}],
        },
        {
          id: 'winning',
          title: 'Ganar y duelos',
          blocks: [{kind: 'text', text: 'Ganas una partida cuando al rival le queda **1 ficha** o **no puede mover** en su turno. En **Mejor de tres**, gana el duelo quien sume **2 partidas** (quien sale primero alterna en cada partida, con tope de 5 partidas).'}],
        },
        {
          id: 'draws',
          title: 'Cuenta final y repetición',
          blocks: [{kind: 'list', items: ['**Cuenta final:** Tras el límite de turnos cada uno (**20** por defecto, o **12** / **30**) sin capturas, gana quien tenga **más fichas**; con las mismas es **empate**.', '**Repetición:** Repetir la misma posición con el mismo turno **3 veces** desde la última captura termina igual (gana quien tenga más fichas; empate con las mismas).']}],
        },
        {
          id: 'clock',
          title: 'Reloj del turno',
          blocks: [{kind: 'text', text: 'Las salas privadas usan **60 s** por defecto (o **Sin reloj**, **15 s**, **30 s**; las globales aplican **60 s** si se deja Sin reloj). Si se acaba tu tiempo se juega el movimiento más seguro; dos veces seguidas pierdes.'}],
        },
        {
          id: 'daily',
          title: 'Reto diario',
          blocks: [{kind: 'text', text: 'Cada día UTC se publica un final en 4×4: jugando con **Hueso** abajo, gana en las jugadas indicadas. Solo funciona una primera jugada; los errores se revierten y cuentan como fallos (tras tres fallos aparece **Mostrar la ficha**). Se guardan días resueltos y racha.'}],
        },
        {
          id: 'solo',
          title: 'Jugar solo',
          blocks: [{kind: 'text', text: 'Juega contra NotSoBot (**Fácil**, **Normal** o **Difícil**) en tu navegador en **Una partida** o **Mejor de tres** (Cuenta final fijada en 20), sin reloj ni puntos de juego; tus victorias se guardan por nivel.'}],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [{kind: 'facts', items: [{label: 'Partida', value: 'Una partida (por defecto) o Mejor de tres'}, {label: 'Reloj del turno', value: '60 s por defecto, Sin reloj, 15 s o 30 s'}, {label: 'Cuenta final', value: '20 turnos (por defecto), 12 turnos o 30 turnos, en Reglas de la casa'}, {label: 'Marcas de captura', value: 'Activadas (por defecto) o desactivadas, en Reglas de la casa'}]}],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos',
          blocks: [{kind: 'text', text: 'Ganar suma **12** [puntos de juego](guide:game-points), empatar **6** y perder **3**. Las partidas de menos de **6** jugadas no suman, y un Mejor de tres paga una vez. El anfitrión puede añadir un NotSoBot Fácil o Normal.'}],
        },
        {
          id: 'keys',
          title: 'Teclas y mando',
          blocks: [{kind: 'facts', items: [{label: 'Flechas o cruceta', value: 'Moverse por los 16 puntos (Abajo al fondo sale del tablero)'}, {label: 'Intro, Espacio o A', value: 'Elegir ficha y mover al punto marcado'}, {label: 'Esc o B', value: 'Soltar la ficha elegida'}, {label: 'Start', value: 'Rendirse'}]}],
        },
      ],
    },

    'sungka': {
      title: 'Sungka',
      summary: 'Siembra en sentido horario por filas de siete hoyos, apertura a ciegas simultánea y encuentros con hoyos quemados de hasta cinco partidas.',
      quick: [
        'Cada jugador tiene siete hoyos y una cabeza (hoyo grande) a su izquierda; cada hoyo empieza con siete conchas.',
        'Siembra en sentido horario dejando una concha por hoyo, entrando en tu cabeza y saltando la del rival.',
        'Si la última concha cae en un hoyo ocupado, recoge todas sus conchas y sigue sembrando. Si cae en tu cabeza, repites turno.',
        'Si cae en un hoyo tuyo vacío con conchas enfrente, llévate ambas a tu cabeza. Gana quien tenga más conchas en su cabeza.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [{kind: 'text', text: 'Dos jugadores se sientan frente a un tablero de **7 hoyos** por fila y una **cabeza** a la **izquierda** de cada jugador. Todos los hoyos empiezan con **7 conchas** (**98** en juego), o en reparto desigual simétrico con **Inicio mezclado**.'}],
        },
        {
          id: 'opening',
          title: 'Apertura a ciegas',
          blocks: [{kind: 'text', text: 'Con **Apertura a ciegas** activa (por defecto), ambos eligen su primer hoyo a la vez sin ver la elección del otro. Al confirmar los dos, se siembra primero la jugada del asiento 0 y después la del asiento 1 (si la primera vació ese hoyo, se juega una automática). Si se desactiva, se alterna desde el primer turno.'}],
        },
        {
          id: 'playing',
          title: 'Siembra, relevo y capturas',
          blocks: [{kind: 'steps', items: ['Elige cualquier hoyo tuyo con conchas y siembra en **sentido horario**, una concha por hoyo, dejando en tu cabeza y saltando la del rival (y los hoyos quemados).', '**Relevo:** Si la última concha cae en un hoyo con conchas (de cualquier fila), recógelas todas y sigue sembrando desde el hoyo siguiente.', '**Turno extra:** Si la última concha cae en tu cabeza, vuelves a jugar.', '**Captura:** Si cae en un hoyo tuyo vacío y el hoyo de enfrente tiene conchas, esa concha y todas las de enfrente van a tu cabeza.', 'Si tu fila está vacía al empezar tu turno, pasas y juega tu rival otra vez. Mantener o enfocar un hoyo muestra el **Rastro de siembra** cuando está activo.']}],
        },
        {
          id: 'burnt-holes',
          title: 'Encuentro con hoyos quemados',
          blocks: [{kind: 'text', text: 'Con **Encuentro** en **Hoyos quemados**, tras cada partida cada lado rellena sus hoyos de **7 en 7** desde su cabeza, empezando por el hoyo más cercano a ella. Todo hoyo que no pueda llenarse con 7 queda **quemado** el resto del encuentro y ambos lo saltan (las sobrantes quedan en la cabeza). Sale quien perdió la partida anterior (o alterna en empate). Termina tras **5 partidas**, o antes si un lado no logra llenar ningún hoyo.'}],
        },
        {
          id: 'winning',
          title: 'Ganar',
          blocks: [{kind: 'text', text: 'Una partida termina cuando todos los hoyos quedan vacíos (o a las **400** jugadas, barriendo cada fila a su cabeza). Gana quien tenga más conchas en su cabeza (**49–49** empata en partida única). En Hoyos quemados gana la cabeza más grande al terminar el encuentro.'}],
        },
        {
          id: 'clock',
          title: 'Reloj del turno',
          blocks: [{kind: 'text', text: 'Las salas privadas usan **30 s** por defecto (o **Sin reloj**, **15 s**, **60 s**; las globales aplican **30 s** si se deja Sin reloj). Si se acaba el tiempo se siembra por ti; dos veces seguidas pierdes.'}],
        },
        {
          id: 'solo',
          title: 'Jugar solo',
          blocks: [{kind: 'text', text: 'Juega en tu navegador contra NotSoBot (**Fácil**, **Normal** o **Difícil**) en Una partida o Hoyos quemados, sin reloj ni puntos de juego; tus victorias y marcas se guardan en local.'}],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [{kind: 'facts', items: [{label: 'Encuentro', value: 'Una partida (por defecto) o Hoyos quemados (hasta 5 partidas)'}, {label: 'Reglas de la casa', value: 'Apertura a ciegas (activada por defecto), Inicio mezclado (desactivado por defecto), Rastro de siembra (activado por defecto)'}, {label: 'Reloj del turno', value: '30 s por defecto, Sin reloj, 15 s o 60 s'}]}],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos',
          blocks: [{kind: 'text', text: 'Ganar suma **12** [puntos de juego](guide:game-points), empatar **6** y perder **3**; las partidas de menos de **8** jugadas no suman. El anfitrión puede añadir un NotSoBot Fácil o Normal.'}],
        },
        {
          id: 'keys',
          title: 'Teclas y mando',
          blocks: [{kind: 'facts', items: [{label: 'Flechas o cruceta', value: 'Recorrer tus hoyos abiertos (Inicio y Fin saltan al primero o último)'}, {label: 'Intro, Espacio o A', value: 'Sembrar el hoyo enfocado'}, {label: 'Start', value: 'Rendirse'}]}],
        },
      ],
    },

    'go-fish': {
      title: 'Ve a pescar',
      summary: 'Pide cartas del rango que tengas en la mano, roba del estanque si fallas y baja cuartetos para ganar.',
      quick: [
        'Reparte 7 cartas por jugador con 2–3 en mesa, o 5 con 4–6; cualquier cuarteto inicial baja de inmediato.',
        'Elige a un rival con cartas y pide un rango que tengas: llévate todas las suyas de ese rango y repite turno.',
        'Si no tiene ninguna, roba 1 del estanque; si coincide con lo que pediste, se muestra y sigues, o pasa a la izquierda.',
        'Con la mano vacía robas 1 del estanque; la partida termina con los 13 cuartetos y gana quien más sume.',
        'Juega a solas contra 1–5 NotSoBots en Fácil, Normal o Difícil, o en salas por puntos de juego.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Preparación',
          blocks: [
            {
              kind: 'text',
              text: 'De 2 a 6 jugadores comparten una baraja inglesa de 52 cartas. Con 2 o 3 jugadores se reparten 7 cartas a cada uno; con 4 a 6 se reparten 5. El resto queda boca abajo en el Estanque.',
            },
            {
              kind: 'text',
              text: 'Si recibes cuatro cartas del mismo rango de salida, bajan boca arriba como cuarteto de inmediato. Los puestos libres en sala pueden llenarse con NotSoBots.',
            },
          ],
        },
        {
          id: 'asking',
          title: 'Pedir y pescar',
          blocks: [
            {
              kind: 'steps',
              items: [
                'Elige un puesto que aún tenga cartas y un rango del que tengas al menos una carta, y pulsa Pedir.',
                'Si ese jugador tiene cartas de ese rango, te las entrega todas y vuelves a pedir.',
                'Si no tiene ninguna, pulsa Robar para tomar 1 carta del Estanque.',
                'Si la carta robada coincide con el rango que pediste, se enseña a la mesa y sigues pidiendo; si no, pasa el turno a la izquierda (si el Estanque está vacío al fallar, pasa de inmediato).',
              ],
            },
            {
              kind: 'text',
              text: 'Si al empezar tu turno tienes la mano vacía o nadie más tiene cartas, robas 1 del Estanque y continúas—salvo que el Estanque también esté vacío, en cuyo caso terminas tu partida conservando tus cuartetos.',
            },
          ],
        },
        {
          id: 'books',
          title: 'Cuartetos y gran pesca',
          blocks: [
            {
              kind: 'list',
              items: [
                'Cuarteto: al reunir las 4 cartas de un rango bajan automáticamente boca arriba.',
                'Gran pesca: si tenías 1 sola carta de un rango y consigues las otras 3 en un mismo pedido, sumas una gran pesca (marcada con estrella).',
              ],
            },
          ],
        },
        {
          id: 'winning',
          title: 'Cómo se gana',
          blocks: [
            {
              kind: 'text',
              text: 'La partida acaba al completar los 13 cuartetos o cuando solo queden NotSoBots en juego. Gana quien tenga más cuartetos; los empates se resuelven por más grandes pescas y, si siguen igual, comparten el puesto.',
            },
          ],
        },
        {
          id: 'keys',
          title: 'Teclas y mando',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Elegir puesto', value: 'Flechas Arriba / Abajo (Izquierda / Derecha al enfocar un puesto)'},
                {label: 'Elegir rango', value: 'Flechas Izquierda / Derecha por tu mano'},
                {label: 'Pedir o robar', value: 'Enter, Espacio o botón A del mando'},
                {label: 'Mando', value: 'Cruceta o stick izquierdo para moverte entre puestos y cartas, A para confirmar, Start para rendirte'},
              ],
            },
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Reloj del turno', value: '20s por defecto, o 30s / Sin reloj en salas de servidor (las salas globales siempre usan reloj). Al agotar el tiempo robas si toca o pides al rival con más cartas el rango que más tengas; dos seguidos te sacan.'},
                {label: 'Registro de pedidos', value: 'Regla de la casa, desactivada por defecto. Actívala para mostrar a toda la mesa los últimos 6 pedidos.'},
              ],
            },
          ],
        },
        {
          id: 'solo',
          title: 'Jugar a solas',
          blocks: [
            {
              kind: 'text',
              text: 'Corre en tu navegador contra 1 a 5 NotSoBots (2 por defecto) en Fácil, Normal o Difícil, sin reloj y con Registro de pedidos opcional. Fácil olvida la mitad de lo que ve y pide al azar; Normal recuerda cada pedido y carta mostrada; Difícil calcula probabilidades para cada rango y mano. Al terminar o rendirte puedes saltar al final para ver el resultado. No suma puntos de juego.',
            },
          ],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos',
          blocks: [
            {
              kind: 'text',
              text: 'Mesas de 2 a 6 jugadores. Los puestos finales dan [puntos de juego](guide:game-points) según los cuartetos (de 12 al 1.º hasta 3 al último en mesas de 3–6; 12 por victoria, 6 por empate y 3 por derrota en partidas de 2). Con menos de 8 jugadas no se suman puntos, y los bots nunca ganan puntos para nadie.',
            },
          ],
        },
      ],
    },

    'cheat': {
      title: 'Mentiroso',
      summary: 'Juega de 1 a 4 cartas boca abajo declarando el siguiente rango en orden y pilla los faroles antes de quedarte sin cartas.',
      quick: [
        'Reparte las 52 cartas entre 3–6 jugadores; los rangos suben en orden del A al K y vuelven al A.',
        'Juega de 1 a 4 cartas boca abajo diciendo que son del rango del turno, sea verdad o mentira.',
        'Los demás tienen 4 segundos para Dudar: si falló alguna carta carga el mentiroso; si todas coinciden carga quien dudó.',
        'Vacía tu mano tras una jugada sin dudas o tras una duda cierta para salir (por defecto se sigue hasta quedar 2).',
        'Juega a solas contra 2–5 NotSoBots en Fácil, Normal o Difícil, o en salas por puntos de juego.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Reparto y orden de rangos',
          blocks: [
            {
              kind: 'text',
              text: 'De 3 a 6 jugadores se reparten las 52 cartas una a una hasta acabar la baraja (algunos puestos empiezan con una carta más). Al superar las 14 cartas en mano, se agrupan por rango para que sigan visibles.',
            },
            {
              kind: 'text',
              text: 'Cada turno avanza en rueda fija: A, 2, 3, 4, 5, 6, 7, 8, 9, 10, J, Q, K y otra vez A.',
            },
          ],
        },
        {
          id: 'claiming',
          title: 'Jugar cartas',
          blocks: [
            {
              kind: 'steps',
              items: [
                'Marca de 1 a 4 cartas de tu mano y pulsa Jugar.',
                'Van boca abajo al montón como si fueran del rango que toca—no se puede pasar.',
                'Pueden coincidir todas con ese rango o ser un farol cualquiera.',
              ],
            },
          ],
        },
        {
          id: 'doubting',
          title: 'Ventana de duda y Tu cuenta',
          blocks: [
            {
              kind: 'text',
              text: 'Tras cada jugada se abre una ventana de 4 segundos para que los demás puestos con cartas pulsen Dudar o Dejar pasar. Se cierra con la primera duda, cuando todos dejan pasar o al cumplirse los 4 segundos.',
            },
            {
              kind: 'list',
              items: [
                'Carta distinta (mentira): quien jugó las cartas recoge todo el montón.',
                'Todas coinciden (verdad): quien pulsó Dudar recoge todo el montón.',
                'Siguiente turno: el siguiente puesto a la izquierda que conserve cartas juega el rango siguiente.',
              ],
            },
            {
              kind: 'tip',
              text: 'Con Tu cuenta activada, durante la ventana ves cuántas cartas del rango pedido tienes controladas (en mano, puestas al montón o descubiertas en dudas anteriores) y aparece el aviso "Eso es más de 4" si la jugada es imposible.',
            },
          ],
        },
        {
          id: 'going-out',
          title: 'Salir y puestos finales',
          blocks: [
            {
              kind: 'text',
              text: 'Sales de la partida si vacías tu mano cuando nadie duda o si alguien duda de tu última jugada y era cierta.',
            },
            {
              kind: 'text',
              text: 'Por defecto, Seguir por puestos mantiene la partida hasta que solo queden 2 jugadores con cartas y ordena sus puestos según tengan menos cartas. Si se desactiva, la mesa acaba en cuanto sale el primero.',
            },
          ],
        },
        {
          id: 'keys',
          title: 'Teclas y mando',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Mover mano', value: 'Flechas Izquierda / Derecha (Arriba / Abajo entre filas)'},
                {label: 'Elegir cartas', value: 'Espacio o botón A del mando (de 1 a 4 cartas)'},
                {label: 'Jugar', value: 'Enter o botón X'},
                {label: 'Dudar / Dejar pasar', value: 'D o gatillo RT para Dudar; P o botón Y para Dejar pasar'},
                {label: 'Limpiar / Rendirse', value: 'Esc o B limpia la selección; Start abre rendirse'},
              ],
            },
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Reloj del turno', value: '30s por defecto, o 15s / 60s / Sin reloj en salas de servidor (la ventana de duda dura siempre 4s y nunca penaliza). Si se agota al jugar, sale 1 carta del rango debido o tu carta más baja; dos seguidos te sacan.'},
                {label: 'Seguir por puestos', value: 'Regla de la casa, activada por defecto. Sigue jugando hasta que solo queden 2 puestos con cartas.'},
                {label: 'Tu cuenta', value: 'Regla de la casa, activada por defecto. Muestra durante la duda cuántas cartas vistas hay del rango jugado.'},
              ],
            },
          ],
        },
        {
          id: 'solo',
          title: 'Jugar a solas',
          blocks: [
            {
              kind: 'text',
              text: 'Corre en tu navegador contra 2 a 5 NotSoBots (3 por defecto) en Fácil, Normal o Difícil, con Seguir por puestos configurable y Tu cuenta activa. Fácil duda de vez en cuando y miente al azar; Normal lleva la cuenta de cartas vistas para cazar jugadas imposibles o cierres sospechosos; Difícil además recuerda a quién pillaron mintiendo. No suma puntos de juego.',
            },
          ],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos',
          blocks: [
            {
              kind: 'text',
              text: 'Mesas de 3 a 6 jugadores. Los puestos finales dan [puntos de juego](guide:game-points) (de 12 al 1.º hasta 3 al último; con menos de 8 jugadas no se suman puntos).',
            },
          ],
        },
      ],
    },

    'palace': {
      title: 'Palacio',
      summary: 'Sube el montón, reinícialo con un 2, quémalo con 10 o póker y vacía tu mano, tus cartas boca arriba y las ocultas.',
      quick: [
        'Cada jugador recibe 3 cartas boca abajo, 3 boca arriba encima y 3 en mano, con 30 segundos para intercambiarlas.',
        'Juega una o más cartas de un mismo rango iguales o mayores que la cima del montón, robando hasta 3 mientras quede mazo.',
        'El 2 reinicia el montón; el 10 o cuatro iguales seguidas lo queman y te dejan volver a tirar.',
        'Si no puedes jugar, recoge el montón—salvo si ya se recogió ese mismo montón en las últimas 4 recogidas, que se quema.',
        'Vacía tus cartas boca arriba y luego voltea una a una las boca abajo para quedarte sin cartas primero.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Reparto e intercambio',
          blocks: [
            {
              kind: 'text',
              text: 'De 2 a 5 jugadores comparten una baraja de 52 cartas. Cada puesto recibe 3 boca abajo, 3 boca arriba encima y 3 en la mano; el resto forma el mazo.',
            },
            {
              kind: 'steps',
              items: [
                'Durante la fase de intercambio de 30 segundos, todos cambian a la vez: toca una carta de tu mano y otra boca arriba para cambiarlas (guarda 2, 10 y cartas altas boca arriba).',
                'Pulsa Listo al terminar. Cuando todos estén listos o pasen 30 segundos, abre la carta normal más baja en mano (de 3 a A, luego 2 y luego 10; desempate trébol, diamante, corazón, pica).',
              ],
            },
          ],
        },
        {
          id: 'playing',
          title: 'Jugar y robar',
          blocks: [
            {
              kind: 'text',
              text: 'Las cartas normales van del 3 bajo al As alto; el 2 y el 10 son especiales. En tu turno juega una o más cartas del mismo rango iguales o superiores a la carta superior del montón (o cualquiera si el montón está vacío o hay un 2).',
            },
            {
              kind: 'text',
              text: 'Si juegas desde tu mano y aún quedan cartas en el mazo, robas hasta volver a tener 3. Toca el montón cuando quieras para ver sus 5 cartas superiores.',
            },
          ],
        },
        {
          id: 'specials',
          title: 'Cartas especiales y quemar',
          blocks: [
            {
              kind: 'list',
              items: [
                '2 (Reinicio): vale sobre cualquier carta y reinicia el montón para que siga cualquiera.',
                '10 (Quemar): vale sobre cualquier carta, quema el montón fuera de la partida y repites turno.',
                'Cuatro iguales seguidas: cuatro cartas del mismo rango seguidas en la cima—de un mismo jugador o entre varios turnos—queman el montón y quien puso la cuarta tira otra vez.',
              ],
            },
          ],
        },
        {
          id: 'pickup',
          title: 'Recoger y quemado antibloqueo',
          blocks: [
            {
              kind: 'text',
              text: 'Si nada en tu zona activa sirve sobre el montón, pulsa Recoger para llevarte todo el montón a la mano y pasar el turno.',
            },
            {
              kind: 'tip',
              text: 'Regla antibloqueo de 4 montones: si un montón de 2 o más cartas tiene exactamente las mismas cartas que uno de los últimos 4 montones recogidos, se quema fuera del juego en lugar de ir a una mano y pasa el turno (si fallas al voltear una boca abajo, aun así te llevas esa carta volteada).',
            },
          ],
        },
        {
          id: 'table',
          title: 'Cartas de mesa y victoria',
          blocks: [
            {
              kind: 'text',
              text: 'Cuando se acaben el mazo y tu mano, juega desde tus 3 cartas boca arriba (también una o más de un rango). Si vuelves a recoger el montón, debes vaciar otra vez la mano antes de volver a la mesa.',
            },
            {
              kind: 'text',
              text: 'Sin cartas boca arriba, descubre tus 3 boca abajo de izquierda a derecha pulsando Voltear. Si sirve, se juega (incluidos 2 y 10); si no, recoges esa carta y el montón. Quien vacíe primero las tres zonas gana, y la partida sigue hasta quedar un último puesto con cartas.',
            },
          ],
        },
        {
          id: 'keys',
          title: 'Teclas y mando',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Mover cartas', value: 'Flechas Izquierda / Derecha'},
                {label: 'Seleccionar', value: 'Espacio o botón A del mando (un rango a la vez, o 1 carta de mano al intercambiar)'},
                {label: 'Jugar / Listo / Voltear', value: 'Enter o botón X'},
                {label: 'Recoger', value: 'P o botón Y'},
                {label: 'Limpiar / Rendirse', value: 'Esc o B limpia la selección; Start abre rendirse'},
              ],
            },
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Reloj del turno', value: '30s por defecto, o 15s / 60s / Sin reloj en salas de servidor (el intercambio dura siempre 30s). Si se agota, juega la combinación legal más baja (2 antes que 10), recoge o voltea; dos seguidos te sacan.'},
              ],
            },
          ],
        },
        {
          id: 'solo',
          title: 'Jugar a solas',
          blocks: [
            {
              kind: 'text',
              text: 'Corre en tu navegador contra 1 a 4 NotSoBots (2 por defecto) en Fácil, Normal o Difícil sin reloj de turno. Fácil confirma al instante y juega combinaciones válidas al azar; Normal guarda 2, 10 y cartas altas boca arriba y suelta primero sus cartas normales bajas; Difícil también aprieta con cartas altas cuando un rival está por salir. No suma puntos de juego.',
            },
          ],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos',
          blocks: [
            {
              kind: 'text',
              text: 'Mesas de 2 a 5 jugadores. Los puestos finales dan [puntos de juego](guide:game-points) (de 12 al 1.º hasta 3 al último en mesas de 3–5; 12 por victoria y 3 por derrota en partidas de 2; menos de 8 jugadas no suman puntos).',
            },
          ],
        },
      ],
    },

    'scopa': {
      title: 'Escoba',
      summary: 'Captura cartas de la mesa sumando 15 (Escoba) o emparejando valores (Scopa), haz barridas y gana las mayorías.',
      quick: [
        'Usa baraja española de 40 cartas (1–7, Sota 8, Caballo 9, Rey 10) para 2 o 3 jugadores, 3 en mano y 4 en mesa.',
        'En Escoba (por defecto en español y portugués), captura cartas de la mesa que sumen 15 con la carta que juegas.',
        'En Scopa, captura 1 carta del mismo valor o varias que sumen el tuyo (la carta única es obligatoria si existe).',
        'Limpiar la mesa da 1 punto de barrida (salvo en la última carta de la mano); las sobrantes van al último en capturar.',
        'Alcanza primero la meta (15 en Escoba, 11 en Scopa) con ventaja en solitario para ganar.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Baraja y reparto',
          blocks: [
            {
              kind: 'text',
              text: '2 o 3 jugadores usan la baraja española de 40 cartas en cuatro palos: oros, copas, espadas y bastos. Del 1 al 7 valen su número; Sota vale 8, Caballo 9 y Rey 10. El 7 de oros es el Settebello o Velo.',
            },
            {
              kind: 'text',
              text: 'Se reparten 3 cartas a cada jugador y 4 boca arriba en la mesa. Cada uno juega 1 carta por turno; al vaciarse las manos se reparten 3 más hasta agotar el mazo (6 manos en mesas de 2, 4 en mesas de 3). Las cartas que queden en mesa tras la última jugada se las lleva quien capturó por última vez, sin contar barrida.',
            },
          ],
        },
        {
          id: 'scopa',
          title: 'Reglas de Scopa italiana',
          blocks: [
            {
              kind: 'text',
              text: 'Regla por defecto en salas creadas en inglés. Se juega a 11 puntos (o 21).',
            },
            {
              kind: 'list',
              items: [
                'Capturar: llévate 1 carta de la mesa de igual valor, o varias cuyas cifras sumen el valor de tu carta.',
                'Captura obligatoria: si puedes capturar estás obligado a hacerlo, y si hay 1 carta suelta del mismo valor debes tomar esa antes que cualquier suma.',
                'Scopa (barrida): vaciar la mesa suma 1 punto al instante, salvo en la última jugada de la mano (o al barrer con un As).',
                'Reglas opcionales: Redar si hay reyes (activada por defecto: mezcla de nuevo si salen 3 o 4 reyes en la mesa inicial) y Los ases barren (desactivada por defecto: el As se lleva toda la mesa sin sumar scopa).',
              ],
            },
          ],
        },
        {
          id: 'escoba',
          title: 'Reglas de Escoba española y portuguesa',
          blocks: [
            {
              kind: 'text',
              text: 'Regla por defecto en salas creadas en español o portugués. Se juega a 15 puntos (o 21 / 31).',
            },
            {
              kind: 'list',
              items: [
                'Escoba de mano: si las 4 cartas iniciales de la mesa suman 15 (o 30), quien reparte las recoge de salida por 1 escoba (o 2).',
                'Capturar: toma cartas de la mesa que sumen 15 junto con la carta que lanzas.',
                'Tirar a la mesa: si no sumas 15—o prefieres no capturar salvo que Obligatorio capturar esté activo—deja tu carta sobre la mesa.',
                'Escoba (barrida): dejar la mesa vacía suma 1 punto al instante, salvo en la última jugada de la mano.',
              ],
            },
          ],
        },
        {
          id: 'scoring',
          title: 'Puntuación y victoria',
          blocks: [
            {
              kind: 'text',
              text: 'Al final de cada mano, cada categoría de mayoría otorga 1 punto solo si hay líder único (0 en empate):',
            },
            {
              kind: 'facts',
              items: [
                {label: 'Barridas', value: '1 punto por cada escoba o scopa lograda durante la mano.'},
                {label: 'Cartas', value: '1 punto para quien capture más cartas.'},
                {label: 'Oros', value: '1 punto para quien capture más cartas de oros.'},
                {label: 'Siete de oros', value: '1 punto por capturar el 7 de oros.'},
                {label: 'Primiera (Scopa)', value: '1 punto al mayor total sumando tu mejor carta en los 4 palos (7=21, 6=18, A=16, 5=15, 4=14, 3=13, 2=12, 8/9/10=10; si falta un palo no puntúas).'},
                {label: 'Sietes (Escoba)', value: '1 punto para quien capture más sietes.'},
              ],
            },
            {
              kind: 'text',
              text: 'Al cerrar una mano, quien alcance la meta como líder único gana la partida; si hay empate igualando o superando la meta, se juega otra mano.',
            },
          ],
        },
        {
          id: 'keys',
          title: 'Teclas y mando',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Recorrer mano', value: 'Flechas Izquierda / Derecha'},
                {label: 'Levantar o jugar', value: 'Enter, Espacio o botón A del mando'},
                {label: 'Elegir captura', value: 'Si hay varias capturas posibles, Arriba entra en la banda de opciones, Izquierda / Derecha las previsualiza, Enter / Espacio / A juega la elegida y Abajo / Esc / B vuelve a tu mano'},
                {label: 'Rendirse', value: 'Start abre rendirse'},
              ],
            },
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Reglas', value: 'Escoba (por defecto en ES / PT) o Scopa (por defecto en EN).'},
                {label: 'Jugar a', value: '15 (por defecto), 21 o 31 en Escoba; 11 (por defecto) o 21 en Scopa.'},
                {label: 'Reloj del turno', value: '30s por defecto, o 15s / 60s / Sin reloj en salas de servidor. Al agotar el tiempo juega la opción de un bot Normal; dos seguidos te sacan.'},
                {label: 'Reglas de la casa', value: 'Contadores de bazas (activado por defecto, muestra u oculta los conteos en vivo), más Obligatorio capturar (desactivado) en Escoba, o Los ases barren (desactivado) y Redar si hay reyes (activado) en Scopa.'},
              ],
            },
          ],
        },
        {
          id: 'solo',
          title: 'Jugar a solas',
          blocks: [
            {
              kind: 'text',
              text: 'Corre en tu navegador contra 1 o 2 NotSoBots (1 por defecto) en Fácil, Normal o Difícil, con todas las reglas y opciones disponibles y sin reloj. Fácil elige al azar entre las capturas más grandes; Normal valora oros, sietes, siete de oros, Primiera y riesgo de barrida; Difícil simula repartos con las cartas ocultas. En mesas de 3 a solas puedes saltar al final si te rindes. No suma puntos de juego.',
            },
          ],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos',
          blocks: [
            {
              kind: 'text',
              text: 'Mesas de 2 o 3 jugadores. Los puestos finales dan [puntos de juego](guide:game-points) (12 al 1.º, 7 al 2.º y 3 al 3.º en mesas de 3; 12 por victoria y 3 por derrota en mesas de 2; menos de 8 jugadas no suman puntos).',
            },
          ],
        },
      ],
    },

    'spoons': {
      title: 'Cucharas',
      summary: 'Pasa cartas sin turnos a toda velocidad, junta cuatro iguales y agarra una cuchara antes de que no quede ninguna.',
      quick: [
        'Todos juegan a la vez con 4 cartas en mano y una cuchara menos que jugadores en la mesa.',
        'Quien reparte roba del mazo y todos pasan 1 carta por turno en círculo hasta el descarte.',
        'Reúne cuatro iguales para agarrar una cuchara primero; en ese instante todos compiten por el resto.',
        'Agarrar antes de tiempo congela tus manos 1,5s, y retener el juego activa la barra de atasco.',
        'Juega Eliminación (sin cuchara sales) o modos a 5 o 3 faltas a solas contra NotSoBots o en salas.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Inicio simultáneo',
          blocks: [
            {
              kind: 'text',
              text: 'De 3 a 8 jugadores comparten una baraja de 52 cartas en tiempo real sin turnos. Cada uno empieza con 4 cartas y en el centro hay 1 cuchara menos que participantes.',
            },
          ],
        },
        {
          id: 'passing',
          title: 'Robar y pasar',
          blocks: [
            {
              kind: 'steps',
              items: [
                'Quien reparte roba del mazo en un 5.º hueco temporal y pasa 1 carta al puesto siguiente en sentido horario.',
                'Cada puesto recoge del montón que le pasa el jugador anterior y pasa 1 carta al siguiente; el último pasa al descarte, que vuelve a mezclarse si se agota el mazo.',
                'Recoger solo (activado por defecto en tu dispositivo) toma las cartas entrantes automáticamente salvo que ya tengas cuatro iguales.',
              ],
            },
            {
              kind: 'text',
              text: 'Límite de espera (5s por defecto, o 3s): si tienes 5 cartas en mano, puedes robar del mazo o acumulas 3 cartas en espera (2 en Turbo), se llena tu barra de atasco y pasa una carta del rango que menos tengas sin romper tu grupo mayor.',
            },
          ],
        },
        {
          id: 'grabbing',
          title: 'Agarrar y fallos',
          blocks: [
            {
              kind: 'text',
              text: 'Cuando tengas cuatro iguales, pulsa Agarrar para tomar la primera cuchara. Al instante se abre la carrera para todos sin importar su mano. Si pasan 120 segundos sin que nadie abra, la carrera se abre sola (8 segundos sin que nadie agarre anulan la ronda).',
            },
            {
              kind: 'tip',
              text: 'Agarrar sin tener cuatro iguales antes de abrirse la carrera es un fallo: tus manos quedan congeladas durante 1,5 segundos (y en modos por faltas con Congelar y falta también suma una falta).',
            },
          ],
        },
        {
          id: 'formats',
          title: 'Formatos y victoria',
          blocks: [
            {
              kind: 'list',
              items: [
                'Eliminación (por defecto): quien se quede sin cuchara sale de la partida; la siguiente ronda reparte a 1 jugador menos con 1 cuchara menos hasta quedar un ganador.',
                '5 faltas / 3 faltas: todos siguen jugando cada ronda; quedarse sin cuchara suma 1 falta. Al llegar alguien a 5 (o 3) faltas, gana quien tenga menos.',
              ],
            },
          ],
        },
        {
          id: 'keys',
          title: 'Teclas y mando',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Pasar carta', value: 'Teclas 1–5 pasan ese hueco; Izquierda / Derecha + Enter pasa la enfocada'},
                {label: 'Recoger / Robar', value: 'D, Flecha Arriba o botón Y del mando'},
                {label: 'Agarrar cuchara', value: 'Espacio o botón X (el botón A agarra cuando está listo o pulsa el botón enfocado)'},
                {label: 'Rendirse', value: 'Start abre rendirse'},
              ],
            },
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Formato', value: 'Eliminación (por defecto), 5 faltas o 3 faltas.'},
                {label: 'Ritmo', value: 'Clásico (por defecto, hasta 3 cartas en espera) o Turbo (2 en espera y bots más rápidos).'},
                {label: 'Agarre fallido', value: 'Congelar (por defecto, bloqueo de 1,5s) o Congelar y falta (añade falta en modos a 5 o 3 faltas).'},
                {label: 'Límite de espera', value: '5s (por defecto) o 3s antes del pase automático.'},
              ],
            },
          ],
        },
        {
          id: 'solo',
          title: 'Jugar a solas',
          blocks: [
            {
              kind: 'text',
              text: 'Corre en tu navegador contra 2 a 7 NotSoBots (3 por defecto) en Fácil, Normal o Difícil con todos los formatos y reglas de la casa disponibles. No suma puntos de juego.',
            },
          ],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos',
          blocks: [
            {
              kind: 'text',
              text: 'Mesas de 3 a 8 jugadores. Los puestos finales dan [puntos de juego](guide:game-points) (de 12 al 1.º hasta 3 al último; menos de 8 jugadas no suman puntos).',
            },
          ],
        },
      ],
    },

    'cribbage': {
      title: 'Cribbage',
      summary: 'Descarta dos cartas al crib, anota puntos en el tablero llegando hasta 31 y suma manos y crib para alcanzar 121 primero.',
      quick: [
        'Dos jugadores reciben 6 cartas cada uno y envían 2 boca abajo al crib del repartidor antes de cortar la carta inicial.',
        'Juegan por turnos sumando hasta 31 para anotar 15s, 31s, parejas, escaleras y puntos de Go al cerrar.',
        'Al final se cuentan manos y crib junto a la carta inicial por quinces, parejas, escaleras, color y nobs.',
        'El primero en llegar a 121 (o 61) gana al instante, incluso en mitad del juego o del conteo.',
        'Juega a solas contra NotSoBot en Fácil, Normal o Difícil, o en salas de 2 jugadores por puntos de juego.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Reparto y valores',
          blocks: [
            {
              kind: 'text',
              text: '2 jugadores usan una baraja inglesa de 52 cartas del As bajo al Rey alto. Cada uno recibe 6 cartas y quien reparte alterna en cada mano.',
            },
          ],
        },
        {
          id: 'throw',
          title: 'El descarte y la carta inicial',
          blocks: [
            {
              kind: 'steps',
              items: [
                'Cada jugador elige 2 cartas para enviar al crib y queda con 4 en la mano.',
                'El crib es una mano adicional de 4 cartas que puntúa para quien reparte al final de la ronda.',
                'Se corta una carta inicial del mazo; si es Jota, quien reparte anota 2 puntos al instante.',
              ],
            },
          ],
        },
        {
          id: 'pegging',
          title: 'Pegging hasta 31',
          blocks: [
            {
              kind: 'text',
              text: 'Sale quien no reparte. Se alternan jugando 1 carta al conteo acumulado (As = 1, 2–10 = su valor, J/Q/K = 10) sin pasar de 31:',
            },
            {
              kind: 'facts',
              items: [
                {label: '15 o 31', value: '2 puntos por clavar la cuenta exactamente en 15 o 31.'},
                {label: 'Parejas', value: '2 puntos por pareja, 6 por trío y 12 por póker jugados de forma seguida dentro de esa serie.'},
                {label: 'Escaleras', value: '1 punto por carta con 3 o más rangos consecutivos al final de la serie (en cualquier orden).'},
                {label: 'Go y última carta', value: 'Si no tienes carta que quepa hasta 31, pasas (Go automático). Quien jugó la última carta antes del reinicio anota 1 punto (2 si hizo 31) y la cuenta vuelve a 0 saliendo el otro jugador. La última carta de la mano anota 1 salvo que haga 31.'},
              ],
            },
          ],
        },
        {
          id: 'show',
          title: 'Conteo final (Show)',
          blocks: [
            {
              kind: 'text',
              text: 'Todas las manos se puntúan automáticamente junto a la carta inicial en orden fijo: primero la mano de quien no reparte, luego la del repartidor y por último el crib.',
            },
            {
              kind: 'facts',
              items: [
                {label: 'Quinces', value: '2 puntos por cada combinación de cartas que sume 15.'},
                {label: 'Parejas', value: '2 puntos por pareja (6 por trío, 12 por póker).'},
                {label: 'Escaleras', value: '1 punto por carta en la escalera más larga de 3 o más, multiplicado por rangos repetidos.'},
                {label: 'Color', value: '4 puntos si tus 4 cartas en mano son del mismo palo, o 5 con la inicial (el crib solo puntúa color de 5 cartas).'},
                {label: 'Nobs', value: '1 punto por tener la Jota del mismo palo que la carta inicial.'},
              ],
            },
            {
              kind: 'text',
              text: 'El desglose permanece visible 15 segundos o hasta que ambos pulsen avanzar a la siguiente mano.',
            },
          ],
        },
        {
          id: 'winning',
          title: 'Victoria y skunk',
          blocks: [
            {
              kind: 'text',
              text: 'El primero en alcanzar la meta (121 por defecto, o 61) gana de inmediato—incluso a mitad del pegging o antes de contar la mano del repartidor o el crib.',
            },
            {
              kind: 'text',
              text: 'Ganar dejando al rival por debajo de 91 a 121 puntos (o bajo 31 a 61) es skunk; bajo 61 a 121 puntos es doble skunk. Ambos dan los mismos puntos de juego.',
            },
          ],
        },
        {
          id: 'keys',
          title: 'Teclas y mando',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Mover mano', value: 'Flechas Izquierda / Derecha'},
                {label: 'Elegir descarte', value: 'Espacio o botón A del mando selecciona tus 2 cartas para el crib'},
                {label: 'Jugar / Confirmar', value: 'Enter o botón A juega una carta o pulsa el botón principal'},
                {label: 'Rendirse', value: 'Start abre rendirse'},
              ],
            },
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Jugar a', value: '121 puntos (por defecto) o 61 puntos.'},
                {label: 'Reloj del turno', value: '30s por defecto, o 15s / 60s / Sin reloj en salas de servidor. Al agotar el tiempo hace la jugada de un bot Normal; dos seguidos pierden la partida (un Go forzado nunca cuenta como tiempo agotado).'},
              ],
            },
          ],
        },
        {
          id: 'solo',
          title: 'Jugar a solas',
          blocks: [
            {
              kind: 'text',
              text: 'Corre en tu navegador contra NotSoBot en Fácil, Normal o Difícil a 121 o 61 puntos sin reloj. Fácil descarta una pareja razonable y juega al azar dentro de lo legal; Normal elige el mejor descarte promedio y dosifica sus cartas; Difícil simula el pegging frente a manos ocultas. No suma puntos de juego.',
            },
          ],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos',
          blocks: [
            {
              kind: 'text',
              text: 'Salas de 2 jugadores. Ganar suma 12 [puntos de juego](guide:game-points) y perder suma 3 (con menos de 8 jugadas no se suman puntos).',
            },
          ],
        },
      ],
    },

    'war': {
      title: 'Guerra',
      summary: 'Tres cartas en la mano, eliges una en secreto y la más alta se lleva las dos. Recuerda lo que ganó: vuelve.',
      quick: [
        'Cada jugador empieza con 26 cartas boca abajo y una mano de **3 cartas** robadas de su mazo.',
        'Los dos eligen una carta boca abajo (alternando quién elige primero); se giran a la vez y el valor más alto (2–A, sin importar el palo) se lleva ambas debajo de su mazo.',
        'Las cartas que ganas pasan un instante boca arriba debajo de tu mazo, así que ambos las conocen cuando vuelven a tu mano.',
        'Un empate es **Guerra**: cada uno roba hasta 3, pone hasta **3 cartas** boca abajo en la mesa y elige otra vez hasta que alguien se lleve el bote.',
        'Si te quedas sin cartas para elegir, pierdes; al llegar a la **Duración de la partida** (`60`, `100` o `150` jugadas), gana quien tenga más cartas.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [
            {kind: 'text', text: 'Guerra es un duelo de cartas para dos jugadores en salas dentro de la Actividad de Discord de NotSoBot y en notsogames.com.'},
            {kind: 'steps', items: [
              'Abre una sala de Guerra con `/games play` (o en notsogames.com), o pulsa **Jugar solo** para enfrentarte a NotSoBot en tu navegador.',
              'Cada uno recibe **26 cartas** de una baraja de 52 mezclada como mazo boca abajo y roba **3 cartas** para su mano.',
              'Quién elige primero cambia en cada jugada; en una revancha empieza quien perdió (o el primer asiento otra vez tras un empate).',
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Elegir y cartas conocidas',
          blocks: [
            {kind: 'list', items: [
              '**Elección secreta:** el primer jugador pone su carta boca abajo; queda oculta hasta que el segundo elige la suya, de modo que ambas se resuelven como si salieran a la vez.',
              '**Comparación:** los valores van de **2** (el más bajo) a **as** (el más alto). Los palos no cuentan. La carta más alta se lleva ambas al fondo de su mazo y luego los dos roban hasta volver a tener 3.',
              '**Cartas conocidas:** las cartas ganadas en una jugada se ven brevemente antes de pasar bajo el mazo del ganador, así que al volver a su mano aparecen boca arriba en su fila para que ambos las sigan.',
            ]},
          ],
        },
        {
          id: 'war',
          title: 'Guerra al empatar',
          blocks: [
            {kind: 'text', text: 'Cuando las dos cartas empatan en valor, empieza una **Guerra**:'},
            {kind: 'steps', items: [
              'Las dos cartas empatadas se quedan en juego sobre la mesa.',
              'Cada jugador roba hasta tener 3 cartas en la mano y luego pone hasta **3 cartas** boca abajo de su mazo en la mesa.',
              'Ambos eligen otra carta de su mano. Quien gane se lo lleva todo; otro empate encadena otra guerra encima.',
            ]},
            {kind: 'tip', text: 'Si un jugador se queda sin cartas para elegir durante una guerra, todo lo que hay en la mesa pasa al jugador que aún tiene cartas.'},
          ],
        },
        {
          id: 'ending',
          title: 'Ganar y el reloj del turno',
          blocks: [
            {kind: 'list', items: [
              '**Sin cartas:** quien no tenga cartas en la mano para elegir pierde (si ambos se quedan sin cartas a la vez en una guerra, es empate).',
              '**Duración de la partida:** al girarse **60**, **100** (por defecto) o **150** jugadas, gana quien tenga más cartas en total (mano + mazo + mesa); a iguales cartas, empate.',
              '**Reloj del turno:** si se te acaba el tiempo, se juega automáticamente tu **carta más baja**. Agotar el reloj dos veces seguidas, irte más de 15 segundos o pulsar **Rendirse** da la partida por perdida.',
            ]},
          ],
        },
        {
          id: 'controls',
          title: 'Controles',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Táctil / ratón', value: 'Toca una carta de tu mano para levantarla y tócala otra vez o pulsa **Jugar**.'},
              {label: 'Teclado', value: '**Izquierda** / **Derecha** recorren tu mano; **Enter** o **Espacio** levanta una carta y juega la levantada.'},
              {label: 'Mando', value: 'Cruceta o stick recorre tu mano y la barra de acciones; **A** levanta o juega; **B** cancela; **Start** abre **Rendirse**.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jugar solo',
          blocks: [
            {kind: 'text', text: '**Jugar solo** corre en tu navegador contra NotSoBot, sin reloj ni puntos de juego:'},
            {kind: 'list', items: [
              '**Fácil:** elige cualquier carta al azar.',
              '**Normal** (por defecto): juega la carta más baja que gana a la más alta que sabe que tienes (tratando las ocultas como un 9), o su más baja si ninguna gana; en una guerra juega su carta más alta.',
              '**Difícil:** recuerda cada carta que ha visto y varía sus jugadas para que no la leas.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes de la sala',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Reloj del turno', value: 'Sin reloj, **10 s** (por defecto) o 20 s. Las salas globales siempre usan reloj (30 s si está en Sin reloj).'},
              {label: 'Duración de la partida', value: '60, **100** (por defecto) o 150 jugadas (en **Reglas de la casa**).'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos de juego',
          blocks: [
            {kind: 'list', items: [
              'Guerra sienta a **2 jugadores** (o 1 persona y un NotSoBot en **Fácil** o **Normal**); los demás miran en directo sin ver las cartas ocultas.',
              'Ganar suma **12** a tus [puntos de juego](guide:game-points), empatar **6** y perder **3**. Las partidas de menos de 8 jugadas, con invitados o en solitario contra NotSoBot no suman.',
            ]},
          ],
        },
      ],
    },

    'old-maid': {
      title: 'La mona',
      summary: 'Roba del abanico siguiente, empareja tus cartas, asoma una para ir de farol y no te quedes con la reina sin pareja.',
      quick: [
        'Se quita una reina (`Q♣`) de la baraja de 52. Se reparten las 51 cartas y las parejas del mismo valor se bajan solas.',
        'En tu turno, roba una carta boca abajo del abanico del siguiente jugador — si empareja con una tuya, ambas bajan; si no, se mete en un hueco oculto de tu abanico.',
        'En tu turno o fuera de él, **Asoma** una carta (todos ven su posición, nunca su cara), intercambia cartas o pulsa **Barajar tu abanico** para ir de farol.',
        'Quédate sin cartas para quedar **a salvo**; quien se quede al final con la **reina sin pareja** pierde.',
        'Sienta de **2 a 6 jugadores** en salas o **Jugar solo** contra 1–5 NotSoBots (**Fácil**, **Normal** o **Difícil**).',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [
            {kind: 'text', text: 'La mona sienta de **2 a 6 jugadores** (personas o NotSoBots) y se juega con 51 cartas: una baraja de 52 menos la reina de tréboles (`Q♣`), dejando tres reinas para que una nunca tenga pareja.'},
            {kind: 'steps', items: [
              'Abre una sala de La mona con `/games play` (o en notsogames.com), o elige **Jugar solo** contra 1–5 NotSoBots.',
              'Se reparten todas las 51 cartas alrededor de la mesa y las parejas iniciales del mismo valor (los palos no importan) se bajan boca arriba solas.',
              'Quien reciba solo parejas empieza **a salvo** y juega el siguiente asiento con cartas.',
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Robar y emparejar',
          blocks: [
            {kind: 'list', items: [
              'En tu turno, el siguiente asiento que aún tiene cartas se resalta en tu color y su abanico boca abajo aparece en el centro.',
              'Elige una carta de su abanico y pulsa **Robar**. Si su valor coincide con una carta tuya, ambas bajan boca arriba como pareja.',
              'Si no forma pareja, se guarda en tu abanico en un sitio aleatorio que nadie más ve.',
            ]},
          ],
        },
        {
          id: 'bluffing',
          title: 'Asomar y ordenar tu abanico',
          blocks: [
            {kind: 'text', text: 'Tu abanico es del que roba el jugador anterior, así que su orden y la carta que asomas son tu farol. Mientras tengas cartas (hasta **6 veces** entre robos, en tu turno o fuera de él):'},
            {kind: 'list', items: [
              '**Asomar / Bajar:** levanta una carta de tu mano y pulsa **Asomar** para adelantarla en tu abanico a la vista de todos (solo su posición, nunca su cara). Pulsa **Bajar** para devolverla.',
              '**Intercambiar:** toca una carta de tu mano y luego otra para cambiarlas de lugar.',
              '**Barajar:** pulsa **Barajar tu abanico** para mezclar el orden de tu abanico.',
            ]},
          ],
        },
        {
          id: 'ending',
          title: 'Quedar a salvo y final',
          blocks: [
            {kind: 'list', items: [
              '**A salvo:** en cuanto un jugador llega a 0 cartas, queda a salvo y ocupa su puesto por orden de salida (1.º, 2.º, etc.).',
              '**Final:** la partida termina cuando queda un solo jugador con la **reina sin pareja** (ocupa el último puesto), cuando en una sala solo quedan NotSoBots con cartas o al llegar a **300 robos** (los restantes se ordenan por menos cartas).',
              '**Reloj del turno:** si se acaba el tiempo, se roba una carta por ti automáticamente. Dos veces seguidas te dejan fuera (en partidas de 3 o más asientos, un NotSoBot **Fácil** sigue jugando tu abanico).',
            ]},
          ],
        },
        {
          id: 'controls',
          title: 'Controles',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Táctil / ratón', value: 'Toca una carta del abanico siguiente y tócala otra vez o pulsa **Robar**. Toca dos cartas en tu abanico para cambiarlas, o levanta una y pulsa **Asomar** / **Bajar** o **Barajar tu abanico**.'},
              {label: 'Teclado', value: '**Izquierda** / **Derecha** recorren el abanico al que robas (o el tuyo si está enfocado); **Arriba** enfoca el abanico rival, **Abajo** el tuyo; **Enter** / **Espacio** elige/roba o levanta/cambia; **L** asoma/baja; **S** baraja.'},
              {label: 'Mando', value: 'Cruceta o stick cambia entre filas y cartas; **A** elige, roba, levanta o cambia; **B** cancela; **Start** abre **Rendirse**.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jugar solo',
          blocks: [
            {kind: 'text', text: '**Jugar solo** te enfrenta a **1–5 NotSoBots** (**3** por defecto) sin reloj ni puntos de juego:'},
            {kind: 'list', items: [
              '**Fácil:** roba al azar, se lleva la carta que asomas la mitad de las veces y nunca asoma.',
              '**Normal** (por defecto): no hace caso de tu carta asomada y asoma cartas suyas (a menudo su reina, a veces de farol).',
              '**Difícil:** suele evitar la carta que asomas (salvo que ya tenga una reina) y siempre asoma una carta cuando tiene 2 o más.',
            ]},
            {kind: 'tip', text: 'Cuando quedas a salvo (o te rindes) en Jugar solo, pulsa **Saltar al final** para que los NotSoBots terminen al instante.'},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes de la sala',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Reloj del turno', value: 'Sin reloj, **20 s** (por defecto) o 30 s. Las salas globales siempre usan reloj (30 s si está en Sin reloj).'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos de juego',
          blocks: [
            {kind: 'list', items: [
              'Las salas sientan de **2 a 6 jugadores** (puedes añadir NotSoBots en **Fácil** o **Normal**); los demás miran en directo sin ver las manos ocultas.',
              'Los [puntos de juego](guide:game-points) siguen tu puesto final (hasta **12** por el 1.º a salvo y **3** por el último). Los NotSoBots nunca ganan puntos para las personas; Jugar solo y partidas de menos de 8 jugadas no suman.',
            ]},
          ],
        },
      ],
    },

    'pai-gow': {
      title: 'Pai Gow',
      summary: 'Divide dominós chinos (Fichas) o siete cartas con comodín (Cartas) en una mano baja y una alta para ganar a la banca.',
      quick: [
        'Todos empiezan con **1,000 fichas de mesa** (apuesta de **10 a 500** en pasos de 10). Las fichas son solo para esa partida: nunca son dinero ni tocan tus puntos.',
        'Elige **Fichas** (4 dominós chinos divididos en 2 Baja / 2 Alta) o **Cartas** (7 cartas con un comodín divididas en 2 Baja / 5 Alta; la Alta debe igualar o superar a la Baja).',
        'Compara **Baja contra Baja** y **Alta contra Alta** frente a la Banca: gana ambas para cobrar **1:1**, gana una cada uno para **empate**, pierde ambas para perder.',
        'Los empates exactos (**copias**) van para la Banca; en **Fichas**, **0 puntos contra 0 puntos** también es para la Banca.',
        'Juega **Carrera de fichas** (10, 15 o 20 manos contra la casa, 1–6 asientos) o **Banca rotativa** (2–6 asientos), o **Jugar solo** con 0–3 NotSoBots.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una mesa',
          blocks: [
            {kind: 'text', text: 'Pai Gow sienta de **1 a 6 jugadores** en Carrera de fichas, o de **2 a 6** en Banca rotativa. Todos empiezan con **1,000 fichas de mesa** y apuestan **10–500** por mano (en pasos de 10). Las fichas de mesa nunca salen de la partida ni tocan tus puntos.'},
            {kind: 'steps', items: [
              'Abre una sala de Pai Gow con `/games play` (o en notsogames.com), o elige **Jugar solo** contra la casa con 0–3 NotSoBots.',
              'Haz tu apuesta en la ventana de apuestas, recibe **4 fichas** (Fichas) o **7 cartas** (Cartas) y divídelas en **Baja** y **Alta**.',
              'Pulsa **Listo** (o **Manera de la casa** si la Ayuda para dividir está activa). Gana las dos manos a la banca para ganar **1:1** sin comisión; una y una es empate.',
            ]},
          ],
        },
        {
          id: 'tiles',
          title: 'Variante de Fichas (32 dominós)',
          blocks: [
            {kind: 'text', text: 'Cada jugador recibe **4 dominós chinos** y los divide en dos manos de 2 fichas. La pareja más fuerte es siempre la **Alta** (si dejas la más fuerte en Baja, **Listo** las intercambia solo).'},
            {kind: 'facts', items: [
              {label: '1. Parejas (más altas)', value: '**Gee Joon** (`1-2` + `2-4`, mejor pareja), luego **Cielo** (`6-6`), **Tierra** (`1-1`), **Hombre** (`4-4`), **Ganso** (`1-3`), **Flor** (`5-5`), **Largo** (`3-3`), **Tabla** (`2-2`), **Hacha** (`5-6`), **Biombo** (`4-6`), **Pierna larga** (`1-6`), **Cabeza grande** (`1-5`), y luego **nueves mixtos** (`3-6`/`4-5`), **ochos** (`2-6`/`3-5`), **sietes** (`2-5`/`3-4`), **cincos** (`1-4`/`2-3`).'},
              {label: '2. Wong y Gong', value: '**Wong** (`6-6` o `1-1` con un 9 mixto `3-6`/`4-5`) supera a **Gong** (`6-6` o `1-1` con un 8 `2-6`/`3-5`/`4-4`).'},
              {label: '3. Puntos (0–9)', value: 'Suma todos los puntos de ambas fichas y quédate con la **última cifra** (`9` mejor, `0` peor). Las fichas **Gee Joon** (`1-2` y `2-4`) valen **3 o 6**, lo que dé mayor total. Los empates de puntos se rompen por la ficha individual de mayor rango.'},
              {label: 'Copias y 0–0', value: 'Los empates exactos (copias) son para la **Banca**. Cualquier **0 contra 0** también es para la Banca.'},
            ]},
            {kind: 'tip', text: 'Pulsa el botón **`#` Rango de fichas** abajo a la derecha para ver en su esquina el número de rango (`1` Cielo a `11` Cabeza grande) de cada ficha con pareja.'},
          ],
        },
        {
          id: 'cards',
          title: 'Variante de Cartas (52 + Comodín)',
          blocks: [
            {kind: 'text', text: 'Se juega con una baraja de 53 cartas (**52 cartas más 1 comodín**). Cada jugador recibe **7 cartas** y levanta **2 cartas** para la mano **Baja**, dejando **5 cartas** en la **Alta**. Tu mano de 5 debe igualar o superar a tu mano de 2.'},
            {kind: 'list', items: [
              '**Mano Alta de 5 cartas:** sigue la [jerarquía de póker](guide:poker#hands), con **Cinco ases** (cuatro ases + comodín) por encima de la Escalera real. `A-2-3-4-5` es la escalera más baja.',
              '**Mano Baja de 2 cartas:** Par (ases el más alto) o Carta alta.',
              '**El comodín:** completa **escalera**, **color**, **escalera de color** o **escalera real**, y en cualquier otro caso cuenta como un **as** (también en la mano Baja de 2 cartas).',
              '**Copias:** los empates exactos en cualquiera de las dos manos son para la **Banca**.',
            ]},
          ],
        },
        {
          id: 'formats',
          title: 'Carrera de fichas y Banca rotativa',
          blocks: [
            {kind: 'list', items: [
              '**Carrera de fichas** (por defecto, 1–6 asientos): todos juegan contra la **Casa**, que siempre divide a la **Manera de la casa**. Gana quien tenga más fichas tras **10**, **15** o **20** manos.',
              '**Banca rotativa** (2–6 asientos): la banca pasa un asiento en sentido horario cada mano. Quien tiene la banca no apuesta, divide su propia mano y paga o cobra al resto (las apuestas se limitan a lo que la banca puede cubrir y se reparten proporcionalmente si falta).',
            ]},
          ],
        },
        {
          id: 'helper',
          title: 'Ayuda para dividir y Manera de la casa',
          blocks: [
            {kind: 'text', text: 'Con **Ayuda para dividir** activada (por defecto), cada bandeja muestra el nombre de su mano y el botón **Manera de la casa** coloca tu mano exactamente como la dividiría la casa. El anfitrión puede desactivarla para que todos lean y dividan por su cuenta.'},
          ],
        },
        {
          id: 'controls',
          title: 'Controles',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Apuestas', value: 'Toca fichas (`+10`, `+50`, `+100`, `+500`), **Borrar** (`C`), **2×** (`R`) y **Apostar** (`Enter`).'},
              {label: 'Dividir (táctil / ratón)', value: 'En **Fichas**, toca una ficha de una bandeja y luego una de la otra para cambiarlas. En **Cartas**, toca dos cartas para levantarlas a Baja. Pulsa **Listo** o **Manera de la casa**.'},
              {label: 'Teclado', value: '**Izquierda** / **Derecha** recorren las piezas; **Enter** / **Espacio** elige o levanta; **H** aplica **Manera de la casa**; **S** pulsa **Listo**; **Enter** al revelar pasa a la siguiente mano en solitario.'},
              {label: 'Mando', value: 'Cruceta o stick mueve entre piezas y filas; **A** elige/confirma; **Y** aplica **Manera de la casa**; **X** pulsa **Listo**.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jugar solo',
          blocks: [
            {kind: 'text', text: '**Jugar solo** corre **Carrera de fichas** contra la casa en tu navegador con **0 a 3 asientos de NotSoBot** (**2** por defecto), sin reloj ni puntos de juego:'},
            {kind: 'list', items: [
              '**Fácil:** apuesta poco (20) y a veces elige la segunda mejor división.',
              '**Normal** (por defecto): apuesta 50 y divide a la manera de la casa.',
              '**Difícil:** prueba cada división frente a manos de la casa y ajusta sus apuestas para alcanzar al líder.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes de la sala',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Jugar con', value: '**Fichas** (por defecto) o **Cartas**.'},
              {label: 'Formato', value: '**Carrera de fichas** (por defecto) o **Banca rotativa**.'},
              {label: 'Manos', value: '**10** (por defecto), 15 o 20 manos.'},
              {label: 'Ayuda para dividir', value: '**Activada** (por defecto) o Desactivada (en **Reglas de la casa**).'},
              {label: 'Reloj', value: '**Normal** (por defecto: 15 s apostar, 40 s fichas, 60 s cartas) o **Tranquilo** (el doble de tiempo). Sin tiempo apuesta el mínimo o divide a la manera de la casa.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos de juego',
          blocks: [
            {kind: 'list', items: [
              'Las salas sientan de **1 a 6 jugadores** en Carrera de fichas o de **2 a 6** en Banca rotativa; los demás miran en directo sin ver las manos ocultas.',
              'Los [puntos de juego](guide:game-points) siguen tu puesto final en mesas de **2 o más humanos** (hasta **12** por el 1.º, **3** por el último). Partidas de menos de **3 manos**, menos de 8 jugadas puntuables, mesas con 1 humano y Jugar solo no suman.',
            ]},
          ],
        },
      ],
    },

    'teen-patti': {
      title: 'Teen Patti',
      summary: 'Tres cartas cada uno. Juega a ciegas o mira, pon fichas, pide ver o duelo privado y llévate el bote.',
      quick: [
        'Todos empiezan con **1,000 fichas de mesa**, ponen la **entrada de 10** y reciben **3 cartas boca abajo**. Las fichas pertenecen solo a esa partida: nunca tocan tus puntos.',
        'Juega **A ciegas** (`1×–2×` la apuesta actual) o pulsa **Mirar** para jugar visto (**Chaal**, `2×–4×`). Mirar es gratis y conserva tu turno, pero duplica lo que pones.',
        'En tu turno, pon fichas, **Retirarse**, pide **Ver** (con 2 jugadores activos) o pide un **Duelo privado** al jugador anterior que miró (3+ jugadores, ambos vieron).',
        'Gana la mejor mano (**Trío** > **Escalera de color** > **Escalera** > **Color** > **Pareja** > **Carta alta**), o la más baja en **Muflis**.',
        'Juega **Manos** (`10`, `20` o `30`) o **Eliminación** (la entrada se dobla cada 2 vueltas hasta 160) en salas de 2–6 asientos o **Jugar solo** contra 1–5 NotSoBots.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una mesa',
          blocks: [
            {kind: 'text', text: 'Teen Patti sienta de **2 a 6 jugadores** (personas o NotSoBots). Todos empiezan con **1,000 fichas de mesa**; las fichas de la mesa nunca salen de la partida ni tocan puntos o créditos.'},
            {kind: 'steps', items: [
              'Abre una sala de Teen Patti con `/games play` (o en notsogames.com), o elige **Jugar solo** contra 1–5 NotSoBots.',
              'Cada mano, todos los que tienen fichas ponen la **entrada** (`10` al inicio) y reciben **3 cartas boca abajo**.',
              'El botón de Repartidor gira en sentido horario cada mano; empieza a jugar quien está a su izquierda, con la apuesta mínima igual a la entrada.',
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'A ciegas, Chaal y botes secundarios',
          blocks: [
            {kind: 'list', items: [
              '**Mirar:** toca tus cartas boca abajo o pulsa **Mirar** en tu turno (gratis, definitivo, mantienes el turno). Con **Ayuda de mano** activa, muestra el nombre de tu jugada y a qué porcentaje de las 22,100 manos supera.',
              '**A ciegas:** pon de **1× a 2×** la apuesta actual (en pasos de la entrada). La apuesta actual pasa a ser lo que pusiste.',
              '**Chaal (tras mirar):** pon de **2× a 4×** la apuesta actual (en pasos de 2× la entrada). La apuesta actual pasa a ser la mitad de lo que pusiste.',
              '**Retirarse:** abandona la mano actual.',
              '**Todo y botes secundarios:** si no te alcanza para el mínimo, vas con **Todo** lo que te queda. Los botes secundarios se separan solos para que apostar a ciegas nunca reduzca tu derecho al bote.',
            ]},
          ],
        },
        {
          id: 'hands',
          title: 'Jerarquía de tres cartas',
          blocks: [
            {kind: 'text', text: 'De mejor a peor (los palos nunca desempatan):'},
            {kind: 'facts', items: [
              {label: 'Trío', value: 'Tres cartas del mismo valor (`A-A-A` el más alto).'},
              {label: 'Escalera de color', value: 'Tres cartas seguidas del mismo palo. **`A-K-Q` es la más alta, luego `A-2-3`**, y después de `K-Q-J` a `4-3-2`.'},
              {label: 'Escalera', value: 'Tres cartas seguidas de palos mezclados (`A-K-Q` > `A-2-3` > `K-Q-J` … > `4-3-2`).'},
              {label: 'Color', value: 'Tres cartas cualesquiera del mismo palo, comparadas de la más alta hacia abajo.'},
              {label: 'Pareja', value: 'Dos cartas del mismo valor más una acompañante.'},
              {label: 'Carta alta', value: 'La carta más alta hacia abajo si no hay otra jugada.'},
            ]},
            {kind: 'tip', text: 'Con **Muflis** activado, el orden se invierte por completo: ¡gana la mano **más baja**!'},
          ],
        },
        {
          id: 'show',
          title: 'Ver, Duelo privado y Tope del bote',
          blocks: [
            {kind: 'list', items: [
              '**Ver:** cuando solo quedan **2 jugadores activos** (y ninguno está con Todo), cualquiera puede pagar **1×** la apuesta (a ciegas) o **2×** (si miró) para abrir ambas manos. Gana la mejor; en un **empate exacto**, pierde quien pidió Ver.',
              '**Duelo privado:** con **3 o más** jugadores activos, quien ya miró puede poner el **Chaal** mínimo (`2×` la apuesta) y pedirle una comparación privada al jugador anterior que también haya mirado. Puede **Aceptar** o **Rechazar**: si acepta, solo los dos ven sus cartas y quien tenga la peor mano se **retira** (en empate pierde quien lo pidió).',
              '**Tope del bote:** cuando el bote llega a **32×**, **64×** (por defecto) o **128×** la entrada, todos los que siguen en la mano abren sus cartas automáticamente (los empates exactos reparten el bote).',
            ]},
          ],
        },
        {
          id: 'variants',
          title: 'Formatos y Muflis',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Manos (por defecto)', value: 'Juega **10**, **20** (por defecto) o **30** manos con entrada fija de 10; gana quien acabe con más fichas.'},
              {label: 'Eliminación', value: 'Hasta que un jugador tenga todas las fichas. La entrada se dobla cada **2 vueltas** de la mesa hasta `160`.'},
              {label: 'Muflis', value: 'Regla de la casa (**Desactivada** por defecto). Activada, gana la mano más baja de tres cartas.'},
            ]},
          ],
        },
        {
          id: 'controls',
          title: 'Controles',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Táctil / ratón', value: 'Toca tus cartas o **Mirar**; ajusta fichas con `-`/`+` y pulsa **A ciegas**, **Chaal** o **Todo**; pulsa **Retirarse**, **Ver** o **Duelo privado** (o **Aceptar** / **Rechazar**).'},
              {label: 'Teclado', value: '**Izquierda** / **Derecha** recorren **Retirarse**, cantidad y **A ciegas / Chaal**; **Arriba** / **Abajo** cambian la cantidad; **Enter** / **Espacio** apuesta (o acepta duelo); **L** o **Y** **Mirar**; **S** o **X** **Ver / Duelo privado** (o **Aceptar**); **Esc** o **B** **Retirarse** (pulsa dos veces para confirmar) o **Rechazar**.'},
              {label: 'Mando', value: 'Cruceta o stick entre controles; **A** confirma; **Y** **Mirar**; **X** **Ver / Duelo privado / Aceptar**; **B** **Retirarse / Rechazar**.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jugar solo',
          blocks: [
            {kind: 'text', text: '**Jugar solo** te sienta contra **1–5 NotSoBots** (**3** por defecto) sin reloj ni puntos de juego:'},
            {kind: 'list', items: [
              '**Fácil:** mira pronto, se retira con facilidad y casi nunca pide ver.',
              '**Normal** (por defecto): mezcla rachas breves a ciegas, juega por la fuerza de su mano y va de farol de vez en cuando.',
              '**Difícil:** evalúa su mano frente a la mesa y mezcla faroles para que cueste leerlo.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes de la sala',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Formato y Manos', value: '**Manos** (por defecto: 10, **20** o 30) o **Eliminación**.'},
              {label: 'Tope del bote', value: '32×, **64×** (por defecto) o 128× la entrada (en **Reglas de la casa**).'},
              {label: 'Muflis y Ayuda de mano', value: 'Muflis **Desactivado** (por defecto) o Activado; Ayuda de mano **Activada** (por defecto) o Desactivada.'},
              {label: 'Reloj del turno', value: '15 s, **20 s** (por defecto) o 30 s. Si se acaba el tiempo te retiras (o rechazas el duelo); dos seguidos ceden tu asiento a un NotSoBot Fácil.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos de juego',
          blocks: [
            {kind: 'list', items: [
              'Las salas sientan de **2 a 6 jugadores** (puedes añadir NotSoBots en **Fácil** o **Normal**); los demás miran en directo sin ver cartas ocultas.',
              'Los [puntos de juego](guide:game-points) siguen tu puesto final (hasta **12** por el 1.º y **3** por el último). Partidas de menos de **3 manos**, menos de 8 jugadas puntuables, mesas con 1 humano y Jugar solo no suman.',
            ]},
          ],
        },
      ],
    },

    'baccarat': {
      title: 'Bacará',
      summary: 'Apuesta a Jugador, Banca o Empate y mira dos manos correr hacia el nueve. Con la mayor apuesta a Jugador, la decisión con 5 es tuya.',
      quick: [
        'Todos empiezan con **1,000 fichas de mesa** (apuesta de **20 a 500** en pasos de 20). Las fichas son solo para esa partida: nunca tocan tus puntos ni créditos.',
        'Elige un lado por mano: **Jugador** (**1:1**), **Banca** (**19:20**) o **Empate** (**8:1**, devolviendo las apuestas a Jugador y Banca).',
        'Los ases valen **1**, 2–9 su número y 10/J/Q/K **0**, contando solo la última cifra. Gana la mano más cercana a **9**; **8 o 9** en dos cartas es un **natural** y ambas se plantan.',
        'Jugador pide con **0–4** y se planta con **6–7**. Con **5**, el asiento con la mayor apuesta a **Jugador** elige **Pedir** o **Plantarse** con las cuatro cartas a la vista; Banca sigue su tabla fija.',
        'Juega **Carrera de fichas** (10, 15 o 20 manos contra la casa, 1–6 asientos) o **Banca rotativa** (2–6 asientos), o **Jugar solo** con 0–3 NotSoBots.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una mesa',
          blocks: [
            {kind: 'text', text: 'Bacará sienta de **1 a 6 jugadores** en Carrera de fichas, o de **2 a 6** en Banca rotativa. Todos empiezan con **1,000 fichas de mesa** y apuestan **20–500** por mano en pasos de 20. Las fichas de mesa nunca pasan a otra partida ni tocan tus puntos.'},
            {kind: 'steps', items: [
              'Abre una sala de Bacará con `/games play` (o en notsogames.com), o elige **Jugar solo** contra la casa con 0–3 NotSoBots.',
              'Elige **Jugador**, **Empate** o **Banca**, arma tu apuesta y pulsa **Apostar**.',
              'Se reparten dos cartas a Jugador y dos a Banca desde un **zapato de 6 barajas** recién mezclado.',
            ]},
          ],
        },
        {
          id: 'bets',
          title: 'Lados y pagos',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Jugador', value: 'Paga **1:1** (a la par). Se devuelve en caso de Empate.'},
              {label: 'Banca', value: 'Paga **19:20** (1:1 menos 5 % de comisión, redondeado hacia abajo en fichas enteras). Se devuelve en caso de Empate.'},
              {label: 'Empate', value: 'Paga **8:1** cuando Jugador y Banca acaban con el mismo total.'},
            ]},
          ],
        },
        {
          id: 'dealing',
          title: 'Totales y la decisión con 5',
          blocks: [
            {kind: 'text', text: 'Los ases valen **1**, 2–9 su número y los dieces y figuras **0**. Solo cuenta la última cifra del total (`14` pasa a `4`).'},
            {kind: 'list', items: [
              '**Natural (8 o 9):** si alguna mano suma **8 o 9** con sus dos primeras cartas, ambas se plantan al instante.',
              '**Mano de Jugador:** pide una tercera carta con **0–4** y se planta con **6–7**. Con **5**, el asiento con la **mayor apuesta a Jugador** (desempata el asiento más bajo) elige **Pedir** o **Plantarse** con las cuatro cartas boca arriba (`8 s` normal / `16 s` tranquilo). Si nadie apostó a Jugador o se acaba el tiempo, pide automáticamente.',
              '**Mano de Banca:** si Jugador se plantó, Banca pide con **0–5** y se planta con **6–7**. Si Jugador pidió una tercera carta (`P3`), Banca pide siempre con **0–2**, con **3** salvo que `P3` sea `8`, con **4** si `P3` es `2–7`, con **5** si `P3` es `4–7`, con **6** si `P3` es `6–7`, y se planta con **7**.',
            ]},
          ],
        },
        {
          id: 'formats',
          title: 'Carrera de fichas y Banca rotativa',
          blocks: [
            {kind: 'list', items: [
              '**Carrera de fichas** (por defecto, 1–6 asientos): todos apuestan contra la **Casa** durante **10**, **15** o **20** manos; gana quien tenga más fichas.',
              '**Banca rotativa** (2–6 asientos): la banca pasa un asiento en sentido horario cada mano. El banquero no apuesta y paga o cobra contra su pila (las apuestas se topan a lo que cubre la banca y los pagos se ajustan proporcionalmente si falta).',
            ]},
          ],
        },
        {
          id: 'controls',
          title: 'Controles',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Táctil / ratón', value: 'Elige **Jugador**, **Empate** o **Banca**, toca fichas (`+20`, `+40`, `+100`, `+500`), **Borrar**, **2×** y **Apostar**. En la decisión con 5, pulsa **Pedir** o **Plantarse**.'},
              {label: 'Teclado', value: '**Izquierda** / **Derecha** eligen lado; **Arriba** / **Abajo** cambian la apuesta; **C** borra; **R** dobla (`2×`); **Enter** apuesta (y avanza a **Siguiente mano** en solitario). Con 5: **D** pide, **S** se planta.'},
              {label: 'Mando', value: 'Cruceta o stick elige lados y botones; **A** pulsa el botón enfocado; **X** borra (apostando) o **Pedir** (con 5); **Y** dobla (apostando) o **Plantarse** (con 5); **Start** abre **Rendirse**.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jugar solo',
          blocks: [
            {kind: 'text', text: '**Jugar solo** corre **Carrera de fichas** contra la casa en tu navegador con **0 a 3 asientos de NotSoBot** (**2** por defecto), sin reloj ni puntos de juego:'},
            {kind: 'list', items: [
              '**Fácil:** apuesta poco (20) a cualquier lado, Empate incluido, y decide con 5 al azar.',
              '**Normal** (por defecto): apuesta fijo a Banca (40) y siempre pide con 5.',
              '**Difícil:** apuesta a Jugador para quedarse la decisión con 5, la toma según las cartas visibles y ajusta sus últimas apuestas para ganar.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes de la sala',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Formato', value: '**Carrera de fichas** (por defecto) o **Banca rotativa**.'},
              {label: 'Manos', value: '**10** (por defecto), 15 o 20 manos.'},
              {label: 'Reloj', value: '**Normal** (por defecto: 15 s para apostar, 8 s con 5) o **Tranquilo** (el doble), en **Reglas de la casa**. Sin tiempo apuesta el mínimo a tu último lado, o pide con 5.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos de juego',
          blocks: [
            {kind: 'list', items: [
              'Las salas sientan de **1 a 6 jugadores** en Carrera de fichas o de **2 a 6** en Banca rotativa; los demás miran en directo.',
              'Los [puntos de juego](guide:game-points) siguen tu puesto final en mesas de **2 o más humanos** (hasta **12** por el 1.º, **3** por el último). Partidas de menos de **3 manos**, menos de 8 jugadas puntuables, mesas con 1 humano y Jugar solo no suman.',
            ]},
          ],
        },
      ],
    },

    'andar-bahar': {
      title: 'Andar Bahar',
      summary: 'Se destapa una carta como comodín. Apuesta a Andar o a Bahar y las cartas caen alternando hasta igualar su valor.',
      quick: [
        'Todos empiezan con **1,000 fichas de mesa** (apuesta de **10 a 500** en pasos de 10). Las fichas son solo para esa partida: nunca tocan tus puntos ni créditos.',
        'Una carta de una baraja de 52 mezclada se gira boca arriba en el centro como el **comodín** (solo importa su valor).',
        'Apuesta a **Andar** o a **Bahar**: un comodín negro (`♠`/`♣`) da la primera carta a **Andar**; uno rojo (`♥`/`♦`), a **Bahar**.',
        'Las cartas caen una a una alternando lados hasta salir una del mismo valor que el comodín: ese lado gana (**9:10** el que recibe la primera carta, **1:1** el otro).',
        'Juega **Carrera de fichas** (10, 15 o 20 manos contra la casa, 1–6 asientos) o **Banca rotativa** (2–6 asientos), o **Jugar solo** con 0–3 NotSoBots.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una mesa',
          blocks: [
            {kind: 'text', text: 'Andar Bahar sienta de **1 a 6 jugadores** en Carrera de fichas, o de **2 a 6** en Banca rotativa. Todos empiezan con **1,000 fichas de mesa** y apuestan **10–500** por mano en pasos de 10. Las fichas de mesa nunca pasan a otra partida ni tocan tus puntos.'},
            {kind: 'steps', items: [
              'Abre una sala de Andar Bahar con `/games play` (o en notsogames.com), o elige **Jugar solo** contra la casa con 0–3 NotSoBots.',
              'Mira el **comodín** abierto en el centro (y qué lado tiene la etiqueta **Primera carta**), elige **Andar** o **Bahar** y pulsa **Apostar**.',
              'Las cartas salen alternando entre Andar y Bahar hasta que cae un valor igual al del comodín.',
            ]},
          ],
        },
        {
          id: 'bets',
          title: 'Primera carta y pagos',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Comodín negro (♠ / ♣)', value: 'La primera carta va a **Andar**.'},
              {label: 'Comodín rojo (♥ / ♦)', value: 'La primera carta va a **Bahar**.'},
              {label: 'Lado de la primera carta', value: 'Gana un poco más a menudo (~51.5 %), así que paga **9:10** (redondeado hacia abajo en fichas enteras).'},
              {label: 'El otro lado', value: 'Paga **1:1** (a la par).'},
            ]},
          ],
        },
        {
          id: 'dealing',
          title: 'El reparto',
          blocks: [
            {kind: 'text', text: 'De una **baraja de 52 cartas** recién mezclada, la primera carta va al centro como el comodín. Cuando todos han apostado, las cartas se reparten de una en una empezando por el lado de la **Primera carta** y alternando izquierda y derecha hasta salir una del **mismo valor** que el comodín. Los palos no cuentan; el lado donde cae gana al instante.'},
          ],
        },
        {
          id: 'formats',
          title: 'Carrera de fichas y Banca rotativa',
          blocks: [
            {kind: 'list', items: [
              '**Carrera de fichas** (por defecto, 1–6 asientos): todos apuestan contra la **Casa** durante **10**, **15** o **20** manos; gana quien tenga más fichas.',
              '**Banca rotativa** (2–6 asientos): la banca pasa un asiento en sentido horario cada mano. El banquero no apuesta y paga o cobra contra su pila (las apuestas se topan a lo que cubre la banca y los pagos se ajustan proporcionalmente si falta).',
            ]},
          ],
        },
        {
          id: 'controls',
          title: 'Controles',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Táctil / ratón', value: 'Elige **Andar** o **Bahar**, toca fichas (`+10`, `+50`, `+100`, `+500`), **Borrar**, **2×** y **Apostar**.'},
              {label: 'Teclado', value: '**Izquierda** / **Derecha** eligen **Andar** o **Bahar**; **Arriba** / **Abajo** cambian la apuesta; **C** borra; **R** dobla (`2×`); **Enter** apuesta (y avanza a **Siguiente mano** en solitario).'},
              {label: 'Mando', value: 'Cruceta o stick elige lados y botones; **A** pulsa el botón enfocado; **X** borra; **Y** dobla; **Start** abre **Rendirse**.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jugar solo',
          blocks: [
            {kind: 'text', text: '**Jugar solo** corre **Carrera de fichas** contra la casa en tu navegador con **0 a 3 asientos de NotSoBot** (**2** por defecto), sin reloj ni puntos de juego:'},
            {kind: 'list', items: [
              '**Fácil:** apuesta poco (20) a cualquiera de los dos lados.',
              '**Normal** (por defecto): apuesta fijo (30) al lado que recibe la primera carta.',
              '**Difícil:** apuesta al lado de la primera carta y ajusta sus últimas apuestas para ganar la carrera.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes de la sala',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Formato', value: '**Carrera de fichas** (por defecto) o **Banca rotativa**.'},
              {label: 'Manos', value: '**10** (por defecto), 15 o 20 manos.'},
              {label: 'Reloj', value: '**Normal** (por defecto: 15 s para apostar) o **Tranquilo** (30 s), en **Reglas de la casa**. Sin tiempo apuesta el mínimo a tu último lado.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas y puntos de juego',
          blocks: [
            {kind: 'list', items: [
              'Las salas sientan de **1 a 6 jugadores** en Carrera de fichas o de **2 a 6** en Banca rotativa; los demás miran en directo.',
              'Los [puntos de juego](guide:game-points) siguen tu puesto final en mesas de **2 o más humanos** (hasta **12** por el 1.º, **3** por el último). Partidas de menos de **3 manos**, menos de 8 jugadas puntuables, mesas con 1 humano y Jugar solo no suman.',
            ]},
          ],
        },
      ],
    },

    'letter-heap': {
      title: 'Montón de letras',
      summary: 'Compite por armar tu propio crucigrama con un montón compartido de fichas. Usa todas tus fichas para Robar y sé el primero en Cerrar cuando el montón se acaba.',
      quick: [
        'Todos empiezan con las mismas fichas (**12**, **16** o **20**) y arman su propio crucigrama privado de **31×31**.',
        'Cada línea horizontal o vertical de **2 o más letras** debe ser una palabra válida en inglés, y todas las fichas deben formar una sola pieza unida.',
        'Cuando pongas todas tus fichas, pulsa **Robar** para que todos tomen una ficha más del montón. ¿Atascado? **Cambiar** devuelve 1 ficha por 3.',
        'Cuando quedan menos fichas en el montón que jugadores activos, **Robar** pasa a ser **Cerrar**: el primer crucigrama válido gana la ronda. Un aviso fallido deja el botón en pausa **5 segundos**.',
        'Los rivales solo ven cuántas fichas te quedan fuera y una silueta sin letras de tu crucigrama.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [
            {kind: 'text', text: 'Montón de letras es una carrera de palabras para **2 a 8 jugadores** en la Actividad de Discord de NotSoBot y en notsogames.com (sin asientos de NotSoBot), además de un modo cronometrado en solitario.'},
            {kind: 'steps', items: [
              'Elige **Montón de letras** y entra en una sala, o crea una e invita a otros.',
              'El anfitrión elige las fichas al empezar, rondas, modo de letras y marcas de palabras, y pulsa **Empezar juego**.',
              'Hay una cuenta atrás de 3 segundos antes de que salgan las primeras fichas (en solitario empieza al instante).',
            ]},
            {kind: 'text', text: 'Por ahora las palabras son en inglés, en cualquier idioma que uses la Actividad.'},
          ],
        },
        {
          id: 'playing',
          title: 'Armar tu crucigrama',
          blocks: [
            {kind: 'text', text: 'Cada jugador arma su tablero privado de **31×31**. Tu crucigrama se guarda automáticamente mientras juegas y se conserva en tu navegador si recargas.'},
            {kind: 'list', items: [
              '**Una sola pieza unida:** todas tus fichas deben estar en el tablero tocándose de lado (no en diagonal), sin fichas sueltas ni islas separadas.',
              '**Palabras válidas:** toda línea horizontal o vertical de **2 o más letras** debe estar en la lista de palabras en inglés.',
              '**Comodines (`?`):** hay unas 2 fichas en blanco por cada 100. Sirven como cualquier letra `A–Z`.',
              '**Marcas de palabras:** con **Marcas de palabras** activadas (por defecto), lo que no sea una palabra se subraya con una línea ondulada mientras armas. Si las desactivas, no hay pistas hasta que hagas un aviso fallido.',
            ]},
            {kind: 'tip', text: 'La barra de rivales muestra el rostro de cada jugador, cuántas fichas le quedan fuera y una silueta sin letras de su crucigrama — nunca sus letras.'},
          ],
        },
        {
          id: 'draw-and-out',
          title: 'Robar, Cerrar y avisos fallidos',
          blocks: [
            {kind: 'text', text: 'El montón empieza con **12 fichas por jugador** además del reparto inicial.'},
            {kind: 'facts', items: [
              {label: 'Robar', value: 'Coloca todas las fichas de tu repisa en un crucigrama unido y válido, y pulsa **Robar**. Todos los que siguen en la ronda toman una ficha nueva.'},
              {label: 'Cerrar', value: 'Cuando quedan menos fichas en el montón que jugadores activos, **Robar** se convierte en **Cerrar**. El primero en cerrar con un crucigrama válido gana la ronda al instante.'},
              {label: 'Aviso fallido (5 s de pausa)', value: 'Pulsar **Robar** o **Cerrar** con una ficha suelta, piezas separadas o una palabra inválida pone tu botón en pausa **5 segundos** y avisa a los rivales. Si aún tienes fichas en la repisa, te avisa localmente sin pausa.'},
              {label: 'Límite por ronda', value: 'Cada ronda dura como máximo **15 minutos**. Si se acaba el tiempo sin que nadie cierre, nadie gana la ronda.'},
            ]},
          ],
        },
        {
          id: 'trading',
          title: 'Cambiar fichas',
          blocks: [
            {kind: 'text', text: '¿Te estorba una letra? Pulsa **Cambiar** y toca cualquier ficha de tu repisa o tablero (o selecciona una primero y pulsa **Cambiar**) para devolver **1 ficha** y robar **3 nuevas**.'},
            {kind: 'list', items: [
              '**En cualquier momento:** puedes cambiar incluso durante la pausa de 5 segundos tras un aviso fallido.',
              '**Mínimo 3 fichas:** Cambiar funciona mientras queden al menos **3 fichas** en la pila de cambio (en modo **Iguales**) o en el montón (en **Mezcladas**).',
              '**Iguales vs Mezcladas:** en **Iguales**, los cambios usan una pila aparte para no alterar la secuencia compartida de robo (aunque tu mano se diferenciará si cambias). En **Mezcladas**, los cambios salen y vuelven al montón principal.',
            ]},
          ],
        },
        {
          id: 'scoring',
          title: 'Puntuación, final de ronda y logros',
          blocks: [
            {kind: 'text', text: 'Al acabar una ronda, todos los crucigramas se muestran juntos durante **12 segundos** (el anfitrión puede pulsar **Siguiente ronda** o **Resultados finales** antes). Se muestra el tiempo de cierre del ganador, la palabra más larga de cada uno y las palabras de **Solo tú** que nadie más formó.'},
            {kind: 'facts', items: [
              {label: '1.º (Cerrar)', value: '**125** puntos'},
              {label: '2.º a 8.º puesto', value: '**60**, **40**, **30**, **20**, **15**, **10**, **5** puntos (ordenados por menos fichas fuera del crucigrama; los empates comparten puesto; quienes abandonaron suman **0**)'},
              {label: 'Puntos de juego', value: 'En rondas con 2 o más jugadores con sesión iniciada desde la ronda 1 (sin pausas, no en solitario), tu puntuación total dividida entre **15** redondeada hacia arriba (`ceil(score / 15)`) va a tus [puntos de juego](guide:game-points), hasta 300 al día.'},
            ]},
            {kind: 'list', items: [
              '**Primer cierre:** cierra por primera vez en Montón de letras.',
              '**Jugada limpia:** cierra una ronda sin ningún aviso fallido.',
              '**Ocho o más:** termina una ronda con una palabra de 8 letras o más en tu crucigrama.',
              '**La mejor de ocho:** gana una ronda con ocho jugadores en ella.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [
            {kind: 'text', text: 'Solo el anfitrión los cambia, antes de empezar una partida o entre partidas.'},
            {kind: 'facts', items: [
              {label: 'Fichas al empezar', value: '**12**, **16** (por defecto) o **20** fichas para cada jugador.'},
              {label: 'Rondas', value: '**1**, **3** (por defecto) o **5** rondas. Las puntuaciones se suman.'},
              {label: 'Letras', value: '**Iguales** (por defecto): todos reciben las mismas letras iniciales y roban la misma siguiente. **Mezcladas**: cada uno roba fichas distintas del mismo montón.'},
              {label: 'Marcas de palabras', value: '**Sí** (por defecto): línea ondulada bajo lo que no es palabra al armar. **No**: sin marcas en vivo.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jugar solo (contrarreloj)',
          blocks: [
            {kind: 'text', text: 'Pulsa **Jugar solo** en la tarjeta de cómo jugar de la sala de espera para iniciar una **partida contrarreloj de 1 ronda** con los ajustes de **Fichas al empezar**, **Letras** y **Marcas de palabras** de la sala.'},
            {kind: 'list', items: [
              'No hay cuenta atrás ni barra de rivales: un cronómetro mide qué tan rápido cierras.',
              'Las partidas en solitario dan **0 puntos de juego**, pero tu **Cierre más rápido** y **Palabra más larga** sí cuentan en tus estadísticas (salvo si pausas).',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas, mirar y abandonos',
          blocks: [
            {kind: 'text', text: 'Las salas funcionan igual que las demás (de servidor o globales, contraseña, solo mirar, invitaciones, anfitrión y moderación). Mira [las salas de Flag Guesser](guide:flag-guesser#rooms) para los detalles.'},
            {kind: 'list', items: [
              'Quienes miran ven las fichas restantes y siluetas en directo, y todos los crucigramas al final de la ronda.',
              'Si un jugador se desconecta más de **15 segundos** o es expulsado a mitad de ronda, sus fichas vuelven a la pila de cambio (**Iguales**) o al montón (**Mezcladas**) y espera hasta la siguiente ronda.',
            ]},
          ],
        },
        {
          id: 'word-list',
          title: 'Lista de palabras y créditos',
          blocks: [
            {kind: 'text', text: 'La lista de palabras en inglés de Montón de letras (**2 a 15 letras**, `A–Z`) se basa en la lista de dominio público **ENABLE** (`WORD.LST`), compilada por **Alan Beale** y mantenida por **M. Cooper**, combinada con nuestra lista común de inglés.'},
            {kind: 'text', text: 'También añadimos unas pocas palabras cortas esperadas (`ew`, `ok`, `qi`, `za`, `qis`, `zas`) y aplicamos una lista de bloqueo para filtrar insultos y términos ofensivos.'},
          ],
        },
        {
          id: 'keys',
          title: 'Controles, zoom y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Tocar o arrastrar', value: 'Toca una ficha de tu repisa y luego una casilla (o toca una colocada para moverla, o vuelve a la repisa). También puedes **arrastrar** fichas libremente entre la repisa y el tablero.'},
              {label: 'Zoom y Encuadrar', value: 'En pantallas táctiles se abre con zoom en el cursor central. Pellizca para hacer zoom, arrastra el espacio vacío para moverte, pulsa **Tablero entero** para alejar o **Encuadrar** para centrar tus fichas.'},
              {label: 'Teclado', value: 'Las flechas mueven el cursor; escribe `A–Z` para colocar fichas de tu repisa; **Espacio** gira horizontal/vertical; `?` prepara un comodín (o elige en el menú); **Retroceso** devuelve la última ficha; **Esc** suelta o recoge todas; **Intro** pulsa **Robar** / **Cerrar**.'},
              {label: 'Mando', value: 'Cruceta / stick izquierdo mueve el cursor; **A** abre/recorre la repisa y coloca; **X** gira la dirección; **B** suelta o devuelve la última ficha; **Y** mezcla la repisa; **RB / R1** pulsa **Robar** / **Cerrar**.'},
            ]},
          ],
        },
      ],
    },

    'crossings': {
      title: 'Cruces',
      summary: 'Por turnos, coloca fichas de letras en un tablero compartido. Aprovecha casillas de bonificación, usa las 7 fichas para sumar +40 y gana con la mayor puntuación.',
      quick: [
        'Para **2 a 4 jugadores** (o bots) en un tablero compartido de **11×11** (**60 fichas**) o **15×15** (**100 fichas**).',
        'En tu turno, coloca **1 a 7 fichas** en una fila o columna tocando fichas ya puestas (la primera jugada cubre el **rombo central**). Toda línea de **2+ letras** debe ser una palabra válida en inglés.',
        'Las casillas de bonificación (**Letra x2/x3**, **Palabra x2/x3**) solo cuentan en el turno en que las cubres. Usar las **7 fichas** en un turno suma **+40 puntos**.',
        '¿Atascado? **Cambiar** 1–7 fichas si quedan **7 o más** en la bolsa, o **Pasar**.',
        'Cuando se vacía la bolsa y alguien coloca su última ficha, suma los puntos restantes de los demás atriles; gana la puntuación más alta.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Empezar una partida',
          blocks: [
            {kind: 'text', text: 'Cruces sienta de **2 a 4 jugadores** en un tablero compartido en la Actividad de Discord de NotSoBot y en notsogames.com.'},
            {kind: 'steps', items: [
              'Elige **Cruces** y entra en una sala, o pulsa **Jugar solo** en la sala de espera para jugar sin conexión contra NotSoBot.',
              'En una sala, el anfitrión puede tocar asientos libres para añadir a **NotSoBot** (**Fácil** o **Normal**) o invitar amigos, ajustar reglas y pulsar **Empezar juego**.',
              'Quienes miran pueden tomar el asiento de un NotSoBot a mitad de partida (ese asiento juega de forma amistosa sin puntos de juego ni historial).',
            ]},
            {kind: 'text', text: 'Por ahora las palabras son en inglés, juegues en el idioma que juegues.'},
          ],
        },
        {
          id: 'playing',
          title: 'Colocar fichas y modo Estricto',
          blocks: [
            {kind: 'list', items: [
              '**En línea y conectado:** coloca **1 a 7 fichas** de tu atril en una sola fila o columna sin huecos vacíos entre ellas (las fichas del tablero sirven de puente). La primera jugada cubre el **rombo central** con al menos 2 letras; las siguientes deben tocar ortogonalmente una ficha del tablero.',
              '**Vista previa:** al colocar fichas, la barra muestra cada palabra formada, su puntuación, el bono **+40** de las 7 y el total. Puedes ir preparando fichas en el turno de otro (si ocupan una de tus casillas, vuelve a tu atril).',
              '**Estricto desactivado (por defecto):** las palabras no válidas se subrayan con línea ondulada y, si las envías, vuelven a tu atril sin penalización para volver a intentarlo.',
              '**Estricto activado (Regla de la casa):** la vista previa no comprueba el diccionario; si envías una palabra que no está en la lista, **pierdes el turno**.',
            ]},
          ],
        },
        {
          id: 'tiles-and-bonuses',
          title: 'Valores de fichas y bonificaciones',
          blocks: [
            {kind: 'text', text: 'Cada partida usa una bolsa con **60 fichas** (1 comodín) en **11×11** o **100 fichas** (2 comodines) en **15×15**. Los comodines (`?`) valen por cualquier letra `A–Z` y siempre puntúan **0 puntos**.'},
            {kind: 'facts', items: [
              {label: '1 punto', value: '`A`, `E`, `I`, `N`, `R`, `S`, `T`'},
              {label: '2 puntos', value: '`C`, `D`, `L`, `O`, `U`'},
              {label: '3 puntos', value: '`G`, `H`, `M`, `P`'},
              {label: '4 puntos', value: '`B`, `F`, `Y`'},
              {label: '5 puntos', value: '`K`, `V`, `W`'},
              {label: '7 / 9 / 10 puntos', value: '`Z` (7), `X` (9), `J` y `Q` (10)'},
            ]},
            {kind: 'text', text: 'Las bonificaciones solo cuentan **en el turno en que las cubres** con una ficha nueva (en todas las palabras que pasen por esa casilla; varios multiplicadores de palabra se multiplican entre sí). El **rombo central** es una casilla de salida normal sin multiplicador.'},
            {kind: 'facts', items: [
              {label: 'Letra x2 (1 punto)', value: 'Duplica el valor de esa ficha.'},
              {label: 'Letra x3 (3 puntos)', value: 'Triplica el valor de esa ficha.'},
              {label: 'Palabra x2 (1 aro)', value: 'Duplica toda la palabra.'},
              {label: 'Palabra x3 (2 aros)', value: 'Triplica toda la palabra.'},
              {label: 'Nuevas vs De la casa', value: '**Nuevas** (por defecto) genera un tablero simétrico distinto cada partida (`11×11`: 4 Palabra x3, 8 Palabra x2, 8 Letra x3, 12 Letra x2; `15×15`: 8 Palabra x3, 12 Palabra x2, 12 Letra x3, 20 Letra x2). **De la casa** usa siempre el mismo diseño fijo.'},
            ]},
          ],
        },
        {
          id: 'scoring',
          title: 'Puntuación y fin de la partida',
          blocks: [
            {kind: 'text', text: 'Cada palabra que formas o extiendes suma sus fichas (con sus bonificaciones en casillas recién cubiertas), más **+40 puntos** si colocas tus **7 fichas** de una vez. Tras jugar, robas hasta tener 7 mientras queden fichas en la bolsa.'},
            {kind: 'list', items: [
              '**Vaciar el atril:** cuando la bolsa está vacía y alguien juega su última ficha, la partida termina al instante. Quien cerró **gana** la suma de las fichas que quedan en los atriles activos de los demás, y cada rival **pierde** el valor de sus propias fichas.',
              '**Partida bloqueada:** si se encadenan **2 × asientos activos** turnos sin puntos (pases, tiempos agotados o fallos en Estricto), la partida acaba y cada jugador activo **pierde** el valor de las fichas que le queden.',
              '**Límite de partida:** la mesa tiene un tope de **60 minutos**; al cumplirse, decide la puntuación actual.',
            ]},
            {kind: 'text', text: 'Gana la puntuación final más alta (los empates comparten el primer puesto). En **Jugar otra vez**, empieza quien quedó último.'},
          ],
        },
        {
          id: 'swapping-and-passing',
          title: 'Cambiar y pasar',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Cambiar', value: 'Elige de **1 a 7 fichas** de tu atril para devolver a la bolsa y robar las mismas, terminando tu turno. Solo disponible si quedan **7 o más fichas** en la bolsa. Cambiar reinicia el contador de turnos sin puntos.'},
              {label: 'Pasar', value: 'Sumas 0 y conservas tu atril. El aviso indica cuántos turnos seguidos sin puntos faltan para llegar al límite de **2 × asientos activos**.'},
            ]},
          ],
        },
        {
          id: 'clock',
          title: 'El reloj por turno',
          blocks: [
            {kind: 'text', text: 'Cada turno tiene un reloj (**2 minutos** por defecto). Si se acaba, pasas el turno automáticamente. Si se agota **dos veces seguidas**, quedas fuera de la partida.'},
            {kind: 'list', items: [
              'Con **2 jugadores**, quedar fuera (por tiempo, desconexión >15 s o rendición) termina la partida de inmediato.',
              'Con **3 o 4 jugadores**, las fichas de quien sale vuelven a la bolsa y los demás continúan.',
              'Las salas globales siempre usan reloj: si está en **Sin reloj**, corren a **1 minuto** por turno. Desconectarte pausa brevemente el reloj (hasta 30 s por turno / 60 s por partida, con 15 s de margen antes de salir).',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [
            {kind: 'text', text: 'Solo el anfitrión cambia los ajustes antes de empezar o al terminar la partida.'},
            {kind: 'facts', items: [
              {label: 'Tablero', value: '**11 × 11** (por defecto, ~60 fichas) o **15 × 15** (~100 fichas).'},
              {label: 'Bonificaciones', value: '**Nuevas** (por defecto, nuevas en cada partida) o **De la casa** (fijas).'},
              {label: 'Reloj por turno', value: '**Sin reloj**, **1 min**, **2 min** (por defecto), **3 min** o **5 min** (en salas globales, mínimo 1 min).'},
              {label: 'Estricto (Regla de la casa)', value: '**No** (por defecto) o **Sí** (las palabras inválidas pierden el turno).'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jugar solo contra NotSoBot',
          blocks: [
            {kind: 'text', text: 'Pulsa **Jugar solo** en la sala de espera para jugar sin conexión en tu navegador contra **1, 2 o 3 bots NotSoBot**, sin reloj y sin puntos de juego.'},
            {kind: 'facts', items: [
              {label: 'Fácil', value: 'Juega palabras comunes (y de 2 letras) entre el 75% y 90% de la mejor puntuación disponible.'},
              {label: 'Normal (por defecto)', value: 'Juega la palabra común (o de 2 letras) con mayor puntuación.'},
              {label: 'Difícil (solo sin conexión)', value: 'Conoce todo el diccionario y optimiza las fichas que conserva en el atril (comodines, `S`, evita `Q` sin `U`, duplicadas y desequilibrio vocal/consonante).'},
            ]},
            {kind: 'text', text: 'Las partidas sin terminar se guardan localmente tras cada jugada: al volver a abrir **Jugar solo** con los mismos ajustes podrás elegir **Continuar** o **Nueva partida**. Tu historial se guarda por tamaño de tablero y dificultad.'},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas, puntos y logros',
          blocks: [
            {kind: 'text', text: 'Las salas funcionan igual que en otros juegos de mesa (de servidor o globales, contraseña, solo mirar, invitaciones, anfitrión y moderación). Mira [las salas de Flag Guesser](guide:flag-guesser#rooms) para los detalles.'},
            {kind: 'facts', items: [
              {label: 'Puntos de juego', value: 'El 1.º suma **12** a tus [puntos de juego](guide:game-points), el último **3**, y los intermedios escalan linealmente (**6** por empate). Requiere al menos **2 jugadores humanos** y **6+ jugadas**; partidas solo contra bots, con invitados o por expulsión dan **0**. Límite: 300/día.'},
              {label: 'Logros', value: '**Primer cruce** (ganar una partida puntuable de 6+ jugadas contra otro jugador), **Las siete** (colocar las 7 fichas en un turno), **Cincuenta de una** (50+ puntos en una jugada), **Cruce de cuatro** (ganar una partida puntuable con 4 humanos).'},
            ]},
          ],
        },
        {
          id: 'word-list',
          title: 'Lista de palabras y créditos',
          blocks: [
            {kind: 'text', text: 'La lista de palabras en inglés de Cruces (**2 a 15 letras**, `A–Z`) se basa en la lista de dominio público **ENABLE** (`WORD.LST`), compilada por **Alan Beale** y mantenida por **M. Cooper**, combinada con nuestra lista común de inglés.'},
            {kind: 'text', text: 'También añadimos unas pocas palabras cortas esperadas (`ew`, `ok`, `qi`, `za`, `qis`, `zas`) y aplicamos una lista de bloqueo para filtrar insultos y términos ofensivos.'},
          ],
        },
        {
          id: 'keys',
          title: 'Controles, zoom y mando',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Tocar o arrastrar', value: 'Toca una ficha de tu atril y luego una casilla (toca una colocada para devolverla), o **arrastra** fichas entre el atril y el tablero. Usa **Mezclar tu atril** o **Recoger todas las fichas**.'},
              {label: 'Zoom', value: 'En móviles, el primer toque acerca esa zona. Pellizca para hacer zoom, arrastra espacio vacío para moverte o pulsa **Tablero entero** para alejar (también se aleja automáticamente tras tu jugada).'},
              {label: 'Teclado', value: 'Las flechas mueven el cursor; escribe `A–Z` para colocar fichas del atril; **Espacio** gira horizontal/vertical; `?` prepara un comodín; **Retroceso** quita la última ficha; **Esc** suelta o recoge todas; **Intro** envía la jugada.'},
              {label: 'Mando', value: 'Cruceta / stick izquierdo mueve el cursor; **A** abre/recorre el atril y coloca; **X** gira la dirección; **B** suelta o quita la última ficha; **Y** mezcla tu atril; **RB / R1** pulsa **Jugar**; **Start** abre **Rendirse**.'},
            ]},
          ],
        },
      ],
    },

    'media-editor': {
      title: 'Studio Editor',
      summary: 'Edita imágenes, GIFs, vídeos y sonidos dentro de Discord, tú solo o en una sala con más gente.',
      quick: [
        'Ábrelo con `/editor`, con **Editar multimedia** o **Editar avatar**, o desde el lanzador de apps.',
        'Elige **Solo yo** para editar solo, o **Todos** o **Contraseña** para crear una sala.',
        'Hasta 10 personas editan una sala juntas y ven los cursores de los demás.',
        'Un paso que alguien está ajustando es suyo hasta que lo suelta.',
        'Renderiza a calidad completa al terminar y publícalo en el canal.',
        'Guarda tus efectos como plantilla, o prueba una de la Galería de plantillas.',
      ],
      sections: [
        {
          id: 'opening',
          title: 'Abrir el editor',
          blocks: [
            {kind: 'list', items: [
              '`/editor` lo abre en el canal. Si adjuntas un archivo o un enlace, se abre con ese archivo. Sin nada, se abre en las salas del editor.',
              '**Editar multimedia** en un mensaje (en su menú Apps) abre el editor con la imagen, GIF, vídeo o sonido de ese mensaje. **Editar avatar** en una persona hace lo mismo con su avatar.',
              'Abre NotSoBot desde el lanzador de apps de Discord y elige **Editar multimedia**.',
              '`/editor template:` con el enlace o el código de una plantilla lo abre con esa plantilla lista.',
            ]},
            {kind: 'text', text: 'NotSoBot suele publicar también un mensaje en el canal con un botón **Unirse**, para que otros editen contigo.'},
            {kind: 'tip', text: 'El editor también está en la web, en [notsostudio.com/editor](https://notsostudio.com/editor). Las plantillas funcionan en los dos.'},
          ],
        },
        {
          id: 'start-screen',
          title: 'La pantalla de inicio',
          blocks: [
            {kind: 'text', text: 'Desde el lanzador de apps, la Actividad primero te pregunta qué quieres hacer: **Editar multimedia** o **Juegos**. Cada opción muestra cuánta gente está editando o cuántas partidas se están jugando ahora, y puedes cambiar cuando quieras. Si hay gente en una sala del editor o en una sala de juego, **Únete a alguien** los muestra con un botón **Unirse** que te lleva directo a su sala. Si pulsaste **Unirse** en el mensaje de Trastear de alguien, esa persona aparece primero.'},
            {kind: 'text', text: 'Para empezar a editar, elige un archivo (súbelo, arrástralo o pega un enlace), una de tus ediciones recientes, o empieza desde **O crea uno**: un lienzo en blanco, un código QR o una de las plantillas de texto del bot. Valen imágenes, GIFs, vídeos y audio de hasta 10 minutos.'},
          ],
        },
        {
          id: 'who',
          title: 'Solo yo, Todos o Contraseña',
          blocks: [
            {kind: 'text', text: 'Antes de empezar, elige para quién es la edición:'},
            {kind: 'facts', items: [
              {label: 'Solo yo', value: 'Tu propia edición. Nadie más en la Actividad la ve.'},
              {label: 'Todos', value: 'Una sala nueva en la que puede entrar cualquiera de la Actividad, hasta 10 personas a la vez.'},
              {label: 'Contraseña', value: 'Una sala nueva en la que solo entra quien tenga la contraseña. Necesita al menos 4 caracteres.'},
            ]},
            {kind: 'text', text: 'Una sala puede tener nombre y puede ser de solo mirar. En un servidor, la Actividad de cada canal comparte las mismas salas. Una sala se queda hasta que se cierra o pasa una semana sin cambios.'},
            {kind: 'tip', text: '**Bifurcar** copia el archivo y sus efectos, tal como están, a una sala nueva o a tu propia edición. El original no cambia.'},
          ],
        },
        {
          id: 'together',
          title: 'Editar juntos',
          blocks: [
            {kind: 'list', items: [
              'Hasta 10 personas pueden estar en una sala a la vez, contando a quienes miran.',
              'Todos ven cada cambio en directo, en la misma vista previa.',
              '**Cursores en directo:** flechas de colores con nombres muestran dónde apunta cada uno, en la vista previa, en los efectos y en los pasos.',
              '**Pasos bloqueados:** mientras alguien ajusta un paso, es suyo hasta que lo suelta, y los demás ven quién lo está ajustando.',
              'Un renderizado pausa la edición para todos hasta que termina.',
              'La cabecera muestra quién está en la sala. Tócala para ver la lista completa.',
            ]},
            {kind: 'text', text: 'En la lista de salas puedes buscar salas, personas o efectos, y filtrar por visibilidad, tipo de archivo, salas con hueco o las tuyas.'},
          ],
        },
        {
          id: 'watch-only',
          title: 'Salas de solo mirar',
          blocks: [
            {kind: 'text', text: 'En una sala de solo mirar, solo quien la creó cambia cosas. Los demás miran en directo y pueden **Bifurcar** su propia copia para editarla. Elígelo al crear la sala, o actívalo o quítalo en **Ajustes de la sala**.'},
            {kind: 'text', text: 'Quien mira puede igualmente renderizar, copiar el MediaScript y guardar una plantilla.'},
          ],
        },
        {
          id: 'managing',
          title: 'Gestionar una sala',
          blocks: [
            {kind: 'list', items: [
              'Quien crea la sala puede cambiarle el nombre y la contraseña, y activar o quitar solo mirar, en **Ajustes de la sala**. Quienes ya están dentro se quedan.',
              'Quien la crea y los moderadores del servidor pueden expulsar gente, y cerrar o eliminar la sala.',
              '**Cerrar** manda a todos a la lista de salas y nadie puede volver a entrar, pero quien la creó se queda con la edición. **Eliminar** borra la edición para todos.',
              'Quien fue expulsado de una sala no puede volver a entrar.',
            ]},
          ],
        },
        {
          id: 'invites',
          title: 'Invitaciones',
          blocks: [
            {kind: 'text', text: 'En una sala, pulsa **Invitar**. **Compartir enlace** la manda por Discord, y **Publicar en este canal** la publica con un botón para unirse. Abre la Actividad directamente en la sala.'},
            {kind: 'list', items: [
              'Deja entrar en una sala con contraseña sin la contraseña.',
              'Quien fue expulsado de la sala se queda fuera.',
              'Dura 24 horas.',
            ]},
          ],
        },
        {
          id: 'templates',
          title: 'Plantillas',
          blocks: [
            {kind: 'list', items: [
              '**Guardar como plantilla** guarda tus efectos, nunca tu archivo, como un enlace que cualquiera puede usar con su propio archivo. Ponle contraseña para que solo la use quien la sepa.',
              '**Pedir a la gente…** elige ajustes que la gente rellena al usarla, como su propio texto.',
              '**Plantillas** en la cabecera carga una de las tuyas en el archivo que tienes abierto. Deshacer recupera lo que tenías.',
              '**Compartir en el chat** publica una tarjeta con los efectos de la plantilla, un ejemplo y un botón para probarla.',
              'La **Galería de plantillas** tiene las plantillas que la gente ha publicado. Abre **Explorar plantillas** en la pantalla de inicio, o [notsostudio.com/editor/hub](https://notsostudio.com/editor/hub). **Probarla** empieza una edición con ella.',
              'Para publicar una tuya, pulsa **Publicar** en tu lista de plantillas. Antes se revisan su texto, sus dibujos y un renderizado de prueba. Las plantillas con contraseña no se pueden publicar.',
            ]},
          ],
        },
        {
          id: 'posting',
          title: 'Renderizar y publicar',
          blocks: [
            {kind: 'steps', items: [
              'Pulsa **Renderizar a calidad completa**. Se hace con el archivo original. Elige un formato, o déjalo en Automático.',
              'Cuando esté listo, **Compartir en el canal** lo publica con quién lo hizo, sus efectos y un botón para editarlo.',
              'Donde NotSoBot no puede publicar (como un MD, o un canal donde no puedes enviar archivos), se abre la opción de compartir de Discord.',
            ]},
            {kind: 'tip', text: '**MediaScript** en la cabecera copia tus efectos como un tag, o como líneas para un script tuyo.'},
          ],
        },
        {
          id: 'premium',
          title: 'Qué cambia con Premium',
          blocks: [
            {kind: 'text', text: 'Editar, las salas, las invitaciones y las plantillas son gratis. [Premium](/premium) sube algunos límites:'},
            {kind: 'facts', items: [
              {label: 'Duración del renderizado', value: 'Hasta 1.080 fotogramas con Free, 2.160 con Premium.'},
              {label: 'Premium del servidor', value: 'Los renderizados en las salas de un servidor usan también el Premium del servidor.'},
              {label: 'Plantillas guardadas', value: '15 con Free, 200 con Premium.'},
              {label: 'En la galería', value: '5 publicadas a la vez con Free, 50 con Premium.'},
            ]},
          ],
        },
      ],
    },
  },

  upcoming: {},
};
