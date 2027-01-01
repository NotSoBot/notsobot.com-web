import { courtGuidesPT } from './courts';
// The Portuguese guides, following en.ts (same section ids and facts). Button names match the Activity's and the bot's
// Portuguese strings, command names stay in English like the FAQ's. "Flag Guesser", "Letter Trail", "Hold the Line",
// "Loose Ends" and "Retro" stay as names.

import {Backgammon} from '@/i18n/locales/pt/backgammon';
import {AIR_HOCKEY_GUIDE} from './wave2/air-hockey';
import {ROUNDNET_GUIDE} from './wave2/roundnet';
import {backgammonGuide} from './wave2/backgammon';
import {Baduk} from '@/i18n/locales/pt/baduk';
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


export const GUIDES_PORTUGUESE: GuideBook = {
  opening: {
    id: 'opening',
    title: 'Abrir a Atividade',
    blocks: [
      {kind: 'text', text: 'A Atividade do Discord do NotSoBot tem o Studio Editor (NotSoStudio) e os jogos. Ela abre dentro de um canal, e todo mundo ali pode entrar.'},
      {kind: 'list', items: [
        'Use `/games play` para ir direto aos jogos, ou `/editor` para o Studio Editor.',
        'Ou abra o NotSoBot pelo inicializador de apps do Discord e escolha **Studio Editor** ou **Jogos**.',
        'Alguém já está nela? Aperte **Entrar** na mensagem que o NotSoBot publica no canal.',
      ]},
      {kind: 'tip', text: 'Cada jogo e o Studio Editor têm um botão de ponto de interrogação que abre o guia dentro da Atividade.'},
    ],
  },

  guides: {
    ...courtGuidesPT,
    hanafuda: hanafudaGuide.pt,
    'speed': speedGuide.pt,
    'slap-stack': slapStackGuide.pt,
    'gate-rush': gateRushGuide.pt,
    'stump': stumpGuide.pt,
    'snap-ring': snapRingGuide.pt,
    'tippy-tower': tippyTowerGuide.pt,
    'briscola': briscolaGuide.pt,
    'sueca': suecaGuide.pt,
    'tute': tuteGuide.pt,
    'twenty-nine': twentyNineGuide.pt,
    'tarneeb': tarneebGuide.pt,
    'belote': beloteGuide.pt,
    'skat': skatGuide.pt,
    'trix': trixGuide.pt,
    bridge: bridgeGuide.pt,
    'go': badukGuide(Baduk),
    'air-hockey': AIR_HOCKEY_GUIDE.pt,
    'roundnet': ROUNDNET_GUIDE.pt,
    'backgammon': backgammonGuide(Backgammon),
    'flag-guesser': {
      title: 'Flag Guesser',
      summary: 'Diga de que país é cada bandeira antes que o tempo acabe, juntos na Atividade ou no chat.',
      quick: [
        'Todo mundo vê a mesma bandeira. Diga o país antes que o tempo acabe.',
        'Jogue em uma sala com outras pessoas, ou aperte **Jogar sozinho** para uma partida só sua.',
        'Uma bandeira vale 3 pontos, 2 depois da primeira dica e 1 depois da segunda.',
        'Quem acerta primeiro ganha +1, e 3 ou mais seguidas somam +1.',
        'Digitando: chute quantas vezes quiser. Quatro opções: uma tentativa por bandeira.',
        'Erros de digitação pequenos contam, e um chute perto avisa para conferir a grafia.',
        'Sua pontuação vai para os seus [pontos de jogo](guide:game-points) quando o jogo acaba.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar um jogo',
          blocks: [
            {kind: 'text', text: 'O Flag Guesser é jogado em salas na Atividade do Discord do NotSoBot. Também tem uma versão mais rápida no chat, uma bandeira por vez.'},
            {kind: 'steps', items: [
              'Use `/games play` em um canal, ou abra o NotSoBot pelo inicializador de apps do Discord e escolha **Jogos**.',
              'Na aba Jogos, escolha **Flag Guesser**.',
              'Aperte **Jogar** ou **Assistir** em uma sala, use **Jogo rápido**, crie a sua com **Nova sala**, ou aperte **Jogar sozinho** para jogar sem mais ninguém.',
              'Espere os outros na sala, e o anfitrião aperta **Começar jogo**. Antes da primeira bandeira tem uma contagem de 3 segundos (3, 2, 1), e não dá para responder até ela acabar.',
            ]},
            {kind: 'text', text: 'Está sozinho na sala? Ela oferece **Convide seus amigos**: compartilhe um link ou publique um convite no canal. Ou comece assim mesmo, uma partida funciona com um jogador só.'},
            {kind: 'text', text: 'O NotSoBot costuma publicar também uma mensagem no canal com um botão **Entrar**, para os outros entrarem.'},
            {kind: 'tip', text: 'Jogando `/games flag-guesser` no chat? O botão **Abrir na Atividade** abre uma sala que continua o mesmo jogo: primeiro vem a bandeira que estava na tela, com a mesma dificuldade, respostas digitadas e um minuto por bandeira. As pontuações começam do zero. A rodada no chat termina ali, e a mensagem dela diz quem levou a bandeira.'},
          ],
        },
        {
          id: 'solo',
          title: 'Jogar sozinho',
          blocks: [
            {kind: 'text', text: '**Jogar sozinho** na lista de salas começa uma partida só sua. Ninguém mais vê a sala nem pode entrar.'},
            {kind: 'list', items: [
              'Começa na hora, com as configurações que você usou da última vez que jogou sozinho neste dispositivo. Na primeira vez, usa as configurações padrão.',
              'Não tem contagem: a primeira bandeira aparece assim que a sala abre.',
              'No fim, **Jogar de novo** começa outra partida com as mesmas configurações. **Mudar configurações** leva você para a sala de espera para mudá-las antes.',
              'Uma partida solo não tem espectadores, convites nem configurações de sala. Começar uma nova fecha a anterior.',
              'Seus pontos contam para o seu total como em qualquer outra partida.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas',
          blocks: [
            {kind: 'text', text: 'Todo jogo acontece em uma sala. A lista de salas tem duas abas, cada uma mostrando quantas salas tem:'},
            {kind: 'list', items: [
              '**Este servidor**: as salas criadas no seu servidor, as mesmas na Atividade de cada canal. Em uma DM, as salas criadas nessa DM.',
              '**Global**: salas que aparecem na Atividade de todos os servidores. As pessoas de outros servidores veem seu nome e avatar do Discord, e você vê os delas.',
            ]},
            {kind: 'text', text: 'Busque salas pelo nome, escolha um jogo e ordene por **Enchendo**, **Jogando agora** ou **Mais novas**.'},
            {kind: 'text', text: '**Jogo rápido** coloca você na sala de espera com mais jogadores da aba em que você está. Se não houver nenhuma, coloca você no jogo em andamento com mais jogadores, e você joga a partir da rodada atual. Ele pula salas com senha, salas de só assistir, salas cheias, salas das quais você foi removido e partidas solo. Se não houver nada para entrar, cria uma nova para você. Com todos os jogos à mostra, ele pergunta primeiro qual jogo.'},
            {kind: 'text', text: 'Ao criar uma sala com **Nova sala**, você escolhe:'},
            {kind: 'list', items: [
              'Um nome. Se deixar vazio, ela leva o seu.',
              '**Quem pode achar**: **Este servidor** ou **Global**. Começa na aba em que você está. Quem cria pode trocar depois em **Configurações da sala**, mas só enquanto a sala espera para começar.',
              '**Todos** ou **Senha**. Com senha, só quem sabe a senha pode jogar ou assistir.',
              '**Só assistir**: quem entrar a partir daí só assiste. Você e quem já está jogando continuam jogando.',
            ]},
            {kind: 'tip', text: 'Você pode ter 2 salas abertas em um servidor e 1 sala global ao mesmo tempo, e um servidor tem espaço para 20. Partidas solo não contam. Uma sala sai da lista assim que todo mundo sai e fecha um minuto depois.'},
          ],
        },
        {
          id: 'room-chat',
          title: 'Chat da sala',
          blocks: [
            {kind: 'text', text: 'Abra o **chat** na sala de espera, durante a partida ou no placar final. Quem entra como convidado pode ler. Entre na sua conta para enviar uma frase rápida ou escrever até 200 caracteres. Todos na sala podem ler o que você envia, inclusive quem está só assistindo.'},
            {kind: 'text', text: 'Trate as pessoas com respeito e evite compartilhar dados pessoais. As mensagens são verificadas antes de aparecer no chat. Nas salas globais, os palavrões ficam ocultos. O anfitrião pode permitir que só os jogadores escrevam, desativar o chat, silenciar alguém ou remover uma mensagem.'},
            {kind: 'text', text: 'Use **Denunciar** em uma mensagem para enviá-la à equipe do NotSoBot com até 20 mensagens próximas a ela. A sala guarda só as últimas 50 mensagens e as apaga quando fecha. As cópias ligadas a denúncias ou alertas de segurança infantil ficam disponíveis para análise.'},
          ],
        },
        {
          id: 'host',
          title: 'O anfitrião e quem cria a sala',
          blocks: [
            {kind: 'list', items: [
              'O **anfitrião** escolhe as configurações, começa o jogo e pode encerrá-lo antes. Quem criou a sala é o anfitrião enquanto está jogando. Senão, é o primeiro a entrar, e passa para o próximo quando o anfitrião sai.',
              'Quem **cria** a sala pode mudar o nome e a senha, ligar ou desligar só assistir, remover pessoas e fechar a sala.',
              'Em uma sala do servidor, os moderadores do servidor também podem remover pessoas e fechá-la. As salas globais são moderadas por quem as criou e pela equipe do NotSoBot, não pelos moderadores do servidor.',
              'Quem foi removido não pode voltar para aquela sala. Fechar uma sala encerra o jogo e manda todo mundo para a lista de salas.',
              'Também dá para remover alguém durante uma partida, pelo placar ou pelo botão Pessoas.',
            ]},
            {kind: 'tip', text: 'Encerrar um jogo antes leva todo mundo de volta para a sala de espera. Os pontos que cada um já tinha ainda vão para o total.'},
          ],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [
            {kind: 'text', text: 'Só o anfitrião muda, antes de um jogo começar ou depois que ele acaba.'},
            {kind: 'facts', items: [
              {label: 'Responder', value: '**Digitando** (o padrão): digite o nome do país. **Quatro opções**: escolha um de quatro nomes, uma tentativa por bandeira.'},
              {label: 'Dificuldade', value: '**Fácil** (o padrão): bandeiras conhecidas que não se parecem entre si, com opções de qualquer lugar. **Média**: países de que quase todo mundo já ouviu falar, com opções da mesma região. **Difícil**: países pequenos, territórios e bandeiras parecidas, e as opções são as bandeiras parecidas. Cada nível tem suas próprias bandeiras.'},
              {label: 'Bandeiras', value: 'De 5 a 20 por jogo, 10 por padrão.'},
              {label: 'Segundos cada', value: 'De 10 a 60 por bandeira, 20 por padrão.'},
            ]},
            {kind: 'tip', text: 'Com quatro opções, as respostas erradas costumam ser da mesma parte do mundo, então se parecem.'},
          ],
        },
        {
          id: 'scoring',
          title: 'Pontuação',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Antes de qualquer dica', value: '3 pontos'},
              {label: 'Depois da dica da região', value: '2 pontos'},
              {label: 'Depois da dica das letras', value: '1 ponto'},
              {label: 'O primeiro a acertar', value: '+1'},
              {label: '3 ou mais seguidas', value: '+1 por bandeira'},
            ]},
            {kind: 'text', text: 'Uma sequência conta as bandeiras que você acerta uma atrás da outra. Errou uma, ela recomeça.'},
            {kind: 'text', text: 'Uma bandeira acaba antes quando todos que estão jogando já responderam. Aí a resposta aparece por alguns segundos, com quem acertou. Depois da última bandeira vêm as pontuações finais, e quantos pontos o jogo somou ao seu total.'},
          ],
        },
        {
          id: 'hints',
          title: 'Dicas e chutes perto',
          blocks: [
            {kind: 'list', items: [
              'Quando passa um terço do tempo, aparece a **região**, como Europa ou América do Sul.',
              'Com dois terços do tempo, aparecem as **letras**: a primeira letra de cada palavra e o tamanho dela, como `F _ _ _ _ _`.',
              'Cada dica tira um ponto do que a bandeira vale.',
            ]},
            {kind: 'text', text: 'Digitando, erros pequenos ainda contam. Um chute um pouco mais longe avisa que está perto, para você conferir a grafia. Um erro que fica tão perto de outro país não conta. Errar não custa nada.'},
            {kind: 'text', text: 'Nomes de países em português, inglês e espanhol valem todos, seja qual for o idioma em que você joga.'},
          ],
        },
        {
          id: 'watching',
          title: 'Assistir',
          blocks: [
            {kind: 'list', items: [
              'Quem assiste vê o jogo todo ao vivo, mas não responde. Aperte **Assistir** em uma sala, ou **Só assistir** entre jogos.',
              'Quem assiste pode apertar **Entrar no jogo** para jogar a partir da bandeira atual, a não ser que a sala seja só para assistir ou esteja cheia.',
              'Se você entra numa sala cheia (32 jogadores), fica assistindo. **Entrar no jogo** aparece assim que abre uma vaga.',
              'Ninguém espera quem assiste, então uma bandeira ainda acaba antes quando todos os jogadores responderam.',
            ]},
          ],
        },
        {
          id: 'invites',
          title: 'Convites',
          blocks: [
            {kind: 'text', text: 'Qualquer um em uma sala pode apertar **Convidar**. **Compartilhar link** manda pelo Discord, e **Publicar neste canal** publica com um botão para entrar. O convite abre a Atividade direto na sala.'},
            {kind: 'list', items: [
              'Ele deixa entrar em uma sala com senha sem a senha.',
              'Quem foi removido da sala continua de fora.',
              'Dura 24 horas. O convite de uma sala global funciona em qualquer servidor, o de uma sala do servidor só nesse servidor.',
            ]},
          ],
        },
        {
          id: 'chat',
          title: 'Flag Guesser no chat',
          blocks: [
            {kind: 'text', text: 'Use `/games flag-guesser` em um canal, com uma dificuldade se quiser (Fácil por padrão).'},
            {kind: 'list', items: [
              'Uma bandeira por mensagem. Diga o país no chat, ou aperte **Adivinhar** e digite na caixa.',
              'Você tem 60 segundos, em três partes de 20: a região aparece aos 20 segundos e as letras aos 40.',
              'Vale 3 pontos, depois 2, depois 1. Se a mesma pessoa acertar 3 ou mais seguidas, ganha +1 a cada vez. Se outra pessoa acertar, a bandeira for pulada ou o tempo acabar, a sequência recomeça.',
              'Só roda uma bandeira por vez em cada canal. Quem começou pode apertar **Pular**.',
              'Quando acaba, qualquer um pode apertar **Jogar de novo** para a próxima bandeira, por 15 minutos. As pontuações continuam com Jogar de novo.',
              'Cada bandeira que você acerta soma os pontos ao seu total na hora.',
            ]},
            {kind: 'tip', text: 'Prefere rodadas com os amigos? **Abrir na Atividade** leva o jogo para uma sala.'},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'Quando a resposta é digitada, escreva o país e aperte **Enter**. Com quatro opções, aperte de **1** a **4**, ou ande com as setas e aperte **Enter** ou **Espaço**.'},
              {label: 'Controle', value: 'Este jogo ainda não se joga com controle.'},
            ]},
          ],
        },
      ],
    },

    'letter-trail': {
      title: 'Letter Trail',
      summary: 'Forme palavras com letras que se tocam numa grade que todo mundo joga ao mesmo tempo. Palavras que mais ninguém acha dão pontos extras.',
      quick: [
        'Todo mundo na sala joga a mesma grade de letras ao mesmo tempo.',
        'Arraste por letras que se tocam, na diagonal também, para formar uma palavra. Cada casa, uma vez por palavra.',
        'As palavras precisam de pelo menos 3 letras. As mais longas valem muito mais.',
        'Uma casa é marcada com ×2: uma palavra que passa por ela vale o dobro.',
        'Uma palavra que mais ninguém na sala achou ganha 2 pontos a mais no fim da rodada.',
        'Você vê quantas palavras cada um tem, nunca quais.',
        'Sua pontuação vai para os seus [pontos de jogo](guide:game-points) quando o jogo acaba, um quarto dela arredondado para cima.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar um jogo',
          blocks: [
            {kind: 'text', text: 'Letter Trail é jogado em salas na Atividade do Discord do NotSoBot, como o [Flag Guesser](guide:flag-guesser).'},
            {kind: 'steps', items: [
              'Use `/games play` em um canal, ou toque em **Zoar** no NotSoBot no lançador de apps do Discord e escolha **Jogos**.',
              'Na aba Jogos, escolha **Letter Trail**.',
              'Toque em **Jogar** ou **Assistir** em uma sala, use **Jogo rápido**, crie a sua com **Nova sala**, ou toque em **Jogar sozinho** para jogar só você.',
              'Espere os outros na sala e o anfitrião toca em **Começar jogo**. Com mais de um jogador vem antes uma contagem de 3 segundos, e as letras aparecem quando ela acaba.',
            ]},
            {kind: 'text', text: 'Por enquanto as palavras são em inglês, em qualquer idioma que você use a Atividade.'},
          ],
        },
        {
          id: 'playing',
          title: 'Formar palavras',
          blocks: [
            {kind: 'list', items: [
              '**Arrastar:** ponha o dedo (ou o mouse) na primeira letra e deslize pelas outras. Ao soltar, a palavra é enviada. Volte para a letra anterior para desfazer um passo.',
              '**Tocar:** toque nas letras uma por uma, cada uma encostada na anterior. Toque de novo na última, ou em **Enviar**, para enviar. Tocar numa letra que não encosta na anterior (ou numa que já está na palavra) começa uma palavra nova a partir dela, e a linha acima da grade avisa. Toque fora da grade para recomeçar.',
              '**Teclado:** digite uma palavra e a grade acende um jeito de formá-la, se houver. **Enter** envia, **Backspace** tira uma letra e **Esc** limpa.',
            ]},
            {kind: 'text', text: 'As letras se tocam de lado e na diagonal. Cada casa só pode ser usada uma vez por palavra. A casa **Qu** são duas letras, Q e U juntas.'},
            {kind: 'text', text: 'Uma palavra que conta pisca em verde e vai para a sua lista, a mais nova primeiro. Uma que não conta treme e diz por quê: curta demais, fora da lista de palavras, letras que não se tocam ou uma que você já tem. Palavras erradas não custam nada.'},
            {kind: 'tip', text: 'Enquanto uma rodada rola, todo mundo vê quantas palavras cada jogador tem, mas nunca quais. Elas aparecem no fim da rodada.'},
          ],
        },
        {
          id: 'scoring',
          title: 'Pontuação',
          blocks: [
            {kind: 'facts', items: [
              {label: '3 letras', value: '1 ponto'},
              {label: '4 letras', value: '2 pontos'},
              {label: '5 letras', value: '4 pontos'},
              {label: '6 letras', value: '6 pontos'},
              {label: '7 letras', value: '9 pontos'},
              {label: '8 letras ou mais', value: '12 pontos'},
            ]},
            {kind: 'text', text: 'Sua pontuação numa rodada é a soma das suas palavras, com a casa ×2 e os pontos de só você explicados abaixo. Sua pontuação no jogo é a soma das rodadas.'},
          ],
        },
        {
          id: 'only-you',
          title: 'Só você',
          blocks: [
            {kind: 'text', text: 'Quando uma rodada acaba, cada palavra que só você achou na sala ganha **2 pontos a mais**. Uma palavra que outra pessoa também achou vale o normal. Então vale a pena caçar a palavra que ninguém mais vê, mesmo uma curta.'},
            {kind: 'text', text: 'O fim da rodada mostra primeiro as suas palavras e depois as três melhores de cada um (toque em **+ mais** embaixo de um jogador para ver o resto), com as de **só você** marcadas, e as palavras mais longas da grade (de 4 letras ou mais) que ninguém achou. Toque numa palavra para ver onde ela estava na grade, que fica à vista enquanto você rola.'},
            {kind: 'text', text: 'Quando a partida acaba, o placar final mostra a melhor palavra de cada jogador embaixo da posição dele, a palavra mais longa da partida e quem a achou, quais das suas palavras ninguém mais achou e a mais longa que ninguém achou na partida toda. Sozinho, no topo vem a sua melhor palavra em casas, com todas as palavras que você achou embaixo da sua pontuação, e depois a sua mais longa quando é outra e a mais longa que escapou.'},
            {kind: 'tip', text: 'Num jogo sozinho não há com quem disputar uma palavra, então não há pontos de só você.'},
          ],
        },
        {
          id: 'bonus',
          title: 'A casa ×2',
          blocks: [
            {kind: 'text', text: 'Toda grade tem uma casa marcada com **×2**. Qualquer palavra que passe por ela vale o dobro, e a sua lista marca com ×2. Nunca é a casa Qu.'},
            {kind: 'text', text: 'Primeiro a casa dobra a palavra, depois somam-se os 2 pontos de só você. Uma palavra de 5 letras que passa pela casa ×2 e que só você achou vale 4 × 2 + 2 = 10 pontos.'},
          ],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [
            {kind: 'text', text: 'Só o anfitrião muda isso, antes de um jogo começar ou depois que ele acaba.'},
            {kind: 'facts', items: [
              {label: 'Grade', value: '**4×4** (o padrão) ou **5×5**. Uma grade maior tem mais palavras, e mais longas.'},
              {label: 'Tempo por rodada', value: '60 (o padrão), 80 ou 120 segundos.'},
              {label: 'Rodadas', value: 'De 1 a 5 por jogo, 1 por padrão.'},
            ]},
            {kind: 'text', text: 'As grades são escolhidas para ter bastante palavras: em geral 30 ou mais numa 4×4 e 60 ou mais numa 5×5.'},
            {kind: 'text', text: 'Depois de uma rodada, as palavras dela aparecem por 15 segundos antes da próxima (10 se você jogou sozinho). O anfitrião pode tocar em **Próxima rodada** para seguir antes.'},
          ],
        },
        {
          id: 'solo',
          title: 'Jogar sozinho',
          blocks: [
            {kind: 'text', text: '**Jogar sozinho** na lista de salas começa um jogo só para você. Ninguém mais vê a sala nem pode entrar.'},
            {kind: 'list', items: [
              'Começa na hora, sem contagem, com as configurações com que você jogou Letter Trail sozinho da última vez neste aparelho.',
              'No fim, **Jogar de novo** começa outro jogo com as mesmas configurações. **Mudar configurações** leva você antes para a sala.',
              'Seus pontos contam para o seu total como em qualquer outro jogo.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas, assistir e pontos',
          blocks: [
            {kind: 'text', text: 'As salas funcionam como as do Flag Guesser: deste servidor ou globais, com senha ou só para assistir, o anfitrião e o criador, remover pessoas e convites. Veja [as salas do Flag Guesser](guide:flag-guesser#rooms) para os detalhes.'},
            {kind: 'list', items: [
              'Quem assiste vê a grade e quantas palavras cada um tem ao vivo, e as palavras de todo mundo no fim de cada rodada.',
              'Quando o jogo acaba, um quarto da sua pontuação (arredondado para cima) vai para os seus [pontos de jogo](guide:game-points): um jogo de 50 soma 13. Cada jogo conta até 300 pontos por dia.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'Digite uma palavra e a grade acende o caminho dela. **Enter** envia, **Backspace** tira uma letra e **Esc** apaga.'},
              {label: 'Controle', value: 'Este jogo ainda não se joga com controle.'},
            ]},
          ],
        },
      ],
    },

    'drop-four': {
      title: 'Drop Four',
      summary: 'Dois jogadores se revezam soltando fichas em um tabuleiro. Quatro em linha vence.',
      quick: [
        'Dois jogadores se revezam soltando uma ficha em uma coluna. Ela cai no espaço livre mais baixo.',
        'Quatro fichas suas em linha vencem: na horizontal, na vertical ou na diagonal.',
        'Um tabuleiro cheio sem linha é um empate.',
        'Cada vez tem um relógio. Se o tempo acabar duas vezes seguidas, você perde a partida.',
        'Jogue sozinho contra o NotSoBot no Fácil, Normal ou Difícil.',
        'Vencer soma 12 aos seus [pontos de jogo](guide:game-points), empatar 6 e perder 3. Partidas contra o NotSoBot não somam.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [
            {kind: 'text', text: 'Drop Four é jogado em salas na Atividade do Discord do NotSoBot e no notsogames.com, como o [Flag Guesser](guide:flag-guesser).'},
            {kind: 'steps', items: [
              'Use `/games play` em um canal, ou toque em **Mess Around** no NotSoBot no lançador de apps do Discord e escolha **Jogos**.',
              'Na aba Jogos, escolha **Drop Four**.',
              'Toque em **Jogar** em uma sala com um jogador esperando, use **Jogo rápido**, crie a sua com **Nova sala** ou toque em **Jogar sozinho** para jogar contra o NotSoBot.',
              'Quando houver dois jogadores na sala, o anfitrião toca em **Começar jogo**. Quem entrar depois assiste.',
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Soltar fichas',
          blocks: [
            {kind: 'text', text: 'Na sua vez, toque em qualquer parte de uma coluna (ou clique) e sua ficha cai no espaço livre mais baixo. Com mouse, sua ficha espera acima da coluna que você aponta. No teclado, **Esquerda** e **Direita** passam de coluna em coluna e **Enter** solta.'},
            {kind: 'text', text: 'Sua ficha aparece junto ao seu nome no topo: creme com um anel ou marrom-avermelhado com um ponto. Ali se acende de quem é a vez, com o relógio embaixo.'},
            {kind: 'tip', text: '**Desistir**, a bandeira no alto da tela (no celular, no menu ⋮; no controle, **Start**), encerra a partida como derrota sua. Antes pergunta, numa caixa com **Continuar jogando**.'},
          ],
        },
        {
          id: 'winning',
          title: 'Vencer',
          blocks: [
            {kind: 'list', items: [
              'Quatro fichas suas em linha reta vencem: na horizontal, na vertical ou na diagonal. O tabuleiro marca a linha.',
              'Se o tabuleiro encher sem nenhuma linha, é empate.',
              'Ficar sem tempo duas vezes seguidas, sair por mais de 15 segundos ou desistir perde a partida.',
            ]},
            {kind: 'text', text: 'Em **Jogar de novo**, quem perdeu começa.'},
          ],
        },
        {
          id: 'clock',
          title: 'O relógio da vez',
          blocks: [
            {kind: 'text', text: 'Cada vez tem um relógio, 30 segundos por padrão. Quando acaba, uma ficha cai por você na coluna mais central com espaço. É um aviso: uma segunda vez seguida e você perde a partida. Soltar uma ficha você mesmo zera o aviso.'},
            {kind: 'text', text: 'Uma sala pode desligar o relógio, mas salas globais sempre jogam com um: com **Sem relógio**, usam 30 segundos.'},
          ],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [
            {kind: 'text', text: 'Só o anfitrião muda isso, antes de uma partida começar ou depois que ela termina.'},
            {kind: 'facts', items: [
              {label: 'Tabuleiro', value: '**7×6** (o padrão), **8×7** ou **9×7**, colunas por linhas.'},
              {label: 'Linha', value: '**Quatro** em linha, ou **Cinco** no tabuleiro 9×7.'},
              {label: 'Relógio da vez', value: 'Sem relógio, 15, 30 (o padrão) ou 60 segundos.'},
              {label: 'NotSoBot', value: 'Só em **Jogar sozinho**, no lugar do relógio da vez: **Fácil**, **Normal** (o padrão) ou **Difícil**.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jogar contra o NotSoBot',
          blocks: [
            {kind: 'text', text: '**Jogar sozinho** na lista de salas, com o Drop Four escolhido, começa na hora uma partida contra o NotSoBot. Ela roda no seu navegador: sem sala, sem relógio da vez, e continua funcionando com uma conexão lenta.'},
            {kind: 'list', items: [
              '**Fácil** olha algumas jogadas à frente e às vezes joga ao acaso. **Normal** sempre aproveita uma vitória e bloqueia a sua. **Difícil** pensa muito mais à frente.',
              'Partidas contra o NotSoBot não somam pontos de jogo nem contam no seu histórico nem nas suas estatísticas do Drop Four. Suas vitórias contra cada nível são contadas no aparelho em que você joga.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas, espectadores e pontos',
          blocks: [
            {kind: 'text', text: 'As salas funcionam como as do Flag Guesser: deste servidor ou globais, com senha ou só para assistir, o anfitrião e o criador, remover pessoas e convites. Veja [as salas do Flag Guesser](guide:flag-guesser#rooms) para os detalhes.'},
            {kind: 'list', items: [
              'Uma sala tem dois lugares. Os demais assistem à partida ao vivo.',
              'Quando a partida termina, vencer soma **12** aos seus [pontos de jogo](guide:game-points), empatar **6** e perder **3**. Uma partida que termina em menos de 8 jogadas não soma, mas conta no seu histórico. O mesmo vale para uma partida contra um convidado (alguém jogando sem entrar na conta): nenhum dos dois ganha pontos, e a partida continua contando no histórico de quem entrou.',
              'Se quem criou a sala ou um moderador remover um jogador no meio da partida, o outro vence, e ninguém ganha pontos por ela. Quem foi removido também não ganha histórico. Você não pode remover seu próprio adversário: desista ou feche a sala.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: '**Esquerda** e **Direita** passam de coluna em coluna, **Home** e **End** pulam para a primeira e a última, e **Enter** ou **Espaço** solta a sua ficha.'},
              {label: 'Controle', value: '**Start** é **Desistir**, que pergunta antes. Por enquanto não há mais nada no controle.'},
            ]},
          ],
        },
      ],
    },
    'mancala': {
      title: 'Mancala',
      summary: 'Dois jogadores semeiam sementes por um tabuleiro de covas. Ganha quem tiver mais sementes no seu depósito. Quatro regras: Revezamento (o padrão), Kalah, Oware e Mangala.',
      quick: [
        'Na sua vez, escolha uma das suas seis covas. As sementes dela são semeadas uma por cova, no sentido anti-horário pelo tabuleiro.',
        'Revezamento, o padrão: se a sua última semente cair sobre outras, é uma coleta. Você pega todas e continua semeando.',
        'Revezamento e Kalah: seu depósito conta ao semear. Se a última semente cair no seu depósito, você joga de novo; numa cova vazia sua, ela captura as sementes da frente.',
        'Oware: os depósitos só guardam capturas. Se a sua última semente deixar 2 ou 3 na fileira do adversário, você leva essas sementes, e os 2 e 3 logo antes.',
        'Segure uma cova para ver para onde vão as sementes e o que a última faz, e solte para semear. Ganha quem tiver mais sementes no depósito no fim.',
        'Cada vez tem um relógio. Se o tempo acabar duas vezes seguidas, você perde a partida.',
        'Jogue sozinho contra o NotSoBot no Fácil, Normal ou Difícil.',
        'Uma vitória soma 12 aos seus [pontos de jogo](guide:game-points), um empate 6 e uma derrota 3. Partidas contra o NotSoBot não somam.',
      ],
      ruleSets: {
        relay: [
          'Cada um tem uma fileira de seis covas pequenas e um depósito: a cova comprida no fim da sua fileira. Ganha quem terminar com mais sementes no depósito.',
          'Na sua vez, escolha uma das suas covas e semeie as sementes dela: deixe uma de cada vez nas covas seguintes, no sentido anti-horário, inclusive no seu depósito, mas nunca no do adversário.',
          'Se a sua última semente cair numa cova que já tem sementes, em qualquer fileira, é uma coleta: você pega todas as sementes dali e continua semeando a partir da próxima cova. As coletas podem se encadear.',
          'Última semente no seu depósito: você joga de novo. Numa cova vazia sua, de frente para sementes: você captura todas para o seu depósito. Numa cova vazia do adversário: sua vez acaba.',
          'Quando uma fileira fica sem sementes, as que sobraram na outra vão para o depósito do seu lado e a partida acaba.',
        ],
        kalah: [
          'Cada um tem uma fileira de seis covas pequenas e um depósito: a cova comprida no fim da sua fileira. Ganha quem terminar com mais sementes no depósito.',
          'Na sua vez, escolha uma das suas covas e semeie as sementes dela: deixe uma de cada vez nas covas seguintes, no sentido anti-horário, inclusive no seu depósito, mas nunca no do adversário.',
          'Se a sua última semente cair no seu depósito, você joga de novo.',
          'Se ela cair numa cova vazia sua e a cova da frente tiver sementes, você captura: todas vão para o seu depósito.',
          'Quando uma fileira fica sem sementes, as que sobraram na outra vão para o depósito do seu lado e a partida acaba.',
        ],
        oware: [
          'Cada um tem uma fileira de seis covas pequenas e, no fim dela, um depósito que só guarda as sementes que você captura. Ganha quem capturar mais.',
          'Na sua vez, escolha uma das suas covas e semeie as sementes dela: deixe uma de cada vez nas covas seguintes, no sentido anti-horário, pulando os dois depósitos.',
          'Se a sua última semente cair na fileira do adversário e deixar 2 ou 3 naquela cova, você leva essas sementes, junto com os 2 e 3 das covas logo antes na fileira dele.',
          'Nunca deixe o adversário sem nada: uma captura da fileira inteira dele não leva nada, e se a fileira dele estiver vazia, você precisa semear nela.',
          'Mais da metade de todas as sementes ganha na hora. A partida também acaba se ninguém consegue chegar à fileira vazia dele, ou depois de 60 jogadas sem captura: aí cada lado fica com as sementes da sua fileira.',
        ],
        mangala: [
          'Cada um tem uma fileira de seis covas pequenas e um depósito: a cova comprida no fim da sua fileira. Ganha quem terminar com mais sementes no depósito.',
          'Na sua vez, escolha uma das suas covas. Deixe uma semente nessa mesma cova e o resto uma de cada vez nas covas seguintes, no sentido anti-horário, também no seu depósito mas nunca no dele. Uma cova com uma só semente passa ela para a cova seguinte.',
          'Última semente no seu depósito: você joga de novo. Na fileira do adversário, deixando um número par naquela cova: você leva essa cova para o seu depósito.',
          'Última semente numa cova vazia sua, em frente a sementes: as duas vão para o seu depósito.',
          'Quando uma fileira fica sem sementes, quem ficou com a fileira vazia leva todas as sementes que sobram na outra, e a partida acaba.',
        ],
      },
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [
            {kind: 'text', text: 'Mancala é jogado em salas na Atividade do Discord do NotSoBot e no notsogames.com, como o [Drop Four](guide:drop-four).'},
            {kind: 'steps', items: [
              'Use `/games play` num canal, ou toque em **Mess Around** no NotSoBot no lançador de apps do Discord e escolha **Jogos**.',
              'Na aba Jogos, escolha **Mancala**.',
              'Toque em **Jogar** numa sala com um jogador esperando, use **Jogo rápido**, crie a sua com **Nova sala** ou toque em **Jogar sozinho** para jogar contra o NotSoBot.',
              'Com dois jogadores na sala, o anfitrião escolhe as regras e toca em **Começar jogo**. Quem chegar depois assiste.',
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Semear',
          blocks: [
            {kind: 'text', text: 'O tabuleiro tem uma fileira de seis covas para cada jogador e um depósito em cada ponta. Sua fileira é a mais perto de você e seu depósito fica no fim dela: à direita, ou em cima quando o tabuleiro fica na vertical no celular.'},
            {kind: 'text', text: 'Na sua vez, escolha uma das suas covas com sementes. Todas são recolhidas e deixadas uma por cova no sentido anti-horário: pela sua fileira, no seu depósito e depois pela outra fileira. Cada cova e depósito mostra quantas sementes tem.'},
            {kind: 'text', text: 'Segure uma cova para ver o **rastro da semeadura**: o caminho das sementes, a cova onde cai a última e uma etiqueta que conta as coletas do Revezamento e avisa quando você joga de novo ou captura. Solte na mesma cova para semear, ou deslize para fora se mudar de ideia. Com mouse, basta apontar para a cova. No teclado, use as setas para passar pelas suas covas e **Enter** para semear.'},
            {kind: 'tip', text: '**Desistir**, a bandeira no alto da tela (no celular, no menu ⋮; no controle, **Start**), encerra a partida como derrota sua. Antes pergunta, numa caixa com **Continuar jogando**.'},
          ],
        },
        {
          id: 'relay',
          title: 'Revezamento',
          blocks: [
            {kind: 'text', text: 'Revezamento é a regra padrão. Você semeia no seu próprio depósito, mas pula o do outro jogador. Se a sua última semente cair numa cova que já tinha sementes (em qualquer fileira), é uma **coleta**: você pega todas e continua semeando a partir da próxima cova. Uma jogada pode ter várias coletas, e o rastro conta todas.'},
            {kind: 'list', items: [
              'Terminou no seu depósito: você joga de novo.',
              'Terminou numa cova vazia sua, com sementes na cova da frente: as duas vão para o seu depósito.',
              'Terminou numa cova vazia do adversário: sua vez acabou.',
              'Quando uma das fileiras fica vazia, cada semente que sobrou vai para o depósito do seu lado e a partida acaba.',
            ]},
          ],
        },
        {
          id: 'kalah',
          title: 'Kalah',
          blocks: [
            {kind: 'list', items: [
              'Você semeia no seu próprio depósito, mas pula o do outro jogador.',
              'Última semente no seu depósito: você joga de novo.',
              'Última semente numa cova vazia sua, com sementes na cova da frente: as duas vão para o seu depósito.',
              'Quando uma das fileiras fica vazia, cada semente que sobrou vai para o depósito do seu lado e a partida acaba.',
            ]},
          ],
        },
        {
          id: 'oware',
          title: 'Oware',
          blocks: [
            {kind: 'list', items: [
              'A semeadura pula os dois depósitos: eles só guardam o que você captura. Uma cova com 12 sementes ou mais pula a si mesma ao dar a volta.',
              'Se a sua última semente cair na outra fileira e deixar 2 ou 3, você leva essas sementes. As covas logo antes na fileira do adversário também, enquanto cada uma tiver 2 ou 3.',
              'Uma captura que levaria todas as sementes da fileira do adversário não leva nada (as sementes ficam onde foram semeadas).',
              'Se a fileira do adversário estiver vazia, você precisa semear uma cova que chegue até ela. Se nenhuma chegar, a partida acaba e você fica com as sementes da sua fileira.',
              'Mais da metade de todas as sementes ganha na hora. Sem capturas em 60 jogadas, cada lado fica com a sua fileira e a partida acaba.',
              'No Oware não há turnos extras.',
            ]},
          ],
        },
        {
          id: 'mangala',
          title: 'Mangala',
          blocks: [
            {kind: 'text', text: 'Mangala é o jogo turco. Você semeia no seu depósito e pula o do adversário, como no Kalah, mas a primeira semente sempre volta para a cova que você escolheu (uma cova com uma só semente passa ela para a cova seguinte).'},
            {kind: 'list', items: [
              'Terminou no seu depósito: você joga de novo.',
              'Terminou na fileira do adversário deixando um número par naquela cova (2, 4, 6…): essa cova vai para o seu depósito.',
              'Terminou numa cova vazia sua, com sementes na cova da frente: as duas vão para o seu depósito.',
              'Quando uma fileira fica vazia, quem ficou sem sementes leva todas as que sobram na outra fileira, e a partida acaba. Uma fileira cheia é um risco no fim.',
            ]},
          ],
        },
        {
          id: 'winning',
          title: 'Vencer',
          blocks: [
            {kind: 'list', items: [
              'Quando a partida acaba, ganha quem tiver mais sementes no depósito, e o tabuleiro diz por quantas. Depósitos iguais são empate.',
              'Ficar sem tempo duas vezes seguidas, sair por mais de 15 segundos ou desistir perde a partida.',
            ]},
            {kind: 'text', text: 'Em **Jogar de novo**, quem perdeu começa.'},
          ],
        },
        {
          id: 'clock',
          title: 'O relógio da vez',
          blocks: [
            {kind: 'text', text: 'Cada vez tem um relógio, de 30 segundos por padrão. Se ele acabar, uma cova é semeada por você: uma que faça você jogar de novo, se houver, senão a que mais soma ao seu depósito. É um aviso: uma segunda vez seguida e você perde a partida. Semear você mesmo zera o aviso.'},
            {kind: 'text', text: 'Uma sala pode desligar o relógio, mas salas globais sempre jogam com um: com **Sem relógio**, usam 30 segundos.'},
          ],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [
            {kind: 'text', text: 'Só o anfitrião muda isso, antes de uma partida começar ou depois que ela acaba.'},
            {kind: 'facts', items: [
              {label: 'Regras', value: '**Revezamento** (o padrão), **Kalah**, **Oware** ou **Mangala**.'},
              {label: 'Sementes por cova', value: '3, 4 (o padrão), 5 ou 6 no começo.'},
              {label: 'Sementes no início', value: '**Iguais** (o padrão): todas as covas começam com o mesmo número. **Aleatórias**: as mesmas sementes espalhadas de forma desigual, pelo menos uma por cova, e as duas fileiras recebem a mesma distribuição, então ninguém começa na frente.'},
              {label: 'Rastro da semeadura', value: '**Mostrar** (o padrão) ou **Ocultar**. Oculto, segurar uma cova não mostra nada: você conta sozinho.'},
              {label: 'Relógio da vez', value: 'Sem relógio, 15, 30 (o padrão) ou 60 segundos.'},
              {label: 'NotSoBot', value: 'Só em **Jogar sozinho**, no lugar do relógio: **Fácil**, **Normal** (o padrão) ou **Difícil**.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jogar contra o NotSoBot',
          blocks: [
            {kind: 'text', text: '**Jogar sozinho** na lista de salas, com Mancala escolhido, começa na hora uma partida contra o NotSoBot, com qualquer uma das quatro regras. Ela roda no seu navegador: sem sala, sem relógio da vez, e funciona mesmo com conexão lenta.'},
            {kind: 'list', items: [
              '**Fácil** olha uma ou duas jogadas à frente e às vezes joga ao acaso. **Normal** planeja algumas jogadas à frente. **Difícil** planeja muito mais, turnos extras incluídos.',
              'Partidas contra o NotSoBot não somam aos seus pontos de jogo, ao seu histórico nem às suas estatísticas de Mancala. Suas vitórias contra cada nível, em cada regra, ficam salvas na sua conta quando você está conectado.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas, assistir e pontos',
          blocks: [
            {kind: 'text', text: 'As salas funcionam como as do Flag Guesser: deste servidor ou globais, com senha ou só para assistir, o anfitrião e o criador, remover pessoas e convites. Veja [as salas do Flag Guesser](guide:flag-guesser#rooms) para os detalhes.'},
            {kind: 'list', items: [
              'Uma sala tem dois lugares. Os outros assistem à partida ao vivo.',
              'Quando a partida acaba, uma vitória soma **12** aos seus [pontos de jogo](guide:game-points), um empate **6** e uma derrota **3**. Uma partida que acaba em menos de 8 jogadas não soma, mas conta no seu histórico. O mesmo vale para uma partida contra um convidado (alguém jogando sem entrar na conta): nenhum dos dois ganha pontos, e a partida continua contando no histórico de quem entrou.',
              'Se o criador da sala ou um moderador remover um jogador no meio da partida, o outro jogador ganha e ninguém ganha pontos por ela. Você não pode remover o seu adversário: desista ou feche a sala.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'As setas passam pelas suas covas, **Home** e **End** pulam para a primeira e a última que você pode semear, e **Enter** ou **Espaço** semeia.'},
              {label: 'Controle', value: 'O direcional ou o analógico esquerdo passam pelas suas covas e **A** semeia. **Start** é **Desistir**, que pergunta antes.'},
            ]},
          ],
        },
      ],
    },
    'spill': {
      title: 'Spill',
      summary: 'De dois a quatro jogadores escolhem cores para inundar o tabuleiro a partir dos cantos. Quem tiver mais casas vence.',
      quick: [
        'Cada um começa num canto. Na sua vez, escolha uma cor: sua área inteira fica com ela e pega cada casa dessa cor que encosta nela.',
        'Ninguém pode escolher uma cor que um jogador tem no momento, a sua incluída. Segurar a cor que outro precisa bloqueia essa pessoa.',
        'Cada cor tem sua marca (círculo, triângulo, quadrado, losango, estrela, cruz), então o tabuleiro também se lê pelas formas.',
        'A partida acaba quando ninguém consegue alcançar quem está na frente. Quem tiver mais casas vence.',
        'De dois a quatro lugares. O anfitrião pode preencher os livres com NotSoBots, ou jogue sozinho contra um a três.',
        'Com dois jogadores, uma vitória soma 12 aos seus [pontos de jogo](guide:game-points), um empate 6 e uma derrota 3. Com três ou quatro, de 12 para o primeiro a 3 para o último.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [
            {kind: 'text', text: 'Spill é jogado em salas na Atividade do Discord do NotSoBot e no notsogames.com, como o [Flag Guesser](guide:flag-guesser).'},
            {kind: 'steps', items: [
              'Use `/games play` em um canal, ou toque em **Mess Around** no NotSoBot no lançador de apps do Discord e escolha **Jogos**.',
              'Na aba Jogos, escolha **Spill**.',
              'Toque em **Jogar** em uma sala com jogadores esperando, use **Jogo rápido**, crie a sua com **Nova sala**, ou toque em **Jogar sozinho** para jogar contra o NotSoBot.',
              'Quando houver de dois a quatro lugares ocupados, o anfitrião toca em **Começar jogo**: pessoas, ou pessoas e [NotSoBots](guide:spill#bots). Todos que estão na sala ganham um lugar; quem chegar depois assiste.',
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Escolher cores',
          blocks: [
            {kind: 'text', text: 'Cada lugar começa numa casa de um canto do tabuleiro (no tabuleiro em losango, nas quatro pontas). Na sua vez, toque numa das seis cores embaixo do tabuleiro. Sua área inteira muda para ela, e cada casa dessa cor que encosta na sua área passa a ser sua.'},
            {kind: 'text', text: 'Cada botão de cor diz quantas casas tomaria. Passe o ponteiro por um (ou segure-o) e essas casas sobem no tabuleiro antes de você escolher.'},
            {kind: 'tip', text: 'Sua área tem o contorno na cor do seu lugar, com o número do seu lugar no seu canto de início. O número também fica no seu nome lá em cima, já que a cor da sua área muda a cada vez.'},
          ],
        },
        {
          id: 'colours',
          title: 'Cores ocupadas',
          blocks: [
            {kind: 'list', items: [
              'Você não pode escolher a sua própria cor nem nenhuma que outro jogador tenha no momento. As cores ocupadas mostram quem está com elas.',
              'Esse é o bloqueio: se o jogador ao lado precisa de uma cor, segurá-la tira essa cor dele.',
              'Cada cor tem uma marca, então dá para jogar pelas formas: um círculo, um triângulo, um quadrado, um losango, uma estrela e uma cruz.',
            ]},
          ],
        },
        {
          id: 'winning',
          title: 'Vencer',
          blocks: [
            {kind: 'list', items: [
              'A partida acaba quando quem está na frente tem mais casas do que qualquer outro ainda poderia alcançar, ou quando não sobra nada para tomar. Quem tiver mais casas vence; os outros são classificados pelas casas.',
              'Ficar sem tempo duas vezes seguidas, sair por mais de 15 segundos ou desistir deixa você fora. Com dois jogadores, você perde a partida. Com três ou quatro, um NotSoBot no **Fácil** assume seu lugar e continua jogando sua área para os outros ([lugares de NotSoBot](guide:spill#bots)). Você continua contando como fora: o primeiro a sair fica em último.',
              'Vence o último jogador que continua na partida.',
            ]},
            {kind: 'text', text: 'Em **Jogar de novo**, quem ficou em último joga primeiro.'},
          ],
        },
        {
          id: 'clock',
          title: 'O relógio da vez',
          blocks: [
            {kind: 'text', text: 'Cada vez tem um relógio, 30 segundos por padrão. Quando acaba, a cor que toma mais casas é escolhida por você. É um aviso: uma segunda vez seguida e você fica fora. Escolher uma cor você mesmo zera isso.'},
            {kind: 'text', text: 'Uma sala pode desligar o relógio, mas salas globais sempre jogam com um: com **Sem relógio**, usam 30 segundos. Um jogador cuja área ficou cercada, sem nada que ainda possa tomar, é pulado.'},
          ],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [
            {kind: 'text', text: 'Só o anfitrião muda isso, antes de uma partida começar ou depois que ela acaba.'},
            {kind: 'facts', items: [
              {label: 'Tabuleiro', value: '**6×6**, **8×8** (o padrão) ou **10×10**.'},
              {label: 'Formato', value: '**Quadrado** (o padrão), **Losango** (sem os cantos) ou **Buracos** (buracos no tabuleiro, iguais de cada canto).'},
              {label: 'Relógio da vez', value: 'Sem relógio, 15, 30 (o padrão) ou 60 segundos.'},
              {label: 'NotSoBots', value: 'Em **Jogar sozinho**, no lugar do relógio: de um a três, no **Fácil**, **Normal** (o padrão) ou **Difícil**. Numa sala, o anfitrião os adiciona na sala de espera ([lugares de NotSoBot](guide:spill#bots)).'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jogar contra o NotSoBot',
          blocks: [
            {kind: 'text', text: '**Jogar sozinho** na lista de salas, com o Spill escolhido, começa na hora uma partida contra um a três NotSoBots. Ela roda no seu navegador: sem sala e sem relógio.'},
            {kind: 'list', items: [
              '**Fácil** vai no que parece grande e muitas vezes não escolhe a melhor cor. **Normal** sempre pega a cor que leva mais. **Difícil** olha algumas jogadas à frente e segura as cores que você quer.',
              'Partidas contra o NotSoBot não somam aos seus pontos de jogo, ao seu histórico nem às suas estatísticas do Spill. Suas vitórias com cada número de jogadores e nível ficam salvas na sua conta quando você está conectado.',
            ]},
          ],
        },
        {
          id: 'bots',
          title: 'Lugares de NotSoBot nas salas',
          blocks: [
            {kind: 'text', text: 'Os lugares livres de uma sala podem ser preenchidos com NotSoBots, para três amigos jogarem uma partida de quatro lugares, ou para um jogador começar sem esperar. Na sala de espera, o anfitrião escolhe **Fácil** ou **Normal** e toca em **Adicionar NotSoBot**. O botão na linha de um NotSoBot o tira de novo.'},
            {kind: 'list', items: [
              'Os NotSoBots de sala jogam no servidor, na sala, à vista de todos. Cada um joga sua vez em menos de um segundo, não tem relógio e nunca sai.',
              'Quem entra numa sala de espera com todos os lugares ocupados fica no lugar do NotSoBot mais recente. Ninguém entra durante uma partida.',
              'Os NotSoBots nunca pontuam: sem pontos, sem histórico e sem estatísticas. Os jogadores são classificados só entre si, então duas pessoas com dois NotSoBots jogam pelos pontos de uma partida de dois (**12**, **6** ou **3**). Se você jogar sozinho com NotSoBots, a partida não soma pontos e conta como jogo solo no seu histórico.',
              'Os NotSoBots de sala jogam no **Fácil** ou **Normal**. O **Difícil** só existe em **Jogar sozinho**, no seu navegador.',
              'Quando alguém sai no meio da partida (vai embora, fica sem tempo duas vezes, desiste ou é removido) e a partida continua, um NotSoBot no **Fácil** assume o lugar e continua jogando a área dessa pessoa, para a cor dela não ficar ocupada pelo resto da partida. O lugar mostra o NotSoBot jogando por ela. A pessoa continua contando como fora, com a mesma colocação e os mesmos pontos de antes, e o NotSoBot nunca pontua.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas, assistir e pontos',
          blocks: [
            {kind: 'text', text: 'As salas funcionam como as do Flag Guesser: deste servidor ou globais, com senha ou só para assistir, o anfitrião e o criador, remover pessoas e convites. Veja [as salas do Flag Guesser](guide:flag-guesser#rooms) para os detalhes.'},
            {kind: 'list', items: [
              'Uma sala tem até quatro lugares. Os demais assistem à partida ao vivo.',
              'Com dois jogadores, uma vitória soma **12** aos seus [pontos de jogo](guide:game-points), um empate **6** e uma derrota **3**. Com três, **12**, **8** e **3** pela colocação; com quatro, **12**, **9**, **6** e **3**. Empatados numa colocação ficam com a melhor, e uma partida em que todos empatam dá **6** para cada um. Uma partida que acaba com menos de 8 jogadas não soma, mas conta no seu histórico. O mesmo vale para uma partida com um convidado em qualquer lugar (alguém jogando sem entrar na conta): ninguém ganha pontos, e a partida continua contando no histórico de quem entrou.',
              'Se o criador da sala ou um moderador remove um jogador no meio da partida, esse jogador fica fora e ninguém ganha pontos por essa partida. Você não pode remover alguém contra quem está jogando: desista ou feche a sala.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: '**Esquerda** e **Direita** percorrem as cores, **Home** e **End** pulam para a primeira e a última, e **Enter** ou **Espaço** escolhe uma.'},
              {label: 'Controle', value: 'O direcional ou o analógico esquerdo percorrem as cores e **A** escolhe uma. **Start** é **Desistir**, que pergunta antes.'},
            ]},
          ],
        },
      ],
    },
    'durak': {
      title: 'Durak',
      summary: 'De dois a seis jogadores atacam e defendem com cartas. Livre-se das suas; o último com cartas na mão é o bobo.',
      quick: [
        'Um naipe é o trunfo: a carta dele fica atravessada embaixo do monte. Todos têm seis cartas e compram até seis depois de cada rodada.',
        'Quem ataca joga uma carta contra o próximo jogador. Quem defende bate com uma carta maior do mesmo naipe, ou com qualquer trunfo.',
        'Os outros podem jogar mais cartas de um valor que já está na mesa. Quem defende bate todas ou pega todas para a mão.',
        'Levante uma carta para ver o que ela faz: as cartas que ela bate se acendem. Toque em uma delas, ou toque de novo na carta levantada quando só houver uma.',
        'Quando o monte acaba, quem fica sem cartas sai a salvo. O último que ainda tem cartas é o bobo e usa o chapéu.',
        'De dois a seis lugares. O anfitrião pode completar os livres com NotSoBots, ou você joga sozinho contra um a cinco.',
        'Não ser o bobo pontua: 12 [pontos de jogo](guide:game-points) para quem sai primeiro, até 3 para o bobo.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [
            {kind: 'text', text: 'Durak é jogado em salas na Atividade do Discord do NotSoBot e no notsogames.com, como o [Spill](guide:spill).'},
            {kind: 'steps', items: [
              'Use `/games play` em um canal, ou toque em **Mess Around** no NotSoBot no lançador de apps do Discord e escolha **Jogos**.',
              'Na aba Jogos, escolha **Durak**.',
              'Toque em **Jogar** em uma sala com jogadores esperando, use **Jogo rápido**, crie a sua com **Nova sala**, ou toque em **Jogar sozinho** para jogar contra NotSoBots.',
              'Quando houver de dois a seis lugares ocupados, o anfitrião toca em **Começar jogo**: pessoas, ou pessoas e [NotSoBots](guide:durak#bots). Todos que estão na sala ganham um lugar; quem chegar depois assiste.',
            ]},
            {kind: 'text', text: 'O baralho tem 36 cartas, do seis ao ás. Cada um recebe seis, e a próxima fica virada para cima, atravessada embaixo do monte: o naipe dela é o **trunfo** a partida toda. É a última carta comprada. Quem tem o trunfo mais baixo ataca primeiro.'},
          ],
        },
        {
          id: 'playing',
          title: 'Atacar e defender',
          blocks: [
            {kind: 'text', text: 'Cada rodada tem alguém que ataca e alguém que defende, o próximo na mesa. Quem ataca joga qualquer carta virada para cima. Quem defende tem que bater ou pegar.'},
            {kind: 'list', items: [
              'Seus adversários ficam em cima, cada um com quantas cartas tem e o seu papel na rodada em palavras: **Ataca**, **Defende**, **Joga mais**, **Pegando** ou **A salvo**. Quem a mesa está esperando fica aceso, com o relógio embaixo.',
              'A rodada fica no meio da mesa: cada carta de ataque com a carta que a bateu por cima, até seis pares.',
              'Sua mão é a fileira de cartas embaixo. Só as cartas que você pode jogar agora ficam em pé; as outras escurecem e ficam mais baixas.',
            ]},
          ],
        },
        {
          id: 'beating',
          title: 'Bater uma carta',
          blocks: [
            {kind: 'list', items: [
              'Os valores vão do 6, o mais baixo, passando por 7, 8, 9, 10, valete, dama e rei, até o ás, o mais alto. Os trunfos batem todo o resto.',
              'Uma carta bate uma menor do mesmo naipe: um nove de copas bate um sete de copas.',
              'Um trunfo bate qualquer carta que não seja trunfo. Um trunfo só bate um trunfo menor.',
              'Os trunfos da sua mão têm uma etiqueta âmbar no naipe do canto.',
            ]},
            {kind: 'steps', items: [
              'Toque em uma carta da sua mão para levantá-la. Cada carta de ataque que ela bate fica contornada na sua cor.',
              'Toque na carta de ataque que você quer bater. Se a sua carta só bate uma, tocar de novo na carta levantada joga ali.',
              'Você também pode arrastar uma carta até a carta de ataque.',
            ]},
            {kind: 'tip', text: 'Com teclado: Tab até a sua mão, as setas andam por ela, Enter levanta uma carta e outro Enter a joga. Se ela bate mais de uma, o segundo Enter vai para as cartas marcadas. **T** é **Pegar** e **D** é **Pronto**.'},
            {kind: 'text', text: 'Se você não pode ou não quer bater tudo, toque em **Pegar**. Todas as cartas da mesa vão para a sua mão depois que os outros tiverem a chance de jogar mais, e você perde a sua vez de atacar.'},
          ],
        },
        {
          id: 'throwing',
          title: 'Jogar mais cartas',
          blocks: [
            {kind: 'text', text: 'Enquanto a rodada está aberta, os outros podem jogar mais cartas, desde que o valor de cada uma já esteja na mesa (uma carta de ataque ou uma que bateu outra). Quem defende tem que bater essas também.'},
            {kind: 'list', items: [
              'Uma rodada tem no máximo seis cartas de ataque, e nunca mais do que quem defende tinha quando ela começou. A primeira rodada da partida tem no máximo cinco.',
              'Quando todas estão batidas, abre uma janela de uns 10 segundos e uma linha fina vai esvaziando embaixo dos botões. Jogue mais ou toque em **Pronto** se não tiver nada para juntar; o seu lugar passa a dizer **Passou**. Se nenhuma carta da sua mão serve, Pronto é tocado por você logo depois: desligue **Passar quando não posso jogar mais cartas** nos ajustes da Atividade para tocar você mesmo. Cada carta jogada recomeça a janela. Quando todos estão prontos ou a linha acaba, a rodada foi rebatida: as cartas saem do jogo e quem defendeu ataca em seguida.',
              'Quando quem defende pega, a mesma janela deixa todos jogarem mais cartas desses valores antes de irem para a mão dele. O jogador depois de quem defendeu ataca em seguida.',
              'Com **Quem joga mais** em **Só vizinhos**, só quem ataca e o jogador depois de quem defende podem jogar mais.',
            ]},
            {kind: 'text', text: 'Depois de cada rodada todos compram do monte até ter seis: primeiro quem atacou, depois os outros que jogaram mais, e quem defendeu por último.'},
          ],
        },
        {
          id: 'transfer',
          title: 'Desviar o ataque',
          blocks: [
            {kind: 'text', text: 'Com **Desviar o ataque** ligado, quem defende e ainda não bateu nada pode juntar uma carta do mesmo valor das cartas de ataque. O ataque é desviado para o próximo jogador, que agora defende contra todas. Ele também pode desviar de novo do mesmo jeito.'},
            {kind: 'list', items: [
              'Levante uma carta desse valor e toque em **Desviar o ataque**, ou toque no espaço tracejado depois do último par.',
              'Só dá para desviar se o próximo jogador tiver pelo menos tantas cartas quanto o ataque vai ter.',
            ]},
          ],
        },
        {
          id: 'ending',
          title: 'Sair e o bobo',
          blocks: [
            {kind: 'list', items: [
              'Quando o monte acaba, quem fica sem cartas sai **a salvo**. Sai-se em ordem: o primeiro a sair fica com **Saiu primeiro**, depois o segundo, o terceiro e assim por diante, e as colocações finais mostram todos em ordem.',
              'A partida acaba quando no máximo um jogador ainda tem cartas. Esse jogador é o **bobo**: as últimas cartas dele ficam viradas para cima e o chapéu de papel cai no lugar dele.',
              'Se os últimos jogadores ficarem sem cartas na mesma jogada, ninguém é o bobo: é empate.',
              'O bobo continua com o chapéu na próxima partida. Em **Jogar de novo** o bobo defende primeiro: o jogador antes dele ataca.',
            ]},
          ],
        },
        {
          id: 'clock',
          title: 'O relógio da vez',
          blocks: [
            {kind: 'text', text: 'A saída de quem ataca e a resposta de quem defende têm cada uma um relógio, 30 segundos por padrão. Se o de quem ataca acabar, a carta mais baixa dele que não seja trunfo é jogada; se o de quem defende acabar, ele pega. Uma segunda vez seguida tira você da partida. As janelas para jogar mais têm a sua própria linha curta e nunca tiram ninguém.'},
            {kind: 'text', text: 'Uma sala pode desligar o relógio, mas as salas globais sempre jogam com um: com **Sem relógio**, usam 30 segundos.'},
          ],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [
            {kind: 'text', text: 'Só o anfitrião muda isso, antes de uma partida começar ou depois que ela termina.'},
            {kind: 'facts', items: [
              {label: 'Desviar o ataque', value: '**Não** (o padrão) ou **Sim** ([desviar o ataque](guide:durak#transfer)).'},
              {label: 'Quem joga mais', value: '**Todos** (o padrão) ou **Só vizinhos**: quem ataca e o jogador depois de quem defende.'},
              {label: 'Relógio da vez', value: '**Sem relógio**, 15, 30 (o padrão) ou 60 segundos.'},
              {label: 'NotSoBots', value: 'Em **Jogar sozinho**, no lugar do relógio da vez: de um a cinco, no **Fácil**, **Normal** (o padrão) ou **Difícil**. Numa sala, o anfitrião adiciona no lobby ([lugares de NotSoBot](guide:durak#bots)).'},
            ]},
            {kind: 'tip', text: 'Prefere cada naipe com a sua própria cor? Ligue **Naipes de quatro cores** nas configurações da Atividade: os ouros ficam azuis e os paus verdes. Cada naipe mantém a forma de qualquer jeito.'},
          ],
        },
        {
          id: 'solo',
          title: 'Jogar contra o NotSoBot',
          blocks: [
            {kind: 'text', text: '**Jogar sozinho** na lista de salas, com Durak escolhido, começa na hora uma partida contra um a cinco NotSoBots. Roda no seu navegador: sem sala e sem relógio da vez.'},
            {kind: 'list', items: [
              '**Fácil** joga cartas baixas e às vezes pega sem precisar. **Normal** bate com a carta mais barata, guarda os trunfos e joga cartas baixas. **Difícil** também conta as cartas que já saíram e pensa à frente quando o monte acaba.',
              'Quando você sai a salvo, os NotSoBots continuam até um deles ser o bobo. Se você desistir, um NotSoBot joga a sua mão até o final, com o nome **NotSoBot (sua mão)**. **Pular para o final** joga o resto de uma vez.',
              'Uma partida que você deixa no meio fica guardada neste dispositivo. Abra **Jogar sozinho** com as mesmas configurações e toque em **Continuar sua partida** para retomar, ou **Nova partida** para distribuir de novo.',
              'Partidas contra o NotSoBot não somam aos seus pontos de jogo, ao seu histórico nem às suas estatísticas de Durak. Toda partida em que você não é o bobo nem desistiu conta como vitória, salva por tamanho de mesa e nível na sua conta quando você está conectado.',
            ]},
          ],
        },
        {
          id: 'bots',
          title: 'Lugares de NotSoBot nas salas',
          blocks: [
            {kind: 'text', text: 'Os lugares livres de uma sala podem ser completados com NotSoBots. No lobby, o anfitrião escolhe **Fácil** ou **Normal** e toca em **Adicionar NotSoBot**; o botão na fileira de um NotSoBot o tira de novo.'},
            {kind: 'list', items: [
              'Os NotSoBots da sala jogam no servidor. Agem em menos de um segundo, jogam mais nas janelas como qualquer um, não têm relógio e nunca saem.',
              'Quem entra num lobby com todos os lugares ocupados fica com o lugar do NotSoBot mais novo. Ninguém entra durante uma partida.',
              'NotSoBots nunca pontuam. Os jogadores só são classificados entre si; sozinho com NotSoBots, a partida não soma pontos e conta como jogo solo no seu histórico.',
              'Quando alguém sai no meio da partida e ela continua, um NotSoBot **Fácil** continua com a mão dele, com o nome dele: **NotSoBot (mão de mochi)**. Essa pessoa continua contando como fora.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas, assistir e pontos',
          blocks: [
            {kind: 'text', text: 'As salas funcionam igual às do Flag Guesser: deste servidor ou globais, com senha ou só para assistir, o anfitrião e o criador, remover pessoas e convites. Veja [as salas do Flag Guesser](guide:flag-guesser#rooms) para os detalhes.'},
            {kind: 'list', items: [
              'Uma sala tem até seis lugares. Os outros assistem à partida ao vivo, sem ver a mão de ninguém.',
              'Com dois jogadores, não ser o bobo soma **12** aos seus [pontos de jogo](guide:game-points) e o bobo ganha **3**; um empate dá **6** para cada um. Com três ou mais, as colocações vão de **12** para quem sai primeiro até **3** para o bobo. Uma partida que termina em menos de 8 jogadas não soma, mas conta no seu histórico.',
              'Seu histórico de Durak conta as suas colocações, as vezes em que foi o bobo, saiu primeiro, rebateu uma rodada defendendo e desviou o ataque, e a sua maior sequência de partidas sem o chapéu.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: '**Tab** chega à sua mão e as setas andam por ela. **Enter** ou **Espaço** levanta uma carta e outro toque a joga; se ela bate mais de uma, esse toque vai para as cartas marcadas. **Esc** devolve a carta levantada. **T** é **Pegar** e **D** é **Pronto**.'},
              {label: 'Controle', value: '**Start** é **Desistir**, que pergunta antes. Por enquanto não há mais nada no controle.'},
            ]},
          ],
        },
      ],
    },
    'crazy-eights': {
      title: 'Oito maluco',
      summary: 'De dois a seis jogadores, ou duas equipes, disputam quem fica sem cartas primeiro. Combine a cor ou a carta de cima; um curinga troca a cor.',
      quick: [
        'Combine a carta de cima do descarte pela cor, ou pelo número ou pela ação. As cartas que servem ficam levantadas na sua mão.',
        'Um **curinga** serve em qualquer carta: jogue e escolha a cor que o próximo terá que seguir. O **curinga +4** faz o mesmo, e o próximo compra quatro.',
        'Nada serve? Compre. Por padrão você compra até uma servir, e então joga ou passa.',
        '**Pulo** faz o próximo perder a vez, **Giro** muda o sentido do jogo e **Compre dois** faz o próximo comprar duas. Acumulando, ele pode passar as cartas adiante com um +2 ou um +4 dele.',
        'Ao ficar com uma carta, ative **Última carta**. Se esquecer, qualquer um pode apertar **Peguei!** em três segundos: você compra duas.',
        'Vence o primeiro a ficar sem cartas. De dois a seis lugares, e equipes com quatro ou seis. O anfitrião pode completar os livres com NotSoBots, ou você joga sozinho contra um a cinco.',
        'As colocações valem [pontos de jogo](guide:game-points): 12 pelo primeiro, até 3 pelo último.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [
            {kind: 'text', text: 'Oito maluco é jogado em salas na Atividade do Discord do NotSoBot e no notsogames.com, como o [Durak](guide:durak).'},
            {kind: 'steps', items: [
              'Use `/games play` num canal, ou toque em **Mess Around** no NotSoBot no lançador de apps do Discord e escolha **Jogos**.',
              'Na aba Jogos, escolha **Oito maluco**.',
              'Toque em **Jogar** numa sala com jogadores esperando, use **Jogo rápido**, crie a sua com **Nova sala**, ou toque em **Jogar sozinho** para jogar contra NotSoBots.',
              'Com dois a seis lugares ocupados, o anfitrião toca em **Começar jogo**: pessoas, ou pessoas e [NotSoBots](guide:crazy-eights#bots). Todos na sala ganham um lugar; quem chegar depois assiste.',
            ]},
            {kind: 'text', text: 'Joga-se com um baralho próprio de 104 cartas em quatro cores, cada uma com a sua forma para você nunca precisar distinguir as cores: o **vermelho** tem um círculo, o **amarelo** um triângulo, o **azul** um losango e o **verde** um quadrado.'},
            {kind: 'facts', items: [
              {label: 'Números', value: 'De 1 a 9 em cada cor, dois de cada.'},
              {label: 'Ações', value: '**Pulo**, **Giro** e **Compre dois** (marcado +2) em cada cor, dois de cada.'},
              {label: 'Curingas', value: 'Quatro **curingas** e quatro **curingas +4**, sem cor própria.'},
            ]},
            {kind: 'text', text: 'Cada um recebe sete cartas. A carta colorida seguinte é virada para começar o descarte (um curinga virado volta para baixo do monte) e o resto é o monte. Uma carta de ação virada no começo não faz nada: a cor dela é a que se segue.'},
          ],
        },
        {
          id: 'playing',
          title: 'Sua vez',
          blocks: [
            {kind: 'text', text: 'Na sua vez, jogue uma carta que combine com a de cima do descarte: da mesma cor, ou com o mesmo número ou a mesma ação. Um 7 vermelho serve em qualquer carta vermelha ou qualquer 7; um Pulo azul, em qualquer carta azul ou qualquer Pulo.'},
            {kind: 'list', items: [
              'Seus adversários ficam no alto com quantas cartas têm. Quem a mesa está esperando fica aceso, com o relógio embaixo.',
              'No meio da mesa ficam o monte à esquerda e as últimas cartas do descarte em leque, a de cima inteira. Ao lado, um buraco redondo mostra a cor a seguir: a forma dela sobre a cor, com o nome.',
              'Um anel em volta do descarte mostra para onde o jogo vai. Quando o sentido muda, as setas apontam para o outro lado.',
              'Sua mão é a fileira de cartas embaixo, em ordem de cor. Só as cartas que servem ficam levantadas; as outras escurecem e ficam mais baixas.',
            ]},
            {kind: 'steps', items: [
              'Toque numa carta para levantá-la.',
              'Toque de novo para jogá-la. Você também pode arrastá-la até o descarte.',
            ]},
            {kind: 'tip', text: 'Com teclado: Tab até a sua mão, as setas andam por ela, Enter levanta uma carta e Enter de novo a joga. **D** compra, **P** passa, **L** é Última carta e **C** pega. Também funciona com controle: o direcional ou o analógico movem, **A** aperta, **B** volta, e cima e baixo passam entre a sua mão e os botões. **Start** é **Desistir**, que pergunta antes.'},
          ],
        },
        {
          id: 'eights',
          title: 'Os curingas',
          blocks: [
            {kind: 'text', text: 'Os curingas não têm cor e servem em qualquer carta a qualquer momento (com cartas pendentes, só um +4 pode [acumular](guide:crazy-eights#actions)).'},
            {kind: 'facts', items: [
              {label: 'Curinga', value: 'Jogue e escolha a cor que o próximo terá que seguir.'},
              {label: 'Curinga +4', value: 'Escolha uma cor também, e o próximo compra quatro e perde a vez. Você pode jogá-lo quando quiser, mesmo tendo a cor de cima.'},
            ]},
            {kind: 'text', text: 'Ao jogar um, quatro teclas de cor grandes aparecem sobre a mesa, cada uma com a sua forma e o seu nome: escolha a cor. Aperte de **1** a **4**, ou use as setas e Enter; **Voltar** (ou Escape) devolve a carta à sua mão.'},
            {kind: 'text', text: 'O buraco ao lado do descarte passa a mostrar a cor escolhida, com um anel para ninguém deixar passar, e o seu lugar diz qual cor você escolheu.'},
          ],
        },
        {
          id: 'drawing',
          title: 'Comprar',
          blocks: [
            {kind: 'text', text: 'Se nada serve, ou você prefere guardar suas cartas, aperte **Comprar** ou toque no monte.'},
            {kind: 'list', items: [
              'Com **Comprar** em **Até uma servir** (o padrão), você continua comprando até tirar uma carta que sirva. Com **Comprar uma**, compra uma carta só.',
              'Depois de comprar, só a última carta comprada pode ser jogada: ela fica levantada, marcada como recém-comprada. Jogue, ou aperte **Passar** para ficar com ela e encerrar a vez.',
              'Quando o monte acaba, o descarte (menos a carta de cima) é embaralhado como monte novo. Se não sobrar nada para comprar, sua jogada é **Passar**.',
            ]},
          ],
        },
        {
          id: 'actions',
          title: 'Cartas de ação e acumular',
          blocks: [
            {kind: 'text', text: 'As cartas de ação fazem mais do que combinar. Cada uma tem a sua marca no meio e no canto:'},
            {kind: 'facts', items: [
              {label: 'Pulo', value: 'O próximo perde a vez. Com dois jogadores, você joga de novo.'},
              {label: 'Giro', value: 'O jogo passa a ir para o outro lado da mesa. Com dois jogadores, você joga de novo.'},
              {label: 'Compre dois (+2)', value: 'O próximo compra duas e perde a vez.'},
            ]},
            {kind: 'text', text: 'As cartas pendentes aparecem sobre o descarte como um número, **+2**, **+6** e assim por diante, com qual carta ainda pode acumular.'},
            {kind: 'list', items: [
              'Com **Acumular** ativado (o padrão), quem deve as cartas pode passar o total adiante: um +2 sobre um +2, ou um curinga +4 sobre qualquer um dos dois. O próximo passa a dever tudo, e pode acumular de novo.',
              'Um +2 nunca vai sobre um +4: com um +4 em cima, só outro +4 acumula.',
              'Senão, ou com **Acumular** desligado, a única jogada é **Comprar**, que leva todas as cartas pendentes e encerra a sua vez.',
            ]},
          ],
        },
        {
          id: 'last-card',
          title: 'Última carta e Peguei!',
          blocks: [
            {kind: 'text', text: 'Com **Última carta** ativada (o padrão), você tem que avisar sempre que uma jogada te deixa com uma carta.'},
            {kind: 'list', items: [
              'Quando você tem duas cartas na sua vez, um botão de **Última carta** aparece sobre a sua mão. Ative antes de jogar.',
              'Se esquecer, um botão **Peguei!** aparece no seu lugar para os outros por três segundos. O primeiro a apertar faz você comprar duas.',
              'Foi rápido? Aperte **Última carta!** enquanto o botão está lá e você fica a salvo.',
              'Em equipes, seus parceiros não podem te pegar.',
            ]},
          ],
        },
        {
          id: 'ending',
          title: 'Ficar sem cartas e colocações',
          blocks: [
            {kind: 'list', items: [
              'O primeiro a jogar a última carta vence a mão. A última carta pode ser qualquer uma, até um curinga ou uma carta de ação; o efeito dela não conta mais (um curinga ainda escolhe a cor).',
              'Os outros se classificam pelos pontos que sobram na mão: um número vale o seu valor, um Pulo, um Giro ou um Compre dois 20, e um curinga ou um curinga +4 50. Menos é melhor, e os mesmos pontos dividem a colocação.',
              'Se ninguém pode jogar e não há o que comprar, a mão trava e vence quem tem menos pontos.',
              'No fim, as cartas que sobraram de cada um são viradas com os seus pontos.',
            ]},
          ],
        },
        {
          id: 'race',
          title: 'Corrida até 100',
          blocks: [
            {kind: 'text', text: 'Com **Partida** em **Corrida**, as mãos se repetem. Depois de cada uma, todos menos o vencedor somam ao total os pontos que sobraram, e a mesa mostra a mão por alguns segundos antes da próxima distribuição. O total de cada jogador fica no seu lugar.'},
            {kind: 'text', text: 'Quando o total de alguém chega a **100** (ou **200**), a partida acaba: vence o menor total, e os outros se classificam pelo seu.'},
          ],
        },
        {
          id: 'teams',
          title: 'Em equipes',
          blocks: [
            {kind: 'text', text: 'Com **Equipes** ativado e quatro ou seis jogadores, é dois contra dois ou três contra três. Os parceiros sentam em lugares alternados, então um Pulo ou um +2 sempre caem primeiro na outra equipe.'},
            {kind: 'list', items: [
              'Cada equipe tem uma cor e uma marca: a **Equipe Estrela** (ciano) e a **Equipe Lua** (roxo), nunca uma das formas de cor do baralho. Cada lugar tem a tinta da cor da sua equipe com a marca em cima, os lugares dos seus parceiros dizem **Parceiro** e o seu mostra a sua equipe.',
              'Uma linha embaixo da mesa nomeia as duas equipes: primeiro a sua, depois **vs** e a outra (com três de cada lado no celular: **Você + 2 parceiros vs 3 adversários**).',
              'Sua equipe vence a mão assim que qualquer um de vocês fica sem cartas. As mãos continuam escondidas também dos parceiros.',
              'Numa corrida, os pontos de uma equipe são somados.',
              'A equipe vencedora divide o primeiro lugar e a outra o segundo, então os pontos contam como numa partida de dois.',
            ]},
          ],
        },
        {
          id: 'clock',
          title: 'O relógio da vez',
          blocks: [
            {kind: 'text', text: 'Cada vez tem um relógio, 30 segundos por padrão. Quando acaba, você compra (se deve cartas, todas elas); depois de comprar, passa. Ele nunca joga uma carta por você. Uma segunda vez seguida te tira da partida, e o NotSoBot continua jogando a sua mão.'},
            {kind: 'text', text: 'Uma sala pode desligar o relógio, mas as salas globais sempre jogam com ele: com **Nenhum**, usam 30 segundos.'},
          ],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [
            {kind: 'text', text: 'Só o anfitrião muda isto, antes de uma partida começar ou depois que ela termina.'},
            {kind: 'facts', items: [
              {label: 'Comprar', value: '**Até uma servir** (o padrão) ou **Comprar uma** ([comprar](guide:crazy-eights#drawing)).'},
              {label: 'Acumular', value: '**Sim** (o padrão) ou **Não**: um +2 ou um +4 é sempre comprado ([acumular](guide:crazy-eights#actions)).'},
              {label: 'Última carta', value: '**Sim** (o padrão) ou **Não**: ninguém precisa dizer nada.'},
              {label: 'Equipes', value: '**Não** (o padrão) ou **Sim**, com quatro ou seis jogadores ([em equipes](guide:crazy-eights#teams)).'},
              {label: 'Partida', value: '**Uma mão** (o padrão) ou **Corrida**, até **100** ou **200** pontos ([corrida](guide:crazy-eights#race)).'},
              {label: 'Relógio da vez', value: 'Nenhum, 15, 30 (o padrão) ou 60 segundos.'},
              {label: 'NotSoBots', value: 'Em **Jogar sozinho**, no lugar do relógio da vez: de um a cinco, no **Fácil**, **Normal** (o padrão) ou **Difícil**. Numa sala, o anfitrião adiciona no lobby ([lugares de NotSoBot](guide:crazy-eights#bots)).'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jogar contra o NotSoBot',
          blocks: [
            {kind: 'text', text: '**Jogar sozinho** na lista de salas, com Oito maluco escolhido, começa na hora uma partida contra um a cinco NotSoBots, com qualquer uma das regras da casa. Roda no seu navegador: sem sala e sem relógio da vez.'},
            {kind: 'list', items: [
              '**Fácil** joga qualquer carta que sirva, às vezes compra sem precisar e de vez em quando esquece o Última carta. **Normal** mantém a cor mais longa em jogo, guarda os curingas e mira Pulos, +2 e +4 em quem está mais perto de acabar. **Difícil** também conta as cartas que já saíram, escolhe uma cor em que o próximo teve de comprar e guarda um +2 ou um +4 para acumular.',
              'Com três ou cinco NotSoBots, ative **Equipes** para jogar com os NotSoBots que estão dois e quatro lugares adiante como parceiros.',
              'Os NotSoBots pegam um Última carta esquecido: o Fácil só às vezes e devagar, o Normal e o Difícil sempre e rápido. No Normal e no Difícil eles sempre avisam; no Fácil você pode pegá-los.',
              'Uma partida que você deixa no meio fica guardada neste dispositivo. Abra **Jogar sozinho** com as mesmas configurações e toque em **Continuar sua partida** para retomar, ou **Nova partida** para distribuir de novo. **Desistir** encerra a partida.',
              'Partidas contra o NotSoBot não somam aos seus pontos de jogo, ao seu histórico nem às suas estatísticas de Oito maluco. Toda partida em que você ou sua equipe terminam em primeiro conta como vitória, salva por tamanho de mesa e nível na sua conta quando você está conectado.',
            ]},
          ],
        },
        {
          id: 'bots',
          title: 'Lugares de NotSoBot nas salas',
          blocks: [
            {kind: 'text', text: 'Os lugares livres de uma sala podem ser preenchidos com NotSoBots. No lobby, o anfitrião escolhe **Fácil** ou **Normal** e aperta **Adicionar NotSoBot**; o botão na linha de um NotSoBot o tira de novo.'},
            {kind: 'list', items: [
              'Os NotSoBots das salas jogam no servidor. Jogam em menos de um segundo, não têm relógio, nunca saem e pegam uma Última carta esquecida como qualquer um.',
              'Quem entra num lobby com todos os lugares ocupados fica com o lugar do NotSoBot mais novo. Ninguém entra durante uma partida.',
              'Os NotSoBots nunca pontuam. Só com NotSoBots, ou com só NotSoBots na outra equipe, a partida não soma pontos e conta como partida solo no seu histórico.',
              'Quando alguém sai no meio da partida e ela continua, um NotSoBot **Fácil** continua jogando a mão dele, com o nome: **NotSoBot (mão de mochi)**. Ele continua contando como fora.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas, assistir e pontos',
          blocks: [
            {kind: 'text', text: 'As salas funcionam como as do Flag Guesser: deste servidor ou globais, com senha ou só para assistir, o anfitrião e o criador, remover pessoas e convites. Veja [as salas do Flag Guesser](guide:flag-guesser#rooms) para os detalhes.'},
            {kind: 'list', items: [
              'Uma sala tem até seis lugares. Os outros assistem à partida ao vivo, sem ver a mão de ninguém.',
              'Com dois jogadores ou em equipes, o primeiro lugar soma **12** aos seus [pontos de jogo](guide:game-points) e o segundo **3**. Com três ou mais, as colocações vão de **12** pelo primeiro a **3** pelo último. Uma partida com menos de 8 jogadas não soma, mas conta no seu histórico.',
              'Seu histórico de Oito maluco conta suas colocações, as mãos vencidas, os curingas e curingas +4 jogados, as cartas que seus +2, +4 e pegadas fizeram os outros comprar, suas pegadas de Última carta, suas vitórias em equipe e as vezes em que um parceiro terminou por você.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: '**Tab** chega à sua mão e as setas andam por ela. **Enter** ou **Espaço** levanta uma carta e outro toque a joga; **Esc** a devolve. **D** compra, **P** passa, **L** é Última carta e **C** pega. Para escolher uma cor, aperte de **1** a **4**, ou use as setas e Enter.'},
              {label: 'Controle', value: 'O direcional ou o analógico esquerdo movem, **A** aperta e **B** volta. Cima e baixo passam entre a sua mão e os botões. **Start** é **Desistir**, que pergunta antes.'},
            ]},
          ],
        },
      ],
    },
    'dominoes': {
      title: 'Dominó',
      summary: 'De dois a quatro jogadores, ou dois contra dois, montam uma fila de peças. Encaixe uma ponta aberta, compre ou passe quando nada serve e fique sem peças primeiro.',
      quick: [
        'Encaixe uma ponta aberta da fila: uma peça serve quando uma das metades tem os mesmos pontos daquela ponta. As peças que servem ficam em pé na sua mão.',
        'Toque numa peça para erguê-la e toque de novo para jogá-la. Se ela serve nas duas pontas, toque na ponta acesa que quiser.',
        'Nada serve? **Compre** do monte até algo servir. No **Bloqueio** não se compra: você **Passa**.',
        'No **De cinco em cinco**, uma jogada que deixa as pontas abertas somando 5, 10, 15 ou mais vale esses pontos.',
        'Quem fica sem peças primeiro vence a mão e faz os pontos que sobraram nas outras mãos. Se ninguém pode jogar, vence quem tem menos pontos.',
        'De dois a quatro lugares, e dois contra dois com quatro. O anfitrião pode completar os lugares livres com NotSoBots, ou você pode jogar sozinho contra um a três.',
        'As colocações dão [pontos de jogo](guide:game-points): 12 pelo primeiro lugar, até 3 pelo último.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [
            {kind: 'text', text: 'O dominó é jogado em salas na Atividade do Discord do NotSoBot e no notsogames.com, como o [Oito maluco](guide:crazy-eights).'},
            {kind: 'steps', items: [
              'Use `/games play` num canal, ou toque em **Mess Around** no NotSoBot no lançador de apps do Discord e escolha **Jogos**.',
              'Na aba Jogos, escolha **Dominó**.',
              'Toque em **Jogar** numa sala com jogadores esperando, use **Jogo rápido**, crie a sua com **Nova sala** ou toque em **Jogar sozinho** para jogar contra NotSoBots.',
              'Com dois a quatro lugares ocupados, o anfitrião toca em **Começar jogo**: pessoas, ou pessoas e [NotSoBots](guide:dominoes#bots). Todos na sala ganham um lugar; quem chegar depois assiste.',
            ]},
            {kind: 'text', text: 'Joga-se com um dominó duplo seis: 28 peças, cada uma com duas metades de branco a seis pontos. Com dois jogadores cada um recebe sete peças, com três ou quatro cinco cada (sete cada no **Bloqueio**). O resto fica virado para baixo no monte.'},
          ],
        },
        {
          id: 'playing',
          title: 'Sua vez',
          blocks: [
            {kind: 'text', text: 'A primeira mão começa com o duplo mais alto: quem tem precisa sair com ele (se ninguém tem duplos, sai a peça mais pesada). Depois, a fila tem duas pontas abertas, e na sua vez você põe uma peça em qualquer uma delas.'},
            {kind: 'list', items: [
              'Seus adversários ficam no alto com quantas peças têm. Quem a mesa está esperando fica aceso, com o relógio embaixo.',
              'A fila atravessa o meio da mesa, dobra nas bordas e encolhe conforme cresce para você ver sempre a fila inteira. Os duplos ficam atravessados.',
              'Cada ponta aberta tem um buraco entalhado na mesa mostrando os pontos que pede, em pontos e em número. A última peça jogada ganha um anel na cor de quem jogou.',
              'Sua mão é a fileira de peças embaixo. Só as que servem ficam em pé; as outras escurecem e ficam mais baixas.',
            ]},
            {kind: 'steps', items: [
              'Toque numa peça para erguê-la.',
              'Toque de novo para jogá-la, ou toque na ponta acesa da fila onde ela entra.',
            ]},
            {kind: 'tip', text: 'Com teclado: Tab até a sua mão, as setas andam pelas peças, Enter ou Espaço ergue uma e Enter de novo joga. Esc devolve uma peça erguida, **D** compra e **P** passa. Um controle também funciona: o direcional ou o analógico movem, **A** aperta, **B** volta, e para cima e para baixo vão da sua mão aos botões. **Start** é **Desistir**, que pergunta antes.'},
          ],
        },
        {
          id: 'ends',
          title: 'As duas pontas',
          blocks: [
            {kind: 'text', text: 'Algumas peças servem nas duas pontas. Quando você ergue uma, os dois buracos acendem com uma seta e aparecem os botões **Esquerda** e **Direita** acima da sua mão com os pontos que cada ponta pede. Toque na ponta que quiser ou aperte o botão dela (as setas e o Enter também funcionam).'},
            {kind: 'text', text: 'Se as duas pontas mostram os mesmos pontos, tanto faz qual escolher: tocar na peça de novo joga na esquerda.'},
          ],
        },
        {
          id: 'drawing',
          title: 'Comprar e passar',
          blocks: [
            {kind: 'list', items: [
              'No **Comprar** (o padrão) e no **De cinco em cinco**, se nada serve toque em **Comprar** ou no monte. Você compra uma peça por vez até algo servir; a vez e o relógio continuam com você. As peças que você acabou de comprar ficam marcadas na mão.',
              'No **Bloqueio** não há monte para comprar. Se nada serve, você toca em **Passar**.',
              'Quando o monte acaba, **Passar** é a jogada em todos os jogos.',
              'Quem passou mostra **Passou** no lugar até jogar de novo, assim todos sabem quais pontos faltam a ele.',
            ]},
          ],
        },
        {
          id: 'fives',
          title: 'De cinco em cinco',
          blocks: [
            {kind: 'text', text: 'No **De cinco em cinco**, toda jogada pode pontuar: some os pontos das duas pontas abertas e, se o total for 5, 10, 15 ou qualquer outro múltiplo de 5, os pontos são seus. Um duplo numa ponta conta as duas metades, e a primeira peça sozinha conta inteira.'},
            {kind: 'list', items: [
              'A mesa mostra o total das pontas ao lado do monte, para você ver o que a próxima jogada precisa.',
              'Uma jogada que pontua mostra os pontos subindo da ponta onde entrou, e no lugar de quem jogou.',
              'No fim de cada mão, o vencedor também faz os pontos que sobraram nas outras mãos, arredondados para o 5 mais próximo.',
              'O De cinco em cinco é sempre uma corrida, até **100** ou **150**. Uma jogada que chega à meta termina a partida na hora.',
            ]},
          ],
        },
        {
          id: 'ending',
          title: 'Ficar sem peças e as colocações',
          blocks: [
            {kind: 'list', items: [
              'O primeiro a jogar a última peça vence a mão.',
              'Se ninguém pode jogar e não sobra nada para comprar, a mão tranca: vence quem tem menos pontos. Se os menos pontos ficam empatados, a mão empata e ninguém pontua.',
              'O vencedor faz os pontos que sobraram em todas as outras mãos (os de um parceiro não contam).',
              'Em **Uma mão**, os outros ficam pelos pontos que sobraram na mão: menos é melhor, e os mesmos pontos dividem a colocação.',
              'No fim, todas as mãos aparecem viradas para cima com seus pontos.',
            ]},
          ],
        },
        {
          id: 'race',
          title: 'Corridas',
          blocks: [
            {kind: 'text', text: 'Com **Partida** em **Até 100** ou **Até 150**, as mãos se repetem. Depois de cada uma, a mesa mostra todas as mãos viradas para cima, os pontos que sobraram, o que o vencedor fez e o total de cada um por alguns segundos, e distribui de novo. A pontuação de cada jogador fica no lugar dele.'},
            {kind: 'text', text: 'Quem vence uma mão sai na próxima com qualquer peça. Depois de uma mão empatada, sai o próximo jogador. O primeiro a chegar à meta vence a partida, e os outros ficam pelos totais.'},
          ],
        },
        {
          id: 'teams',
          title: 'Em equipes',
          blocks: [
            {kind: 'text', text: 'Com **Equipes** ligado e quatro jogadores, é dois contra dois. Os parceiros sentam frente a frente, assim a vez alterna entre as equipes.'},
            {kind: 'list', items: [
              'Cada equipe tem uma cor e uma marca: a **Equipe Círculo** e a **Equipe Triângulo**. A marca fica em cada lugar e em cada total, para você distinguir sem a cor. As peças nunca ganham a cor de uma equipe.',
              'Sua equipe vence a mão quando qualquer um dos dois fica sem peças. Numa mão trancada, vence a equipe com menos pontos somados.',
              'A pontuação é por equipe, e só contam os pontos da outra equipe.',
              'A equipe vencedora divide o primeiro lugar e a outra fica em segundo, assim os pontos contam como numa partida de dois.',
            ]},
          ],
        },
        {
          id: 'pips',
          title: 'O contador de pontos',
          blocks: [
            {kind: 'text', text: 'Com **Contador de pontos** ligado (o padrão), uma faixa de sete faces pequenas, de branco a seis, fica ao lado do monte. Embaixo de cada uma está quantas metades com aquele número você ainda não viu: nem na fila nem na sua mão.'},
            {kind: 'text', text: 'Uma face que chega a 0 escurece: ninguém pode ter mais aquele número, então ninguém encaixa numa ponta que o mostra. Use para trancar uma ponta, ou para guardar uma para você.'},
          ],
        },
        {
          id: 'clock',
          title: 'O relógio da vez',
          blocks: [
            {kind: 'text', text: 'Cada vez tem um relógio, de 30 segundos por padrão. Se ele acaba sem nada que sirva, compra por você até algo servir ou o monte acabar, e depois joga ou passa. Se algo serve, joga sua peça mais pesada. Uma segunda vez seguida tira você da partida, e o NotSoBot continua jogando sua mão.'},
            {kind: 'text', text: 'Uma sala pode desligar o relógio, mas as salas globais sempre jogam com ele: com **Nenhum**, usam 30 segundos.'},
          ],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [
            {kind: 'text', text: 'Só o anfitrião muda estas, antes de uma partida começar ou depois que ela termina.'},
            {kind: 'facts', items: [
              {label: 'Jogo', value: '**Comprar** (o padrão), **Bloqueio** ou **De cinco em cinco** ([comprar](guide:dominoes#drawing), [de cinco em cinco](guide:dominoes#fives)).'},
              {label: 'Partida', value: '**Uma mão** (o padrão) ou uma corrida **Até 100** ou **Até 150** ([corridas](guide:dominoes#race)). O De cinco em cinco sempre é corrida.'},
              {label: 'Equipes', value: '**Não** (o padrão) ou **Sim**, com quatro jogadores ([em equipes](guide:dominoes#teams)).'},
              {label: 'Contador de pontos', value: '**Sim** (o padrão) ou **Não** ([o contador de pontos](guide:dominoes#pips)).'},
              {label: 'Relógio da vez', value: 'Nenhum, 15, 30 (o padrão) ou 60 segundos.'},
              {label: 'NotSoBots', value: 'Em **Jogar sozinho**, no lugar do relógio da vez: de um a três, no **Fácil**, **Normal** (o padrão) ou **Difícil**. Numa sala, o anfitrião adiciona no lobby ([lugares do NotSoBot](guide:dominoes#bots)).'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jogar contra o NotSoBot',
          blocks: [
            {kind: 'text', text: '**Jogar sozinho** na lista de salas, com Dominó escolhido, começa na hora uma partida contra um a três NotSoBots, em qualquer jogo e duração. Roda no seu navegador: sem sala e sem relógio da vez.'},
            {kind: 'list', items: [
              '**Fácil** joga qualquer peça que sirva. **Normal** busca primeiro pontuar de cinco em cinco, depois fica com as pontas que mais tem e joga primeiro as peças mais pesadas. **Difícil** também conta as peças que já saíram, lembra quem passou ou comprou em quais pontos, deixa pontas que o próximo não consegue seguir e mantém abertas as do parceiro.',
              'Com três NotSoBots, ative **Equipes** para jogar com o NotSoBot à sua frente como parceiro.',
              'Uma corrida joga mão após mão como numa sala, com todas as mãos viradas para cima por alguns segundos entre elas.',
              'Uma partida que você deixa no meio fica guardada neste dispositivo. Abra **Jogar sozinho** com as mesmas configurações e toque em **Continuar sua partida** para retomar, ou **Nova partida** para distribuir de novo. **Desistir** encerra a partida.',
              'Partidas contra o NotSoBot não somam aos seus pontos de jogo, ao seu histórico nem às suas estatísticas de Dominó. Toda partida em que você ou sua equipe terminam em primeiro conta como vitória, salva por tamanho de mesa e nível na sua conta quando você está conectado.',
            ]},
          ],
        },
        {
          id: 'bots',
          title: 'Lugares do NotSoBot nas salas',
          blocks: [
            {kind: 'text', text: 'Os lugares livres de uma sala podem ser preenchidos com NotSoBots. No lobby, o anfitrião escolhe **Fácil** ou **Normal** e toca em **Adicionar NotSoBot**; o botão na linha de um NotSoBot o tira de novo.'},
            {kind: 'list', items: [
              '**Fácil** joga qualquer peça que sirva. **Normal** busca primeiro pontuar de cinco em cinco e depois fica com as pontas que mais tem.',
              'Os NotSoBots de sala jogam no servidor. Jogam em menos de um segundo, não têm relógio e nunca saem.',
              'Quem entra num lobby com todos os lugares ocupados toma o lugar do NotSoBot mais novo. Ninguém entra durante uma partida.',
              'NotSoBots nunca pontuam. Só com NotSoBots, ou só com NotSoBots na outra equipe, a partida não dá pontos e conta como jogo sozinho no seu histórico.',
              'Quando alguém sai no meio da partida com três ou quatro lugares, um NotSoBot **Fácil** continua com a mão dele, com o nome dele: **NotSoBot (mão de mochi)**. Essa pessoa continua contando como fora.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas, assistir e pontos',
          blocks: [
            {kind: 'text', text: 'As salas funcionam como as do Flag Guesser: deste servidor ou globais, com senha ou só para assistir, o anfitrião e o criador, remover pessoas e convites. Veja [as salas do Flag Guesser](guide:flag-guesser#rooms) para os detalhes.'},
            {kind: 'list', items: [
              'Uma sala tem até quatro lugares. Os outros assistem à partida ao vivo, sem ver a mão de ninguém.',
              'Com dois jogadores ou em equipes, o primeiro lugar soma **12** aos seus [pontos de jogo](guide:game-points) e o segundo **3**. Com três ou quatro, as colocações vão de **12** para o primeiro até **3** para o último. Uma partida com menos de 6 peças jogadas não soma, mas conta no seu histórico.',
              'Seu histórico de dominó conta suas colocações, as mãos que você venceu, as vezes que ficou sem peças, as mãos trancadas que venceu, seus pontos de cinco em cinco e sua melhor jogada, e suas vitórias em equipe.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: '**Esquerda** e **Direita** andam pela sua mão. **Enter** ou **Espaço** ergue uma peça e outro toque a joga; se ela serve nas duas pontas, escolha a ponta com Esquerda e Direita e aperte Enter. **Esc** devolve a peça erguida. **D** compra e **P** passa.'},
              {label: 'Controle', value: 'O direcional ou o analógico esquerdo movem, **A** aperta e **B** volta. Cima e baixo passam entre a sua mão e os botões. **Start** é **Desistir**, que pergunta antes.'},
            ]},
          ],
        },
      ],
    },
    'okey': {
      title: 'Okey',
      summary: 'De dois a quatro jogadores compram e descartam peças, arrumando o suporte em sequências e trincas. Agrupe as catorze e bata descartando a última no centro.',
      quick: [
        'Na sua vez, compre uma peça (a de cima do monte do centro ou a que quem joga antes de você acabou de descartar) e depois descarte uma na sua pilha.',
        'Arrume seu suporte em **sequências** (três ou mais de uma cor em seguida) e **trincas** (três ou quatro do mesmo número, cada uma de uma cor).',
        'O **okey** é curinga: é a peça seguinte ao **indicador** virado para cima, da mesma cor. O **falso curinga** vale como a peça do okey.',
        'Quando as catorze que sobram depois de comprar formam grupos, descarte a décima quinta no centro para **bater**. **Sete pares** também batem.',
        'Arraste uma peça, ou toque nela e depois num vão, para movê-la no suporte. **Arrumar** organiza o suporte por grupos.',
        'De dois a quatro lugares. O anfitrião pode preencher os livres com NotSoBots, ou você joga sozinho contra um a três.',
        'Os lugares somam [pontos de jogo](guide:game-points): 12 para o primeiro até 3 para o último.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [
            {kind: 'text', text: 'Okey é jogado em salas na Atividade do Discord do NotSoBot e no notsogames.com, como [Oito maluco](guide:crazy-eights). É o clássico jogo turco de peças.'},
            {kind: 'steps', items: [
              'Use `/games play` num canal, ou toque em **Mess Around** no NotSoBot no lançador de apps do Discord e escolha **Jogos**.',
              'Na aba Jogos, escolha **Okey**.',
              'Toque em **Jogar** numa sala com jogadores esperando, use **Jogo rápido**, crie a sua com **Nova sala**, ou toque em **Jogar sozinho** para jogar contra NotSoBots.',
              'Com dois a quatro lugares ocupados, o anfitrião toca em **Começar jogo**: pessoas, ou pessoas e [NotSoBots](guide:okey#bots). Okey fica melhor com quatro, então um lobby de dois ou três oferece preencher o resto com NotSoBots. Quem chegar depois do início assiste.',
            ]},
          ],
        },
        {
          id: 'tiles',
          title: 'As peças',
          blocks: [
            {kind: 'text', text: 'São 106 peças: os números de 1 a 13 em quatro cores, duas de cada, e dois falsos curingas. Cada cor também tem sua própria forma embaixo do número, então dá para distinguir sem a cor:'},
            {kind: 'list', items: [
              '**Vermelho** com um círculo, **amarelo** com um triângulo, **azul** com um losango e **preto** com um quadrado.',
              'O **okey** mantém seu número e sua cor, e ganha uma borda âmbar com uma aba âmbar no canto de cima com um asterisco. É por essa aba que você acha os curingas no suporte.',
              'Um **falso curinga** (sahte okey) é a peça com um asterisco dentro de um anel no lugar do número. Embaixo vem um pequeno selo na cor e no número do okey: é a peça que ele vale.',
            ]},
            {kind: 'text', text: 'No começo de cada mão, uma peça é virada para cima no centro como **indicador** (gösterge). Ela fica fora do jogo a mão toda. Quem começa recebe quinze peças, os outros catorze, e o resto fica virado para baixo como monte do centro.'},
          ],
        },
        {
          id: 'okey',
          title: 'O okey',
          blocks: [
            {kind: 'text', text: 'O okey é a peça um número acima do indicador, na cor do indicador: com um 7 vermelho virado, os 8 vermelhos são o okey. Depois do 13 vem o 1. As duas cópias do okey são curingas, e a mesa mostra qual é ao lado do indicador.'},
            {kind: 'list', items: [
              'Um okey pode ocupar o lugar de qualquer peça numa sequência, trinca ou par.',
              'Os falsos curingas não são curingas: cada um vale como a peça do okey (um 8 vermelho no exemplo), então serve onde essa peça serviria.',
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Sua vez',
          blocks: [
            {kind: 'text', text: 'Quem começa descarta primeiro, porque tem quinze. Depois, cada vez tem dois passos num só relógio: comprar e depois descartar. A vez passa de você para quem está à sua direita.'},
            {kind: 'list', items: [
              'Seus adversários ficam em cima com quantas peças têm. À esquerda fica quem passa peças para você, à direita quem pega as suas, e quem a mesa espera fica aceso com o relógio embaixo.',
              'No centro fica o monte virado para baixo com a contagem, e o indicador virado para cima ao lado com o okey embaixo.',
              'A pilha à esquerda da mesa é a que você pode pegar. Sua pilha, à direita, é onde você descarta. As pilhas dos outros mostram a peça de cima no lugar deles.',
            ]},
            {kind: 'steps', items: [
              'Comprar: toque em **Comprar** ou no monte para pegar a de cima do centro, ou toque em **Pegar** ou na pilha da esquerda para pegar a peça que acabaram de descartar para você. A peça comprada espera no lugar de **Peça nova** acima do suporte.',
              'Arrumar: mova as peças no suporte quanto quiser, a nova também. Dá para fazer isso na vez de qualquer um.',
              'Descartar: toque duas vezes numa peça, arraste para sua pilha ou levante e toque em **Descartar** (ou toque na sua pilha). Um único toque no suporte só levanta ou move uma peça, então você pode reorganizar à vontade.',
            ]},
            {kind: 'tip', text: 'Com teclado: Tab até o suporte, as setas andam pelas fileiras e Enter ou Espaço levanta uma peça e a solta no vão para onde você for. Escape devolve a peça levantada. **D** compra do centro, **L** pega a peça da esquerda, **T** descarta a peça levantada, **F** bate com ela e **S** mostra o indicador. Um controle também funciona: o direcional ou o analógico movem, **A** aperta e **B** devolve a peça. **Start** é **Desistir**, que pergunta antes.'},
          ],
        },
        {
          id: 'finishing',
          title: 'Sequências, trincas e bater',
          blocks: [
            {kind: 'list', items: [
              'Uma **sequência** são três ou mais peças de uma cor em seguida, como 3, 4 e 5 azuis. Pode terminar em 12, 13, 1, mas nada vem depois desse 1.',
              'Uma **trinca** são três ou quatro peças do mesmo número, cada uma de uma cor.',
              'Com **Sete pares** ligado (o padrão), sete pares de peças iguais também batem. Um okey faz par com qualquer uma.',
            ]},
            {kind: 'text', text: 'Depois de comprar, se as outras catorze formam sequências e trincas (ou sete pares), descarte a décima quinta no centro: arraste para o monte, ou levante e toque em **Bater**. A mesa confere seu suporte; se as catorze ainda não formam grupos ela só avisa, e você segue sem perder nada. Bater descartando um okey é uma **batida com okey**.'},
            {kind: 'okey-hands', items: [
              {
                title: 'Sequências e trincas',
                caption: 'Duas sequências (3–4–5 azul e 5–6–7–8 preto), uma sequência 12–13–1 vermelha e uma quadra de 9. Todas as catorze peças se agrupam, sobrando o 2 amarelo para bater.',
                indicator: 'R7a',
                rows: [
                  [['B3a', 'B4a', 'B5a'], ['Y9a', 'R9a', 'K9a', 'B9a']],
                  [['R12a', 'R13a', 'R1a'], ['K5a', 'K6a', 'K7a', 'K8a']],
                ],
                finish: 'Y2a',
              },
              {
                title: 'Okey curinga e falso curinga',
                caption: 'Com o 7 vermelho de indicador, o 8 vermelho é o okey curinga: aqui o **8 vermelho** faz papel de 5 preto, enquanto o **falso curinga** entra no lugar do 8 vermelho em 6–7–8–9 vermelho.',
                indicator: 'R7a',
                rows: [
                  [['R6a', 'R7b', 'Xa', 'R9b'], ['K4a', 'R8a', 'K6a']],
                  [['B11a', 'Y11a', 'K11a'], ['Y1a', 'Y2a', 'Y3a', 'Y4a']],
                ],
                finish: 'B10a',
              },
              {
                title: 'Sete pares',
                caption: 'Sete pares iguais também batem (o 1 azul é o okey após um 13 azul de indicador, então faz par com o 9 amarelo). Vale o dobro na Contagem regressiva.',
                indicator: 'B13a',
                rows: [
                  [['R4a', 'R4b'], ['Y7a', 'Y7b'], ['K10a', 'K10b'], ['B6a', 'B6b']],
                  [['R12a', 'R12b'], ['K2a', 'K2b'], ['Y9a', 'B1a']],
                ],
                finish: 'K8a',
              },
              {
                title: 'Batida com okey',
                caption: 'Quando as catorze peças já se agrupam sozinhas, descartar o **okey** (13 preto) no centro faz uma batida com okey: vale o dobro na Contagem regressiva.',
                indicator: 'K12a',
                rows: [
                  [['R1a', 'R2a', 'R3a', 'R4a'], ['B8a', 'Y8a', 'K8a']],
                  [['Y10a', 'Y11a', 'Y12a', 'Y13a'], ['B5a', 'R5a', 'K5a']],
                ],
                finish: 'K13a',
              },
            ]},
            {kind: 'text', text: 'Se o monte acabar sem ninguém bater, a mão termina empatada.'},
          ],
        },
        {
          id: 'indicator',
          title: 'Mostrar o indicador',
          blocks: [
            {kind: 'text', text: 'Se você tem a gêmea do indicador (a outra cópia da peça virada), pode mostrá-la na sua primeira vez da mão, antes de descartar. Toque em **Mostrar indicador**. Seu lugar mostra isso pelo resto da mão. Na **Contagem regressiva** custa um ponto a cada um dos outros.'},
          ],
        },
        {
          id: 'ending',
          title: 'Vencer e lugares',
          blocks: [
            {kind: 'list', items: [
              'Em **Uma mão** (o padrão), quem bater vence. Os outros ficam pela quantidade de peças que estavam em grupos: mais é melhor, e a mesma contagem divide o lugar.',
              'Se o monte acabar, todos dividem o primeiro lugar.',
              'No fim, todos os suportes são virados para cima, arrumados pelos melhores grupos.',
            ]},
          ],
        },
        {
          id: 'countdown',
          title: 'Contagem regressiva',
          blocks: [
            {kind: 'text', text: 'Com **Partida** em **Contagem regressiva**, todos começam com 20 pontos (ou 10) e as mãos se repetem. Os pontos de cada um ficam no lugar dele.'},
            {kind: 'list', items: [
              'Uma batida custa 2 pontos a cada um dos outros. Bater com o okey ou com sete pares custa 4, e as duas coisas juntas, 8.',
              'Mostrar o indicador custa 1 ponto a cada um dos outros na hora.',
              'Depois de cada mão a mesa mostra todos os suportes virados, o que cada um perdeu e os pontos por alguns segundos, e reparte as peças de novo com o próximo começando.',
              'Quando alguém chega a 0, a partida acaba: vence quem tiver mais pontos, e os outros ficam pelos pontos.',
            ]},
          ],
        },
        {
          id: 'helper',
          title: 'A ajuda de grupos e Arrumar',
          blocks: [
            {kind: 'text', text: 'Com **Ajuda de grupos** ligada (o padrão), cada sequência, trinca ou par completo lado a lado no seu suporte ganha uma linha verde embaixo assim que se forma. **Arrumar** organiza o suporte todo pelo melhor agrupamento, com as soltas no fim; toque em **Desfazer** para voltar ao que era.'},
            {kind: 'text', text: 'Ela só mostra; nunca joga por você. Uma sala pode desligá-la, e então não há linhas nem Arrumar, e dá para tentar **Bater** com qualquer peça.'},
            {kind: 'text', text: 'A ordem do seu suporte fica guardada neste aparelho durante a mão, então continua onde você deixou se recarregar.'},
          ],
        },
        {
          id: 'thrown',
          title: 'Descartes',
          blocks: [
            {kind: 'text', text: 'Normalmente só aparece a peça de cima de cada pilha, então lembrar o que foi descartado faz parte do jogo. Com **Descartes** ligado, todas as pilhas abrem: toque numa pilha no lugar de alguém, ou no número ao lado de uma pilha da mesa, para ver tudo o que foi descartado nela, da mais antiga à última. Só a de cima pode ser pega.'},
          ],
        },
        {
          id: 'clock',
          title: 'O relógio da vez',
          blocks: [
            {kind: 'text', text: 'Comprar e descartar dividem um relógio, de 30 segundos por padrão. Se ele acabar, compra do centro por você e descarta a peça de que você menos precisa (nunca um okey). Uma segunda vez seguida tira você da partida: com três ou quatro jogadores o NotSoBot continua com seu suporte, com dois a partida acaba.'},
            {kind: 'text', text: 'Uma sala pode tirar o relógio, mas as salas globais sempre jogam com um: com **Nenhum** ou 15 segundos, usam 30.'},
          ],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [
            {kind: 'text', text: 'Só o anfitrião muda isso, antes de começar uma partida ou quando ela termina.'},
            {kind: 'facts', items: [
              {label: 'Partida', value: '**Uma mão** (o padrão) ou **Contagem regressiva** de **20** ou **10** pontos ([Contagem regressiva](guide:okey#countdown)).'},
              {label: 'Sete pares', value: '**Sim** (o padrão) ou **Não** ([bater](guide:okey#finishing)).'},
              {label: 'Ajuda de grupos', value: '**Sim** (o padrão) ou **Não** ([a ajuda de grupos](guide:okey#helper)).'},
              {label: 'Descartes', value: '**Não** (o padrão) ou **Sim** ([descartes](guide:okey#thrown)).'},
              {label: 'Relógio da vez', value: 'Nenhum, 15, 30 (o padrão) ou 60 segundos.'},
              {label: 'NotSoBots', value: 'Em **Jogar sozinho**, no lugar do relógio da vez: de um a três, no **Fácil**, **Normal** (o padrão) ou **Difícil**. Numa sala, o anfitrião adiciona no lobby ([lugares de NotSoBot](guide:okey#bots)).'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jogar contra o NotSoBot',
          blocks: [
            {kind: 'text', text: '**Jogar sozinho** na lista de salas, com Okey escolhido, começa na hora uma partida contra um a três NotSoBots, com qualquer uma das configurações de sala. Roda no seu navegador: sem sala e sem relógio da vez.'},
            {kind: 'list', items: [
              '**Fácil** compra do centro a não ser que a peça descartada complete um grupo, e descarta uma solta ao acaso. **Normal** pega a peça descartada quando ajuda, descarta a menos útil, evita entregar ao próximo o que ele está juntando e bate assim que pode. **Difícil** também conta as peças que já saíram para saber quais vãos ainda podem ser preenchidos, busca sete pares quando estão lá e descarta peças mais seguras. Todos os níveis mostram o indicador quando podem.',
              'Os NotSoBots levam um momento em cada passo, então dá para acompanhar cada compra e cada descarte. Na **Contagem regressiva**, a próxima mão é distribuída alguns segundos depois que uma termina.',
              'Uma partida que você deixa no meio fica guardada neste dispositivo, com o seu suporte do jeito que você arrumou. Abra **Jogar sozinho** com as mesmas configurações e toque em **Continuar sua partida** para retomar, ou **Nova partida** para distribuir de novo. **Desistir** encerra a partida.',
              'Partidas contra o NotSoBot não somam aos seus pontos de jogo, ao seu histórico nem às suas estatísticas de Okey. Toda partida em que você termina em primeiro (mesmo dividindo o primeiro lugar) conta como vitória, salva por tamanho de mesa e nível na sua conta quando você está conectado.',
            ]},
          ],
        },
        {
          id: 'bots',
          title: 'Lugares do NotSoBot nas salas',
          blocks: [
            {kind: 'text', text: 'Os lugares livres de uma sala podem ser preenchidos com NotSoBots. No lobby, o anfitrião escolhe **Fácil** ou **Normal** e toca em **Adicionar NotSoBot**, ou com dois ou três sentados preenche todos os livres de uma vez; o botão na linha de um NotSoBot o tira de novo.'},
            {kind: 'list', items: [
              '**Fácil** compra do centro a não ser que a peça descartada complete um grupo, e descarta uma solta ao acaso. **Normal** pega a peça descartada quando ajuda, descarta a menos útil, evita entregar ao próximo o que ele está juntando, mostra o indicador e bate assim que pode.',
              'Os NotSoBots das salas jogam no servidor. Jogam em menos de um segundo, não têm relógio e nunca saem.',
              'Quem entra num lobby com todos os lugares ocupados fica no lugar do NotSoBot mais novo. Ninguém entra durante uma partida.',
              'NotSoBots nunca pontuam. Sozinho com NotSoBots, a partida não soma pontos e conta como jogo solo no seu histórico.',
              'Quando alguém sai no meio da partida com três ou quatro lugares, um NotSoBot **Fácil** continua com o suporte dele, com o nome dele: **NotSoBot (mão de mochi)**. Essa pessoa continua contando como fora.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas, assistir e pontos',
          blocks: [
            {kind: 'text', text: 'As salas funcionam como as do Flag Guesser: do servidor ou globais, com senha ou só para assistir, o anfitrião e quem criou, remover pessoas e convites. Veja [as salas do Flag Guesser](guide:flag-guesser#rooms) para os detalhes.'},
            {kind: 'list', items: [
              'Uma sala tem até quatro lugares. Os outros assistem à partida ao vivo, sem ver o suporte de ninguém.',
              'Com dois jogadores, o primeiro lugar soma **12** aos seus [pontos de jogo](guide:game-points) e o segundo **3**. Com três ou quatro, os lugares vão de **12** para o primeiro até **3** para o último. Uma partida com menos de 8 compras e descartes não soma, mas conta no seu histórico.',
              'Seu histórico de Okey conta seus lugares, as mãos que você bateu, suas batidas com okey e com sete pares, as vezes que mostrou o indicador e sua batida mais rápida em vezes.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'As setas andam pelas fileiras do suporte, e **Home** e **End** pulam para as pontas de uma fileira. **Enter** ou **Espaço** levanta uma peça e a solta no vão para onde você for; **Esc** a devolve. **D** compra do centro, **L** pega a peça da esquerda, **T** descarta a peça levantada, **F** bate com ela e **S** mostra o indicador.'},
              {label: 'Controle', value: 'O direcional ou o analógico esquerdo movem, **A** aperta e **B** devolve a peça. **Start** é **Desistir**, que pergunta antes.'},
            ]},
          ],
        },
      ],
    },
    'sudoku': {
      title: 'Sudoku',
      summary: 'Preencha uma grade 9×9 com 1–9 sem repetir em linhas, colunas ou blocos 3×3. Jogue o Diário, suba nos rankings de velocidade ou corra com amigos.',
      quick: [
        'Cada linha, coluna e bloco 3×3 deve conter os dígitos **1–9** uma única vez.',
        'Todo tabuleiro tem solução lógica única; use **Notas** para marcar candidatos.',
        'Jogue o **Diário** (o mesmo quebra-cabeça Médio todo dia UTC) ou escolha **Fácil, Médio, Difícil, Especialista ou Mestre**.',
        'Nas corridas em sala, todos resolvem o mesmo 9×9 ao mesmo tempo: erros somam **+10 s** sem eliminação.',
      ],
      sections: [
        {id: 'starting', title: 'Começando', blocks: [{kind: 'text', text: 'Abra **Sudoku** na aba Jogos para jogar só, fazer o Diário, abrir os Rankings de velocidade ou correr em sala.'}]},
        {id: 'playing', title: 'Como jogar', blocks: [{kind: 'text', text: 'Escolha um número **1–9** na barra (ou toque em um do tabuleiro) e toque em qualquer casa vazia para colocá-lo. Conflitos aparecem destacados.'}]},
        {id: 'notes-and-hints', title: 'Notas e dicas', blocks: [{kind: 'text', text: 'Segure ou clique com o botão direito numa casa para marcar ou remover uma **Nota** do número ativo (mesmo no modo Preencher), ou alterne **Preencher | Notas** (**N**). **Dica (H)** explica uma dedução real.'}]},
        {id: 'difficulties', title: 'Dificuldades', blocks: [{kind: 'text', text: 'Cinco níveis graduados de **Fácil** até **Mestre**.'}]},
        {id: 'leaderboards', title: 'Rankings de velocidade', blocks: [{kind: 'text', text: 'Jogadores conectados recebem tíquetes de verificação no servidor para os rankings Diário, Semanal e Geral.'}]},
        {id: 'race', title: 'Corrida em sala', blocks: [{kind: 'text', text: 'Até 32 jogadores e NotSoBots competem ao vivo. Quem termina antes pode assistir aos rivais em tempo real.'}]},
        {id: 'settings', title: 'Opções da sala', blocks: [{kind: 'text', text: 'O anfitrião escolhe dificuldade, tabuleiros (1, 3 ou 5) e limite de tempo.'}]},
        {id: 'rooms', title: 'Salas e pontos', blocks: [{kind: 'text', text: 'Salas com vários jogadores somam aos [pontos de jogo](guide:game-points).'}]},
        {id: 'keys', title: 'Teclado e controle', blocks: [{kind: 'text', text: 'Escolha **1–9**, mova com **Setas / WASD**, **Enter / Espaço** coloca, **M / F** marca nota, **N** alterna Preencher/Notas, **Z** (Desfazer), **Backspace / 0** (Apagar), **H** (Dica) e **P** (Pausa).'}]},
      ],
    },
    'clear-ground': {
      title: 'Minesweeper',
      summary: 'Cave um terreno sem pisar em nenhuma mina. Todo tabuleiro se resolve só com lógica. Dispute com amigos ou jogue o do dia.',
      quick: [
        'Um número diz quantas minas tocam aquela casa, contando as oito em volta. Cave todas as casas sem mina para limpar o terreno.',
        'Toque para cavar. Segure, clique com o botão direito ou mude para **Bandeira** para pôr uma bandeira numa casa que você descobriu ser mina.',
        'Toque um número com todas as bandeiras no lugar para cavar de uma vez as outras casas em volta.',
        'Numa corrida todos cavam o mesmo tabuleiro a partir de uma área segura já aberta (ou tabuleiros separados a partir da primeira cavada). Uma mina custa 10 segundos e você segue jogando. Vence quem limpa primeiro.',
        'Todo tabuleiro se limpa com lógica da primeira cavada até a última casa: nunca existe um 50/50 no chute.',
        'Nas salas de corrida, limpar um tabuleiro soma aos seus [pontos de jogo](guide:game-points), mais quanto maior o terreno e por cada jogador que você vence.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começando',
          blocks: [
            {kind: 'text', text: 'Minesweeper é jogado na Atividade do Discord do NotSoBot e em notsogames.com, sozinho ou em salas de corrida.'},
            {kind: 'steps', items: [
              'Use `/games play` num canal, ou toque em **Mess Around** no NotSoBot no inicializador de apps do Discord e escolha **Games**.',
              'Na aba de jogos, escolha **Minesweeper**.',
              'Toque em **Jogar sozinho** para um tabuleiro seu ou o do dia, ou em **Jogo rápido**, **Nova sala** ou **Jogar** numa sala para disputar com outras pessoas.',
            ]},
          ],
        },
        {
          id: 'digging',
          title: 'Cavar e os números',
          blocks: [
            {kind: 'text', text: 'O terreno começa coberto de grama. Cavar uma casa levanta a grama e mostra o chão: um número, ou nada quando nenhuma mina a toca. Uma casa sem nada em volta cava as vizinhas também, então uma única cavada pode abrir uma área inteira.'},
            {kind: 'text', text: 'Um número conta as minas nas oito casas em volta, cantos incluídos. Junte o que os números dizem: um 1 ao lado de uma única casa escondida quer dizer que ela é mina, e um número com todas as minas marcadas quer dizer que as outras casas são seguras.'},
            {kind: 'tip', text: 'Sozinho (e nas salas de corrida com tabuleiro **Separado**), a sua primeira cavada sempre abre terreno. Num tabuleiro **Compartilhado**, essa abertura inicial já vem cavada para todos.'},
          ],
        },
        {
          id: 'pegs',
          title: 'Bandeiras',
          blocks: [
            {kind: 'list', items: [
              'Toque na bandeira no canto superior esquerdo e depois em uma casa coberta para colocar ou tirar uma bandeira. Os símbolos de mina em todas as casas cobertas indicam que o modo Bandeira está ativo. Você também pode segurar uma casa ou clicar com o botão direito.',
              'Toque na lâmpada para ver um contorno vermelho ao redor de uma área que você pode resolver.',
              'Use dois dedos ou toque na lupa para ampliar. Arraste para se mover e toque no nível de zoom para ver o campo inteiro.',
              'O contador no topo é o número de minas que faltam menos as suas bandeiras.',
              'Toque um número com tantas bandeiras em volta quanto o seu valor e todas as outras casas escondidas em volta são cavadas. Se uma bandeira estava errada, essa cavada pisa numa mina.',
              'As bandeiras são opcionais. Limpar um tabuleiro sem nenhuma conta.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'As setas movem o cursor, **Enter** ou **Espaço** cava (ou toca um número), **M** ou **F** põe uma bandeira.'},
              {label: 'Controle', value: 'O direcional ou o analógico esquerdo movem, **A** cava, **X** põe uma bandeira, **Y** alterna entre Cavar e Bandeira.'},
            ]},
          ],
        },
        {
          id: 'no-guess',
          title: 'Nunca no chute',
          blocks: [
            {kind: 'text', text: 'Cada tabuleiro do Minesweeper é verificado antes de você ver: desde o início, sempre existe pelo menos uma casa que os números (e a contagem de minas que faltam) provam ser segura, até a última casa. Você nunca precisa escolher entre duas casas na sorte.'},
            {kind: 'text', text: 'Então uma mina é sempre um erro de leitura, nunca azar. Às vezes, perto do fim, a prova precisa da contagem de minas que faltam.'},
          ],
        },
        {
          id: 'solo',
          title: 'Jogar sozinho e o do dia',
          blocks: [
            {kind: 'text', text: '**Jogar sozinho** na lista de salas, com Minesweeper escolhido, pergunta qual tabuleiro: um tamanho de terreno (**Médio** primeiro) ou o **do dia**. Roda no seu navegador.'},
            {kind: 'facts', items: [
              {label: 'Pequeno', value: '9×9, 10 minas.'},
              {label: 'Médio', value: '16×16, 40 minas.'},
              {label: 'Alto', value: '12×20, 40 minas, feito para celulares.'},
              {label: 'Grande', value: '30×16, 99 minas. Numa tela alta ele fica de lado.'},
              {label: 'Extra grande', value: '30×24, 160 minas.'},
              {label: 'Do dia', value: 'Um tabuleiro médio por dia, o mesmo para todos, com a primeira área já cavada. Muda à meia-noite UTC.'},
            ]},
            {kind: 'list', items: [
              'Pisar numa mina encerra o tabuleiro. **Tentar de novo** joga o mesmo tabuleiro desde o início.',
              'Um tabuleiro deixado pela metade fica guardado neste aparelho: abra o mesmo tamanho de novo e toque em **Continuar**.',
              'Seus tabuleiros limpos, seu melhor tempo por tamanho e o tempo de cada tabuleiro do dia são salvos na sua conta quando você entrou. Tabuleiros sozinho não dão pontos de jogo.',
            ]},
          ],
        },
        {
          id: 'race',
          title: 'Salas de corrida',
          blocks: [
            {kind: 'text', text: 'Numa sala de corrida, todos começam no mesmo momento no mesmo tabuleiro **Compartilhado** com uma área segura já cavada. O anfitrião pode mudar **Tabuleiro** para **Separado** para que cada jogador receba o seu próprio tabuleiro montado em volta da sua primeira cavada.'},
            {kind: 'list', items: [
              'Pisar numa mina soma **10 segundos** ao seu tempo e mostra a mina. Você continua cavando.',
              'Um tabuleiro termina quando todos o limparam ou o tempo **Padrão** acaba: 2 minutos no pequeno, 5 no médio e no alto, 10 no grande e 15 no extra grande. Com tempo **Sem limite** (só em salas de servidor), não há contagem regressiva e após 3 minutos parado não se espera pelo jogador.',
              'Depois de limpar o seu tabuleiro, toque em qualquer jogador no topo para assistir ao tabuleiro e às bandeiras dele ao vivo. Quem assiste vê os tabuleiros ao vivo no modo **Separado**, e só o progresso durante um tabuleiro **Compartilhado**.',
              'As colocações vão pelo tempo com as penalidades. Quem não terminou é colocado por quanto cavou. Depois de cada tabuleiro, toque em qualquer linha para ver o tabuleiro, as minas e as bandeiras erradas daquele jogador.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [
            {kind: 'text', text: 'Só o anfitrião muda estas opções, antes de um jogo começar ou depois de terminar.'},
            {kind: 'facts', items: [
              {label: 'Terreno', value: '**Pequeno**, **Médio** (o padrão), **Alto**, **Grande** ou **Extra grande**.'},
              {label: 'Tabuleiros', value: '**1** (o padrão), **3** ou **5** tabuleiros por jogo.'},
              {label: 'Tabuleiro', value: '**Compartilhado** (o padrão, o mesmo tabuleiro e abertura para todos) ou **Separado** (um tabuleiro próprio a partir da primeira cavada).'},
              {label: 'Limite de tempo', value: '**Padrão** (o padrão por tamanho) ou **Sem limite** (sem contagem regressiva; não disponível em salas globais).'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas, NotSoBot e pontos',
          blocks: [
            {kind: 'text', text: 'As salas funcionam como as do Flag Guesser: deste servidor ou globais, com senha ou só para assistir, o anfitrião e o criador, remover pessoas e convites. Veja [as salas do Flag Guesser](guide:flag-guesser#rooms) para os detalhes.'},
            {kind: 'list', items: [
              'O anfitrião pode adicionar até três NotSoBots (**Fácil** ou **Normal**) à corrida. Cada um cava num ritmo constante pelo seu próprio caminho, e o Fácil pisa numa mina de vez em quando. NotSoBots nunca pontuam.',
              'Limpar um tabuleiro vale **2** no pequeno, **4** no médio ou no alto, **8** no grande e **12** no extra grande, mais **2** por cada jogador que ficou atrás de você. Essa pontuação vai para os seus [pontos de jogo](guide:game-points) quando pelo menos duas pessoas jogaram.',
              'Seu histórico de Minesweeper conta os tabuleiros limpos, seu melhor tempo por tamanho e os tabuleiros limpos sem bandeiras.',
            ]},
          ],
        },
      ],
    },
    'checkers': {
      title: 'Checkers',
      summary: 'Dois jogadores movem peças na diagonal e pulam as do outro. Capture todas ou deixe o outro sem jogada. Americano 8×8, Reis voadores ou Internacional 10×10, e um Desafio diário.',
      quick: [
        'Dois jogadores se revezam movendo uma peça uma casa na diagonal para a frente, só de cavidade em cavidade.',
        'Pule uma peça adversária ao lado da sua, até a casa vazia logo depois, para capturá-la. Quando dá para capturar, é obrigatório, e um pulo continua enquanto puder.',
        'Uma peça que chega à última fileira vira rei (ganha uma coroa): reis também andam e pulam para trás.',
        'Capture todas as peças do outro lado, ou deixe-o sem nenhuma jogada, para vencer.',
        'Empates: oferecido e aceito, a mesma posição três vezes, ou um longo trecho sem capturas e só com reis se movendo.',
        'Jogue sozinho contra o NotSoBot no Fácil, Normal ou Difícil, ou resolva o Desafio diário.',
        'Vencer soma 12 aos seus [pontos de jogo](guide:game-points), empatar 6 e perder 3. Partidas contra o NotSoBot não somam.',
      ],
      ruleSets: {
        american: [
          'O tabuleiro é 8×8 e as peças só ficam nas suas cavidades (uma casa sim, outra não). Cada um começa com 12 peças; quem move primeiro joga de creme.',
          'Na sua vez, mova uma peça uma casa na diagonal para a frente. Toque nela e depois toque para onde ela vai.',
          'Se uma peça adversária está ao lado da sua com uma casa vazia depois, pule-a para capturá-la. Capturar é obrigatório: as peças que podem capturar ganham um anel branco.',
          'Depois de um pulo, se a mesma peça pode pular de novo, ela continua. Vale qualquer sequência de pulos, não precisa ser a mais longa.',
          'Chegue à última fileira e sua peça é coroada rei: anda e pula uma casa em qualquer diagonal. Capture todas as peças dele ou deixe-o travado para vencer.',
        ],
        flying: [
          'Damas americanas no tabuleiro 8×8, com uma diferença: os reis voam.',
          'As peças andam uma casa na diagonal para a frente, capturam pulando e são obrigadas a capturar quando podem. Um pulo continua enquanto puder.',
          'Uma peça que chega à última fileira é coroada e a jogada termina ali.',
          'Um rei desliza qualquer distância por uma diagonal e captura uma peça a qualquer distância: para em qualquer casa vazia depois dela.',
          'As peças capturadas num pulo ficam no tabuleiro até a jogada terminar: não dá para pular a mesma duas vezes, e elas bloqueiam o caminho. Capture todas as peças dele ou deixe-o travado para vencer.',
        ],
        international: [
          'O tabuleiro é 10×10 e cada um começa com 20 peças. Quem move primeiro joga de creme.',
          'As peças andam uma casa na diagonal para a frente, mas capturam para a frente e para trás.',
          'Você é obrigado a capturar quando pode, e a fazer o pulo que captura mais peças. As peças capturadas ficam no tabuleiro até a jogada terminar.',
          'Uma peça só é coroada quando a jogada termina na última fileira. Os reis voam: deslizam qualquer distância e capturam à distância.',
          'Capture todas as peças dele ou deixe-o travado para vencer.',
        ],
      },
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [
            {kind: 'text', text: 'Checkers é jogado em salas na Atividade do NotSoBot no Discord e no notsogames.com, como o [Flag Guesser](guide:flag-guesser).'},
            {kind: 'steps', items: [
              'Use `/games play` num canal, ou aperte **Mess Around** no NotSoBot pelo inicializador de apps do Discord e escolha **Games**.',
              'Na aba Jogos, escolha **Checkers**.',
              'Aperte **Jogar** numa sala com um jogador esperando, use **Partida rápida**, crie a sua com **Nova sala**, ou aperte **Jogar sozinho** para jogar contra o NotSoBot ou o Desafio diário.',
              'Quando houver dois jogadores na sala (ou o anfitrião adicionar um NotSoBot), o anfitrião aperta **Começar partida**. Quem chegar depois assiste.',
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Movendo',
          blocks: [
            {kind: 'text', text: 'O seu lado fica sempre embaixo no tabuleiro. Na sua vez, toque numa das suas peças: ela levanta, e as casas para onde pode ir mostram um ponto (um passo) ou um anel (um pulo). Toque numa para mover. Também dá para arrastar a peça até a casa.'},
            {kind: 'text', text: 'No teclado ou no controle, as setas (ou o direcional) andam pelas cavidades, **Enter** ou **Espaço** (ou **A**) pegam a peça e a soltam, e **Esc** (ou **B**) a devolve.'},
            {kind: 'text', text: 'As suas peças aparecem junto ao seu nome no alto, com quantas sobram: creme com um anel, ou marrom-avermelhado com um ponto. Quem move primeiro joga de creme.'},
            {kind: 'tip', text: '**Desistir**, a bandeira no alto da tela (no celular, no menu ⋮; no controle, **Start**), encerra a partida como derrota para você. Antes pergunta, numa caixa com **Continuar jogando**.'},
          ],
        },
        {
          id: 'capturing',
          title: 'Capturando peças',
          blocks: [
            {kind: 'text', text: 'Quando uma peça adversária está na diagonal ao lado de uma sua e a casa depois dela está vazia, você pode pulá-la e tirá-la do tabuleiro.'},
            {kind: 'list', items: [
              'Capturar é obrigatório. Quando dá para capturar, só as peças que podem ganham um anel branco, e a linha embaixo do tabuleiro avisa.',
              'Um pulo continua enquanto a mesma peça puder pular de novo: toque em cada casa de chegada pela ordem, ou solte a peça direto onde os pulos terminam. Um X marca cada peça que será capturada.',
              'No Americano e no Reis voadores vale qualquer sequência de pulos. No Internacional, você precisa fazer a que captura mais.',
            ]},
          ],
        },
        {
          id: 'kings',
          title: 'Reis',
          blocks: [
            {kind: 'text', text: 'Uma peça que chega à fileira do fundo é coroada: mostra uma coroa e fica sobre outra peça. Reis andam e pulam em todas as diagonais.'},
            {kind: 'list', items: [
              '**Americano:** o rei anda uma casa por vez e pula uma peça logo ao lado.',
              '**Reis voadores** e **Internacional:** o rei desliza qualquer distância por uma diagonal livre e captura uma peça a qualquer distância, parando em qualquer casa vazia depois dela.',
              'No 8×8, uma peça coroada no meio de um pulo para ali. No 10×10, só é coroada se a jogada terminar na última fileira.',
            ]},
          ],
        },
        {
          id: 'rules',
          title: 'As três regras',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Americano', value: 'O padrão. 8×8, 12 peças cada, peças capturam só para a frente, reis andam uma casa, qualquer sequência de pulos.'},
              {label: 'Reis voadores', value: 'A nossa variação do Americano: tudo igual, mas os reis voam e capturam à distância.'},
              {label: 'Internacional', value: '10×10, 20 peças cada, peças capturam também para trás, reis voadores, e o pulo que captura mais é obrigatório.'},
            ]},
          ],
        },
        {
          id: 'ending',
          title: 'Vencendo',
          blocks: [
            {kind: 'list', items: [
              'Capture todas as peças do outro lado, ou deixe-o sem nenhuma jogada válida na vez dele, e você vence.',
              'Ficar sem tempo duas vezes seguidas, sair por mais de 15 segundos ou desistir perde a partida.',
            ]},
            {kind: 'text', text: 'Em **Jogar de novo**, os mesmos dois jogam de novo e o outro move primeiro.'},
          ],
        },
        {
          id: 'draws',
          title: 'Empates',
          blocks: [
            {kind: 'list', items: [
              '**Oferecer empate** embaixo do tabuleiro. O outro jogador vê **Aceitar** e **Recusar**; fazer uma jogada também recusa. Dá para oferecer uma vez a cada 10 jogadas suas.',
              'A mesma posição, com o mesmo jogador para mover, pela terceira vez é empate.',
              'No 8×8, 40 jogadas de cada um sem capturar nenhuma peça e sem mover nenhuma peça não coroada é empate. No 10×10, 25 jogadas de cada um só com reis.',
            ]},
          ],
        },
        {
          id: 'clock',
          title: 'O relógio da vez',
          blocks: [
            {kind: 'text', text: 'Cada vez tem um relógio, 60 segundos por padrão (um pulo longo precisa de uma olhada). Quando acaba, uma jogada é feita por você, a que menos perde. É um aviso: uma segunda vez seguida e você perde a partida. Mover você mesmo zera isso.'},
            {kind: 'text', text: 'Uma sala pode desligar o relógio, mas as salas globais sempre jogam com um: com **Nenhum**, usam 30 segundos.'},
          ],
        },
        {
          id: 'daily',
          title: 'O Desafio diário',
          blocks: [
            {kind: 'text', text: 'Todo dia tem uma posição nova, a mesma para todos (muda à meia-noite UTC): encontre a vitória. Abra em **Jogar sozinho** com Checkers escolhido, em **Desafio diário**.'},
            {kind: 'list', items: [
              'Você está embaixo e é a sua vez. Vença dentro das jogadas indicadas: capture todas as peças ou deixe o outro lado travado.',
              'Só uma primeira jogada vence. Uma jogada que não vence a tempo diz “Essa não” e volta; conta como tentativa errada. Depois de três, você pode pedir a peça da primeira jogada.',
              'O outro lado sempre faz a melhor defesa. Depois da primeira jogada, vale qualquer jogada que ainda vença a tempo.',
              'Os dias resolvidos e as tentativas ficam guardados com as suas vitórias contra o NotSoBot, na sua conta quando você está conectado.',
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jogando contra o NotSoBot',
          blocks: [
            {kind: 'text', text: '**Jogar sozinho** na lista de salas, com Checkers escolhido, começa na hora uma partida contra o NotSoBot, com qualquer uma das três regras. Roda no seu navegador: sem sala e sem relógio.'},
            {kind: 'list', items: [
              '**Fácil** olha umas duas jogadas à frente e às vezes joga ao acaso. **Normal** olha mais longe. **Difícil** pensa o mais longe que consegue num instante.',
              'Uma partida que você deixa pela metade fica guardada nesse aparelho: abra Jogar sozinho com as mesmas configurações e aperte **Continuar**.',
              'Partidas contra o NotSoBot não somam pontos de jogo nem contam no seu histórico. As suas vitórias contra cada nível e regra ficam guardadas, na sua conta quando você está conectado.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [
            {kind: 'text', text: 'Só o anfitrião muda isso, antes de uma partida começar ou depois que ela termina.'},
            {kind: 'facts', items: [
              {label: 'Regras', value: '**Americano** (o padrão), **Reis voadores** ou **Internacional**.'},
              {label: 'Relógio da vez', value: 'Nenhum, 15, 30 ou 60 (o padrão) segundos.'},
              {label: 'NotSoBot', value: 'Só em **Jogar sozinho**, no lugar do relógio: **Fácil**, **Normal** (o padrão) ou **Difícil**.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas, assistir e pontos',
          blocks: [
            {kind: 'text', text: 'As salas funcionam como as do Flag Guesser: deste servidor ou globais, com senha ou só para assistir, o anfitrião e o criador, remover pessoas e convites. Veja [as salas do Flag Guesser](guide:flag-guesser#rooms) para os detalhes.'},
            {kind: 'list', items: [
              'Uma sala tem dois lugares. Os outros assistem à partida ao vivo.',
              'O anfitrião pode preencher o lugar vazio com um NotSoBot (Fácil ou Normal). Uma partida contra ele não soma pontos.',
              'Vencer soma 12 aos seus [pontos de jogo](guide:game-points), empatar 6 e perder 3. Uma partida que termina em menos de 10 jogadas não soma, mas conta no seu histórico.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'As setas andam entre as casas, **Enter** ou **Espaço** pega uma peça e a solta, e **Esc** a devolve.'},
              {label: 'Controle', value: 'O direcional anda entre as casas, **A** pega uma peça e a solta, e **B** a devolve. **Start** é **Desistir**, que pergunta antes.'},
            ]},
          ],
        },
      ],
    },
    'chess': {
      title: 'Xadrez',
      summary: 'Dois jogadores alternam lances em 64 casas para dar xeque-mate ao rei adversário. Xadrez padrão ou Chess960 com relógios Fischer Bullet, Blitz, Rápido e Clássico, mais modo solo contra NotSoBot.',
      quick: [
        'As Brancas jogam primeiro, depois os jogadores alternam movendo uma peça (ou fazendo roque com rei e torre).',
        'Atacar o rei adversário dá xeque — é obrigatório sair do xeque na hora, e nenhum lance pode deixar o seu próprio rei em xeque.',
        'Xeque-mate (rei em xeque sem lance legal) vence imediatamente.',
        'Lances especiais: roque (inclusive movendo o rei até a torre no Chess960), captura en passant e promoção de peão na última fileira.',
        'Empates: afogamento, tripla repetição, regra dos 50 lances, material insuficiente, tempo esgotado contra material insuficiente para mate ou acordo mútuo.',
        'Escolha ritmos Bullet, Blitz, Rápido (10 | 5 por padrão), Clássico ou Sem relógio, ou jogue sozinho contra o NotSoBot no Fácil, Normal ou Difícil.',
        'Vencer soma 12 aos seus [pontos de jogo](guide:game-points), empatar 6 e perder 3. Partidas com menos de 10 meios-lances ou contra NotSoBot não somam.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [
            {kind: 'text', text: 'Xadrez é jogado em salas na Atividade do NotSoBot no Discord e no notsogames.com, como o [Flag Guesser](guide:flag-guesser).'},
            {kind: 'steps', items: [
              'Use `/games play` num canal, ou aperte **Mess Around** no NotSoBot pelo Discord e escolha **Games**.',
              'Na aba Jogos, escolha **Xadrez**.',
              'Aperte **Jogar** numa sala aberta, use **Partida rápida**, crie a sua com **Nova sala** ou aperte **Jogar sozinho** contra o NotSoBot.',
              'Com dois jogadores na sala (ou um NotSoBot adicionado), o anfitrião aperta **Começar partida**. Quem entrar depois assiste ao vivo.',
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Movendo e controles',
          blocks: [
            {kind: 'text', text: 'As suas peças ficam embaixo no tabuleiro (girado automaticamente se você jogar de Pretas). Toque ou arraste uma peça para ver as casas legais e toque ou solte para jogar.'},
            {kind: 'text', text: 'No teclado ou controle, as setas ou direcional percorrem as casas, **Enter** / **Espaço** (ou **A**) pega e solta a peça e **Esc** (ou **B**) cancela.'},
            {kind: 'text', text: 'A vantagem de material e as peças capturadas aparecem junto ao nome de cada jogador, e a faixa superior exibe a notação algébrica (`e4`, `Cf3`, `O-O`).'},
          ],
        },
        {
          id: 'special',
          title: 'Roque, en passant e promoção',
          blocks: [
            {kind: 'list', items: [
              '**Roque:** nem o rei nem a torre escolhida podem ter se movido, as casas entre eles devem estar vazias e o rei não pode estar em xeque nem passar ou cair em xeque.',
              '**En passant:** quando um peão avança duas casas parando ao lado de um peão adversário, esse peão pode capturá-lo apenas no lance seguinte.',
              '**Promoção:** ao chegar na última fileira, um seletor na casa deixa promover o peão para Dama, Torre, Bispo ou Cavalo.',
            ]},
          ],
        },
        {
          id: 'chess960',
          title: 'Chess960 (Xadrez aleatório de Fischer)',
          blocks: [
            {kind: 'text', text: 'Escolha **Chess960** nas configurações para começar numa das 960 posições espelhadas de Scharnagl: bispos em cores opostas, rei entre as duas torres e peões nas fileiras 2 e 7.'},
            {kind: 'text', text: 'Para fazer roque no Chess960, toque ou arraste o rei diretamente sobre a torre com a qual deseja rocar (ou na casa final do rei quando não houver ambiguidade). O rei sempre termina em `c` ou `g` e a torre em `d` ou `f`.'},
          ],
        },
        {
          id: 'clocks',
          title: 'Controles de tempo e incremento Fischer',
          blocks: [
            {kind: 'text', text: 'Cada jogador tem seu próprio relógio em minutos mais segundos adicionados após cada lance (**10 | 5 Rápido** por padrão). Se um jogador desconectar numa sala, o relógio ativo pausa durante o tempo de reconexão.'},
            {kind: 'facts', items: [
              {label: 'Bullet', value: '`1 | 0`, `1 | 1`, `2 | 1`'},
              {label: 'Blitz', value: '`3 | 0`, `3 | 2`, `5 | 0`, `5 | 3`'},
              {label: 'Rápido', value: '`10 | 0`, `10 | 5` (padrão), `15 | 10`'},
              {label: 'Clássico', value: '`30 | 0`, `30 | 20`'},
              {label: 'Sem relógio', value: 'Permitido em salas privadas; salas globais usam `10 | 5` Rápido.'},
            ]},
          ],
        },
        {
          id: 'ending',
          title: 'Vencendo e estouro de tempo',
          blocks: [
            {kind: 'list', items: [
              '**Xeque-mate** vence na hora.',
              '**Tempo esgotado:** você perde se o relógio zerar — a menos que o oponente não tenha material suficiente para dar xeque-mate (rei sozinho, rei + cavalo ou rei + bispo), resultando em empate.',
              'Desistir ou sair além do prazo de tolerância perde a partida. **Jogar de novo** alterna Brancas e Pretas.',
            ]},
          ],
        },
        {
          id: 'draws',
          title: 'Empates',
          blocks: [
            {kind: 'list', items: [
              '**Acordo:** toque em **Oferecer empate** (no máximo uma vez a cada 10 lances seus). Fazer um lance recusa uma oferta pendente.',
              '**Afogamento:** sem lances legais disponíveis e sem estar em xeque.',
              '**Tripla repetição:** mesma posição, vez, direitos de roque e en passant legal três vezes.',
              '**Regra dos 50 lances:** 50 lances por lado (100 meios-lances) sem movimento de peão nem captura.',
              '**Material insuficiente:** R contra R, R+C contra R, R+B contra R ou R+B contra R+B em casas da mesma cor.',
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jogando contra o NotSoBot',
          blocks: [
            {kind: 'text', text: '**Jogar sozinho** abre uma partida local no navegador contra o NotSoBot (**Fácil**, **Normal** ou **Difícil**) no Padrão ou Chess960, jogando de Brancas, Pretas ou alternado. Você também pode usar **Desfazer** ou retomar depois com **Continuar**.'},
            {kind: 'text', text: 'Partidas contra o NotSoBot não somam pontos de jogo, mas suas vitórias por variante e dificuldade ficam salvas na sua conta.'},
          ],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [
            {kind: 'text', text: 'Só o anfitrião muda as configurações na sala de espera ou após o fim de uma partida.'},
            {kind: 'facts', items: [
              {label: 'Variante', value: '**Padrão** (padrão) ou **Chess960**.'},
              {label: 'Controle de tempo', value: 'Bullet (`1|0`–`2|1`), Blitz (`3|0`–`5|3`), Rápido (`10|0`, `10|5` padrão, `15|10`), Clássico (`30|0`, `30|20`) ou **Sem relógio** (apenas salas privadas).'},
              {label: 'NotSoBot', value: 'Em **Jogar sozinho**: **Fácil**, **Normal** (padrão) ou **Difícil**, e lado Brancas / Pretas / Aleatório.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas, assistir e pontos',
          blocks: [
            {kind: 'text', text: 'As salas funcionam como no Flag Guesser: de servidor ou globais, com senha ou só para assistir, controles do anfitrião e convites. Veja [as salas do Flag Guesser](guide:flag-guesser#rooms).'},
            {kind: 'list', items: [
              'Cada sala tem dois lugares; quem entrar depois assiste ao vivo.',
              'O anfitrião pode preencher o lugar livre com um NotSoBot (Fácil ou Normal); jogos contra ele não somam pontos.',
              'Vencer soma 12 aos seus [pontos de jogo](guide:game-points), empatar 6 e perder 3. Partidas com menos de 10 meios-lances não somam pontos, mas contam nas estatísticas.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'As setas andam entre as casas, **Enter** ou **Espaço** pega uma peça e a solta, e **Esc** cancela. Quando um peão é promovido, **Cima** e **Baixo** escolhem a peça.'},
              {label: 'Controle', value: 'O direcional ou o analógico esquerdo andam entre as casas, **A** pega uma peça e a solta, e **B** cancela. **Start** é **Desistir**, que pergunta antes.'},
            ]},
          ],
        },
      ],
    },
    'cup-toss': {
      title: 'Cup Toss',
      summary: 'Dois jogadores se revezam arremessando uma bola pela mesa nos copos vermelhos do outro lado. Acerte todos os deles antes que acertem todos os seus.',
      quick: [
        'Dois jogadores se revezam arremessando uma bola pela mesa nos copos vermelhos do outro lado, dois arremessos por vez.',
        'Puxe a bola para trás e solte, ou deslize na direção dos copos: escolha o que preferir em Configurações ou ao lado da mesa. Uma bola que cai num copo tira esse copo.',
        'Acerte os dois arremessos de uma vez e **as bolas voltam**: mais dois arremessos, enquanto você continuar acertando os dois.',
        'Uma vez por partida, no começo da sua vez ou de um par de bolas que voltam, com 6, 4, 3 ou 2 copos para mirar, **Reorganizar** junta os copos numa forma compacta.',
        'Duas regras da casa que uma sala (ou o Jogar sozinho) pode ligar: **Quique vale dois** e **Ilhas**: chame um copo que não encosta em nenhum outro, acerte e leve um segundo copo.',
        'Acerte o último copo deles e eles têm a **redenção**: arremessam até errar. Se esvaziarem os seus também, tem **prorrogação** com três copos para cada um; se não, você vence.',
        'Jogue sozinho contra o NotSoBot no Fácil, Normal ou Difícil, no seu navegador.',
        'Vencer soma 12 aos seus [pontos de jogo](guide:game-points), empatar 6 e perder 3. Partidas contra o NotSoBot não somam.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [
            {kind: 'text', text: 'Cup Toss é jogado em salas na Atividade do Discord do NotSoBot e no notsogames.com, como o [Flag Guesser](guide:flag-guesser).'},
            {kind: 'steps', items: [
              'Use `/games play` em um canal, ou toque em **Mess Around** no NotSoBot no lançador de apps do Discord e escolha **Jogos**.',
              'Na aba Jogos, escolha **Cup Toss**.',
              'Toque em **Jogar** em uma sala com um jogador esperando, use **Jogo rápido**, crie a sua com **Nova sala**, ou toque em **Jogar sozinho** para jogar contra o NotSoBot.',
              'Quando houver dois jogadores na sala (ou o anfitrião adicionar um NotSoBot), o anfitrião toca em **Começar jogo**. Quem entrar depois assiste.',
            ]},
            {kind: 'text', text: 'A mesa é desenhada em 3D, então precisa de um navegador ou aparelho com WebGL ligado.'},
          ],
        },
        {
          id: 'throwing',
          title: 'Arremessar',
          blocks: [
            {kind: 'text', text: 'Na sua vez você olha a mesa do seu lado, com a bola parada perto da parte de baixo. Há dois jeitos de arremessar; escolha um em **Arremesso**, nas **Configurações** da Atividade, ou com a chave embaixo da mesa.'},
            {kind: 'facts', items: [
              {label: 'Deslizar', value: 'Deslize em direção a um copo e levante o dedo em movimento. Um gesto curto faz a bola quicar. Um mais longo e rápido alcança a fileira do fundo.'},
              {label: 'Puxar e soltar', value: 'Toque na bola ou perto dela, puxe para trás, longe dos copos, e solte. O ângulo mira (puxe para baixo e para a esquerda para arremessar para a direita) e a distância é a força.'},
            ]},
            {kind: 'text', text: 'No teclado, **Esquerda** e **Direita** miram, segure **Espaço** ou **Enter** para carregar (a força sobe e depois desce de novo) e solte para arremessar. No controle, o analógico esquerdo mira, segure **A** para carregar e solte para arremessar.'},
            {kind: 'text', text: 'Um medidor curto ao lado da bola mostra a força e uma marca na mesa mostra a mira, mas nenhuma linha mostra onde ela vai cair: todo arremesso tem um pouco de tremida, e um mais forte tem mais.'},
            {kind: 'tip', text: '**Desistir**, a bandeira no alto da tela (no celular, no menu ⋮; no controle, **Start**), encerra a partida como derrota sua. Antes pergunta, numa caixa com **Continuar jogando**.'},
          ],
        },
        {
          id: 'cups',
          title: 'Copos e erros',
          blocks: [
            {kind: 'text', text: 'Cada lado tem um grupo de copos vermelhos no fundo da mesa, 10 em fileiras de 4, 3, 2 e 1 (ou 6 em fileiras de 3, 2 e 1), com a ponta para o meio. Você arremessa nos copos do outro lado; quando eles arremessam, a vista vira para o lado deles e você vê a bola vindo para os seus.'},
            {kind: 'list', items: [
              'Uma bola que cai dentro de um copo acerta ele: o copo sai pelo resto da partida. Os buracos ficam onde estão.',
              'Uma bola que bate na borda e sai, cai da mesa, para nela ou cai nos seus próprios copos é um erro.',
              'Seu nome no topo mostra quantos copos você ainda tem, com um desenho pequeno dos seus copos.',
            ]},
          ],
        },
        {
          id: 'balls-back',
          title: 'As bolas voltam',
          blocks: [
            {kind: 'text', text: 'Uma vez são dois arremessos. Acerte os dois e as bolas voltam: mais dois arremessos, na hora. Continua assim enquanto você acertar os dois de cada par. As duas bolas entre os nomes mostram em qual dos dois você está.'},
          ],
        },
        {
          id: 'rerack',
          title: 'Reorganizar',
          blocks: [
            {kind: 'text', text: 'Uma vez por partida cada um, no começo da sua vez ou de um par de bolas que voltam (não na redenção), você pode pedir para reorganizar: os copos que restam no grupo em que você arremessa se juntam numa forma compacta no fundo, sem buracos para a bola passar.'},
            {kind: 'list', items: [
              'Com 10 copos dá para reorganizar com 6, 4, 3 ou 2 copos; com 6 copos, com 4, 3 ou 2.',
              'Os copos ficam em triângulo (6 e 3), em losango (4) ou numa linha apontando para você (2).',
              'Toque em **Reorganizar** embaixo da mesa, **R** no teclado ou **Y** no controle. Quando não dá, o botão diz por quê.',
            ]},
          ],
        },
        {
          id: 'redemption',
          title: 'Redenção',
          blocks: [
            {kind: 'text', text: 'Acertar o último copo do outro lado não vence na hora. Eles têm a redenção: arremessam de novo e de novo, até errar.'},
            {kind: 'list', items: [
              'Se errarem antes de esvaziar os seus copos, você vence.',
              'Se acertarem todos os copos que você ainda tem, a partida vai para a prorrogação.',
            ]},
          ],
        },
        {
          id: 'overtime',
          title: 'Prorrogação e vitória',
          blocks: [
            {kind: 'text', text: 'Na prorrogação os dois grupos recomeçam com três copos cada, em triângulo. Quem teve a redenção arremessa primeiro, e é igual: dois arremessos por vez, as bolas voltam e redenção no fim. Pode haver outra prorrogação.'},
            {kind: 'list', items: [
              'Esvazie o outro grupo (e aguente a redenção deles) para vencer.',
              'Ficar sem tempo duas vezes seguidas, sair por mais de 15 segundos ou desistir perde a partida.',
            ]},
            {kind: 'text', text: 'Em **Jogar de novo**, os mesmos dois jogam de novo e quem perdeu arremessa primeiro.'},
          ],
        },
        {
          id: 'house-rules',
          title: 'Regras da casa',
          blocks: [
            {kind: 'text', text: 'Duas regras opcionais, desligadas a não ser que as configurações da sala (ou do Jogar sozinho) as liguem. O copo a mais é escolhido por quem jogou, entre os copos em que mira.'},
            {kind: 'list', items: [
              '**Quique vale dois.** Uma bola que quica na mesa e depois entra leva o seu copo e mais um.',
              '**Ilhas.** Um copo que não encosta em nenhum outro copo de pé é uma ilha. Uma vez por partida, antes de jogar, toque em **Ilha** (**I** no teclado, **X** no controle) e escolha o copo. Acertou esse copo, você leva um segundo; acertou outro, conta como sempre. **Desfazer** cancela a chamada antes de jogar.',
              'Para escolher um copo, toque nele (os que dá para escolher ficam acesos), ou use **Esquerda** e **Direita** com **Enter**, ou o analógico e **A** no controle. Se o seu tempo acabar, o copo mais solto do fundo é levado por você.',
              'Se o copo a mais for o último de pé, ele sai na hora.',
            ]},
          ],
        },
        {
          id: 'clock',
          title: 'O relógio por arremesso',
          blocks: [
            {kind: 'text', text: 'Cada arremesso tem um relógio, 15 segundos por padrão. Quando acaba, uma bola fraca que erra é arremessada por você. É um aviso: uma segunda vez seguida e você perde a partida. Arremessar você mesmo zera o aviso.'},
            {kind: 'text', text: 'Uma sala pode desligar o relógio, mas salas globais sempre jogam com um: com **Sem relógio**, usam 30 segundos. Enquanto um jogador reconecta, o relógio dele espera.'},
          ],
        },
        {
          id: 'solo',
          title: 'Jogando contra o NotSoBot',
          blocks: [
            {kind: 'text', text: '**Jogar sozinho** na lista de salas, com Cup Toss escolhido, começa na hora uma partida contra o NotSoBot, com 10 ou 6 copos. Roda no seu navegador: sem sala e sem relógio por arremesso. Na sua primeira partida você arremessa primeiro; depois, quem perdeu.'},
            {kind: 'list', items: [
              '**Fácil** arremessa em qualquer copo, erra bastante e nunca reorganiza. **Normal** mira no copo da frente e reorganiza quando sobram 4 ou menos. **Difícil** mira onde os copos estão mais juntos, então um quase pode cair dentro, e acerta mais da metade dos arremessos.',
              'Os arremessos dele têm o mesmo balanço que os seus: a mesma mesa, a mesma bola.',
              'Uma partida que você deixa pela metade fica guardada nesse aparelho: abra Jogar sozinho com as mesmas configurações e aperte **Continuar**.',
              'Partidas contra o NotSoBot não somam pontos de jogo nem contam no seu histórico. As suas vitórias contra cada nível e número de copos ficam guardadas, na sua conta quando você está conectado.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [
            {kind: 'text', text: 'Só o anfitrião muda isso, antes de uma partida começar ou depois que ela termina.'},
            {kind: 'facts', items: [
              {label: 'Copos', value: '**10** (o padrão) ou **6** de cada lado.'},
              {label: 'Relógio por arremesso', value: 'Sem relógio, 15 (o padrão), 30 ou 60 segundos por arremesso.'},
              {label: 'NotSoBot', value: 'Só em **Jogar sozinho**, no lugar do relógio: **Fácil**, **Normal** (o padrão) ou **Difícil**.'},
            ]},
            {kind: 'text', text: 'Puxar e soltar ou Deslizar é uma configuração sua, não da sala: cada jogador arremessa do seu jeito.'},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas, assistir e pontos',
          blocks: [
            {kind: 'text', text: 'As salas funcionam como as do Flag Guesser: deste servidor ou globais, com senha ou só para assistir, o anfitrião e o criador, remover pessoas e convites. Veja [as salas do Flag Guesser](guide:flag-guesser#rooms) para os detalhes.'},
            {kind: 'list', items: [
              'Uma sala tem dois lugares. Os outros assistem à partida ao vivo, de trás de quem está arremessando.',
              'O anfitrião pode preencher o lugar vazio com um NotSoBot (Fácil ou Normal). Uma partida contra ele não soma pontos.',
              'Vencer soma 12 aos seus [pontos de jogo](guide:game-points), empatar 6 e perder 3. Uma partida que termina em menos de 12 arremessos não soma, mas conta no seu histórico.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: '**Esquerda** e **Direita** (ou **A** e **D**) miram. Segure **Espaço** ou **Enter** para carregar e solte para arremessar; **Esc** cancela a carga. **R** é **Rearrumar** e **I** canta **Ilha**. Ao escolher um copo, Esquerda e Direita passam de um a outro e Enter ou Espaço escolhe.'},
              {label: 'Controle', value: 'O analógico esquerdo ou o direcional miram. Segure **A** para carregar e solte para arremessar. **Y** é **Rearrumar** e **X** canta **Ilha**. Ao escolher um copo, o analógico move, **A** escolhe e **B** para. **Start** é **Desistir**, que pergunta antes.'},
            ]},
          ],
        },
      ],
    },
    'dots-and-boxes': {
      title: 'Dots & Boxes',
      summary: 'De dois a quatro jogadores traçam linhas por turnos entre pinos. Feche uma caixa para ficar com ela e trace de novo. Quem tiver mais caixas vence.',
      quick: [
        'Na sua vez, trace uma linha entre dois pinos vizinhos, na horizontal ou na vertical: toque entre eles.',
        'Trace o quarto lado de uma caixa e ela é sua, marcada com o número do seu lugar, e você traça de novo. Uma linha pode fechar duas caixas de uma vez.',
        'Não dá para passar. No fim da partida cada linha entrega caixas a alguém, então entregue a corrente mais curta que puder.',
        'Quando todas as linhas estão traçadas, quem tiver mais caixas vence.',
        'De dois a quatro lugares. O anfitrião pode preencher os livres com NotSoBots, ou jogue sozinho contra um a três.',
        'Com dois jogadores, uma vitória soma 12 aos seus [pontos de jogo](guide:game-points), um empate 6 e uma derrota 3. Com três ou quatro, de 12 para o primeiro a 3 para o último.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [
            {kind: 'text', text: 'Dots & Boxes é jogado em salas na Atividade do Discord do NotSoBot e no notsogames.com, como o [Flag Guesser](guide:flag-guesser).'},
            {kind: 'steps', items: [
              'Use `/games play` em um canal, ou toque em **Mess Around** no NotSoBot no lançador de apps do Discord e escolha **Jogos**.',
              'Na aba Jogos, escolha **Dots & Boxes**.',
              'Toque em **Jogar** em uma sala com jogadores esperando, use **Jogo rápido**, crie a sua com **Nova sala**, ou toque em **Jogar sozinho** para jogar contra o NotSoBot.',
              'Quando houver de dois a quatro lugares ocupados, o anfitrião toca em **Começar jogo**: pessoas, ou pessoas e [NotSoBots](guide:dots-and-boxes#bots). Todos que estão na sala ganham um lugar; quem chegar depois assiste.',
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Traçar linhas',
          blocks: [
            {kind: 'text', text: 'O tabuleiro é um quadrado de pinos. Na sua vez, toque em qualquer ponto entre dois pinos vizinhos, na horizontal ou na vertical, e uma linha é encaixada na cor do seu lugar. Passe o ponteiro por um vão (ou segure) e a linha aparece fraca antes; se ela fecharia uma caixa, a caixa também fica tingida.'},
            {kind: 'text', text: 'No teclado, as setas andam entre os vãos, **Enter** ou **Espaço** traça e **Home** pula para uma caixa que você pode fechar. Um controle funciona igual: o direcional ou o analógico movem, **A** traça. **Start** é **Desistir**, que pergunta antes.'},
            {kind: 'tip', text: 'Cada lugar tem uma cor e um número. O número fica no seu nome lá em cima e marcado em cada caixa que você fecha, então o tabuleiro se lê sem as cores.'},
          ],
        },
        {
          id: 'boxes',
          title: 'Fechar caixas',
          blocks: [
            {kind: 'list', items: [
              'A linha que traça o quarto lado de uma caixa a fecha: a caixa é sua, não importa quem traçou os outros três.',
              'Fechar uma caixa quer dizer que você traça de novo, na hora. Feche outra e continua, enquanto continuar fechando.',
              'Uma linha entre duas caixas que já têm três lados cada fecha as duas de uma vez.',
              'Uma linha que não fecha nada encerra a sua vez.',
            ]},
          ],
        },
        {
          id: 'chains',
          title: 'Correntes',
          blocks: [
            {kind: 'text', text: 'No começo, trace linhas que não deem a uma caixa o terceiro lado. Cedo ou tarde não sobra nenhuma, e cada linha entrega algo ao próximo: uma corrente de caixas que ele pode fechar uma depois da outra.'},
            {kind: 'list', items: [
              'Quando tiver que entregar caixas, entregue a corrente mais curta.',
              'Quando levar uma corrente longa, você pode deixar as duas últimas caixas para o outro jogador com uma linha no meio. Ele leva duas e depois tem que abrir a próxima corrente para você.',
              'Não dá para passar, então quem controla as últimas correntes longas costuma vencer.',
            ]},
          ],
        },
        {
          id: 'winning',
          title: 'Vencer',
          blocks: [
            {kind: 'list', items: [
              'A partida acaba quando todas as linhas estão traçadas. Quem tiver mais caixas vence; os outros são classificados pelas caixas, e um empate divide a posição.',
              'Ficar sem tempo duas vezes seguidas, sair por mais de 15 segundos ou desistir deixa você fora. Com dois jogadores, você perde a partida. Com três ou quatro, suas caixas ficam no tabuleiro, os outros continuam e você fica em último.',
              'Vence o último jogador que continua na partida.',
            ]},
            {kind: 'text', text: 'Em **Jogar de novo**, quem ficou em último traça primeiro.'},
          ],
        },
        {
          id: 'clock',
          title: 'O relógio da vez',
          blocks: [
            {kind: 'text', text: 'Cada linha tem um relógio, 15 segundos por padrão. Quando acaba, uma linha segura é traçada por você, uma que não entrega caixa nenhuma se houver. É um aviso: uma segunda vez seguida e você fica fora. Traçar uma linha você mesmo zera isso.'},
            {kind: 'text', text: 'Uma sala pode desligar o relógio, mas salas globais sempre jogam com um: com **Sem relógio**, usam 30 segundos.'},
          ],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [
            {kind: 'text', text: 'Só o anfitrião muda isso, antes de uma partida começar ou depois que ela acaba.'},
            {kind: 'facts', items: [
              {label: 'Tabuleiro', value: '**3×3**, **4×4** (o padrão), **5×5** ou **6×6** caixas. Com três ou quatro jogadores, 5×5 ou 6×6 dá a todos mais linhas.'},
              {label: 'Relógio da vez', value: 'Sem relógio, 15 (o padrão), 30 ou 60 segundos por linha.'},
              {label: 'NotSoBots', value: 'Em **Jogar sozinho**, no lugar do relógio: de um a três, no **Fácil**, **Normal** (o padrão) ou **Difícil**. Numa sala, o anfitrião os adiciona na sala de espera ([lugares de NotSoBot](guide:dots-and-boxes#bots)).'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jogar contra o NotSoBot',
          blocks: [
            {kind: 'text', text: '**Jogar sozinho** na lista de salas, com Dots & Boxes escolhido, começa na hora uma partida contra um a três NotSoBots. Roda no seu navegador: sem sala e sem relógio.'},
            {kind: 'list', items: [
              '**Fácil** leva quase todas as caixas que vê e, se não, traça em qualquer lugar seguro. **Normal** leva todas as caixas, entrega a corrente mais curta e conta as correntes. **Difícil** também mantém o controle no final deixando para você as duas últimas caixas de uma corrente, e calcula o final exato.',
              'Partidas contra o NotSoBot não somam aos seus pontos de jogo, ao seu histórico nem às suas estatísticas de Dots & Boxes. Suas vitórias em cada nível ficam salvas na sua conta quando você está conectado.',
            ]},
          ],
        },
        {
          id: 'bots',
          title: 'Lugares de NotSoBot nas salas',
          blocks: [
            {kind: 'text', text: 'Os lugares livres de uma sala podem ser preenchidos com NotSoBots, para dois amigos jogarem uma partida de três lugares ou alguém começar sem esperar. Na sala de espera, o anfitrião escolhe **Fácil** ou **Normal** e toca em **Adicionar NotSoBot**. O botão na linha de um NotSoBot o tira de novo.'},
            {kind: 'list', items: [
              'Os NotSoBots de sala jogam no servidor, na sala, onde todos veem. Cada linha leva cerca de um segundo, um pouco menos a próxima caixa de uma corrente, para dar para acompanhar. Eles não têm relógio e nunca ficam fora.',
              'Quem entra numa sala de espera com todos os lugares ocupados toma o lugar do NotSoBot mais novo. Ninguém entra durante uma partida.',
              'NotSoBots nunca pontuam: nem pontos, nem histórico, nem estatísticas. Os jogadores são classificados só entre si. Sozinho com NotSoBots, a partida não soma pontos e conta como jogo solo no seu histórico.',
              'Os NotSoBots de sala jogam no **Fácil** ou **Normal**. O **Difícil** só existe em **Jogar sozinho**, no seu navegador.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas, assistir e pontos',
          blocks: [
            {kind: 'text', text: 'As salas funcionam como as do Flag Guesser: deste servidor ou globais, com senha ou só para assistir, o anfitrião e o criador, remover pessoas e convites. Veja [as salas do Flag Guesser](guide:flag-guesser#rooms) para os detalhes.'},
            {kind: 'list', items: [
              'Uma sala tem até quatro lugares. Todos os outros assistem à partida ao vivo.',
              'Com dois jogadores, uma vitória soma **12** aos seus [pontos de jogo](guide:game-points), um empate **6** e uma derrota **3**. Com três, **12**, **8** e **3** por posição; com quatro, **12**, **9**, **6** e **3**. Empatados numa posição ficam com a melhor, e uma partida em que todos empatam dá **6** para cada um. Uma partida com menos da metade das linhas do tabuleiro traçadas não soma nada, mas conta no seu histórico. O mesmo vale para uma partida com um convidado em qualquer lugar (alguém jogando sem entrar na conta): ninguém ganha pontos, e o histórico de quem está conectado conta a partida.',
              'Se o criador da sala ou um moderador remover um jogador no meio da partida, esse jogador fica fora e ninguém ganha pontos pela partida. Você não pode remover um jogador contra quem está jogando: desista ou feche a sala.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'As setas andam entre os vãos, **Enter** ou **Espaço** traça uma linha, e **Home** pula para uma caixa que você pode fechar.'},
              {label: 'Controle', value: 'O direcional ou o analógico esquerdo andam entre os vãos e **A** traça. **Start** é **Desistir**, que pergunta antes.'},
            ]},
          ],
        },
      ],
    },
    'sea-battle': {
      title: 'Sea Battle',
      summary: 'Dois jogadores escondem dez navios cada um e revezam para atirar nas águas do outro. Um acerto atira de novo. Afunde a frota inteira primeiro.',
      quick: [
        'Primeiro, posicione seus dez navios: um de 4 casas, dois de 3, três de 2 e quatro de uma. Eles ficam em linha reta, na horizontal ou na vertical, e nunca se tocam, nem na diagonal. **Embaralhar** posiciona para você.',
        'Depois vocês revezam para atirar numa casa das águas do outro. Um anel aberto é água, uma marca âmbar com um X é um acerto.',
        'Um acerto deixa você atirar de novo; um erro passa a vez.',
        'Acerte todas as casas de um navio e ele afunda: fica escuro, e a água em volta é marcada, porque ali não pode haver outro navio.',
        'Vence quem afundar primeiro os dez navios do outro. Numa sala **Salvo**, cada vez atira uma vez por navio que você ainda tem à tona.',
        'Uma vitória soma 12 aos seus [pontos de jogo](guide:game-points), um empate 6 e uma derrota 3.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [
            {kind: 'text', text: 'Sea Battle é jogado em salas na Atividade do Discord do NotSoBot e em notsogames.com, como o [Flag Guesser](guide:flag-guesser).'},
            {kind: 'steps', items: [
              'Use `/games play` num canal, ou aperte **Mess Around** no NotSoBot no lançador de apps do Discord e escolha **Games**.',
              'Na aba de jogos, escolha **Sea Battle**.',
              'Aperte **Jogar** numa sala com alguém esperando, use **Jogo rápido**, crie a sua com **Nova sala**, ou aperte **Jogar sozinho** para jogar contra o NotSoBot.',
              'Com os dois lugares ocupados (uma pessoa ou um [NotSoBot](guide:sea-battle#bots)), o anfitrião toca em **Começar jogo**. Os outros na sala assistem.',
            ]},
          ],
        },
        {
          id: 'placing',
          title: 'Posicionar sua frota',
          blocks: [
            {kind: 'text', text: 'Os dois jogadores posicionam ao mesmo tempo. Suas águas são a grade grande, dez por dez casas, com A a J no alto e 1 a 10 do lado. Seus navios esperam numa bandeja embaixo.'},
            {kind: 'list', items: [
              'A frota é sempre a mesma: um navio de 4 casas, dois de 3, três de 2 e quatro de uma.',
              'Arraste um navio da bandeja para as suas águas, ou toque nele e depois numa casa. Arraste um navio posicionado para mover, e toque nele para girar entre horizontal e vertical.',
              'Navios não podem se tocar, nem na diagonal. Um lugar que tocaria ou cobriria outro navio mostra um halo vermelho e não aceita o navio.',
              '**Embaralhar** posiciona a frota inteira ao acaso, **Limpar** devolve todos os navios à bandeja.',
              'Aperte **Pronto** quando os dez estiverem posicionados. O lugar do outro jogador diz **Posicionando** ou **Pronto**, e a batalha começa assim que os dois estão prontos.',
            ]},
            {kind: 'tip', text: 'Com relógio de vez, posicionar também tem relógio: 60 segundos. Quando acaba, quem não tiver frota recebe uma embaralhada e a batalha começa.'},
          ],
        },
        {
          id: 'firing',
          title: 'Atirar',
          blocks: [
            {kind: 'text', text: 'Na sua vez, a grade grande mostra as águas do outro jogador. Toque numa casa para atirar. Sua frota é a grade pequena embaixo; toque nela para ver grande até a vez mudar. Na vez do outro, a grade grande passa para a sua frota para você ver os tiros chegarem. Numa tela larga, as duas grades ficam lado a lado.'},
            {kind: 'list', items: [
              'Um anel branco aberto é água: não tem nada ali.',
              'Um disco âmbar com um X escuro é um acerto.',
              'Um acerto deixa você atirar de novo na hora. Um erro passa a vez.',
              'O último tiro deixa um contorno branco na casa.',
              'Não dá para atirar numa casa que já é conhecida.',
            ]},
            {kind: 'text', text: 'No teclado, as setas movem a mira, **Enter** ou **Espaço** atira, e **Tab** passa de uma grade para a outra. No controle é igual: o direcional ou o analógico miram, **A** atira, **LB** e **RB** trocam as grades. Ao posicionar, **R** ou **Y** gira um navio e **S** ou **X** embaralha. **Start** é **Desistir**, que pergunta antes.'},
          ],
        },
        {
          id: 'sinking',
          title: 'Afundar navios',
          blocks: [
            {kind: 'list', items: [
              'Quando todas as casas de um navio foram acertadas, ele afunda. Aparece como uma barra escura e chamuscada, então dá para ver o tamanho.',
              'As casas em volta de um navio afundado ficam marcadas como água (um pontinho), porque navios nunca se tocam. Não precisa atirar ali.',
              'A contagem da frota dele, ao lado da grade pequena, mostra quais tamanhos ainda estão à tona.',
            ]},
          ],
        },
        {
          id: 'salvo',
          title: 'Salas Salvo',
          blocks: [
            {kind: 'text', text: 'Numa sala com **Salvo**, cada vez atira uma vez por navio que você ainda tem à tona (nunca mais que as casas que faltam). Toque nessas casas (cada uma ganha um número; toque de novo para tirar) e aperte **Atirar**, ou **F** no teclado, **X** no controle.'},
            {kind: 'list', items: [
              'Todos os tiros caem juntos. Os navios que eles afundam afundam depois da salva inteira.',
              'A vez sempre passa, acertando ou não.',
              'Conforme seus navios afundam, suas salvas encolhem.',
            ]},
          ],
        },
        {
          id: 'winning',
          title: 'Vencer',
          blocks: [
            {kind: 'list', items: [
              'Vence quem afundar primeiro os dez navios do outro.',
              'Ficar sem tempo duas vezes seguidas, sair por mais de 15 segundos ou desistir faz você perder a partida.',
            ]},
            {kind: 'text', text: 'No fim as duas frotas aparecem, com os navios que ninguém achou. Em **Jogar de novo**, quem perdeu atira primeiro.'},
          ],
        },
        {
          id: 'clock',
          title: 'O relógio de vez',
          blocks: [
            {kind: 'text', text: 'Cada vez tem um relógio, 30 segundos por padrão, e um acerto começa um novo. Quando acaba, um tiro sai por você numa casa ao acaso (uma salva inteira numa sala Salvo). É um aviso: uma segunda vez seguida e você perde. Atirar você mesmo apaga o aviso.'},
            {kind: 'text', text: 'Uma sala pode desligar o relógio, mas salas globais sempre jogam com um: com **Nenhum**, usam 30 segundos.'},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [
            {kind: 'text', text: 'Só o anfitrião muda estes, antes de uma partida começar ou depois que ela termina.'},
            {kind: 'facts', items: [
              {label: 'Tiros', value: '**Clássico** (o padrão): um tiro por vez, e um acerto atira de novo. **Salvo**: um tiro por navio que você tem à tona, e a vez sempre passa.'},
              {label: 'Relógio de vez', value: 'Nenhum, 15, 30 (o padrão) ou 60 segundos por vez.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jogar contra o NotSoBot',
          blocks: [
            {kind: 'text', text: '**Jogar sozinho** na lista de salas, com Sea Battle escolhido, começa na hora uma partida contra o NotSoBot, Clássico ou Salvo. Roda no seu navegador: sem sala e sem relógio de vez.'},
            {kind: 'list', items: [
              '**Fácil** atira ao acaso até acertar e então termina esse navio. **Normal** também atira em xadrez pelo menor navio que resta e pula casas onde nenhum navio cabe. **Difícil** calcula onde cada navio que resta ainda poderia estar e atira na casa mais provável.',
              'Partidas contra o NotSoBot não somam aos seus pontos de jogo, às suas vitórias nem às suas estatísticas de Sea Battle. Suas vitórias em cada nível ficam salvas na sua conta quando você entra.',
            ]},
          ],
        },
        {
          id: 'bots',
          title: 'NotSoBot nas salas',
          blocks: [
            {kind: 'text', text: 'O lugar livre de uma sala pode ser ocupado pelo NotSoBot, assim dá para começar sem esperar. Na sala de espera, o anfitrião escolhe **Fácil** ou **Normal** e aperta **Adicionar NotSoBot**. O botão na linha dele o tira de novo.'},
            {kind: 'list', items: [
              'NotSoBots de sala jogam no servidor, onde todos veem. Cada tiro leva cerca de um segundo. Eles não têm relógio de vez.',
              'Quem entra numa sala de espera com os dois lugares ocupados fica no lugar do NotSoBot. Ninguém entra durante uma partida.',
              'Uma partida contra um NotSoBot não soma pontos e conta como partida solo no seu histórico. **Difícil** só existe em **Jogar sozinho**, no seu navegador.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas, assistir e pontos',
          blocks: [
            {kind: 'text', text: 'As salas funcionam como as do Flag Guesser: deste servidor ou globais, com senha ou só para assistir, o anfitrião e o criador, remover pessoas e convites. Veja [as salas do Flag Guesser](guide:flag-guesser#rooms) para os detalhes.'},
            {kind: 'list', items: [
              'Uma sala tem dois lugares. Os outros assistem à partida ao vivo: as águas dos dois jogadores e cada tiro, mas nunca um navio que não foi afundado.',
              'Uma vitória soma **12** aos seus [pontos de jogo](guide:game-points), um empate **6** e uma derrota **3**. Uma partida com menos de 20 tiros no total não soma nada, mas conta no seu histórico. O mesmo vale para uma partida com um convidado em qualquer lugar (alguém jogando sem entrar na conta).',
              'Se o criador da sala ou um moderador remover um jogador no meio da partida, esse jogador perde, e ninguém ganha pontos pela partida.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'As setas movem a mira, **Enter** ou **Espaço** atira e **Tab** passa de uma grade para a outra. Numa sala com Salvo, **F** atira a salva. Ao posicionar, Enter ou Espaço pega um navio e o solta, **R** o gira, **S** embaralha e **Esc** devolve o navio que você segura.'},
              {label: 'Controle', value: 'O direcional ou o analógico esquerdo miram e **A** atira. Numa tela estreita, **LB** e **RB** trocam as grades. Numa sala com Salvo, **X** atira a salva. Ao posicionar, **Y** gira um navio e **X** embaralha. **Start** é **Desistir**, que pergunta antes.'},
            ]},
          ],
        },
      ],
    },
    'darts': {
      title: 'Darts',
      summary: 'Dois jogadores alternam rodadas de três dardos num alvo 3D. Desconte de 501 ou 301 fechando no duplo, feche números no Cricket ou corra na Volta ao relógio.',
      quick: [
        'Cada turno dá direito a uma rodada de três dardos seguidos.',
        'Com **Deslize**, deslize em direção ao alvo. Com **Mira**, pressione o alvo, firme a mira e solte. Troque de estilo junto ao alvo ou em Configurações.',
        '**501** (padrão) e **301** descontam até zero. É preciso fechar num **duplo** ou no **centro interno** (50). Passar de zero, ficar em 1 ou zerar sem duplo é **estourar** e volta ao placar do início da rodada.',
        '**Cricket** disputa quem fecha **20, 19, 18, 17, 16, 15 e Centro** (três marcas cada: triplo vale 3, duplo 2, centro externo 1, centro interno 2) pontuando nos números que o oponente ainda não fechou.',
        '**Relógio** vai do **1** ao **20** em ordem e termina no **centro**.',
        'Vencer soma 12 [pontos de jogo](guide:game-points), empatar 6 e perder 3 (em partidas com pelo menos 12 dardos pontuados contra outra pessoa).',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [
            {kind: 'text', text: 'Darts roda em salas na Atividade do Discord do NotSoBot e no notsogames.com, como [Flag Guesser](guide:flag-guesser).'},
            {kind: 'steps', items: [
              'Use `/games play` num canal ou abra o NotSoBot no lançador de apps do Discord em **Jogos**.',
              'Escolha **Darts** na aba Jogos.',
              'Entre numa vaga livre, clique em **Jogo rápido** ou crie uma sala em **Nova sala**.',
              'Com dois lugares preenchidos (pessoas ou NotSoBots), o anfitrião clica em **Começar jogo**. Quem entrar depois assiste.',
            ]},
            {kind: 'text', text: 'O alvo e o voo dos dardos são renderizados em 3D, exigindo WebGL ativado no navegador.'},
          ],
        },
        {
          id: 'throwing',
          title: 'Arremessar',
          blocks: [
            {kind: 'text', text: 'Cada turno tem **três dardos**. Acertar direto num arame pode quicar o dardo para fora sem somar pontos.'},
            {kind: 'facts', items: [
              {label: 'Deslize (padrão)', value: 'Deslize em direção ao alvo. Incline o gesto para mirar à esquerda ou à direita. Deslize mais longe ou mais rápido para acertar mais alto.'},
              {label: 'Mira', value: 'Segure sobre o alvo para abrir a retícula e firmar a mão, arraste até a casa desejada e solte.'},
            ]},
            {kind: 'text', text: 'Troque entre **Deslize** e **Mira** quando quiser abaixo do alvo ou em **Configurações**. As teclas de cada um estão em [Teclado e controle](guide:darts#keys).'},
            {kind: 'tip', text: '**Desistir** (bandeira no topo ou **Start** no controle) encerra a partida como derrota após confirmar.'},
          ],
        },
        {
          id: '501-and-301',
          title: '501 e 301',
          blocks: [
            {kind: 'text', text: 'Os dois jogadores começam em **501** (ou **301**) e subtraem cada dardo até alcançar **0** exato.'},
            {kind: 'list', items: [
              '**Saída no duplo:** o dardo final que zera o placar precisa acertar um anel **duplo** ou o **centro interno** (50).',
              '**Estourar:** se o placar cair abaixo de 0, parar em **1** ou zerar sem duplo/centro interno, os três dardos da rodada são anulados e o placar volta ao valor anterior.',
              '**Entrada dupla (opcional):** ligada no **301** ou **501**, seus pontos só começam a valer depois de acertar um duplo ou centro interno.',
            ]},
          ],
        },
        {
          id: 'cricket',
          title: 'Cricket',
          blocks: [
            {kind: 'text', text: 'O Cricket usa apenas os números de **15 a 20** mais o **centro**. Cada acerto soma marcas:'},
            {kind: 'list', items: [
              '**Simples** vale 1 marca, **duplo** vale 2 e **triplo** vale 3 (fecha na hora). **Centro externo** vale 1 marca; **interno** vale 2.',
              '**3 marcas** fecham aquele número (`/` → `×` → `⊗` na barra acima do alvo).',
              'Depois que você fecha um número, novos acertos nele somam pontos (**20**, **19**, …, **25** no centro) enquanto o oponente ainda tiver menos de 3 marcas ali.',
              'Você vence o leg quando fechar todos os sete alvos e tiver pelo menos tantos pontos quanto o adversário.',
            ]},
          ],
        },
        {
          id: 'clock',
          title: 'Volta ao relógio',
          blocks: [
            {kind: 'text', text: 'Acerte os números de **1 a 20** em ordem estrita e finalize no **centro** (anel verde ou vermelho encerram o leg).'},
            {kind: 'list', items: [
              'Com **Duplos e triplos pulam** ativado (padrão), acertar um duplo no alvo atual avança **2** casas e um triplo avança **3**.',
              'Os pulos nunca passam do centro — você sempre precisa acertar o centro para vencer.',
            ]},
          ],
        },
        {
          id: 'legs',
          title: 'Legs e duração',
          blocks: [
            {kind: 'text', text: 'As partidas vão a **1 leg**, **Melhor de 3** (quem vencer 2) ou **Melhor de 5** (quem vencer 3). Quem perde um leg arremessa primeiro no seguinte.'},
          ],
        },
        {
          id: 'checkout',
          title: 'Dica de fechamento',
          blocks: [
            {kind: 'text', text: 'Com **Dica de fechamento** ativa no **501** ou **301** (e com a conta aberta caso haja Entrada dupla), rotas sugeridas de **2 a 170** aparecem na sua barra de arremesso conforme os dardos restantes.'},
          ],
        },
        {
          id: 'clock-timer',
          title: 'Relógio por lance',
          blocks: [
            {kind: 'text', text: 'Quem hospeda define **15 s** (padrão), **30 s**, **60 s** ou **Nenhum** (salas globais usam ao menos **30 s**). Esgotar o relógio faz um lance fraco para fora; dois estouros seguidos perdem a partida.'},
          ],
        },
        {
          id: 'solo',
          title: 'Jogar contra o NotSoBot',
          blocks: [
            {kind: 'text', text: 'Toque em **Jogar sozinho** em Darts para treinar no navegador contra o NotSoBot nos níveis **Fácil** (~35 de média), **Normal** (~55) ou **Difícil** (~75). Em salas também dá para adicionar bots Fácil ou Normal.'},
          ],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Regras', value: '501 (padrão), 301, Cricket ou Relógio.'},
              {label: 'Duração', value: '1 leg (padrão), Melhor de 3 ou Melhor de 5.'},
              {label: 'Entrada dupla', value: 'Desligada por padrão (em 501 e 301).'},
              {label: 'Duplos e triplos pulam', value: 'Ligado por padrão (no Relógio).'},
              {label: 'Relógio por lance', value: 'Nenhum, 15 s (padrão), 30 s ou 60 s.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos',
          blocks: [
            {kind: 'text', text: 'Vitória: **12**, empate: **6**, derrota: **3** [pontos de jogo](guide:game-points) quando a partida passa de **12 dardos pontuados** contra outra pessoa. Partidas solo ou contra NotSoBots não dão pontos.'},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'Com **Deslize**, **Esquerda** e **Direita** (ou **A** e **D**) miram; segure **Espaço** ou **Enter** para dar força e solte para lançar. Com **Mira**, as setas (ou **WASD**) movem a mira; segure Espaço ou Enter para firmá-la e solte para lançar. **Esc** cancela nos dois.'},
              {label: 'Controle', value: 'O analógico esquerdo ou o direcional miram (para cima e para baixo também com **Mira**). Segure **A** e solte para lançar. **Start** é **Desistir**, que pergunta antes.'},
            ]},
          ],
        },
      ],
    },
    'star-cluster-ball': {
      title: 'Star Cluster Ball',
      summary: 'Dois jogadores rolam esferas ladeira acima numa mesa de madeira inclinada em 5° até três arcos de sete caçapas. Encaçape ao lado de uma bola para 2× ou feche um vão entre duas para 3×.',
      quick: [
        'Role ladeira acima da sua faixa com **Puxar** (puxe para trás da bola e solte) ou **Deslize** (deslize para cima). Toque em **Topo** ou `V` quando quiser olhar os vãos por cima.',
        'Três arcos ficam na subida valendo **1**, **2** e **3** pontos base (`7` caçapas cada). Arco vazio paga **1× Abertura**; vizinho a uma bola paga **2× Vizinha**; no vão entre duas bolas paga **3× Vão**.',
        'Faça **Abertura**, **2× Vizinha**, **3× Vão** ou empurre uma bola na caçapa e **continue rolando**. Uma bola **Isolada 1×** num arco já ocupado ou erro passa a vez.',
        'Uma bola parada na rampa fora das caçapas fica **apoiada**: a sua bola apoiada mantém sua vez, e empurrar a bola apoiada do rival para dentro dá os pontos ao **dono dela**.',
        'Em **2 tempos** (padrão), os jogadores trocam as faixas esquerda/direita e cores no intervalo. Empates vão para o **desempate** alternado em morte súbita.',
        'Vencer soma 12 [pontos de jogo](guide:game-points), empatar 6 e perder 3 (ao menos 8 lances pontuados contra outra pessoa).',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começando uma partida',
          blocks: [
            {kind: 'text', text: 'Star Cluster Ball é jogado em salas na Atividade do Discord do NotSoBot e em notsogames.com, como [Flag Guesser](guide:flag-guesser).'},
            {kind: 'steps', items: [
              'Use `/games play` em um canal ou abra o NotSoBot pelo menu do Discord e escolha **Jogos**.',
              'Selecione **Star Cluster Ball** na aba Jogos.',
              'Entre num lugar livre, toque em **Jogo rápido** ou crie sua sala com **Nova sala**.',
              'Com dois lugares preenchidos (com alguém ou um NotSoBot), quem criou a sala toca em **Iniciar jogo**. Quem entrar depois assiste.',
            ]},
            {kind: 'text', text: 'Os dois jogadores dividem a mesa inclinada de 5°, separada na linha de saída entre faixa **esquerda** e faixa **direita**.'},
          ],
        },
        {
          id: 'rolling',
          title: 'Rolando e mirando',
          blocks: [
            {kind: 'text', text: 'Deslize lateralmente dentro da sua faixa para escolher o ponto de partida e solte a bola ladeira acima. A gravidade traz chutes fracos de volta pela rampa; tacadas anguladas quicam nas bordas laterais e pinos.'},
            {kind: 'facts', items: [
              {label: 'Puxar (padrão)', value: 'Pressione atrás da bola, puxe para baixo para regular força e ângulo pela faixa e solte.'},
              {label: 'Deslize', value: 'Deslize pela faixa para mirar e depois para cima sem levantar o dedo. Com um gesto mais longo ou rápido a bola alcança os encaixes mais altos.'},
              {label: 'Vista superior (V)', value: 'Toque no botão de vista abaixo do placar (ou pressione V) para ver as 21 caçapas de cima.'},
            ]},
            {kind: 'text', text: 'No teclado, `←` / `→` deslocam sua bola na faixa, **Q** / **E** giram a mira, e você segura **Espaço** para carregar e solta para lançar. Alterne entre **Puxar** e **Deslize** embaixo da mesa ou em Configurações.'},
            {kind: 'tip', text: 'O anfitrião pode definir a **Guia de mira** para **Linha curta** (padrão), **Arco completo** (mostra a curva da gravidade) ou **Desligada**.'},
          ],
        },
        {
          id: 'scoring',
          title: 'Arcos e bônus de grupo',
          blocks: [
            {kind: 'text', text: 'Cada arco tem **7 caçapas** enfileiradas na subida valendo **1**, **2** e **3**. Todas as bolas encaçapadas na mesa são compartilhadas: bolas do adversário também abrem bônus 2× e 3× para você.'},
            {kind: 'list', items: [
              '**Abertura (1× base):** encaçapar num arco vazio rende 1× os pontos do arco e dá **outra jogada**.',
              '**Vizinha (2× base):** cair logo ao lado de uma bola já encaixada multiplica por **2×** (`2`, `4` ou `6`) e **mantém a sua vez**.',
              '**Vão (3× base):** acertar o espaço vago entre duas bolas encaixadas multiplica por **3×** (`3`, `6` ou `9`) e **mantém a sua vez**.',
              '**Isolada (1× base):** cair a dois ou mais espaços de distância num arco já ocupado rende 1× e **encerra a sua vez**.',
              '**Erro:** bolas que voltam até o pé da rampa não pontuam e **passam a vez** (voltando para a caixa de retorno no modo Clássico).',
            ]},
            {kind: 'tip', text: 'Na sua vez, caçapas vazias que pagam **2×** ou **3×** brilham em destaque colorido no tabuleiro.'},
          ],
        },
        {
          id: 'perched',
          title: 'Bolas apoiadas',
          blocks: [
            {kind: 'text', text: 'Se uma bola parar equilibrada na madeira fora das caçapas, ela fica **apoiada**.'},
            {kind: 'list', items: [
              'Se a bola que você acabou de rolar ficar **apoiada**, você **ganha outra rolada** para empurrá-la ou aproveitar a posição.',
              'Acertar uma **bola apoiada do adversário** para dentro dá os pontos ao **dono dela** — cuidado para não entregar um 2× ou 3× de graça!',
              'Empurrar sua própria bola apoiada numa caçapa pontua normalmente para você e mantém sua sequência.',
            ]},
          ],
        },
        {
          id: 'economy',
          title: 'Suprimento e o Sino',
          blocks: [
            {kind: 'facts', items: [
              {label: '12 bolas fixas (padrão)', value: 'Cada jogador recebe 12 bolas por tempo. Quando as 24 são jogadas (ou as 21 caçapas enchem), o tempo termina.'},
              {label: 'Clássico + Sino', value: 'Os dois dividem um estoque de 12 bolas na caixa inferior: erros voltam para a caixa e encaçapar a última bola toca o Sino que encerra o tempo na hora.'},
            ]},
          ],
        },
        {
          id: 'halves',
          title: 'Tempos e desempate',
          blocks: [
            {kind: 'text', text: 'A partida padrão tem **2 tempos** (ou **1 tempo** para jogos rápidos). No intervalo, os arcos são limpos e os jogadores trocam as faixas esquerda/direita e cores das bolas.'},
            {kind: 'text', text: 'Se o placar terminar empatado ao fim do último tempo, começa um **desempate** em morte súbita alternando lances até alguém abrir vantagem na rodada.'},
          ],
        },
        {
          id: 'clock',
          title: 'Relógio por lance',
          blocks: [
            {kind: 'text', text: 'O anfitrião escolhe **Nenhum**, **15 s**, **30 s** (padrão) ou **60 s** por lance (salas globais exigem no mínimo 30 s). Estourar o tempo faz um lance automático reto; dois seguidos perdem a partida.'},
          ],
        },
        {
          id: 'solo',
          title: 'Jogando contra o NotSoBot',
          blocks: [
            {kind: 'text', text: 'Toque em **Jogar solo** em Star Cluster Ball para jogar offline no navegador contra o NotSoBot no nível **Fácil**, **Normal** ou **Difícil**. Em salas também dá para adicionar um NotSoBot.'},
          ],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Duração', value: '2 tempos (padrão, com troca no intervalo) ou 1 tempo.'},
              {label: 'Suprimento', value: '12 bolas fixas (padrão) ou Clássico + Sino.'},
              {label: 'Guia de mira', value: 'Linha curta (padrão), Arco completo ou Desligada.'},
              {label: 'Relógio por lance', value: 'Nenhum, 15 s, 30 s (padrão) ou 60 s.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos',
          blocks: [
            {kind: 'text', text: 'Vitória: **12**, empate: **6**, derrota: **3** [pontos de jogo](guide:game-points) com pelo menos **8 roladas** jogadas contra outra pessoa. Salas globais contra NotSoBots ajustam pontos pela dificuldade; salas de servidor com bots e solo não somam.'},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: '**Esquerda** e **Direita** (ou **A** e **D**) movem você pela sua pista, e **Q** e **E** giram o ângulo. Segure **Espaço** ou **Enter** para carregar e solte para rolar. **V** troca a câmera.'},
              {label: 'Controle', value: 'O analógico esquerdo ou o direcional movem você pela sua pista, e o analógico direito ou **LB** e **RB** giram o ângulo. Segure **A** para carregar e solte para rolar. **Start** é **Desistir**, que pergunta antes.'},
            ]},
          ],
        },
      ],
    },
    'bowling': {
      title: 'Boliche',
      summary: 'Role por 39 tábuas de bordo sobre padrões reais de óleo. Jogue de 2 a 4 pessoas por turnos ou rodadas simultâneas com proteção opcional, ou treine solo até 300.',
      quick: [
        'Escolha **Deslize** (deslize para cima para jogar) ou **Barra** (ajuste linha, efeito e solte na barra de força). Pressione `V` ou toque em **Pinos** para ver os pinos restantes de perto.',
        'Leia o **padrão de óleo**: **Casa** ajuda bolas anguladas a voltarem para o pocket, **Plano** exige precisão limpa e **Seco** faz a bola curvar bem cedo.',
        'Derrube os 10 pinos na bola 1 para um **Strike (`X`)** (soma as próximas 2 bolas) ou limpe na bola 2 para **Spare (`/`)** (soma a próxima bola). A 10ª rodada dá até **3 bolas**.',
        'O anfitrião escolhe **Turnos** ou ritmo **Simultâneo** em que todos jogam cada rodada juntos, além de **Proteção** de canaleta opcional (`0` pontos online com proteção).',
        'Empates seguem para um **desempate de 1 bola** em morte súbita. Treine em **Solo (0)** rumo aos 300 ou enfrente 1–3 NotSoBots.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começando uma partida',
          blocks: [
            {kind: 'text', text: 'Boliche é jogado em salas de 2 a 4 lugares (jogadores ou NotSoBots) na Atividade do Discord e em notsogames.com.'},
            {kind: 'steps', items: [
              'Abra **Jogos** no NotSoBot ou acesse **Salas** em notsogames.com e escolha **Boliche**.',
              'Entre numa vaga aberta, toque em **Jogo rápido** ou crie sua mesa com **Nova sala**.',
              'Com 2–4 lugares ocupados, o anfitrião clica em **Iniciar jogo**.',
            ]},
            {kind: 'text', text: 'Toque em **Jogar solo** para entrar no treino solo (0 rivais, busca aos 300) ou enfrentar de 1 a 3 NotSoBots.'},
          ],
        },
        {
          id: 'rolling',
          title: 'Controles e mira',
          blocks: [
            {kind: 'text', text: 'Comece no centro ou arraste a bola para o lado. Levante o dedo para deixá-la ali ou continue o movimento para jogar.'},
            {kind: 'facts', items: [
              {label: 'Deslize (padrão)', value: 'Deslize em direção aos pinos. Um gesto mais longo e rápido dá mais velocidade. Faça uma curva no final para dar efeito ou use o seletor antes de jogar.'},
              {label: 'Barra', value: 'Arraste para o lado para se posicionar e ajuste o efeito. Segure o botão ou a tecla **Espaço** e solte na força desejada.'},
              {label: 'Vista dos pinos (V)', value: 'Toque em **Pinos** (ou pressione V) para aproximar a câmera antes de matar um spare difícil.'},
            ]},
            {kind: 'text', text: 'Escolha o estilo de jogo junto à pista ou em Configurações.'},
          ],
        },
        {
          id: 'scoring',
          title: 'Pontuação e splits',
          blocks: [
            {kind: 'list', items: [
              '**Strike (`X`):** Todos os 10 pinos na primeira bola. Vale 10 mais as duas bolas seguintes.',
              '**Spare (`/`):** Limpar os pinos restantes na segunda bola. Vale 10 mais a próxima bola.',
              '**Split (`○`):** Deixar pinos separados de pé sem o pino 1 (ex.: `7–10`). Converter registra split convertido.',
              '**10ª rodada (ou 5ª):** Strike rende 2 bolas bônus e spare rende 1 bola bônus, até o máximo de **300** (ou **150** em 5 rodadas).',
            ]},
          ],
        },
        {
          id: 'oil',
          title: 'Padrões de óleo',
          blocks: [
            {kind: 'text', text: 'Cada padrão muda onde a bola desliza antes de encontrar o bordo seco perto dos pinos:'},
            {kind: 'facts', items: [
              {label: 'Casa (padrão)', value: 'Mais óleo no centro e bordas secas ajudam a bola com efeito a voltar para o pocket 1–3.'},
              {label: 'Plano', value: 'Óleo uniforme por toda a pista — premia controle de velocidade e leitura limpa.'},
              {label: 'Seco', value: 'Camada fina de óleo: a bola ganha atrito e curva bem mais cedo.'},
            ]},
          ],
        },
        {
          id: 'bumpers',
          title: 'Proteção de canaleta',
          blocks: [
            {kind: 'text', text: 'Ativar **Proteção** levanta grades nas duas canaletas para rebater bolas tortas de volta à pista. Partidas com proteção rendem **0 pontos de jogo online**.'},
          ],
        },
        {
          id: 'pace',
          title: 'Turnos vs Simultâneo',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Turnos (padrão)', value: 'Ordem clássica: cada jogador conclui sua rodada antes do próximo.'},
              {label: 'Simultâneo', value: 'Todos jogam a rodada atual ao mesmo tempo e a partida avança quando todos terminam ou o relógio zera.'},
            ]},
          ],
        },
        {
          id: 'rolloff',
          title: 'Desempate em morte súbita',
          blocks: [
            {kind: 'text', text: 'Em caso de empate no 1º lugar ao fim da partida, os empatados fazem um **desempate de 1 bola** (até 5 rodadas) num rack cheio.'},
          ],
        },
        {
          id: 'clock',
          title: 'Relógio',
          blocks: [
            {kind: 'text', text: 'O anfitrião escolhe **Nenhum**, **20 s**, **30 s** (padrão) ou **45 s**. Esgotar o relógio registra uma jogada automática na canaleta (0 pinos).'},
          ],
        },
        {
          id: 'solo',
          title: 'Treino solo e NotSoBots',
          blocks: [
            {kind: 'text', text: 'Escolha **Solo (0)** para treinar sozinho e bater seu recorde rumo aos 300, ou enfrente **1 a 3 NotSoBots** no nível **Fácil** (~100), **Normal** (~155) ou **Difícil** (~205).'},
          ],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Duração', value: '10 rodadas (padrão, máx. 300) ou 5 rodadas (máx. 150).'},
              {label: 'Ritmo', value: 'Turnos (padrão) ou Simultâneo.'},
              {label: 'Padrão de óleo', value: 'Casa (padrão), Plano ou Seco.'},
              {label: 'Canaleta', value: 'Livre (padrão) ou Proteção ativa (0 pontos).'},
              {label: 'Guia de mira', value: 'Curto (padrão), Curva ou Desligado.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos',
          blocks: [
            {kind: 'text', text: 'Partidas em salas sem proteção dão [pontos de jogo](guide:game-points) pela colocação final a partir de **4 jogadas**. Com **Proteção** ativa ou no modo solo offline rendem `0` pontos.'},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: '**Esquerda** e **Direita** (ou **A** e **D**) movem a sua tábua de saída, **Cima** e **Baixo** mudam o ângulo, e **Q** e **E** mudam o efeito. Segure **Espaço** ou **Enter** para carregar e solte para jogar. **V** troca a vista dos pinos.'},
              {label: 'Controle', value: 'O analógico esquerdo ou o direcional movem a sua tábua de saída, o analógico direito muda o ângulo, e **LB** e **RB** mudam o efeito. Segure **A** para carregar e solte para jogar. **Start** é **Desistir**, que pergunta antes.'},
            ]},
          ],
        },
      ],
    },
    'cornhole': {
      title: 'Cornhole',
      summary: 'Arremesse sacos dupla-face Lisa e Trava a 27 pés de distância. Jogue 1v1 ou Duplas 2v2 até 21 com cancelamento, Bust-21 e vento por rodada.',
      quick: [
        'Cada lado arremessa **4 sacos** por rodada alternando a vez. Quem tem a **honra** abre a rodada e mantém a ordem em caso de empate.',
        'Alterne entre face **Lisa** (lona que desliza pela tábua e empurra sacos adversários) e **Trava** (camurça que para firme ao pousar) antes de jogar.',
        'Ganhe **3 pts** por saco no buraco (direto ou empurrado) e **1 pt** por saco que terminar na tábua sem tocar o gramado.',
        'No modo **Cancelamento**, apenas o lado com maior pontuação na rodada soma a diferença (`|A - B|`). Ative **Bust-21** para voltar a `15` (ou `11` até 15 pts) se passar da meta.',
        'Jogue com **Deslizar** ou **Mira e barra**. Aperte `V` ou **Tábua** quando quiser inspecionar bloqueios perto do buraco.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começando uma partida',
          blocks: [
            {kind: 'text', text: 'Cornhole oferece **1v1 Individual** (2 assentos) e **Duplas 2v2** (4 assentos, parceiros em lados opostos 1 e 3 contra 2 e 4).'},
            {kind: 'steps', items: [
              'Abra **Jogos** no NotSoBot ou acesse **Salas** em notsogames.com e escolha **Cornhole**.',
              'Entre em um assento livre, adicione NotSoBots ou clique em **Jogo rápido**.',
              'Configure pontuação alvo (**21** ou **15**), **Cancelamento** ou **Direta**, **Bust-21**, **Vento** e **Duplas 2v2**, depois clique em **Iniciar**.',
            ]},
            {kind: 'text', text: 'Toque em **Jogar solo** para enfrentar o **NotSoBot** (1v1 ou Duplas 2v2) ou treinar no **Treino solo** buscando seu recorde de PPR.'},
          ],
        },
        {
          id: 'pitch',
          title: 'Campo e equipamento',
          blocks: [
            {kind: 'text', text: 'Tábuas oficiais de `2×4 pés` (`10°` de inclinação) ficam a **27 pés** entre frentes, com buraco de **6 polegadas** centrado a `9 polegadas` do topo. Saco que tocar a grama antes de subir na tábua vale **0** e é removido na hora.'},
          ],
        },
        {
          id: 'bag-sides',
          title: 'Faces Lisa e Trava',
          blocks: [
            {kind: 'text', text: 'Com **Faces Lisa e Trava** ativas, escolha a face antes do arremesso:'},
            {kind: 'facts', items: [
              {label: 'Lisa', value: 'Lona de baixo atrito: desliza rumo ao buraco e empurra sacos bloqueadores para dentro.'},
              {label: 'Trava', value: 'Camurça de alto atrito: freia rápido no impacto para plantar bloqueios diante do buraco.'},
            ]},
          ],
        },
        {
          id: 'scoring',
          title: 'Cancelamento e Bust-21',
          blocks: [
            {kind: 'list', items: [
              '**No buraco (`3 pts`):** Cai direto (**Airmail**), desliza (**Slide**) ou entra empurrado por outro saco (**Empurrão**).',
              '**Na tábua (`1 pt`):** Fica sobre a madeira ao fim da rodada sem ter tocado o chão.',
              '**Cancelamento (padrão):** Apenas o lado com mais pontos soma a diferença `Maior - Menor`; empate zera a rodada.',
              '**Bust-21:** Se ativo, passar da meta (`21` ou `15`) reduz de volta para **15** (ou **11**). Desligado, atingir ou passar vence na hora.',
            ]},
          ],
        },
        {
          id: 'doubles',
          title: 'Duplas 2v2',
          blocks: [
            {kind: 'text', text: 'Com **Duplas 2v2** ativo e **4 assentos**, assentos `1 e 3` enfrentam `2 e 4` de extremidades opostas a cada rodada, dividindo o mesmo placar da equipe.'},
          ],
        },
        {
          id: 'controls',
          title: 'Controles',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Deslizar (padrão)', value: 'Arraste para o lado para se posicionar e deslize em direção ao buraco. Um gesto curto deixa o saco perto da borda da frente. Um mais longo e rápido leva o saco mais longe.'},
              {label: 'Mira e barra', value: 'Arraste no campo para mirar ou use **A/D** e **W/S**. Toque uma vez para iniciar a barra e de novo para lançar. Também dá para usar **Espaço** duas vezes.'},
              {label: 'Visão da tábua (V)', value: 'Alterne **Arremessador / Tábua** (ou aperte `V`) para ver de perto o entorno do buraco.'},
            ]},
          ],
        },
        {
          id: 'wind',
          title: 'Vento',
          blocks: [
            {kind: 'text', text: 'Escolha **Sem vento**, **Brisa** (padrão) ou **Ventando**. O vento se mantém estável durante todos os 8 arremessos da rodada e muda entre rodadas.'},
          ],
        },
        {
          id: 'clock',
          title: 'Relógio do turno',
          blocks: [
            {kind: 'text', text: 'O anfitrião define **Sem limite**, **20 s**, **30 s** (padrão) ou **45 s**. Estourar o tempo lança um arremesso automático fora do alvo.'},
          ],
        },
        {
          id: 'solo',
          title: 'Treino solo e NotSoBots',
          blocks: [
            {kind: 'text', text: 'Jogue **Vs NotSoBot** (1v1 ou Duplas 2v2 no Fácil, Normal ou Difícil) ou faça **Treino solo** para acumular seu melhor PPR.'},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos',
          blocks: [
            {kind: 'text', text: 'Partidas em sala contra jogadores humanos ou NotSoBots globais rendem [pontos de jogo](guide:game-points) pela colocação após pelo menos **4 arremessos válidos**.'},
          ],
        },
      ],
    },
    'lawn-darts': {
      title: 'Dardos de Jardim',
      summary: 'Lance dardos macios com quatro aletas nos aros fincados no gramado. Jogue Clássico por cancelamento até 21 ou Na Mosca em 5/7 rodadas no 1v1 ou Duplas 2v2.',
      quick: [
        'Os lados alternam lances atrás da linha de falta: **2 dardos** por rodada no **Clássico** ou **3** no **Na Mosca**.',
        'Arremessos altos cravam em pé na grama; lances baixos deslizam após o impacto.',
        'Clássico marca **3 pts** no aro (`+5` opcional com bônus Na Mosca) e **1 pt** ao mais próximo dentro de `3.5 m`.',
        'Ative **Bust-21** para voltar a `15` (ou `10` em 15 pts) se ultrapassar. Aperte `V` para ver os aros de perto.',
      ],
      sections: [
        {id: 'starting', title: 'Começando', blocks: [{kind: 'text', text: 'Escolha **Clássico** (até 21 ou 15) ou **Na Mosca** (5 ou 7 rodadas), **Duplas 2v2** e **Vento** em Salas ou no **Jogar solo**.'}]},
        {id: 'throwing', title: 'Arremesso', blocks: [{kind: 'text', text: 'Dardos seguros de ponta macia arredondada: parábolas altas cravam no gramado; lances rasos quicam à frente.'}]},
        {id: 'modes', title: 'Clássico e Na Mosca', blocks: [{kind: 'text', text: '**Clássico** joga rodadas de 2 dardos com cancelamento até 21/15; **Na Mosca** soma pontos concêntricos 5 / 3 / 1 em 5 ou 7 rodadas.'}]},
        {id: 'scoring', title: 'Aros, cancelamento e Bust-21', blocks: [{kind: 'text', text: 'No aro vale 3 pts (5 no centro com bônus) ou 1 pt ao mais próximo até 3.5 m. Bust-21 reduz estouros.'}]},
        {id: 'doubles', title: 'Duplas 2v2', blocks: [{kind: 'text', text: 'Com **Duplas 2v2** e 4 jogadores, assentos 1 e 3 enfrentam 2 e 4 alternando rodadas.'}]},
        {id: 'controls', title: 'Controles', blocks: [{kind: 'facts', items: [{label: 'Deslizar / Barra', value: 'Arraste para o lado para se posicionar e deslize em direção ao aro. Um gesto mais longo ou rápido vai mais longe. Com a barra, toque uma vez para começar e de novo para lançar.'}, {label: 'Vista Aros (V)', value: 'Aperte `V` para alternar entre Arremessador e Vista dos Aros.'}]}]},
        {id: 'wind', title: 'Vento', blocks: [{kind: 'text', text: 'Sem vento, Brisa ou Ventando. O vento muda a cada rodada.'}]},
        {id: 'clock', title: 'Relógio do turno', blocks: [{kind: 'text', text: 'Opções: Sem limite, 20 s, 30 s ou 45 s por arremesso.'}]},
        {id: 'solo', title: 'Treino solo e NotSoBots', blocks: [{kind: 'text', text: 'Jogue **Vs NotSoBot** (1v1 ou Duplas 2v2) ou **Treino solo** direto no navegador.'}]},
        {id: 'rooms', title: 'Salas e pontos', blocks: [{kind: 'text', text: 'Partidas com ao menos **4 arremessos válidos** rendem [pontos de jogo](guide:game-points).'}]},
      ],
    },
    'bocce': {
      title: 'Bocha',
      summary: 'Role bolas Punto e jogue tacadas aéreas Volo spock no saibro com tabelas de carvalho. Lance o Pallino, use Medir e dispute até 12 ou 16.',
      quick: [
        'Quem tem a honra lança o **Pallino** amarelo após a linha central (2 tentativas).',
        'Alterne entre **Rolar** (`Punto`) e **Spock** (`Volo`, `Q`/`E`) para encostar ou espalhar bolas rivais.',
        'Joga sempre quem está **Fora** (mais longe do Pallino) até assumir **Dentro** ou ficar sem bolas.',
        'Ao fim da rodada, só quem está **Dentro** soma **1 pt por bola** mais próxima que a melhor rival (`+1` extra no **Bônus Bacio**).',
      ],
      sections: [
        {id: 'starting', title: 'Começando', blocks: [{kind: 'text', text: 'Configure alvo (**12** ou **16**), cancha (**Padrão 18 m** ou **Compacta 12 m**), **Bônus Bacio** e **Duplas 2v2**.'}]},
        {id: 'pallino', title: 'Lançando o Pallino', blocks: [{kind: 'text', text: 'Duas faltas seguidas posicionam o Pallino automaticamente no centro da zona válida.'}]},
        {id: 'shots', title: 'Punto (Rolar) e Volo (Spock)', blocks: [{kind: 'text', text: 'Use **Rolar** para aproximar com efeito ou **Spock** para atingir e espalhar bolas rivais.'}]},
        {id: 'scoring', title: 'Ordem e pontuação', blocks: [{kind: 'text', text: 'Apenas o lado mais próximo pontua ao fim da rodada. Tirar o Pallino da cancha anula a rodada.'}]},
        {id: 'measure', title: 'Vista Medir (M)', blocks: [{kind: 'text', text: 'Aperte **Medir** (`M`) no seu turno para conferir as distâncias exatas em milímetros até o Pallino.'}]},
        {id: 'doubles', title: 'Duplas 2v2', blocks: [{kind: 'text', text: 'Em Duplas 2v2 cada jogador rola 2 bolas por rodada em pontas alternadas.'}]},
        {id: 'controls', title: 'Controles', blocks: [{kind: 'facts', items: [{label: 'Deslizar / Barra', value: 'Arraste para o lado para se posicionar. Escolha **Rolar** ou **Spock** com **Q/E**. Deslize de leve até a bola pequena ou com força para afastar outra bola. Com a barra, toque uma vez para começar e de novo para lançar.'}, {label: 'Medir (M)', value: 'Aperte `M` para abrir a visão aérea com distâncias.'}]}]},
        {id: 'clock', title: 'Relógio do turno', blocks: [{kind: 'text', text: 'Opções: Sem limite, 20 s, 30 s ou 45 s por lance.'}]},
        {id: 'solo', title: 'Treino solo e NotSoBots', blocks: [{kind: 'text', text: 'Jogue contra o **NotSoBot** em 1v1 ou Duplas 2v2 ou pratique no **Treino solo**.'}]},
        {id: 'rooms', title: 'Salas e pontos', blocks: [{kind: 'text', text: 'Partidas com ao menos **4 bolas roladas** somam [pontos de jogo](guide:game-points).'}]},
      ],
    },
    'kubb': {
      title: 'Kubb (Xadrez Viking)',
      summary: 'Arremesse bastões cilíndricos de bétula para derrubar kubbs de campo e base do rival, execute o Inkast e derrube o Rei coroado por último.',
      quick: [
        'Cada time começa com **5 kubbs de base** e o **Rei** com coroa de 4 pontas no centro.',
        'Derrube todos os **kubbs de campo** do oponente antes da **linha de base** — derrubar base antes da hora a coloca de pé.',
        'No **Inkast**, devolva os kubbs derrubados para a metade rival (2 chances antes de kubb de penalidade).',
        'Kubbs de campo em pé adiantam sua **linha de vantagem** para mais perto do centro.',
        'Com todos os kubbs rivais derrubados, mire no **Rei** — derrubá-lo antes encerra o jogo com derrota.',
      ],
      sections: [
        {id: 'starting', title: 'Começando', blocks: [{kind: 'text', text: 'Escolha campo (**Padrão 5×8 m** ou **Curto 4×6 m**), **Inkast** (**Clássico** ou **Rápido**), **Abertura 2-4-6** e **Duplas 2v2**.'}]},
        {id: 'pieces', title: 'Peças de madeira', blocks: [{kind: 'text', text: 'Blocos quadrados de bétula com friso entalhado, seis bastões cilíndricos, estacas de canto e o Rei quadrado com coroa em V de 4 pontas.'}]},
        {id: 'turn-order', title: 'Bastões, campo primeiro e vantagem', blocks: [{kind: 'text', text: 'Com **Abertura 2-4-6**, o turno 1 usa 2 bastões, o 2 usa 4 e depois 6. Kubbs de campo em pé avançam sua linha de arremesso.'}]},
        {id: 'inkast', title: 'Inkast e penalidade', blocks: [{kind: 'text', text: 'Devolva kubbs derrubados em 2 tentativas ou o adversário posiciona um kubb de penalidade.'}]},
        {id: 'king', title: 'Derrubando o Rei', blocks: [{kind: 'text', text: 'Só após limpar todos os kubbs de campo e base rivais é permitido derrubar o **Rei** para vencer.'}]},
        {id: 'doubles', title: 'Duplas 2v2', blocks: [{kind: 'text', text: 'Assentos 1 e 3 contra 2 e 4 alternam turnos em equipe.'}]},
        {id: 'controls', title: 'Controles', blocks: [{kind: 'facts', items: [{label: 'Deslizar / Barra', value: 'Arraste para o lado para alinhar dois blocos e deslize em direção a eles. Um gesto mais longo ou rápido vai mais longe. Com a barra, toque uma vez para começar e de novo para lançar.'}, {label: 'Visões (V / M)', value: 'Aperte `V` para alternar **Arremessador / Campo** e `M` para abrir o **Mapa do Campo**.'}]}]},
        {id: 'wind', title: 'Vento', blocks: [{kind: 'text', text: 'Sem vento, Brisa ou Ventando. O vento atualiza a cada turno.'}]},
        {id: 'clock', title: 'Relógio do turno', blocks: [{kind: 'text', text: 'Opções: Sem limite, 20 s, 30 s ou 45 s.'}]},
        {id: 'solo', title: 'Jogando vs NotSoBot', blocks: [{kind: 'text', text: 'Enfrente o NotSoBot em 1v1 ou Duplas 2v2 direto no navegador.'}]},
        {id: 'rooms', title: 'Salas e pontos', blocks: [{kind: 'text', text: 'Partidas com ao menos **4 arremessos válidos** somam [pontos de jogo](guide:game-points).'}]},
      ],
    },
    'bingo': {
      title: 'Bingo',
      summary: 'Cada um joga as próprias cartelas contra um mesmo sorteio. Marque os números conforme saem e cante BINGO primeiro: cartelas de 75 bolas com uma figura para completar, ou cartelas de 90 com linhas e cartela cheia.',
      quick: [
        'O sorteador tira bolas numeradas do globo uma a uma. **Toque num número das suas cartelas** quando for cantado para marcá-lo. Os números cantados ficam no trilho para você conferir.',
        'Complete a figura da rodada em qualquer cartela e aperte **BINGO!** A primeira chamada válida abre uma janela curta em que entram os outros que terminaram a tempo.',
        'Vencer uma rodada de 75 bolas vale **3 pontos**. Em 90 bolas, uma linha vale **1**, duas linhas **2** e a cartela cheia **3**.',
        'Cantar BINGO com uma cartela incompleta é um **BINGO falso**: com o bloqueio ligado, essa cartela fica de fora das próximas **3 bolas**.',
        'Jogue até **4 cartelas** ao mesmo tempo. Escolha quantas no lobby e passe de uma para outra deslizando ou tocando durante a rodada.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [
            {kind: 'steps', items: [
              'Abra **Jogos** no NotSoBot ou visite **Salas** em notsogames.com e escolha **Bingo**.',
              'Escolha **75 bolas** ou **90 bolas**, o modo de **Figura**, o número de **Rodadas** e a **Velocidade do sorteio**, e aperte **Iniciar jogo**.',
              'Escolha quantas cartelas quer (**de 1 a 4**). Cada jogador escolhe as suas e os NotSoBots completam o salão.',
            ]},
            {kind: 'text', text: 'As salas comportam até **32 jogadores**. Toque em **Jogar solo** para um salão de NotSoBots no navegador ou para a **Cartela diária**.'},
          ],
        },
        {
          id: 'variants',
          title: '75 bolas e 90 bolas',
          blocks: [
            {kind: 'facts', items: [
              {label: '75 bolas', value: 'Uma cartela 5×5 sob B-I-N-G-O (B 1-15, I 16-30, N 31-45, G 46-60, O 61-75). O centro é livre. A rodada define uma figura e vence a primeira cartela que a completar.'},
              {label: '90 bolas', value: 'Uma cartela 3×9 com 15 números e espaços vazios, uma faixa de números por coluna. A rodada distribui três prêmios em ordem: **uma linha**, **duas linhas** e **cartela cheia**. O jogo continua depois de cada prêmio até alguém completar a cartela.'},
            ]},
          ],
        },
        {
          id: 'patterns',
          title: 'Figuras (75 bolas)',
          blocks: [
            {kind: 'list', items: [
              '**Linha:** qualquer fileira, coluna ou diagonal.',
              '**Quatro cantos:** as quatro casas dos cantos.',
              '**X:** as duas diagonais.',
              '**Moldura:** as 16 casas da borda.',
              '**Selo postal:** qualquer bloco 2×2 num canto.',
              '**Cartela cheia:** todas as casas da cartela.',
            ]},
            {kind: 'text', text: 'O centro livre sempre conta como marcado. O contador de cada cartela mostra quantas casas **faltam** para a figura atual.'},
          ],
        },
        {
          id: 'draft',
          title: 'Escolha da figura',
          blocks: [
            {kind: 'text', text: 'Com a **Escolha da figura** ligada (o padrão), a rodada 1 joga uma **linha**. Depois disso, **quem cantou primeiro numa rodada escolhe a figura da próxima** numa lista curta durante o resumo, sem poder repetir a que acabou de ser jogada. Se os 10 segundos acabarem, vale a próxima figura da rotação.'},
            {kind: 'text', text: '**Rotativa** joga Linha, Quatro cantos, X, Moldura, Selo postal e Cartela cheia, nessa ordem, e recomeça. **Fixa** joga a mesma figura em toda rodada, escolhida em **Regras da casa**.'},
          ],
        },
        {
          id: 'daubing',
          title: 'Marcar',
          blocks: [
            {kind: 'text', text: 'Toque numa casa (ou aperte `Enter` nela) cujo número já foi cantado para marcá-la. Uma casa **não** cantada não aceita marca. Dá para marcar atrasado enquanto o número já tiver saído, mas a rodada não espera por você.'},
            {kind: 'text', text: 'Com a **Marcação automática** (uma regra da casa, desligada por padrão) cada número cantado é marcado sozinho em todas as cartelas e só resta cantar BINGO.'},
          ],
        },
        {
          id: 'claiming',
          title: 'Cantar BINGO',
          blocks: [
            {kind: 'text', text: 'Aperte **BINGO!** numa cartela que complete a figura. A primeira chamada válida abre uma **janela de reivindicação** que dura até a próxima bola. Qualquer outra cartela que já estivesse completa nessa bola entra na mesma vitória, e cada vencedor recebe os pontos inteiros.'},
            {kind: 'text', text: 'A chamada é conferida com as bolas cantadas quando a janela abriu, então um número posterior não a salva. Se o **Bloqueio por BINGO falso** estiver ligado, cantar com uma cartela incompleta a bloqueia por 3 bolas. Suas outras cartelas continuam jogando.'},
          ],
        },
        {
          id: 'speed',
          title: 'Velocidade do sorteio',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Tranquila', value: 'Uma bola a cada 6 segundos.'},
              {label: 'Normal', value: 'Uma bola a cada 4 segundos.'},
              {label: 'Rápida', value: 'Uma bola a cada 2,5 segundos.'},
            ]},
            {kind: 'text', text: 'Se ninguém cantar até a última bola, a rodada termina 15 segundos depois sem vencedor.'},
          ],
        },
        {
          id: 'voice',
          title: 'Voz do sorteio',
          blocks: [
            {kind: 'text', text: 'Cada bola é cantada em voz alta no seu idioma (inglês, espanhol ou português). Desligue em **Som > Voz do sorteio** nos Ajustes. As bolas continuam aparecendo no trilho e no quadro de números.'},
          ],
        },
        {
          id: 'house-rules',
          title: 'Regras da casa',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Figura fixa', value: 'A figura jogada em toda rodada quando Figura é **Fixa**.'},
              {label: 'Marcação automática', value: 'Os números cantados são marcados sozinhos em todas as cartelas. Desligada por padrão.'},
              {label: 'Bloqueio por BINGO falso', value: 'Um BINGO falso bloqueia essa cartela por 3 bolas. Ligado por padrão.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jogar solo',
          blocks: [
            {kind: 'text', text: 'Escolha **Salão de bingo** para jogar contra de 5 a 20 NotSoBots de níveis variados com as mesmas regras e ajustes de uma sala, ou a **Cartela diária**. Os NotSoBots marcam no próprio ritmo, deixam passar um número ou outro no Fácil e cantam BINGO assim que terminam.'},
          ],
        },
        {
          id: 'daily',
          title: 'Cartela diária',
          blocks: [
            {kind: 'text', text: 'Cada dia UTC traz uma **cartela cheia de 75 bolas**, igual para todos e na velocidade Normal. Marque os 24 números com o **menor número de bolas** possível. Seu melhor resultado, sua precisão ao marcar e sua sequência diária ficam salvos na sua conta.'},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos',
          blocks: [
            {kind: 'text', text: 'Partidas em sala dão [pontos de jogo](guide:game-points) pela sua pontuação final. Os recordes do Bingo registram rodadas vencidas, cartelas cheias totais, seu BINGO mais rápido e sua precisão ao marcar.'},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'As setas andam pela sua cartela e **Espaço** ou **Enter** marca a casa. **Tab** e **Shift+Tab** vão para a cartela seguinte e a anterior. **B** canta BINGO! e **C** abre o quadro dos números cantados.'},
              {label: 'Controle', value: 'O direcional ou o analógico esquerdo andam pela sua cartela e **A** marca. **B** ou **Y** cantam BINGO!, **X** abre o quadro dos números cantados, e **LB** e **RB** vão para a cartela anterior e a seguinte.'},
            ]},
          ],
        },
      ],
    },
    'pool': {
      title: 'Pool',
      summary: 'Dois jogadores, ou duas duplas, se revezam numa mesa de sinuca vista de cima. Encaçape o seu grupo e depois a 8 na caçapa que você cantar, ou jogue bola 9 e encaçape a 9.',
      quick: [
        'Dois jogadores (ou duas duplas) se revezam na mesa. A sua vez continua enquanto você encaçapar uma bola sua numa tacada válida.',
        'Arraste no pano para mirar. Para dar a tacada, puxe o taco para trás ou arraste a barra de força ao lado da mesa para baixo e solte.',
        'Toque na pequena bola branca embaixo da mesa para dar efeito à tacada: em cima para seguir, embaixo para voltar, de lado para efeito lateral.',
        '**Bola 8** (o padrão): a primeira bola que você encaçapar depois da saída te dá as **lisas** (1-7) ou as **listradas** (9-15). Encaçape todas as suas, depois cante uma caçapa e encaçape a 8 nela.',
        '**Bola 9**: acerte sempre primeiro a bola de número mais baixo na mesa. Encaçape a 9 numa tacada válida para vencer.',
        'Uma falta (encaçapar a branca, não acertar nenhuma bola, acertar primeiro a bola errada, nada chegar a uma tabela) dá ao outro lado **bola na mão**: na bola 8 eles põem a branca atrás da linha de cabeceira (um ajuste da sala ou do modo solo permite qualquer ponto da mesa); na bola 9, em qualquer ponto da mesa.',
        'Vencer soma 12 aos seus [pontos de jogo](guide:game-points), empatar 6 e perder 3. Partidas contra o NotSoBot não somam.',
      ],
      ruleSets: {
        '8ball': [
          'Você (ou sua dupla) e o outro lado se revezam na mesa: a bola branca e 15 bolas numeradas. A sua vez continua enquanto você encaçapar uma das suas.',
          'Arraste no pano para mirar o taco, depois puxe ele para trás da branca e solte (ou arraste a barra de força). A sua tacada tem que acertar primeiro uma bola sua.',
          'Depois da saída a mesa está aberta: a primeira bola que você encaçapar te dá as **lisas** (1-7, de uma cor só) ou as **listradas** (9-15, com uma faixa de cor), e o outro lado fica com as outras.',
          'Encaçapar a branca, não acertar nada ou acertar primeiro uma das deles é falta: eles têm **bola na mão** e põem a branca atrás da linha de cabeceira (ou onde quiserem, se o ajuste Bola na mão da partida permitir).',
          'Encaçape todas as suas, depois cante uma caçapa e encaçape a 8 preta nela para vencer. A 8 antes da hora, em outra caçapa ou com a branca caindo junto perde.',
        ],
        '9ball': [
          'Você (ou sua dupla) e o outro lado se revezam na mesa: a bola branca e as bolas de 1 a 9. A sua vez continua enquanto você encaçapar qualquer bola numa tacada válida.',
          'Arraste no pano para mirar o taco, depois puxe ele para trás da branca e solte (ou arraste a barra de força).',
          'A branca tem que acertar primeiro a bola de número mais baixo na mesa. O que cair depois conta, onde quer que caia.',
          'Encaçapar a branca, não acertar nada ou acertar primeiro outra bola é falta: o outro lado tem **bola na mão**. Três faltas seguidas perdem a rodada.',
          'Encaçape a 9 numa tacada válida, até na saída, para vencer.',
        ],
      },
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [
            {kind: 'text', text: 'Pool é jogado em salas na Atividade do Discord do NotSoBot e no notsogames.com, como o [Flag Guesser](guide:flag-guesser).'},
            {kind: 'steps', items: [
              'Use `/games play` em um canal, ou toque em **Mess Around** no NotSoBot no lançador de apps do Discord e escolha **Jogos**.',
              'Na aba Jogos, escolha **Pool**.',
              'Toque em **Jogar** em uma sala com um lugar livre, use **Jogo rápido**, ou crie a sua com **Nova sala**.',
              'Quando houver dois jogadores na sala (quatro com **Duplas**), ou o anfitrião tiver preenchido os lugares vazios com NotSoBots, o anfitrião toca em **Começar jogo**. Quem entrar depois assiste.',
            ]},
            {kind: 'text', text: 'Você vê a mesa inteira de cima, com tabelas e caçapas: deitada na tela quando ela é larga, e em pé no celular, com o lado de onde você sai embaixo. Ela é desenhada em 3D, então precisa de um navegador ou aparelho com WebGL ligado.'},
          ],
        },
        {
          id: 'shooting',
          title: 'Dar a tacada',
          blocks: [
            {kind: 'text', text: 'Arraste ao redor da branca para girar o taco a partir do ângulo atual. Um clique ou toque mantém a mira no lugar. Para ajustar a mira com precisão, segure **Shift** ao arrastar ou mantenha um dedo parado e arraste com o outro.'},
            {kind: 'text', text: 'A barra ao lado da mesa mostra a força nos dois casos. Quanto mais você puxar, mais forte será a tacada. Solte para jogar ou volte ao ponto de partida para cancelar.'},
            {kind: 'facts', items: [
              {label: 'Puxar e soltar', value: 'Toque no taco e arraste para trás, afastando o taco da branca.'},
              {label: 'Barra de força', value: 'Arraste a barra ao lado da mesa para baixo.'},
            ]},
            {kind: 'text', text: 'No teclado, **Esquerda** e **Direita** miram (com precisão segurando **Shift**), segure **Espaço** ou **Enter** para carregar (a força sobe e depois desce de novo) e solte para tacar. No controle, o analógico esquerdo mira e o direito mira com precisão; segure **A** para carregar e solte para tacar, e **B** volta.'},
            {kind: 'text', text: 'Toda tacada tem um pouco de tremida, e uma mais forte tem mais, então uma linha perfeita não é bola caída na certa.'},
            {kind: 'tip', text: '**Desistir**, a bandeira no alto da tela (no celular, no menu ⋮; no controle, **Start**), encerra a partida como derrota sua. Antes pergunta, numa caixa com **Continuar jogando**.'},
          ],
        },
        {
          id: 'spin',
          title: 'Efeito',
          blocks: [
            {kind: 'text', text: 'A pequena bola branca embaixo da mesa é onde a ponta do taco vai bater nela. Toque num ponto dela, ou arraste o ponto, antes de tacar; o meio é sem efeito.'},
            {kind: 'list', items: [
              'Em cima: **seguir**. A branca continua rolando depois de bater numa bola.',
              'Embaixo: **puxar**. A branca volta na sua direção.',
              'Esquerda ou direita: **efeito lateral**. Muda o ângulo com que a branca sai de uma tabela.',
              'O efeito volta para o meio depois de cada tacada.',
              'No teclado, **S** passa as setas para o efeito (aperte de novo para mirar); no controle, **X**.',
            ]},
          ],
        },
        {
          id: 'eight-ball',
          title: 'Bola 8',
          blocks: [
            {kind: 'text', text: 'Bola 8 é a regra padrão. As 15 bolas começam num triângulo no fundo, com a 8 preta no meio. A saída é de trás da linha que cruza o lado de perto (a linha de cabeceira): ponha a branca ali e taque.'},
            {kind: 'list', items: [
              '**Uma saída válida** encaçapa uma bola ou leva pelo menos quatro bolas a uma tabela. Se não, o outro lado escolhe: **Rearrumar** e sair eles, ou **Jogar assim** de onde as bolas estão.',
              'A 8 encaçapada na saída: as bolas são arrumadas de novo e o mesmo lado sai.',
              '**Mesa aberta:** depois da saída, a primeira bola encaçapada numa tacada válida escolhe o seu grupo, **lisas** (1-7, de uma cor só) ou **listradas** (9-15, com uma faixa de cor), e o outro lado fica com as outras. Bolas encaçapadas na saída não escolhem.',
              'A sua vez continua enquanto você encaçapar uma das suas. Com a mesa aberta, qualquer bola menos a 8 pode ser acertada primeiro.',
              'Embaixo do seu nome ficam as bolas do seu grupo que ainda estão na mesa. Quando caírem todas, a 8 é sua.',
              'Só a 8 é cantada: as outras bolas contam onde quer que caiam.',
            ]},
            {kind: 'text', text: 'Para tacar na 8, primeiro **cante uma caçapa**: toque numa das seis caçapas (no teclado aperte **1** a **6**; no controle, **Y** passa por elas). Encaçape a 8 ali para vencer a rodada.'},
            {kind: 'text', text: 'Encaçapar a 8 antes de limpar o seu grupo, numa caçapa diferente da cantada, ou com a branca caindo junto, perde a rodada.'},
          ],
        },
        {
          id: 'nine-ball',
          title: 'Bola 9',
          blocks: [
            {kind: 'text', text: 'Com **Regras** em **Bola 9**, só as bolas de 1 a 9 ficam na mesa, num losango com a 1 na frente e a 9 no meio.'},
            {kind: 'list', items: [
              'A branca tem que acertar primeiro a **bola de número mais baixo** na mesa. As bolas que restam aparecem embaixo dos nomes, da menor para a maior.',
              'Qualquer bola encaçapada numa tacada válida mantém a sua vez, onde quer que caia: nada é cantado.',
              'Encaçape a **9** numa tacada válida para vencer a rodada, até na saída, e mesmo quando outra bola empurra ela para dentro.',
              'Três faltas seguidas perdem a rodada. As suas faltas seguidas aparecem ao lado do seu nome.',
              'Uma 9 encaçapada numa falta volta para o seu ponto no fundo da mesa.',
            ]},
          ],
        },
        {
          id: 'fouls',
          title: 'Faltas e bola na mão',
          blocks: [
            {kind: 'text', text: 'Isto é falta, nas duas regras:'},
            {kind: 'list', items: [
              'A branca cai numa caçapa.',
              'A branca não acerta nenhuma bola.',
              'A primeira bola que ela acerta não é uma que você pode acertar: uma do outro lado, a 8 antes de limpar o seu grupo, ou na bola 9 qualquer uma que não seja a mais baixa.',
              'Nada cai e nenhuma bola chega a uma tabela depois que a branca acerta uma.',
              'O relógio da tacada acaba.',
            ]},
            {kind: 'text', text: 'Depois de uma falta o outro lado tem **bola na mão**: põe a branca onde ela não encoste em outra bola: na bola 8, atrás da linha de cabeceira, a mesma da saída, a menos que a regra da casa **Bola na mão** esteja em Em qualquer lugar; na bola 9, em qualquer ponto da mesa. Arraste a branca para onde quiser; ela fica apagada onde não pode ficar, e os controles da tacada voltam quando ela está posta. No teclado, **P** passa as setas para mover ela.'},
            {kind: 'text', text: 'Bolas encaçapadas numa falta ficam dentro, só que a 8 perde a rodada, e na bola 9 a 9 volta para o seu ponto.'},
          ],
        },
        {
          id: 'aim-guide',
          title: 'O guia de mira',
          blocks: [
            {kind: 'text', text: 'O **Guia de mira** da sala é o mesmo para jogadores e espectadores. Se você mirar em uma bola que não pode acertar primeiro, a linha fica âmbar e vai até o ponto de contato. O guia oculta as trajetórias das duas bolas após o choque.'},
            {kind: 'text', text: 'Com o guia ligado, o número da primeira bola que você vai acertar aparece ao lado da mensagem de turno. Para conferir o número de qualquer bola, passe o cursor sobre ela ou toque e segure.'},
            {kind: 'facts', items: [
              {label: 'Completo', value: 'O padrão. Uma linha da branca até a primeira bola ou tabela que ela acertaria, uma bola fantasma onde elas se encontrariam, e linhas curtas para onde essa bola e a branca vão depois.'},
              {label: 'Curto', value: 'Só a linha e a bola fantasma.'},
              {label: 'Desligado', value: 'Só o taco.'},
            ]},
          ],
        },
        {
          id: 'doubles',
          title: 'Duplas',
          blocks: [
            {kind: 'text', text: 'Com **Duplas** ligado e quatro sentados, é dois contra dois. As equipes vão pelo lugar, um sim, um não: a **Equipe Estrela** e a **Equipe Lua**, cada uma com a sua marca ao lado dos nomes dos seus jogadores.'},
            {kind: 'list', items: [
              'Os parceiros se revezam na mesa por entradas: uma entrada dura enquanto a equipe continuar encaçapando, e a próxima entrada da equipe é do outro parceiro. A mesa roda assim: primeiro da Estrela, primeiro da Lua, segundo da Estrela, segundo da Lua.',
              'O grupo, as faltas seguidas e a bola na mão são da equipe.',
              'Lugares vazios podem ser NotSoBots. Uma partida só soma pontos quando há pessoas nas duas equipes.',
            ]},
          ],
        },
        {
          id: 'races',
          title: 'Corridas',
          blocks: [
            {kind: 'text', text: 'Com **Corrida** em 2 ou 3, uma partida tem várias rodadas: o primeiro lado a vencer essa quantidade vence a partida. A saída se reveza, e entre as rodadas a mesa mostra por alguns segundos como a última terminou. As rodadas vencidas aparecem ao lado dos nomes.'},
          ],
        },
        {
          id: 'clock',
          title: 'O relógio da tacada',
          blocks: [
            {kind: 'text', text: 'Cada tacada tem um relógio, 45 segundos por padrão. Quando ele acaba, é falta: o outro lado tem bola na mão. É um aviso: uma segunda vez seguida e você perde a partida (em Duplas, o NotSoBot assume o seu lugar). Tacar você mesmo zera.'},
            {kind: 'text', text: 'Uma sala pode desligar o relógio, mas as salas globais sempre jogam com um. Enquanto um jogador reconecta, o relógio dele espera.'},
          ],
        },
        {
          id: 'solo',
          title: 'Jogando contra o NotSoBot',
          blocks: [
            {kind: 'text', text: '**Jogar sozinho** na lista de salas, com Pool escolhido, começa na hora uma partida contra o NotSoBot: bola 8 ou bola 9, uma rodada só ou uma corrida até 2 ou 3, e **Duplas** se quiser (você e um parceiro NotSoBot contra dois NotSoBots). Roda no seu navegador: sem sala, sem relógio de tacada e com **Regras da casa** para a guia de mira (Desligado é o modo difícil) e a bola na mão da bola 8. Na sua primeira partida você sai; depois, sai o lado que perdeu.'},
            {kind: 'list', items: [
              '**Fácil** encaçapa cerca de um terço do que tenta. **Normal** encaçapa cerca de metade e joga pensando na próxima tacada. **Difícil** encaçapa três de cada quatro, tenta tabelas, deixa a branca para a próxima tacada e joga uma defesa quando não há nada.',
              'As tacadas dele rodam na mesma mesa que as suas e com as mesmas regras: as faltas dele dão bola na mão para você.',
              'Uma partida que você deixa pela metade fica guardada nesse dispositivo: abra Jogar sozinho com as mesmas opções e toque em **Continuar**.',
              'Partidas contra o NotSoBot não somam pontos de jogo nem contam no seu histórico. Suas vitórias contra cada nível e regra ficam guardadas, na sua conta se você estiver conectado. Desistir conta como derrota.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [
            {kind: 'text', text: 'Só o anfitrião muda isso, antes de uma partida começar ou depois que ela termina.'},
            {kind: 'facts', items: [
              {label: 'Regras', value: '**Bola 8** (o padrão) ou **Bola 9**.'},
              {label: 'Corrida', value: '**1** rodada (o padrão), **2** ou **3**.'},
              {label: 'Relógio da tacada', value: 'Nenhum, 30, 45 (o padrão) ou 60 segundos por tacada.'},
              {label: 'Guia de mira', value: '**Completo** (o padrão), **Curto** ou **Desligado**.'},
              {label: 'Bola na mão', value: 'Só bola 8. **Atrás da linha** (o padrão) ou **Em qualquer lugar**: onde a branca vai depois de uma falta. A bola 9 é sempre em qualquer lugar.'},
              {label: 'Duplas', value: 'Desligado por padrão. Dois contra dois; precisa de quatro sentados.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas, assistir e pontos',
          blocks: [
            {kind: 'text', text: 'As salas funcionam igual às do Flag Guesser: deste servidor ou globais, com senha ou só para assistir, o anfitrião e o criador, remover pessoas e convites. Veja [as salas do Flag Guesser](guide:flag-guesser#rooms) para os detalhes.'},
            {kind: 'list', items: [
              'Uma sala tem dois lugares, ou quatro com Duplas. Os outros assistem à partida ao vivo.',
              'O anfitrião pode preencher os lugares vazios com NotSoBots (Fácil ou Normal). Eles nunca ganham pontos.',
              'Vencer soma **12** aos seus [pontos de jogo](guide:game-points), empatar **6** e perder **3**. Uma partida que termina com menos de 6 tacadas no total não soma nada, mas conta no seu histórico. O mesmo vale para uma partida com pessoas de um lado só, ou com um convidado num lugar (alguém jogando sem entrar na conta).',
              'Sair por mais de 15 segundos, ou desistir, perde a partida. Se o criador da sala ou um moderador remover um jogador no meio da partida, esse jogador perde, e ninguém ganha pontos pela partida.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: '**Esquerda** e **Direita** miram, com **Shift** mais fino. Segure **Espaço** ou **Enter** para carregar e solte para tacar; **Esc** cancela. **S** abre o efeito, onde as setas movem a ponta do taco e Espaço ou Enter volta. **P** move a bola na mão: as setas a movem e Espaço ou Enter a coloca. Para cantar uma caçapa, aperte de **1** a **6**, ou **Cima** e **Baixo**.'},
              {label: 'Controle', value: 'O analógico esquerdo ou o direcional miram, e o analógico direito mira mais fino. Segure **A** para carregar e solte para tacar; **B** cancela. **X** abre o efeito e **Y** passa para a próxima caçapa ao cantar. Com bola na mão, **B** começa a movê-la e **A** a coloca. **Start** é **Desistir**, que pergunta antes.'},
            ]},
          ],
        },
      ],
    },
    'mahjong': {
      title: 'Mahjong',
      summary: 'Mahjong clássico de Hong Kong para 4 jogadores: compre, cante Chow/Pung/Kong e forme mãos com faan suficiente para bater.',
      quick: [
        'Quatro lugares jogam uma **Rodada Leste** ou uma partida **Completa** de 4 ventos. Quem distribui recebe **14 peças** e os outros três recebem **13**.',
        'Qualquer Flor (`1f`–`4f`) ou Estação (`5f`–`8f`) comprada vai para o lado e é reposta automaticamente do fim da muralha.',
        'Forme **4 grupos + 1 par** (Chow = sequência do mesmo naipe, Pung = trinca igual, Kong = quadra), ou **Sete pares** (se ativado) / **Treze órfãos**.',
        'Quando alguém descarta, qualquer jogador pode pedir **Vencer** (`W`), **Pung** (`P`) ou **Kong** (`K`). Só o próximo jogador na ordem pode pedir **Chow** (`C`).',
        'Para bater é preciso atingir o **faan mínimo** da sala (padrão **3 faan**, com limite de **10** ou **13**).',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começando uma mesa',
          blocks: [
            {kind: 'text', text: 'O Mahjong de Hong Kong sempre joga com **4 lugares** (pessoas e/ou NotSoBots). Preencha os assentos vagos com NotSoBots ou convide amigos e aperte **Começar**.'},
          ],
        },
        {
          id: 'tiles',
          title: 'As 144 peças',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Naipes (108)', value: 'Caracteres (`1m`–`9m`), Bolas (`1p`–`9p`) e Bambu (`1s`–`9s`), quatro cópias de cada.'},
              {label: 'Ventos (16)', value: 'Leste, Sul, Oeste, Norte (`1z`–`4z`), quatro cópias de cada.'},
              {label: 'Dragões (12)', value: 'Branco, Verde, Vermelho (`5z`–`7z`), quatro cópias de cada.'},
              {label: 'Bônus (8)', value: 'Quatro Flores (`1f`–`4f`) e quatro Estações (`5f`–`8f`), repostas automaticamente.'},
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Turnos e descartes',
          blocks: [
            {kind: 'steps', items: [
              'Seu turno começa comprando uma peça da muralha (14 na mão + combinações abertas).',
              'Se completar uma mão vencedora, toque em **Vencer** (`W`) por compra própria (*Zi Mo*), declare um **Kong** (`K`) ou descarte uma peça.',
              'Os descartes ficam visíveis na mesa e abrem uma breve janela de chamada.',
            ]},
          ],
        },
        {
          id: 'claims',
          title: 'Chamadas e prioridade',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Vencer (Sek Wu)', value: 'Prioridade máxima; se mais de um pedir vitória, vence o mais próximo na ordem de turno.'},
              {label: 'Pung / Kong', value: 'Podem ser pedidos sobre o descarte de qualquer oponente.'},
              {label: 'Chow (Seung)', value: 'Só pode ser pedido pelo jogador logo após quem descartou.'},
              {label: 'Roubar o Kong', value: 'Ao promover um Pung aberto para Kong, quem puder bater com essa peça pode reivindicá-la.'},
            ]},
          ],
        },
        {
          id: 'winning',
          title: 'Faan mínimo e vitória',
          blocks: [
            {kind: 'text', text: 'Sua mão precisa atingir ou superar o **faan mínimo** da sala (`1` ou `3`).'},
          ],
        },
        {
          id: 'faan',
          title: 'Valores comuns de faan',
          blocks: [
            {kind: 'facts', items: [
              {label: '1 faan', value: 'Mão comum (*Ping Wu*), Compra própria (*Zi Mo*), Mão fechada, Trinca de Dragão, Vento próprio, Vento da rodada, Flor/Estação própria, Sem bônus.'},
              {label: '2 faan', value: 'Todas as 4 flores ou todas as 4 estações.'},
              {label: '3 faan', value: 'Todas trincas (*Deoi Deoi Wu*), Um naipe com honras (*Wan Jat Sik*).'},
              {label: '4–7 faan', value: 'Sete pares (4, se ativado), Três dragões pequenos (5), Naipe único puro (7).'},
              {label: 'Mão limite (teto)', value: 'Três grandes dragões, Quatro ventos, Só honras, Só extremos, Treze órfãos, Nove portões, Quatro trincas fechadas, Quatro Kongs.'},
            ]},
          ],
        },
        {
          id: 'flowers',
          title: 'Flores e Estações',
          blocks: [
            {kind: 'text', text: 'Os assentos seguem a ordem dos ventos (**Leste = 1**, **Sul = 2**, **Oeste = 3**, **Norte = 4**). Sua Flor ou Estação vale **+1 faan** cada; ficar sem nenhum bônus também dá **+1 faan**.'},
          ],
        },
        {
          id: 'helper',
          title: 'Ajuda de esperas e Auto-passar',
          blocks: [
            {kind: 'text', text: 'Quando ativa, a **Ajuda de esperas** mostra as peças que fecham sua mão, quantas faltam na mesa e o total de faan. Use **Auto-passar** para pular Chows ou todas as chamadas automaticamente.'},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes da sala',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Duração', value: 'Rodada Leste (padrão) ou Completa (4 ventos).'},
              {label: 'Faan mínimo', value: '1 ou 3 faan (padrão).'},
              {label: 'Limite de faan', value: 'Teto de 10 faan (padrão) ou 13 faan.'},
              {label: 'Sete pares', value: 'Desligado (padrão) ou Ligado (4 faan).'},
              {label: 'Ajuda de esperas', value: 'Ligada (padrão) ou Desligada.'},
              {label: 'Relógios', value: 'Tempo de chamada (4 s / 6 s / 10 s) e Relógio do turno (Sem / 15 s / 30 s / 60 s).'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jogar sozinho',
          blocks: [
            {kind: 'text', text: 'Jogue uma mesa de 4 lugares no navegador contra três NotSoBots (**Fácil**, **Normal** ou **Difícil**) com salvamento automático local.'},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos de jogo',
          blocks: [
            {kind: 'text', text: 'Todas as salas têm 4 assentos. Os pontos distribuem **12 / 9 / 6 / 3** pela colocação final quando há ao menos duas pessoas na mesa.'},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: '**Esquerda** e **Direita** andam pela sua mão. **Enter** ou **Espaço** escolhe uma peça e outro toque a descarta; **Esc** a solta. Quando há uma chamada, **W** vence, **K** é Kong, **P** é Pung, **C** é Chow, e **Espaço** ou **Esc** passa. Na sua vez, **W** vence com a sua própria compra e **K** declara um Kong.'},
              {label: 'Controle', value: 'Na sua vez, o direcional ou o analógico esquerdo movem, **A** aperta e **B** volta. **Start** é **Desistir**, que pergunta antes.'},
            ]},
          ],
        },
      ],
    },
    'riichi': {
      title: 'Riichi Mahjong',
      summary: 'Autêntico Mahjong Riichi japonês para 4 jogadores com cincos vermelhos, controle de furiten, dora/ura-dora, pontuação han/fu e modo Treinador.',
      quick: [
        'Quatro assentos começam com **25.000 pontos** em partidas **Leste (`Tonpuusen`)** ou **Sul (`Hanchan`)**. Usa **136 peças** (sem flores ou estações).',
        'Toda mão vencedora exige ao menos **1 Yaku** (Dora e Cincos vermelhos somam han apenas com Yaku). Chamar **Chi**/**Pon**/**Kan aberto** abre sua mão.',
        'Declare **Riichi** com mão fechada em tenpai apostando **1.000 pontos**: ganha **+1 han**, libera **Ura-dora** e trava sua mão até vencer ou empatar.',
        'Atenção ao **Furiten**: você não pode dar **Ron** se alguma espera estiver nos seus descartes ou se deixou passar uma peça vencedora.',
        'Use **Regras e esperas** (ou **Treinador** em salas privadas/solo) e a tabela de **Yaku** na mesa para aprender esperas e descartes seguros.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começando uma mesa',
          blocks: [
            {kind: 'text', text: 'Riichi Mahjong reúne **4 jogadores** (pessoas ou NotSoBots), cada um com **25.000 pontos**. Preencha assentos vazios com NotSoBots ou convide amigos e aperte **Começar**.'},
          ],
        },
        {
          id: 'tiles',
          title: 'As 136 peças e Cincos vermelhos',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Naipes (108)', value: 'Caracteres (`1m`–`9m`), Círculos (`1p`–`9p`) e Bambu (`1s`–`9s`), quatro cópias de cada.'},
              {label: 'Cincos vermelhos (Aka Dora)', value: 'Por padrão há um `5m`, `5p` e `5s` vermelho (`+1 han` dora ao usar). Pode ser desativado.'},
              {label: 'Ventos e Dragões (28)', value: 'Leste, Sul, Oeste, Norte (`1z`–`4z`) e Dragão Branco, Verde, Vermelho (`5z`–`7z`), quatro de cada.'},
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Turnos, chamadas e Kuikae',
          blocks: [
            {kind: 'steps', items: [
              'Você compra da muralha viva automaticamente (as últimas **14 peças** formam a muralha morta de Dora e reposição de Kan).',
              'Monte 4 grupos + 1 par, **Sete pares** (`Chiitoitsu`) ou **Treze órfãos** (`Kokushi Musou`).',
              'Peça **Ron** (`R`), **Pon** (`P`) ou **Kan aberto** (`K`) de qualquer um; chame **Chi** (`C`) apenas do jogador à sua esquerda.',
              'Regra **Kuikae**: após chamar **Chi** ou **Pon**, você não pode descartar logo a mesma peça nem a ponta oposta da sequência.',
            ]},
          ],
        },
        {
          id: 'riichi',
          title: 'Declarando Riichi e Ippatsu',
          blocks: [
            {kind: 'text', text: 'Com **mão fechada**, ao menos **1.000 pontos** e **4+ peças** na muralha viva, arme **Riichi** antes de descartar em **tenpai**. O bastão de 1.000 pts vai para o centro até o próximo vencedor.'},
            {kind: 'list', items: [
              '**Ippatsu (`+1 han`):** Bata antes do próximo descarte sem nenhuma chamada no meio.',
              '**Duplo Riichi (`2 han`):** Declare Riichi já no primeiro descarte sem chamadas anteriores.',
            ]},
          ],
        },
        {
          id: 'yaku',
          title: 'Exigência de Yaku',
          blocks: [
            {kind: 'text', text: 'No Riichi toda mão vencedora precisa de **ao menos 1 Yaku**. Abra **Yaku** no topo da mesa a qualquer hora para consultar os 42 Yaku e seus valores fechada/aberta.'},
          ],
        },
        {
          id: 'furiten',
          title: 'Regras de Furiten',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Furiten de descarte', value: 'Uma das suas esperas está nos seus descartes — **só Tsumo**.'},
              {label: 'Furiten temporário', value: 'Você deixou passar um descarte vencedor — Ron fica bloqueado até seu próximo descarte.'},
              {label: 'Furiten de Riichi', value: 'Deixar passar uma vitória após declarar Riichi coloca em furiten permanente nessa mão (**só Tsumo**).'},
            ]},
          ],
        },
        {
          id: 'dora',
          title: 'Dora e Ura-dora',
          blocks: [
            {kind: 'text', text: 'A peça seguinte após cada indicador Dora revelado vale **+1 han** cada (novos indicadores abrem em Kans). Bater em Riichi revela **Ura-dora** ocultos.'},
          ],
        },
        {
          id: 'scoring',
          title: 'Han, Fu, Limites e empates especiais',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Limites', value: 'Mangan (`2.000` base), Haneman (`3.000`), Baiman (`4.000`), Sanbaiman (`6.000`), Kazoe/Yakuman (`8.000`).'},
              {label: 'Honba', value: 'Vitórias do distribuidor ou empates somam bastões Honba de **+300 pts** cada.'},
              {label: 'Nagashi Mangan', value: 'Se a muralha acabar e todos os seus descartes foram extremos/honras não chamados, pontua Mangan (se ativo).'},
              {label: 'Empates abortivos', value: 'Inclui **Nove Extremos**, **Quatro Ventos**, **Quatro Riichis**, **Quatro Kans** e **Triplo Ron**.'},
            ]},
          ],
        },
        {
          id: 'helper',
          title: 'Ajuda de regras e modo Treinador',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Regras e esperas', value: 'Destaca descartes em tenpai, contagem restante, avisos sem yaku, furiten e glossário interativo (salas globais).'},
              {label: 'Treinador', value: 'Inclui dicas de eficiência (shanten/ukeire), risco (`Segura`, `Suji`, `Uma chance`, `Risco`) e análise de deal-in (salas privadas e solo).'},
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Configurações da sala',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Duração e Cincos vermelhos', value: '**Leste** (padrão) ou **Sul** (`Hanchan`); **3 cincos vermelhos** ou Nenhum.'},
              {label: 'Opções da mesa', value: '**Tanyao aberto** (Sim), **Duplo Yakuman** (Não) e **Nagashi Mangan** (Sim).'},
              {label: 'Ritmo e Ajuda', value: 'Rápido (`5s+20s`), Normal (`10s+40s`), Calmo (`20s+90s`) ou Sem relógio (privadas). Salas globais limitam ajuda a **Regras e esperas**.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jogar sozinho',
          blocks: [
            {kind: 'text', text: 'Jogue uma mesa completa de 4 lugares no navegador contra três NotSoBots (**Fácil**, **Normal** ou **Difícil**) com modo Treinador e salvamento automático.'},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos de jogo',
          blocks: [
            {kind: 'text', text: 'Todas as salas têm 4 assentos. Os pontos distribuem **12 / 9 / 6 / 3** pela colocação final quando há ao menos duas pessoas na mesa.'},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: '**Esquerda** e **Direita** andam pela sua mão. **Enter** ou **Espaço** escolhe uma peça e outro toque a descarta; **Esc** a solta. Quando há uma chamada, **R** é Ron, **K** é Kan, **P** é Pon, **C** é Chi, e **Espaço** ou **Esc** passa. Na sua vez, **T** é Tsumo, **R** liga ou desliga o Riichi e **K** é Kan.'},
              {label: 'Controle', value: 'Na sua vez, o direcional ou o analógico esquerdo movem, **A** aperta e **B** volta. **Start** é **Desistir**, que pergunta antes.'},
            ]},
          ],
        },
      ],
    },
    'rummage': {
      title: 'Rummage',
      summary: 'Encontre objetos escondidos em dioramas ilustrados antes de todos. Jogue Corrida, Disputa, Jogo livre ou o Desafio diário UTC.',
      quick: [
        'Cada rodada esconde de **6 a 14 alvos** entre distrações em cinco cenários (**Escrivaninha**, **Sótão**, **Cozinha**, **Praia** ou **Espaço**).',
        'Na **Corrida**, todos procuram o mesmo cenário juntos; quem limpar antes com bônus de pioneiro vence.',
        'Na **Disputa**, o quadro é compartilhado: o primeiro toque leva cada item e errar trava por **1,5 segundo**.',
        'Dê zoom (`1×–2.6×`) com pinça, rolagem ou `+/-` e arraste para olhar atrás de móveis e objetos.',
        'Na Corrida, erros somam **3 segundos** e sua única **Dica** soma **15 segundos**. Vencer salas rende [pontos de jogo](guide:game-points).',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começando',
          blocks: [
            {kind: 'text', text: 'Rummage roda na Atividade do Discord e no notsogames.com — sozinho contra o relógio, no **Diário UTC** ou em salas.'},
            {kind: 'steps', items: [
              'Escolha **Rummage** no catálogo.',
              'Toque em **Jogar sozinho** para o Diário UTC ou jogo livre, ou abra uma sala de **Corrida** ou **Disputa**.',
            ]},
          ],
        },
        {
          id: 'modes',
          title: 'Corrida vs Disputa',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Corrida (padrão)', value: 'Todos procuram na mesma cena de forma independente. Quem achar cada alvo primeiro ganha bônus.'},
              {label: 'Disputa', value: 'Um único quadro compartilhado: o primeiro toque conquista o item e dá pontos (com bônus de sequência). Erros travam por 1,5 s.'},
            ]},
          ],
        },
        {
          id: 'clues',
          title: 'Estilos de dicas',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Silhuetas', value: 'Mostra o contorno escuro de cada item procurado na barra.'},
              {label: 'Nomes', value: 'Exibe os nomes de todos os alvos.'},
              {label: 'Temático', value: 'Pistas sem ambiguidade por cor, categoria ou o item intruso.'},
            ]},
          ],
        },
        {
          id: 'controls',
          title: 'Zoom e controles',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Toque e mouse', value: 'Toque ou clique para coletar. Use pinça ou rolagem para aproximar até `2.6×` e arraste para mover.'},
              {label: 'Teclado e controle', value: 'Setas ou analógico movem a mira, `Enter`/`A` toca, `H`/`Y` pede dica, `+`/`-`/`0` ajusta o zoom.'},
            ]},
          ],
        },
        {
          id: 'hints',
          title: 'Dicas e penalidades',
          blocks: [
            {kind: 'list', items: [
              'Na **Corrida** e no **Solo**, cada erro adiciona **3 segundos** ao relógio.',
              'Você tem **1 Dica** por rodada (+**15 segundos**) que acende um anel perto de um alvo restante.',
              'Na **Disputa**, dicas ficam desativadas e errar trava seus toques por **1,5 segundo**.',
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Solo e Diário UTC',
          blocks: [
            {kind: 'text', text: 'O **Diário UTC** muda toda meia-noite UTC com o mesmo cenário, pistas e semente para todos. Recordes e sequências salvam na sua conta.'},
          ],
        },
        {
          id: 'settings',
          title: 'Configurações da sala',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Modo e Dicas', value: '**Corrida** ou **Disputa**; **Silhuetas**, **Nomes** ou **Temático**.'},
              {label: 'Cenário e Alvos', value: '**Aleatório** ou fixo; **Rápido** (6), **Padrão** (10) ou **Lotado** (14) alvos.'},
              {label: 'Rodadas e Bots', value: '**1**, **3** ou **5** cenários. Até 3 NotSoBots (**Fácil** ou **Normal**) podem jogar sem pontuar.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Pontuação',
          blocks: [
            {kind: 'text', text: 'Corrida pontua conclusão, rivais superados e primeiros achados. Disputa soma cada coleta e um bônus ao primeiro lugar nos seus [pontos de jogo](guide:game-points).'},
          ],
        },
      ],
    },
    'word-duel': {
      title: 'Word Duel',
      summary: 'Corra para decifrar a palavra de 5 letras em 6 tentativas. Jogue em Duelo compartilhado, Sprint ou no Diário UTC.',
      quick: [
        'Cada palpite destaca letras no lugar exato em **verde** (com losango no canto) e em outra posição em **âmbar** (com anel).',
        'No **Duelo**, todos enfrentam a mesma palavra em **1, 3 ou 5 rodadas**; menos tentativas e velocidade rendem bônus.',
        'No **Sprint**, resolva palavras em sequência antes de o relógio de **90–180 s** zerar.',
        'Os oponentes veem apenas o seu padrão de cores, nunca as letras digitadas.',
        'Ative o **Modo difícil** para fixar letras verdes exatas e reutilizar as pistas amarelas.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começando',
          blocks: [
            {kind: 'text', text: 'Word Duel roda na Atividade do Discord e no notsogames.com — sozinho no **Diário UTC**, contra o NotSoBot ou em salas para até 32 jogadores.'},
            {kind: 'steps', items: [
              'Escolha **Word Duel** no catálogo de jogos.',
              'Selecione **Jogar sozinho** para o Diário UTC, **vs NotSoBot** ou **Sprint**, ou crie uma sala.',
            ]},
          ],
        },
        {
          id: 'modes',
          title: 'Duelo vs Sprint',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Duelo (padrão)', value: 'Todos buscam a mesma palavra de 5 letras em até 6 palpites. Tentativas extras rendem pontos e 1.º/2.º ganham bônus de velocidade.'},
              {label: 'Sprint', value: 'Rodada contínua em uma fila compartilhada. Cada palavra certa soma pontos na hora e abre a próxima até o tempo acabar.'},
            ]},
          ],
        },
        {
          id: 'clues',
          title: 'Lendo as pistas',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Verde + losango', value: 'Letra certa na posição exata.'},
              {label: 'Âmbar + anel', value: 'Letra está na palavra, mas em outra coluna.'},
              {label: 'Ardósia neutro', value: 'A letra não aparece na palavra (ou não há mais cópias dela).'},
            ]},
            {kind: 'tip', text: 'Os cards dos rivais exibem apenas cores e marcas, mantendo seus palpites privados até o fim da rodada.'},
          ],
        },
        {
          id: 'hard-mode',
          title: 'Modo difícil',
          blocks: [
            {kind: 'text', text: 'Com o **Modo difícil** ligado, toda letra **verde** precisa permanecer na mesma coluna e toda letra **âmbar** deve ser reutilizada.'},
          ],
        },
        {
          id: 'controls',
          title: 'Teclado e controles',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado e toque', value: 'Digite `A–Z`, aperte `Enter` para enviar e `Backspace` para apagar, ou toque no teclado na tela.'},
              {label: 'Controle', value: 'Analógico esquerdo ou direcional navegam no teclado, **A** digita, **X** apaga e **Y** envia.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Solo, bots e Diário UTC',
          blocks: [
            {kind: 'text', text: 'No modo solo você pode resolver o **Diário UTC** (com grade compartilhável e sequência salva), encarar **1 a 3 bots NotSoBot** (**Fácil**, **Normal** ou **Difícil**) ou jogar **Sprint**.'},
          ],
        },
        {
          id: 'settings',
          title: 'Configurações da sala',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Modo', value: '**Duelo** (1, 3 ou 5 rodadas) ou **Sprint** (1 rodada contínua).'},
              {label: 'Relógio e Modo difícil', value: '**90 s**, **120 s** ou **180 s** por rodada; **Modo difícil** Não ou Sim.'},
              {label: 'Bots', value: 'Até 3 NotSoBots (**Fácil** ou **Normal**) ocupam vagas sem tirar pontos.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Pontuação',
          blocks: [
            {kind: 'text', text: 'Duelo premia acertos com menos tentativas e rapidez (`8 − tentativas` mais bônus). Sprint soma por palavra resolvida. Partidas em sala rendem [pontos de jogo](guide:game-points).'},
          ],
        },
      ],
    },
    'press-run': {
      title: 'Press Run',
      summary: 'Uma corrida de digitação na gráfica. Todos compõem o mesmo texto, e a cópia limpa mais rápida vai primeiro para a prensa.',
      quick: [
        'Todos recebem o mesmo texto, que aparece durante o **3, 2, 1** para você ler antes.',
        'Digite na prova. Sua raia na pista se enche a cada letra composta.',
        'Em **Cópia limpa** um erro trava você até digitar a letra certa. Em **Rascunho** ele fica e custa **1 segundo**.',
        'Quando alguém cruza a linha, o resto tem **15 segundos** para terminar.',
        'Acentos são opcionais, a não ser que o anfitrião ligue **Acentos exatos**. Os sinais `¿` e `¡` de abertura entram sozinhos.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Como começar',
          blocks: [
            {kind: 'text', text: 'Press Run é uma corrida de 1 a 8 jogadores. Escolha **Press Run** na aba Jogos e crie uma sala ou escolha **Jogar sozinho**.'},
            {kind: 'steps', items: [
              'O anfitrião escolhe modo, texto e tamanho no saguão, e pode adicionar ritmistas do NotSoBot.',
              'Todos tocam em **Pronto**, e o anfitrião começa a corrida.',
              'O texto aparece com uma contagem de **3, 2, 1**. Digite desde a primeira letra assim que der a largada.',
            ]},
          ],
        },
        {
          id: 'typing',
          title: 'A prova e a pista',
          blocks: [
            {kind: 'facts', items: [
              {label: 'A prova', value: 'O texto em papel. As letras compostas escurecem, o cursor de latão marca a próxima e a prova avança uma linha por vez.'},
              {label: 'A pista', value: 'Uma raia por jogador. Cada raia se enche de tipos conforme o jogador avança, para você ver quem está na frente.'},
              {label: 'Velocidade', value: 'Palavras por minuto, contando cada palavra como **5 caracteres** em todos os idiomas. A precisão é a parte das teclas que estavam certas.'},
              {label: 'Backspace', value: 'Apaga uma letra. Colar texto está desligado.'},
            ]},
            {kind: 'tip', text: 'No celular o teclado ocupa metade da tela. A pista encolhe e a prova mantém sua linha à vista.'},
          ],
        },
        {
          id: 'modes',
          title: 'Modos',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Cópia limpa (padrão)', value: 'Um erro trava seu cursor até você digitar a letra certa. Ganha quem cruza primeiro.'},
              {label: 'Rascunho', value: 'Os erros ficam na linha. Cada um soma **1 segundo** ao seu tempo, e com menos de **85%** de precisão você fica sem posição.'},
              {label: 'Eliminação', value: 'Regras de Cópia limpa em uma série. O último de cada corrida sai, até sobrar um.'},
              {label: 'Errata', value: 'Algumas palavras saem erradas da prensa: invertidas, em maiúsculas, borradas ou com uma letra dobrada. Digite como aparecem.'},
            ]},
            {kind: 'text', text: '**Morte súbita** (Cópia limpa, Eliminação e Errata): seu primeiro erro encerra sua corrida.'},
          ],
        },
        {
          id: 'accents',
          title: 'Acentos e idiomas',
          blocks: [
            {kind: 'text', text: 'Há textos em inglês, espanhol e português, e a sala toda digita no mesmo idioma. A letra sem acento vale pela acentuada (`a` por `á`), a não ser que o anfitrião ligue **Acentos exatos**. Os sinais `¿` e `¡` de abertura entram sozinhos.'},
          ],
        },
        {
          id: 'solo',
          title: 'Jogar sozinho',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Treino', value: 'Corra contra até 3 ritmistas do NotSoBot (**Fácil**, **Normal** ou **Difícil**) em qualquer modo, quantas vezes quiser.'},
              {label: 'Edição do dia', value: 'Um texto por dia (UTC) para todos em cada idioma. Sua primeira corrida do dia conta no placar.'},
              {label: 'Corrida fantasma', value: 'Corra contra sua melhor corrida em um texto, ou uma do placar de hoje, que avança ao seu lado como um fantasma.'},
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes da sala',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Texto', value: '**Trecho** (trechos originais curtos com pontuação) ou **Palavras soltas** (palavras comuns, sem pontuação).'},
              {label: 'Tamanho', value: '**Curto** (cerca de 30 palavras), **Médio** (cerca de 60) ou **Longo** (cerca de 100).'},
              {label: 'Corridas', value: '1, 3 ou 5 corridas em uma série. Eliminação sempre tem uma corrida a menos que o número de jogadores.'},
              {label: 'Idioma', value: 'Inglês, espanhol ou português. Uma sala nova começa no idioma de quem a cria.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Pontuação e pontos',
          blocks: [
            {kind: 'text', text: 'Cada corrida paga pela posição: **10, 7, 5, 4, 3, 2, 1**. O relógio da corrida é o do servidor, e uma corrida mais rápida do que qualquer pessoa digita não conta. Uma corrida com duas ou mais pessoas dá [pontos de jogo](guide:game-points).'},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'Digite o texto como está escrito. **Backspace** volta uma letra. Colar está desligado.'},
              {label: 'Controle', value: 'Este jogo se joga no teclado e não tem comandos de controle.'},
            ]},
          ],
        },
      ],
    },
    'hangman': {
      title: 'Hangman',
      summary: 'Descubra a palavra oculta antes que o boneco de giz seja completado. Disputa simultânea, mestre rotativo com palavra própria ou turnos no mesmo quadro.',
      quick: [
        'Cada letra errada desenha um traço (**cabeça, tronco, braço esq., braço dir., perna esq., perna dir.** — ou chapéu e cachecol com **8 erros**).',
        'Letras certas preenchem todas as posições na hora; **Chutar palavra** envia a resposta inteira de uma vez.',
        'Acertar faltando **2 ou mais letras únicas** rende o bônus **+15 Palpite direto**; errar a palavra custa **1 erro**.',
        'Jogue **Corrida** simultânea, **Mestre rotativo** (palavra secreta + dica opcional) ou **Turnos compartilhados**.',
        'A categoria aparece quando ativada pela sala, com bots NotSoBot e modos solo no navegador.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começando',
          blocks: [
            {kind: 'text', text: 'Hangman roda na Atividade do Discord e no notsogames.com — solo em **Sequência infinita**, **Diário UTC**, **vs NotSoBot** ou **Passe e jogue**, ou em salas de **1 a 16 jogadores**.'},
            {kind: 'steps', items: [
              'Escolha **Hangman** no catálogo de jogos.',
              'Selecione **Jogar sozinho** ou crie/entre em uma sala multijogador.',
            ]},
          ],
        },
        {
          id: 'modes',
          title: 'Modos de jogo',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Corrida simultânea (padrão)', value: 'Todos tentam a mesma palavra juntos no relógio (**60–120 s**). Menos erros e mais velocidade rendem mais pontos.'},
              {label: 'Mestre rotativo', value: 'A cada rodada outro jogador tem **25 s** para definir uma palavra (**3–24 caracteres**, pelo menos **3 letras**, espaços ou hífens opcionais) e uma dica opcional de **32 caracteres** para os outros decifrarem.'},
              {label: 'Turnos compartilhados', value: 'Os jogadores se revezam em turnos de **15 s** no mesmo quadro. Cada letra revelada vale **+10**.'},
            ]},
          ],
        },
        {
          id: 'guessing',
          title: 'Letras e Palpite direto',
          blocks: [
            {kind: 'text', text: 'Digite ou toque em `A–Z` para testar uma letra. Quando restarem **2 ou mais letras únicas**, use **Chutar palavra** pelo bônus **+15 Palpite direto** — se errar, conta **1 erro**.'},
          ],
        },
        {
          id: 'scoring',
          title: 'Pontuação',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Corrida e Mestre', value: '**100 pts** base ao resolver, **+15** por erro não usado, **+15** Palpite direto e **+25/+10** para 1.º/2.º (ou **+5** por letra única revelada, até **30**, se não resolver). O mestre ganha **+25** por jogador eliminado mais **+5** por erro causado (máx. **160**).'},
              {label: 'Turnos compartilhados', value: '**+10** por letra revelada e **+50** de bônus para quem fecha (**+15** extras se restavam **>= 2** letras únicas).'},
            ]},
          ],
        },
        {
          id: 'controls',
          title: 'Teclado e controles',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado e toque', value: 'Pressione `A–Z` para chutar uma letra, clique em **Chutar palavra** para digitar tudo (`Enter` envia, `Esc` cancela) ou toque no teclado na tela.'},
              {label: 'Controle', value: 'Direcional / analógico navega nas teclas, **A** chuta letra, **Y** alterna Chutar palavra.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Modos solo e Diário UTC',
          blocks: [
            {kind: 'text', text: 'No navegador você pode jogar **Sequência infinita**, **Diário UTC** (um por dia com resumo copiável), **vs NotSoBot** (1–3 bots) e **Passe e jogue 2P** local.'},
          ],
        },
        {
          id: 'settings',
          title: 'Configurações da sala',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Modo, rodadas e relógio', value: '**Corrida**, **Mestre** ou **Turnos** em **3, 5 ou 7 rodadas** (**60, 90 ou 120 s**).'},
              {label: 'Banco e erros', value: 'Escolha entre **9 categorias** (ou `Todas`), **Fácil / Médio / Difícil**, **6 ou 8 erros máx.** e mostrar ou ocultar categoria.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Pontos e convites',
          blocks: [
            {kind: 'text', text: 'Partidas em sala convertem pontuação em [pontos de jogo](guide:game-points). Você pode completar vagas com NotSoBot em Corrida ou Turnos.'},
          ],
        },
      ],
    },
    'lentil-sort': {
      title: 'Lentil Sort',
      summary: 'Separe lentilhas laranjas e arroz branco misturados com hashis de bambu em mesas cooperativas, corridas Versus ou partidas solo.',
      quick: [
        'Empurre as lentilhas laranjas para a bandeja esquerda e o arroz branco para a direita sem misturar os lados.',
        'No desktop, clique e arraste para varrer com os hashis, segure Shift ou clique direito para alternar entre Concha e Pinça, e role para ajustar a abertura.',
        'Em telas de toque, arraste com um dedo em Concha ou Pinça, ou use dois dedos para pinçar e levar grãos direto entre as bandejas.',
        'Escolha Cooperativo para organizar uma mesa compartilhada ao vivo, ou Versus para disputar montes idênticos.',
        'A pureza mede o quão limpas estão as bandejas; chegue a **100%** organizado sem misturas para limpar o tabuleiro.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começando uma partida',
          blocks: [
            {kind: 'text', text: 'Abra uma sala de Lentil Sort no notsogames.com ou no Discord com `/games play`, entre em uma sala aberta ou clique em **Jogar sozinho**.'},
            {kind: 'steps', items: [
              'Escolha **Cooperativo** (mesa compartilhada para 1–4 jogadores) ou **Versus** (corrida em tabuleiros com a mesma semente).',
              'Escolha o tamanho do monte (**Pequeno**, **Clássico**, **Grande** ou **Gigante**) no lobby.',
              'Separe todas as lentilhas laranjas para a esquerda e o arroz branco para a direita.',
            ]},
          ],
        },
        {
          id: 'controls',
          title: 'Controles dos hashis',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Mouse', value: 'Arraste para varrer os grãos; segure **botão direito** ou **Shift** para Pinça precisa; use a roda do mouse para abrir ou fechar os hashis.'},
              {label: 'Um dedo (toque)', value: 'Arraste pelo tapete no modo **Concha** ou **Pinça**, ou troque a abertura (`Estreito`, `Médio`, `Largo`) na barra inferior.'},
              {label: 'Dois dedos (toque)', value: 'Coloque dois dedos no tapete para controlar as duas pontas direto: junte os dedos para pegar grãos e solte na bandeja.'},
            ]},
          ],
        },
        {
          id: 'modes',
          title: 'Salas Cooperativo e Versus',
          blocks: [
            {kind: 'list', items: [
              '**Mesa Compartilhada (Cooperativo):** Até 4 jogadores dividem o mesmo tapete ao vivo e veem os hashis de todos em tempo real.',
              '**Corrida (Versus):** Cada jogador recebe o mesmo monte inicial. Quem atingir **100%** com bandejas limpas primeiro vence.',
              '**Assistir:** Quem entra para assistir acompanha todos os hashis e o progresso em tempo real.',
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Solo Zen e Contra o tempo',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Zen', value: 'Separe no seu ritmo com cronômetro crescente e reembaralhe quando quiser.'},
              {label: 'Contra o tempo', value: 'Limpe o monte antes que o relógio zere.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Pontos e convites',
          blocks: [
            {kind: 'text', text: 'Lentil Sort é uma mesa relaxada sem aposta de pontos de jogo. Envie o link da sala ou convide seu canal direto do lobby.'},
          ],
        },
      ],
    },
    'scratch-offs': {
      title: 'Scratch Offs',
      summary: 'Raspe bilhetes holográficos de loteria e paródias do NotSoBot/Pip numa base de corte com moedas, chaves e um estilete metálico, a solo ou numa Mesa de Raspadinha ao vivo.',
      quick: [
        'Escolha uma ferramenta no dock (**Unha**, **Moeda 1c**, **Moeda 25c**, **Chave**, **Estilete metálico**, **Espátula**, **Rolo de latão**, **Politriz micro** ou **Medalhão de ouro**) e arraste para raspar.',
        'Raspe a faixa do código de barras na parte de baixo do bilhete: **Escanear (S)** só funciona quando ela fica descoberta. **Revelar tudo (R)** também a descobre.',
        'Com o código de barras limpo, aperte **Escanear (S)** para validar o bilhete e receber os prêmios.',
        'As ferramentas leves precisam de 2–3 passadas na película grossa dos bilhetes de $20–$100; a **Chave** e as seguintes cortam bem mais rápido.',
        'Aperte **B** para limpar as raspas da mesa, ou abra o **Quiosque (K)** a solo para comprar bilhetes e alternar entre **Banca** e **Zen livre**, odds **Arcade** e **Realistas**, bases e o **Bilhete diário**.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começando a raspar',
          blocks: [
            {kind: 'text', text: 'Abra uma mesa de Scratch Offs em notsogames.com ou no Discord com `/games play`, entre numa mesa aberta ou clique em **Jogar solo** para ir direto à base de corte.'},
            {kind: 'steps', items: [
              'No modo **Banca** você começa com **$30** de dinheiro de jogo, compra bilhetes no Quiosque e gasta os prêmios em ferramentas e bases. Se escanear com menos de **$1**, o **Cofrinho de trocados** grátis adiciona **$10**.',
              'No **Zen livre** as 8 cartas, as 9 ferramentas e as 5 bases já vêm desbloqueadas e não há dinheiro para controlar.',
              'Raspe o bilhete e depois raspe por completo a faixa do código de barras de baixo (ou aperte **R** para revelar o resto). **Escanear (S)** só funciona quando o código de barras está descoberto; até lá o botão fica desativado e **S** mostra “Raspe primeiro o código de barras”.',
              'Aperte **Escanear (S)** para validar o bilhete e receber qualquer prêmio.',
            ]},
          ],
        },
        {
          id: 'tools',
          title: 'Ferramentas, bases e atalhos',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Ferramentas grátis', value: 'A Unha e a Moeda 1c já vêm desbloqueadas.'},
              {label: 'Desbloqueios na Banca', value: 'Moeda 25c $20, Chave $40, Estilete metálico $60, Espátula $150, Rolo de latão $350, Politriz micro $750, Medalhão de ouro $1,500. No Zen e nas mesas todas estão abertas.'},
              {label: 'Bases', value: 'A Base de corte verde é grátis; Balcão de loja $50, Feltro esmeralda $150, Mesa nogueira $350, Ardósia obsidiana $750 no modo Banca.'},
              {label: 'Pó e código de barras', value: 'Varra as raspas com **B** quando quiser. Ferramentas ásperas (principalmente a Chave) esfregadas com força no código de barras podem causar um aviso de arranhão bem-humorado; o bilhete continua escaneável e você nunca perde um prêmio de verdade.'},
              {label: 'Teclas', value: '**1–9** escolhem a ferramenta na ordem do dock, **B** limpar, **S** escanear, **R** revelar tudo, **N** próximo bilhete, **K** Quiosque (só a solo). As setas movem o cursor de raspagem, e segurar **Espaço** enquanto você se move raspa; o analógico de um controle mais A ou RT também funciona.'},
            ]},
          ],
        },
        {
          id: 'cards',
          title: 'Tipos de bilhete e probabilidades',
          blocks: [
            {kind: 'list', items: [
              '**$1 Moedas da Sorte:** Combine 3 clássico.',
              '**$2 Sorte do Pip:** Vença a jogada do Pip em 6 linhas ou revele uma Coroa.',
              '**$5 Palavras Cashword e Mega Bingo:** Palavras cruzadas completas 9×9 e Bingo duplo 5×5 com sorteio.',
              '**$10 NotSoBot 10X Glitch, $20 Bônus Festivo 200X, $50 Quebra-Cofre, $100 Diamante Negro VIP:** Bilhetes de multiplicadores com prêmios máximos de $5,000, $25,000, $50,000 e $100,000.',
              '**Arcade x Realista:** Arcade (~46% de acertos) é o padrão; Realista (~26% de acertos, prêmios menores) fica a um interruptor. A solo o interruptor está no Quiosque; numa mesa quem define é o anfitrião.',
              '**Bilhete diário:** Grátis no Quiosque. A carta muda a cada dia UTC e sempre usa odds Arcade. Seu primeiro escaneamento do dia paga; repetições nesse dia são treino e pagam $0.',
            ]},
          ],
        },
        {
          id: 'modes',
          title: 'Mesa de Raspadinha ao vivo e Batalha de pacotes',
          blocks: [
            {kind: 'list', items: [
              '**Mesa de Raspadinha ao vivo (cooperativa):** Até 6 jogadores sentados (e espectadores ilimitados) dividem uma base de corte ao vivo, com reações e um **Holofote do anfitrião** opcional em que só o anfitrião raspa.',
              '**Batalha de pacotes (5x):** Cada jogador raspa um pacote de 5 bilhetes da carta da mesa e disputa o total ganho e o melhor prêmio, com a classificação visível na mesa.',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Dinheiro de jogo e convites',
          blocks: [
            {kind: 'text', text: 'Scratch Offs usa apenas dinheiro de jogo, sem apostas com dinheiro real e sem pontos de jogo globais. Use o botão de convidar na folha da mesa para chamar amigos.'},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'As setas movem o cursor de raspar, e segurar **Espaço** enquanto você se move raspa. De **1** a **9** você escolhe uma ferramenta. **B** tira o pó, **S** escaneia o código de barras, **R** revela o resto, **N** vai para o próximo bilhete e **K** abre o Quiosque.'},
              {label: 'Controle', value: 'O analógico esquerdo move o cursor de raspar, e segurar **A** ou **RT** raspa. **X** revela o resto, e **Y** escaneia o bilhete e depois vai para o próximo.'},
            ]},
          ],
        },
      ],
    },
    'squish-stack': {
      title: 'Squish Stack',
      summary: 'Mire com o estilingue, junte gotas iguais e mantenha a pilha abaixo da linha vermelha. Jogue a sós ou dispute com até oito jogadores.',
      quick: [
        'Toque em uma das três cápsulas de latão. Puxe em qualquer ponto do poço na direção oposta ao tiro e solte. A linha pontilhada mostra o caminho.',
        'Duas gotas iguais viram uma com o dobro do valor. Um pequeno anel marca as gotas novas. Só os números em negrito pontuam.',
        'Faça fusões para carregar dois espaços de poder. Toque no poder ou pressione **F** ou **G** para usá-lo. O menu explica cada um.',
        'Três segundos acima da linha vermelha encerram a partida. Uma fusão reinicia a contagem.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Primeiros passos',
          blocks: [
            {kind: 'text', text: 'Experimente o modo **Clássico** a sós para uma partida sem limite. O **Desafio diário** oferece a mesma sequência inicial até a meia-noite UTC. O progresso e os recordes ficam separados por modificador e opção de poderes.'},
          ],
        },
        {
          id: 'controls',
          title: 'Controles',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Toque ou mouse', value: 'Puxe mais longe para lançar com força. Volte ao início do gesto para cancelar. Se prefere mirar no alvo, escolha **Mira direta** no menu e arraste até a abertura.'},
              {label: 'Teclado', value: 'Use **1–3** ou **Q/E** para escolher a cápsula, **Esquerda/Direita** para mirar, **Cima/Baixo** para a força e **Espaço** ou **Enter** para lançar. **J** dá um tranco, **F/G** ou **Z/X** usam poderes, **C** troca de rival e **R** pede confirmação para reiniciar no modo solo.'},
              {label: 'Controle', value: 'Mire e ajuste a força com o analógico esquerdo ou o direcional. **LB/RB** trocam a cápsula, **A** lança, **X/B** usam poderes, **Y** dá um tranco e **LT** troca de rival.'},
              {label: 'Figurinhas', value: 'Toque no sorriso ou arraste dele até uma figurinha. Use **T** e depois **4–9** no teclado. Escolha um rival para enviar a ele. No modo solo, só você vê as figurinhas.'},
            ]},
          ],
        },
        {
          id: 'scoring',
          title: 'Fusões e pontos',
          blocks: [
            {kind: 'text', text: 'Números iguais se fundem ao se tocar. Duas gotas novas de 4 formam um 8 em negrito que vale oito pontos. Junte mais uma de 8 e o 16 vale dezesseis pontos. Combos aceleram a carga dos poderes.'},
          ],
        },
        {
          id: 'twists',
          title: 'Modificadores físicos',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Clássico', value: 'Fusões macias puras sob gravidade constante.'},
              {label: 'Tranco', value: 'Seis fusões enchem o medidor. Toque no raio para impulsionar a pilha para cima. Espere dez segundos antes de outro tranco.'},
              {label: 'Giro de gravidade', value: 'A cada 8 lançamentos, a gravidade puxa de lado após um aviso.'},
            ]},
          ],
        },
        {
          id: 'powerups',
          title: 'Como ganhar e usar poderes',
          blocks: [
            {kind: 'text', text: 'Cada fusão dá 1 ponto de carga. Um novo máximo soma 2. Uma segunda fusão em até 1,4 segundo soma mais 2 e cada fusão seguinte do combo soma 3. No **Padrão** cada poder custa 8 pontos e a espera é de quatro segundos. No **Caos** custa 5 e a espera é de 2,5 segundos. Escolha **Não** para jogar sem poderes.'},
            {kind: 'facts', items: [
              {label: 'Gel curinga', value: 'O próximo tiro dobra a gota ao tocá-la. O limite começa em 64 e sobe até 512.'},
              {label: 'Alfinete', value: 'Fure uma gota nova, uma fundida de até 8 ou um pedaço de lodo. Você mantém os pontos.'},
              {label: 'Pulso magnético', value: 'Atraia gotas iguais por 4 segundos.'},
              {label: 'Raio redutor', value: 'Encolha a pilha por 4,5 segundos. As gotas voltam ao tamanho normal aos poucos.'},
              {label: 'Capa de ferro', value: 'O tiro escolhido fica mais pesado e afunda mais na pilha.'},
              {label: 'Catalisador', value: 'Copie na cápsula o maior número exposto de até 64.'},
            ]},
          ],
        },
        {
          id: 'attacks',
          title: 'Ataques e defesa',
          blocks: [
            {kind: 'text', text: 'Mire no líder, no rival em maior perigo ou em um rival aleatório. Toque no poço para fixar o alvo. Quando surgir o aviso, você tem pelo menos dois segundos para fazer um combo ×2 ou usar um escudo. Quem acabou de sofrer um ataque ganha uma pausa, então o tiro pode ir para outro jogador. Se não houver alvo, você mantém o poder.'},
            {kind: 'facts', items: [
              {label: 'Escudo de gel', value: 'Bloqueie um ataque em 12 segundos. No Caos, devolva um ataque direto.'},
              {label: 'Lodo', value: 'Jogue dois pedaços de lodo em um rival. Duas fusões próximas ou um alfinete removem cada pedaço.'},
              {label: 'Inflar', value: 'Infle até duas gotas grandes de um rival por 7 segundos.'},
              {label: 'Trilho oculto', value: 'Oculte as cápsulas de um rival por 6 segundos ou 3 tiros.'},
              {label: 'Hipersalto', value: 'Aumente os saltos de um poço por 6 segundos.'},
              {label: 'Resina', value: 'Trave uma cápsula rival por 7 segundos.'},
              {label: 'Terremoto', value: 'Sacuda todos os poços rivais para o lado e para cima.'},
              {label: 'Vento lateral', value: 'Incline a gravidade em todos os poços rivais por 2 segundos após um aviso.'},
              {label: 'Chuva de lodo', value: 'Faça chover lodo nos poços rivais e aumente a gravidade por 4 segundos.'},
            ]},
          ],
        },
        {
          id: 'modes',
          title: 'Modos da sala',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Blitz', value: 'Faça mais pontos antes de o tempo acabar.'},
              {label: 'Sobrevivência', value: 'Seja o último jogador com o poço em jogo.'},
              {label: 'Corrida ao alvo', value: 'Seja o primeiro a formar o número escolhido.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas e convites',
          blocks: [
            {kind: 'text', text: 'Convide amigos pela sala. Todos começam com as mesmas cápsulas. Observe os poços pequenos para planejar a jogada. Squish Stack guarda recordes pessoais e não concede pontos de jogo globais.'},
          ],
        },
      ],
    },
    'dice-box': {
      title: 'Dice Box',
      summary: 'Role dois dados, guarde um resultado ou esconda a jogada sob um copo. Jogue a sós ou divida uma mesa com até 16 jogadores.',
      quick: [
        'Toque em **Rolar** para lançar os dados na bandeja. O total aparece quando eles param.',
        'Use **+** e **−** ao lado de cada dado para mudar a quantidade. Por exemplo, `2d6` significa dois dados de seis lados.',
        'Toque em um dado no feltro ou no resultado dele no topo para guardá-lo. Na próxima jogada, só rolam os dados abaixo da linha.',
        'Escolha **Copo** para rolar em segredo ou **Predefinições** para usar uma fórmula.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Sua primeira jogada',
          blocks: [
            {kind: 'text', text: 'Na primeira vez, você verá dois dados de seis lados. As faces que aparecem antes de rolar são uma prévia. Toque em **Rolar**, toque no feltro ou arraste e solte com um movimento rápido. Faça uma pausa antes de soltar para deixar os dados caírem de leve.'},
            {kind: 'text', text: 'O contador junto a **Limpar** mostra quantos dados você tem e quantos cabem. **Limpar** esvazia sua mão. Em **Estilo**, mude a bandeja, os dados, o copo ou as marcações do d6.'},
          ],
        },
        {
          id: 'modes',
          title: 'Guardar um dado e rolar os demais',
          blocks: [
            {kind: 'text', text: 'Se tirar um 6 e um 2, toque no 6 para guardá-lo acima da linha. **Rerrolar 1** lança só o outro dado. O total inclui os dois. Toque no 6 de novo para soltá-lo ou use **Soltar** para liberar todos os dados.'},
            {kind: 'text', text: 'Se houver mais de uma página de resultados, toque na seta ao lado deles para ver os próximos dados. O **Histórico** mostra as jogadas anteriores.'},
          ],
        },
        {
          id: 'shaker',
          title: 'Rolar sob um copo',
          blocks: [
            {kind: 'text', text: 'Escolha **Copo** e arraste o copo ou toque em **Agitar**. Use **Despejar** para rolar à vista de todos ou **Rolar oculto** para cobrir uma nova jogada.'},
            {kind: 'text', text: 'Segure o botão de espiar para ver seus dados em particular. Solte para escondê-los. **Revelar** mostra os dados à mesa. Em uma sala com copos individuais, o anfitrião pode usar **Revelar tudo**.'},
          ],
        },
        {
          id: 'formulas',
          title: 'Predefinições e fórmulas',
          blocks: [
            {kind: 'text', text: 'Abra **Predefinições** e escolha uma jogada ou digite uma fórmula. Com `2d20kh1+5`, role dois d20, use o maior e some 5. Com `4d6dl1`, descarte o menor de quatro d6. Os resultados riscados não contam. **Rolar de novo** repete a fórmula. Ao mudar os dados, você volta às jogadas manuais.'},
            {kind: 'text', text: 'Use `d%` para obter um número de 1 a 100. Com dados separados, o d100 indica as dezenas e o d10 as unidades. `00` e `0` juntos valem 100. O `0` de um d10 sem par vale 10. Na moeda, o sol vale 2 e a lua vale 1.'},
            {kind: 'text', text: 'Em **Deathroll**, cada jogada define o limite da próxima. A sequência termina quando sai 1.'},
          ],
        },
        {
          id: 'rooms',
          title: 'Jogar em grupo',
          blocks: [
            {kind: 'text', text: 'Na **Bandeja compartilhada**, as jogadas podem ser livres, por turnos ou restritas ao anfitrião. Em **Copos da mesa**, cada pessoa tem seu próprio copo. Escolha um jogador para ver os resultados públicos dele. Selecione seu lugar para voltar. Os espectadores podem assistir. **Limpar** esvazia apenas a sua mão. O anfitrião pode abrir o **Histórico** e confirmar **Limpar todas as bandejas** para remover os dados de todos.'},
          ],
        },
        {
          id: 'challenge',
          title: 'Chegar a 21',
          blocks: [
            {kind: 'text', text: 'Na partida cronometrada para 2 a 8 jogadores, toque em um dado para lançá-lo na hora. O intervalo abaixo indica quantos pontos você pode somar. Chegue o mais perto possível de 21 em 90 segundos. Guarde seus pontos para parar. Se passar de 21, você fica com zero.'},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'text', text: 'Use as setas ou o direcional para navegar. Pressione **Enter**, **Espaço** ou **A** para usar o controle selecionado. Segure para espiar. Feche um painel com **Esc** ou **B**.'},
            {kind: 'text', text: 'Na bandeja, as teclas de **1** a **9** guardam ou soltam os dados. **C** alterna entre bandeja e copo. Segure **P** para espiar e pressione **L** para revelar. **R** esvazia sua mão.'},
          ],
        },
      ],
    },
    'poker': {
      title: 'Pôquer',
      summary: 'Cinco variantes clássicas — Texas Hold’em, Baralho Curto, Omaha, 5 Cartas (Draw) e Seven Card Stud — para 2 a 6 jogadores numa mesa.',
      quick: [
        'Todo mundo começa com **2.000 fichas de mesa**. Elas valem só para esta partida — nunca são moeda nem acumulam entre partidas.',
        'Escolha entre cinco variantes: **Texas Hold’em**, **Baralho Curto** (6–A), **Omaha** (use exatamente duas de suas quatro cartas fechadas), **5 Cartas (Draw)** ou **Seven Card Stud**.',
        'Jogue **Sem limite**, **Limite do pote** ou **Limite fixo**, em formato **Eliminação** (blinds subindo) ou **Contagem de mãos** (10, 20 ou 30 mãos).',
        'Na sua vez, **Corra**, **Passe / Pague** ou **Aposte / Aumente** com atalhos do pote (`Mín`, `½ pote`, `¾ pote`, `Pote`, `All-in`) ou o controle deslizante. Potes paralelos dividem sozinhos.',
        'Quando a sala permite, o **Ajudante de mão** mostra sua jogada atual e outs abaixo das cartas (você pode ocultar a qualquer momento).',
        'Ganhou porque todos correram? Toque nas suas cartas na pausa para mostrar uma ou ambas para a mesa.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começando uma mesa',
          blocks: [
            {kind: 'text', text: 'Pôquer aceita de **2 a 6 jogadores** numa sala (pessoas ou NotSoBots). Todos começam com **2.000 fichas de mesa**. As fichas nunca saem da partida nem tocam seus pontos.'},
            {kind: 'steps', items: [
              'Abra uma sala de Pôquer no notsogames.com ou no Discord com `/games play`, ou escolha **Jogar sozinho** contra 1–5 NotSoBots no navegador.',
              'Na sala de espera, o anfitrião escolhe **Variante**, **Apostas**, **Formato**, **Ajudante de mão**, **Showdown** e **Relógio do turno**.',
              'Sente pelo menos 2 jogadores (ou adicione NotSoBots aos assentos livres) e aperte **Começar**.',
            ]},
          ],
        },
        {
          id: 'hands',
          title: 'Ordem das mãos',
          blocks: [
            {kind: 'text', text: 'As mãos de cinco cartas, da mais forte para a mais fraca:'},
            {kind: 'facts', items: [
              {label: 'Royal Flush', value: 'A-K-Q-J-10 do mesmo naipe.'},
              {label: 'Straight Flush', value: 'Cinco cartas em sequência do mesmo naipe.'},
              {label: 'Quadra', value: 'Quatro cartas do mesmo valor mais um kicker.'},
              {label: 'Full House', value: 'Uma trinca mais um par.'},
              {label: 'Flush', value: 'Cinco cartas quaisquer do mesmo naipe.'},
              {label: 'Sequência', value: 'Cinco cartas em sequência de naipes variados (A-2-3-4-5 é a menor).'},
              {label: 'Trinca', value: 'Três cartas do mesmo valor.'},
              {label: 'Dois pares', value: 'Dois pares diferentes mais um kicker.'},
              {label: 'Par', value: 'Duas cartas do mesmo valor.'},
              {label: 'Carta alta', value: 'A carta mais alta quando nenhuma outra mão se forma.'},
            ]},
            {kind: 'tip', text: 'No **Baralho Curto** (36 cartas, 6–A), **Flush vence Full House**, Trinca vence Sequência e **A-6-7-8-9** vale como a menor sequência.'},
          ],
        },
        {
          id: 'variants',
          title: 'As cinco variantes',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Texas Hold’em', value: 'Duas cartas fechadas e cinco comunitárias (Flop 3, Turn 1, River 1). Monte a melhor mão de cinco cartas.'},
              {label: 'Baralho Curto (6+)', value: 'Baralho de 36 cartas (sem 2, 3, 4 e 5). Todos pagam ante e o botão do Dealer paga o blind. Flush vence Full House.'},
              {label: 'Omaha', value: 'Quatro cartas fechadas e cinco comunitárias. Você **deve** usar exatamente **duas** da sua mão e **três** da mesa.'},
              {label: '5 Cartas (Draw)', value: 'Sem cartas comunitárias. Cada jogador recebe cinco cartas fechadas, aposta e pode trocar de 0 a 5 cartas antes da rodada final.'},
              {label: 'Seven Card Stud', value: 'Sem cartas comunitárias. Todos pagam ante; sete cartas são distribuídas da 3.ª à 7.ª rua (três fechadas, quatro abertas). A menor carta aberta paga o bring-in.'},
            ]},
          ],
        },
        {
          id: 'betting',
          title: 'Apostas, blinds e potes paralelos',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Sem limite', value: 'Aposte ou aumente qualquer valor legal até todas as suas fichas (all-in).'},
              {label: 'Limite do pote', value: 'O máximo para apostar ou aumentar é o tamanho atual do pote. Padrão no Omaha.'},
              {label: 'Limite fixo', value: 'Apostas fixas pequenas no início e grandes (2×) no fim, limitadas a quatro apostas por rua. Padrão no Seven Card Stud.'},
            ]},
            {kind: 'list', items: [
              '**Eliminação:** os blinds e antes sobem a cada 1 ou 2 voltas até um jogador ficar com todas as fichas.',
              '**Contagem de mãos:** 10, 20 ou 30 mãos com blinds fixos; quem terminar com mais fichas vence.',
              '**Potes paralelos:** quando alguém vai all-in com menos fichas, a mesa separa o pote principal e os paralelos automaticamente.',
              '**Abertura do all-in:** quando as apostas encerram com jogadores all-in, as cartas viram para cima e o restante da mesa abre carta por carta.',
            ]},
          ],
        },
        {
          id: 'helper',
          title: 'Ajudante de mão e Mostrar carta',
          blocks: [
            {kind: 'text', text: 'O **Ajudante de mão** fica discretamente abaixo das suas cartas mostrando sua jogada atual, seus outs e, no Omaha, marcando as duas cartas fechadas usadas. O anfitrião pode desligá-lo para toda a mesa, e cada jogador pode ocultá-lo pelo botão **Ajudante**.'},
            {kind: 'text', text: '**Mostrar carta:** se você vencer porque todos correram, toque em qualquer carta na pausa para revelá-la ou aperte **Mostrar cartas**.'},
          ],
        },
        {
          id: 'controls',
          title: 'Controles',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Toque / mouse', value: 'Toque em **Correr**, **Passar / Pagar** ou **Apostar / Aumentar**. Os atalhos do pote, controle deslizante e campo numérico abrem na barra reservada sem mover a mesa. No Draw, toque nas cartas para trocar.'},
              {label: 'Teclado', value: '`F` Correr, `C` Passar/Pagar, `R` Apostar/Aumentar. No painel de aumento: `1`–`5` atalhos, `Esquerda`/`Direita` em passos de 1 BB (`Shift` 5 BB), `Enter` confirmar, `Esc` cancelar. No Draw: setas, `Espaço` marcar, `Enter` trocar.'},
              {label: 'Controle', value: 'Direcional ou analógico entre botões, atalhos e cartas; `A` confirma; `B` cancela.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jogar sozinho',
          blocks: [
            {kind: 'text', text: '**Jogar sozinho** roda uma mesa completa de 2 a 6 lugares no navegador contra 1–5 NotSoBots (**Fácil**, **Normal** ou **Difícil**), sem relógio e sem pontos de jogo. Partidas em andamento ficam salvas no dispositivo para continuar depois.'},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes da sala',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Variante', value: 'Texas Hold’em (padrão), Baralho Curto, Omaha, 5 Cartas (Draw), Seven Card Stud.'},
              {label: 'Apostas', value: 'Sem limite, Limite do pote ou Limite fixo.'},
              {label: 'Formato', value: 'Eliminação (subida a cada 1 ou 2 voltas) ou Contagem de mãos (10, 20 ou 30).'},
              {label: 'Ajudante de mão', value: 'Permitido (padrão) ou Desligado.'},
              {label: 'Showdown', value: 'Mostrar tudo (padrão) ou Esconder perdedoras.'},
              {label: 'Relógio do turno', value: '15 s, 30 s (padrão), 60 s ou Sem relógio (salas globais sempre usam relógio).'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos de jogo',
          blocks: [
            {kind: 'list', items: [
              'Uma sala aceita de **2 a 6 jogadores**; outros visitantes assistem ao vivo sem ver cartas fechadas.',
              'O anfitrião pode preencher assentos livres com NotSoBots (Fácil ou Normal). Partidas com apenas uma pessoa não somam pontos.',
              'Os [pontos de jogo](guide:game-points) seguem sua colocação final (até **12** pelo 1.º lugar, **3** pelo último).',
            ]},
          ],
        },
      ],
    },
    'blackjack': {
      title: 'Blackjack',
      summary: 'Seis mesas ao estilo Las Vegas — Classic Vegas 21, Free House 21, Twin Swap 21, No-Tens 21, Face-Up 21 e Raise-Up 21 — com apostas paralelas para 1–6 assentos.',
      quick: [
        'Todos começam com **1.000 fichas de mesa** (mín. **10**, máx. **500**, passos de **10**). As fichas valem somente para essa partida.',
        'Escolha entre **seis modos de cassino**: Classic Vegas 21, Free House 21 (dobras/divisões grátis e 22 empata), Twin Swap 21, No-Tens 21 (baralho de 48 cartas), Face-Up 21 e Raise-Up 21.',
        'Abra **Paralelas** nas apostas para adicionar **Pares Perfeitos**, **21+3**, **Royal 20**, **Estouro da Mesa** ou o bônus da variante.',
        'Use **Pedir**, **Parar**, **Dobrar**, **Dividir** ou **Render-se / Resgatar** conforme as regras; ative **Dica** no HUD para sugestões da estratégia básica.',
        'Jogue sozinho contra a casa (**Sapato infinito** de 1–3 caixas com contador Hi-Lo) ou em mesas de **Corrida de fichas**, **Torneio Knockout** ou **Banca rotativa**.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começando uma mesa',
          blocks: [
            {kind: 'text', text: 'Blackjack acomoda de **1 a 6 jogadores** por mesa (ou offline em **Jogar sozinho**). Todos começam com **1.000 fichas** e apostam de **10 a 500** por mão.'},
            {kind: 'steps', items: [
              'Abra uma sala ou escolha **Jogar sozinho** contra a casa (1–3 caixas) ou 1–5 NotSoBots.',
              'Escolha um dos **seis tipos de jogo**, o **formato**, os baralhos (`1`, `2` ou `6`), regra `S17` ou `H17` e **Apostas paralelas**.',
              'Defina sua aposta (e paralelas opcionais) e clique em **Dar cartas**.',
            ]},
          ],
        },
        {
          id: 'variants',
          title: 'Seis tipos de jogo de Las Vegas',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Classic Vegas 21', value: 'Blackjack paga 3:2, dobre em 2 cartas, dobre após dividir, divida até 4 mãos, seguro 2:1 e rendição tardia.'},
              {label: 'Free House 21', value: 'Dobra grátis em 9/10/11 duro e divisão grátis em qualquer par exceto dez (fichas douradas `FREE`). Se a mesa fizer **22**, todas as mãos vivas empatam.'},
              {label: 'Twin Swap 21', value: 'Cada assento joga **duas mãos iguais** e pode trocar uma vez as cartas do topo após as cartas iniciais. Blackjack 1:1; 22 da mesa empata.'},
              {label: 'No-Tens 21', value: 'Baralhos de 48 cartas sem dez (J/Q/K permanecem). 21 do jogador **sempre vence** 21 da mesa, dobre com qualquer número de cartas, use **Resgate** para desistir de metade após dobrar, redivida Ases e ganhe bônus em **21 de 5/6/7 cartas**, **6-7-8** e **7-7-7**.'},
              {label: 'Face-Up 21', value: 'Ambas as cartas da mesa começam **viradas para cima**. Blackjack 1:1, a mesa vence empates sem blackjack e permite dividir uma vez.'},
              {label: 'Raise-Up 21', value: 'Baralhos de 48 cartas. Veja a carta da mesa primeiro e **aumente** até 100% da aposta antes de receber suas cartas; dobre/renda-se em qualquer momento e **seguro 5:2**.'},
            ]},
          ],
        },
        {
          id: 'formats',
          title: 'Três formatos multijogador',
          blocks: [
            {kind: 'list', items: [
              '**Corrida de fichas:** série fixa (`10`, `15` ou `20` mãos) contra a casa. Quem tiver mais fichas vence.',
              '**Torneio Knockout:** exige 2–6 assentos. A cada 4 mãos a menor pilha é eliminada, com apostas em ordem a partir do botão e 1 **Aposta secreta** por partida.',
              '**Banca rotativa:** exige 2–6 assentos. Os assentos revezam como **Banca/Crupiê** a cada mão com pagamentos limitados à pilha da banca.',
            ]},
          ],
        },
        {
          id: 'side-bets',
          title: 'Apostas paralelas',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Pares Perfeitos', value: 'Pontua nas duas cartas iniciais: Par misto **5:1**, Mesmo naipe/cor **10:1**, Par perfeito **25:1**.'},
              {label: '21 + 3', value: 'Suas duas cartas mais a carta aberta da mesa: Flush **5:1**, Sequência **10:1**, Trinca **30:1**, Straight Flush **40:1**, Trinca do mesmo naipe **100:1**.'},
              {label: 'Royal 20', value: 'Paga ao somar 20 iniciais de **4:1** até **200:1** (Duas Q♥) e **1000:1** se a mesa tiver Blackjack.'},
              {label: 'Estouro da Mesa', value: 'Paga conforme a quantidade de cartas para a mesa estourar: de **2:1** (3 cartas) até **250:1** (8+ cartas).'},
              {label: 'Bônus da variante', value: '**Free House 21** conta fichas `FREE` ganhas; **Twin Swap 21** paga pares/trincas/quadras nas suas 4 cartas iniciais; **No-Tens / Raise-Up 21** paga Match the Dealer (4:1 naipe diferente / 9:1 mesmo naipe).'},
            ]},
          ],
        },
        {
          id: 'controls',
          title: 'Controles',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Mouse / toque', value: 'Toque nas fichas (`+10`, `+50`, `+100`, `+500`), abra **Paralelas** ou aperte **Dar cartas**. Na vez, toque em **Pedir**, **Parar**, **Dobrar**, **Dividir** ou **Render-se / Resgatar**.'},
              {label: 'Teclado', value: 'Nas apostas: `Enter` dá as cartas, `R` repete aposta, `C` volta ao mínimo. Jogando: `H` Pedir, `S` Parar, `D` Dobrar, `P` Dividir, `U` Render-se / Resgatar.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jogar sozinho',
          blocks: [
            {kind: 'text', text: '**Jogar sozinho** oferece **Sapato infinito** contra a casa (1–3 caixas, recarga grátis abaixo de 10 fichas e contador **Hi-Lo** opcional) além de mesas completas de **Corrida de fichas**, **Torneio Knockout** e **Banca rotativa** contra 1–5 NotSoBots.'},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes da sala',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Tipo de jogo', value: 'Classic Vegas 21, Free House 21, Twin Swap 21, No-Tens 21, Face-Up 21 e Raise-Up 21.'},
              {label: 'Formato', value: 'Corrida de fichas (`10`/`15`/`20` mãos), Torneio Knockout ou Banca rotativa.'},
              {label: 'Baralhos e S17/H17', value: '`1`, `2` ou `6` baralhos em Classic e regra da mesa no 17 mole.'},
              {label: 'Paralelas e Dica', value: 'Ligue ou desligue apostas paralelas e o assistente de estratégia.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos de jogo',
          blocks: [
            {kind: 'list', items: [
              'As salas acomodam **1 a 6 jogadores** em Corrida de fichas, ou **2 a 6** em Knockout e Banca rotativa.',
              'Somente mesas com **2–6 jogadores humanos** dão [pontos de jogo](guide:game-points) pela colocação final (até **12** no 1.º e **3** no último).',
            ]},
          ],
        },
      ],
    },
    'archery': {
      title: 'Arco e flecha',
      summary: 'Duelos simultâneos em estande 3D com escada de 18 m a 50 m, vento compartilhado, balanço em oito e desempate no centro.',
      quick: [
        'Ambos os arqueiros disparam as **3 flechas** de cada série ao mesmo tempo — sem espera de turnos. As flechas do oponente acertam o seu alvo ao vivo.',
        '**Segure** para puxar o arco, **arraste** para compensar o balanço em oito e **solte** para atirar (solte fora do alvo ou aperte `Esc` para cancelar).',
        'Segure por **1,2 s** para puxada firme completa; após **4,5 s** a fadiga aumenta o tremor. Soltar cedo reduz a força e derruba a flecha.',
        'Observe o **indicador de vento** e a biruta no alvo: cada série divide vento base mais pequenas rajadas por flecha.',
        'Partidas padrão sobem a **Escada de distância** (`18 → 30 → 50 m` em 3 séries, `18 → 25 → 30 → 40 → 50 m` em 5 séries).',
        'Empate após a última série vai direto ao **Desempate** de 1 flecha mais perto do centro (até 5 rodadas).',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começando um duelo',
          blocks: [
            {kind: 'text', text: 'Arco e flecha é um **duelo simultâneo de 2 arqueiros**. Os dois disparam as mesmas 3 flechas por série sob o mesmo vento.'},
            {kind: 'steps', items: [
              'Abra uma sala de Arco e flecha no notsogames.com ou no Discord com `/games play`, ou escolha **Jogar sozinho** contra o NotSoBot (**Fácil**, **Normal** ou **Difícil**) no navegador.',
              'Na sala de espera, escolha **Duração** (`3` ou `5` séries), **Distância** (`Escada`, `18 m`, `30 m` ou `50 m`) e **Relógio da série**.',
              'Sente outro jogador ou NotSoBot e aperte **Começar**.',
            ]},
          ],
        },
        {
          id: 'shooting',
          title: 'Puxada, balanço e disparo',
          blocks: [
            {kind: 'list', items: [
              '**Curva de puxada:** segurar de `0` a `1,2 s` leva a força de `60%` a `100%`. Soltar cedo derruba a flecha abaixo do centro.',
              '**Janela firme (`1,2–4,5 s`):** puxada total com leve balanço em oito previsível.',
              '**Fadiga (`4,5 s+`):** o tremor cresce rápido até o disparo automático aos `8 s`.',
              '**Linha:** se a haste da flecha (`4,5 mm`) tocar a borda do anel interno, vale o anel **maior**.',
            ]},
          ],
        },
        {
          id: 'wind',
          title: 'Lendo o vento e a distância',
          blocks: [
            {kind: 'text', text: 'A mira vem zerada para puxada total em cada distância, mas o **vento lateral** desvia a flecha conforme o tempo de voo — sutil em `18 m`, marcante em `50 m`.'},
            {kind: 'tip', text: 'Os dois arqueiros enfrentam o **mesmo vento base** e as mesmas rajadas nas flechas 1, 2 e 3. Confira a biruta sobre o alvo antes de puxar.'},
          ],
        },
        {
          id: 'scoring',
          title: 'Anéis do alvo e anel X',
          blocks: [
            {kind: 'facts', items: [
              {label: 'X / 10 (ouro interno)', value: '10 pontos (`X` marca acertos na metade interna do anel 10).'},
              {label: '9 (ouro externo)', value: '9 pontos.'},
              {label: '8 / 7 (carmesim)', value: '8 e 7 pontos.'},
              {label: '6 / 5 (azul)', value: '6 e 5 pontos.'},
              {label: '4 / 3 (escuro)', value: '4 e 3 pontos.'},
              {label: '2 / 1 (creme)', value: '2 e 1 pontos; fora do alvo marca 0.'},
            ]},
          ],
        },
        {
          id: 'shootoff',
          title: 'Desempates no centro',
          blocks: [
            {kind: 'text', text: 'Se houver empate ao fim das séries regulamentares, ambos disparam **1 flecha simultânea** a `50 m` (ou na distância fixa). Vence a flecha mais próxima do centro físico (até 5 rodadas se empatar exato).'},
          ],
        },
        {
          id: 'controls',
          title: 'Controles',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Mouse / toque', value: 'Segure no estande para puxar, arraste para mirar e solte no alvo para atirar. Solte fora do alvo para cancelar.'},
              {label: 'Teclado', value: 'Segure `Espaço` para puxar, `Setas` ou `WASD` para mirar (`Shift` ajuste fino), solte `Espaço` para atirar ou `Esc` para cancelar.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jogar sozinho',
          blocks: [
            {kind: 'text', text: '**Jogar sozinho** coloca você contra o NotSoBot (**Fácil**, **Normal** ou **Difícil**) no navegador, sem relógio e sem pontos de jogo. Suas vitórias ficam salvas por distância e nível.'},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes da sala',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Duração', value: '3 séries (padrão, 9 flechas) ou 5 séries (15 flechas).'},
              {label: 'Distância', value: 'Escada (`18→30→50 m` ou `18→25→30→40→50 m`), ou fixa (`18 m`, `30 m`, `50 m`).'},
              {label: 'Relógio da série', value: 'Sem relógio, `30 s`, `45 s` (padrão) ou `60 s` (salas globais trocam Sem relógio por `45 s`).'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos de jogo',
          blocks: [
            {kind: 'list', items: [
              'Uma sala aceita **2 jogadores**; visitantes assistem ao vivo da linha de tiro.',
              'Partidas contra NotSoBot ou com menos de **6 flechas** não somam pontos.',
              'Duelos entre duas pessoas rendem **12** pontos pela vitória, **6** no empate e **3** na derrota em [pontos de jogo](guide:game-points).',
            ]},
          ],
        },
      ],
    },
    'backwater': {
      title: 'Backwater',
      summary: 'Construa no vale alagado trocando mercadorias numa janela aberta, erguendo Palafitas e Abrigos e segurando a cheia.',
      quick: [
        'Posicione **2 Palafitas** e **2 Passarelas** iniciais para garantir seus primeiros bens (**Junco**, **Turfa**, **Peixe** e **Sal**).',
        'Cada rodada rola **2d6**: postes iguais produzem bens; totais **acima de 9** causam **Temporal** e cortam mãos grandes pela metade.',
        'Todos negociam juntos na **Janela de Troca** ou trocam no **Cais** com taxas que reagem ao mercado.',
        'No seu turno de obra, erga **Passarelas**, **Palafitas**, **Abrigos** ou cumpra **Contratos** até a meta de Prosperidade.',
        'Os **dois rios** funcionam como passagem livre ligada à sua rede.',
        'Em **Águas Altas**, doe ao **Dique** para conter a cheia e vencer se resistirem às **18 rodadas**.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Posicionamento inicial',
          blocks: [
            {kind: 'text', text: 'Cada partida cria um vale de 24 hexágonos com altitudes, dois rios e marcos numerados.'},
            {kind: 'steps', items: [
              'Em ida e volta (`A → B → C → C → B → A`), cada lado coloca 1 **Palafita** e 1 **Passarela**.',
              'Nenhuma construção pode ocupar esquinas vizinhas.',
              'Sua segunda palafita rende na hora 1 bem de cada terreno vizinho.',
            ]},
          ],
        },
        {
          id: 'valley',
          title: 'O vale, os rios e temporais',
          blocks: [
            {kind: 'list', items: [
              '**Quatro bens:** Junco, Turfa, Peixe e Sal. O monte central não produz.',
              '**Rios navegáveis:** trechos de rio ligados à sua rede contam como caminho livre.',
              '**Temporal (`> 9`):** sem colheita; mãos acima de `9` descartam `floor(max / 2)`.',
            ]},
          ],
        },
        {
          id: 'window',
          title: 'Janela de Troca e Cais',
          blocks: [
            {kind: 'text', text: 'Após a rolagem, todos negociam juntos até marcarem **Pronto** ou o relógio zerar.'},
            {kind: 'list', items: [
              '**Ofertas:** publique até `3` ofertas; rivais podem **Aceitar**, **Contrapropor** ou marcar **Interesse**.',
              '**Cais dinâmico:** troque a `3:1`, `4:1` ou `5:1` conforme a escassez de cada bem.',
            ]},
          ],
        },
        {
          id: 'building',
          title: 'Obras e Contratos',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Passarela (`1 Junco · 1 Turfa`)', value: 'Expande sua rede por qualquer borda seca.'},
              {label: 'Palafita (`1 Junco · 1 Turfa · 1 Peixe`)', value: 'Vale **1 ponto** e rende 1 bem por rolagem.'},
              {label: 'Abrigo (`2 Turfa · 2 Sal`)', value: 'Evolui uma palafita para **2 pontos** e dobra a colheita.'},
              {label: 'Contratos (`3 abertos`)', value: 'Remessas e metas de **1–3 pontos**.'},
            ]},
          ],
        },
        {
          id: 'high-water',
          title: 'Modo Águas Altas',
          blocks: [
            {kind: 'text', text: 'A maré sobe `+2` por rodada (e `+2` em temporais) rumo a **24 de rompimento**, alagando terras baixas (`H1–H3`) até serem **Dragadas** (`1 Turfa · 1 Junco`).'},
            {kind: 'tip', text: 'Doe bens ao **Dique** para baixar `-1` o nível e liderar o placar se segurarem as `18` rodadas.'},
          ],
        },
        {
          id: 'crews',
          title: 'Duplas (2v2) e solo',
          blocks: [
            {kind: 'list', items: [
              'Ative **Duplas** para formar times de 2 jogadores com propostas de **4 s** e sinais privados.',
              'Ou jogue direto no navegador em **Jogar sozinho** contra 1–3 NotSoBots.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Configurações da sala',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Modo e meta', value: '**Prosperidade** (`8`, `10` ou `12` PV) ou **Águas Altas** (18 rodadas).'},
              {label: 'Relógios', value: 'Janela (`20/30/45 s`) e turno (`15/20/30 s`).'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos',
          blocks: [
            {kind: 'list', items: [
              'Backwater comporta **2–4 lados** (até **8 jogadores** em Duplas).',
              'Partidas sem bots somam [pontos de jogo](guide:game-points) pela colocação.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'As setas percorrem os lugares destacados e **Enter** ou **Espaço** escolhe um. **Esc** cancela uma construção ou solta a ferramenta. **R** é **Pronto** e **E** é **Fim do turno**.'},
              {label: 'Controle', value: '**Start** é **Desistir**, que pergunta antes. Por enquanto não há mais nada no controle.'},
            ]},
          ],
        },
      ],
    },
    'hold-the-line': {
      title: 'Hold the Line',
      summary: 'Desenhe uma linha para proteger o Pip, o sapinho, de abelhas, bombas, pedras, pingentes de gelo, raios de sol e lava até o tempo acabar.',
      quick: [
        'Desenhe uma linha no tabuleiro e aperte **Começar**. O Pip precisa aguentar até o tempo acabar.',
        'Sua linha gasta a tinta marcada a giz no alto da lousa, e a estrela no meio do caminho é a metade. **Desfazer** tira a linha e devolve a tinta para você desenhar outra; depois de Começar ele vira **Recomeçar**.',
        'Depois de Começar, sua linha cai. Uma linha num parafuso balança nele, e uma com um parafuso em cada ponta fica parada.',
        'O Pip tem 3 corações. Uma ferroada de abelha ou um instante num raio de sol tira 1, e uma bomba tira 2, a não ser que tenha algo sólido no caminho.',
        'Espinhos, minas, pingentes de gelo, lava, uma pedra rolando ou cair do tabuleiro encerram a tentativa na hora.',
        'Estrelas: uma por aguentar, uma por não perder corações e uma por usar metade da tinta ou menos.',
        'Ganhe uma estrela numa fase para abrir a próxima. São 64, em cinco lousas.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar uma fase',
          blocks: [
            {kind: 'text', text: 'Hold the Line é um quebra-cabeça para jogar sozinho. Não tem salas, e não soma nos seus [pontos de jogo](guide:game-points).'},
            {kind: 'list', items: [
              '**No notsogames.com:** abra o **Hold the Line** em Jogos, ou vá para `notsogames.com/games/hold-the-line`.',
              '**Na Atividade:** use `/games play` (ou toque em **Zoar** no NotSoBot no lançador de apps do Discord e escolha **Jogos**) e escolha **Hold the Line** na aba Jogos.',
            ]},
            {kind: 'text', text: 'Escolha uma fase. São 64, todas feitas à mão. Uma fase abre quando você tem uma estrela na anterior. Quando uma fase traz algo novo, uma dica acima do tabuleiro explica o que é.'},
          ],
        },
        {
          id: 'slates',
          title: 'Lousas',
          blocks: [
            {kind: 'text', text: 'As fases vêm em cinco lousas, e cada lousa traz algo novo. Uma lousa abre quando você chega à primeira fase dela, ou seja, quando ganha uma estrela na última fase da lousa anterior.'},
            {kind: 'facts', items: [
              {label: 'Primeiro risco', value: 'Fases 1 a 12: abelhas, bombas, pedras, parafusos, lava, minas e caixas.'},
              {label: 'Rajadas', value: 'Fases 13 a 25: ventiladores.'},
              {label: 'Frente fria', value: 'Fases 26 a 38: pingentes de gelo e gelo.'},
              {label: 'Raio de sol', value: 'Fases 39 a 51: lupas e seus raios que queimam.'},
              {label: 'O chão cede', value: 'Fases 52 a 64: chão rachado e, no fim, tudo de uma vez.'},
            ]},
          ],
        },
        {
          id: 'drawing',
          title: 'Desenhar sua linha',
          blocks: [
            {kind: 'list', items: [
              'Toque no tabuleiro e arraste para desenhar uma linha, com o mouse, o dedo ou uma caneta. Solte para terminar.',
              'Você tem uma linha por tentativa, enquanto houver tinta. A marca de giz no alto da lousa mostra quanto sobra, e a estrela no meio do caminho é a metade.',
              'Uma linha não atravessa o chão nem o Pip. Ela para encostada no que estiver no caminho, e se você apertar em algo sólido, ela começa onde você arrasta para fora.',
              'Dá para desenhar por cima da lava, mas uma linha que encosta nela queima assim que você aperta Começar.',
              '**Desfazer** tira a linha e devolve a tinta para você desenhar outra. Depois de apertar Começar, o mesmo botão vira **Recomeçar**, que começa a fase de novo.',
            ]},
            {kind: 'tip', text: 'No teclado, **Espaço** ou **Enter** é Começar, **Z** é Desfazer e **R** é Recomeçar.'},
          ],
        },
        {
          id: 'go',
          title: 'Apertar Começar',
          blocks: [
            {kind: 'text', text: 'Nada se mexe enquanto você desenha. **Começar** dispara o relógio no canto superior direito, e tudo ganha vida:'},
            {kind: 'list', items: [
              'Sua linha fica sólida e cai, a não ser que um parafuso a segure.',
              'As abelhas saem da colmeia e voam direto para o Pip.',
              'Cada bomba faz a contagem regressiva do número que tem e depois explode.',
              'As pedras rolam, algumas caem lá de cima depois de um tempinho, e caixas e minas soltas tombam.',
              'Ventiladores sopram, pingentes de gelo caem, raios de sol acendem e o chão rachado cede, alguns só depois de um tempinho.',
            ]},
            {kind: 'text', text: 'O Pip consegue se ainda tiver um coração quando o relógio chegar a zero. Depois de Começar, sua linha não muda mais: para refazer, aperte **Recomeçar**, ou **Tentar de novo** quando a tentativa acabar.'},
          ],
        },
        {
          id: 'bolts',
          title: 'Parafusos',
          blocks: [
            {kind: 'text', text: 'Algumas fases têm parafusos, pequenos pinos presos no tabuleiro.'},
            {kind: 'list', items: [
              'Comece ou termine uma linha perto de um parafuso e ela se prende nele.',
              'Uma linha num parafuso gira em volta dele, mas não cai.',
              'Uma linha com um parafuso em cada ponta fica presa nos dois e não sai do lugar: uma ponte ou um muro fixo.',
            ]},
          ],
        },
        {
          id: 'hearts',
          title: 'Corações',
          blocks: [
            {kind: 'text', text: 'O Pip começa toda tentativa com 3 corações, no canto superior esquerdo. Se perder todos, a tentativa acaba.'},
            {kind: 'facts', items: [
              {label: 'Ferroada de abelha', value: '1 coração. Depois de um golpe, o Pip pisca por um instante, e enquanto isso não leva outra ferroada.'},
              {label: 'Explosão de bomba', value: '2 corações, a não ser que tenha algo sólido entre a bomba e o Pip, como uma linha. O círculo tracejado em volta da bomba mostra o alcance dela.'},
              {label: 'Raio de sol', value: '1 coração a cada instante que o Pip passa no raio de uma lupa. Como numa ferroada, o Pip pisca depois de cada um.'},
              {label: 'Uma pancada forte', value: '1 coração, quando uma caixa, uma bomba, um pedaço de chão ou sua linha cai rápido em cima do Pip.'},
            ]},
            {kind: 'text', text: 'A explosão também empurra tudo que está perto, o Pip inclusive, só que menos atrás de uma linha.'},
          ],
        },
        {
          id: 'dangers',
          title: 'O que encerra uma tentativa',
          blocks: [
            {kind: 'text', text: 'Isto encerra a tentativa na hora, não importa quantos corações o Pip ainda tenha:'},
            {kind: 'list', items: [
              'Encostar em espinhos ou numa mina com espinhos (elas machucam de qualquer lado).',
              'Cair na lava.',
              'Um pingente de gelo, caindo ou ainda pendurado.',
              'Uma pedra rolando. Uma que já parou do lado do Pip não faz mal.',
              'Cair pela parte de baixo do tabuleiro.',
            ]},
            {kind: 'tip', text: 'A lava também ajuda: abelhas que entram nela somem, pedras, caixas e minas afundam, pingentes de gelo derretem, e uma bomba que cai nela explode ali mesmo.'},
          ],
        },
        {
          id: 'hazards',
          title: 'Vento, gelo, raios de sol e chão rachado',
          blocks: [
            {kind: 'text', text: 'As lousas seguintes trazem estas coisas, uma de cada vez:'},
            {kind: 'list', items: [
              '**Ventiladores** empurram tudo que está na corrente de ar deles: o Pip, as abelhas, as pedras e a sua linha também. O vento para numa linha, então o que está atrás dela fica abrigado. Alguns ventiladores só sopram por um tempo.',
              '**Pingentes de gelo** ficam pendurados até um pouco depois de Começar, e aí caem. Se um encostar no Pip, a tentativa acaba, mas uma linha embaixo segura o pingente e ele se estilhaça. Enquanto estão pendurados eles são sólidos, então as linhas param neles.',
              '**Gelo** é chão sem aderência. Sua linha e o Pip deslizam nele.',
              '**Lupas** soltam um raio que queima, marcado a giz enquanto você desenha. Cada instante do Pip no raio tira um coração, abelhas no raio queimam, bombas explodem e pingentes de gelo derretem. Uma linha no raio faz sombra, mas esquenta e, depois de um ou dois segundos no total, pega fogo. Alguns raios vão de um lado para o outro.',
              '**Chão rachado** aguenta enquanto você desenha, mas cede um pouco depois de Começar e cai. Ele treme logo antes. Uma linha entre dois parafusos continua no lugar quando o chão embaixo dela cai.',
            ]},
          ],
        },
        {
          id: 'stars',
          title: 'Estrelas',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Aguentou', value: 'O Pip ainda tem um coração quando o tempo acaba.'},
              {label: 'Sem perder corações', value: 'O Pip termina com os 3 corações.'},
              {label: 'Metade da tinta ou menos', value: 'Sua linha usou metade da tinta da fase ou menos: é a estrela no meio da sua tinta.'},
            ]},
            {kind: 'text', text: 'Suas melhores estrelas em cada fase ficam guardadas, e a lista de fases mostra o seu total. Uma estrela basta para abrir a próxima fase, então dá para voltar depois atrás das outras.'},
          ],
        },
        {
          id: 'progress',
          title: 'Onde fica o seu progresso',
          blocks: [
            {kind: 'list', items: [
              '**Com login:** suas estrelas ficam na sua conta, então vão com você para outros dispositivos e entre o notsogames.com e a Atividade. Na Atividade você está sempre logado.',
              '**Sem login:** ficam neste navegador. Se depois você entrar na sua conta nele, elas passam para a conta.',
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: '**Espaço** ou **Enter** é Começar, **Z** é Desfazer, **R** é Recomeçar e **Esc** volta para o mapa. No mapa, as setas percorrem as paradas, **Home** e **End** pulam para as pontas, e **Page Up** e **Page Down** trocam de lousa.'},
              {label: 'Controle', value: 'Este jogo ainda não se joga com controle.'},
            ]},
          ],
        },
      ],
    },

    'loose-ends': {
      title: 'Loose Ends',
      summary: 'Ligue cada par de botões iguais com linha e cubra todos os quadrados. Tabuleiros sem fim e um desafio novo todo dia.',
      quick: [
        'Arraste de um botão até o outro botão igual a ele (mesma cor, mesma forma) para costurar os dois.',
        'As linhas vão para cima, para baixo, para a esquerda e para a direita, um quadrado por vez, e nunca se cruzam, a não ser numa casa de botão.',
        'A partir do 7×7, casas de botão deixam duas linhas se cruzarem, cada uma em linha reta.',
        'O quebra-cabeça termina quando todos os pares estão ligados e todo quadrado tem uma linha passando.',
        'Se você passar por cima de uma linha, ela é cortada. Volte antes de soltar e ela reaparece.',
        'Os tabuleiros vão de 5×5 a 9×9, cada um com fases sem fim que ficam mais difíceis, além de um Desafio do dia de 8×8.',
        'Estrelas: uma por resolver, uma por não usar dicas e uma por desenhar cada linha de uma vez.',
        '**Desfazer** tira a sua última linha. Também dá para jogar com as setas e **Enter**, ou com um controle.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar um quebra-cabeça',
          blocks: [
            {kind: 'text', text: 'Loose Ends é um quebra-cabeça para jogar sozinho. Não tem salas, e não soma nos seus [pontos de jogo](guide:game-points).'},
            {kind: 'list', items: [
              '**No notsogames.com:** abra o **Loose Ends** em Jogos, ou vá para `notsogames.com/games/loose-ends`.',
              '**Na Atividade:** use `/games play` (ou toque em **Zoar** no NotSoBot no lançador de apps do Discord e escolha **Jogos**) e escolha **Loose Ends** na aba Jogos.',
            ]},
            {kind: 'text', text: 'Depois jogue o **Desafio do dia**, ou escolha um tamanho em **Tabuleiros** e aperte **Jogar** para a próxima fase dele.'},
          ],
        },
        {
          id: 'threads',
          title: 'Costurar as linhas',
          blocks: [
            {kind: 'list', items: [
              'Toque num botão e arraste até o outro botão da mesma cor. A linha vai atrás de você quadrado por quadrado: para cima, para baixo, para a esquerda ou para a direita, nunca na diagonal.',
              'Uma linha não passa por um botão de outra cor, e para quando chega ao par dela.',
              'Arraste de volta por uma linha para encurtá-la.',
              'Toque numa linha para continuar daquele quadrado. Arraste a partir de um dos botões dela para refazê-la dali, ou só toque no botão para apagá-la.',
              '**Desfazer** tira a sua última linha (ou dica), e as linhas que ela cortou voltam junto.',
            ]},
            {kind: 'text', text: 'O quebra-cabeça está resolvido quando todos os pares estão ligados e todo quadrado tem uma linha passando. A maioria dos tabuleiros tem mais de uma solução, e qualquer uma vale. O texto acima do tabuleiro mostra quantos pares estão ligados e quanto está coberto.'},
            {kind: 'tip', text: 'Um botão não cobre o próprio quadrado até a linha dele sair dali.'},
          ],
        },
        {
          id: 'crossing',
          title: 'Quando as linhas se encontram',
          blocks: [
            {kind: 'text', text: 'As linhas nunca se cruzam (a não ser numa casa de botão, mais abaixo). Arraste uma por cima de outra e a outra é cortada logo antes do ponto onde você cruzou.'},
            {kind: 'text', text: 'Mudou de ideia? Volte antes de soltar e a linha cortada reaparece. Depois que você solta, o corte fica, mas **Desfazer** traz ela de volta.'},
            {kind: 'text', text: 'Se uma linha não consegue ir para um quadrado, o texto acima do tabuleiro diz por quê: aquele quadrado é o botão de outra linha, a linha já está ligada ou a linha tentou virar numa casa de botão.'},
          ],
        },
        {
          id: 'buttonholes',
          title: 'Casas de botão',
          blocks: [
            {kind: 'text', text: 'A partir do **7×7**, e no Desafio do dia, alguns quadrados são casas de botão: um ilhós debruado dentro do quadrado. A primeira fase do 7×7 mostra uma sozinha.'},
            {kind: 'text', text: 'Duas linhas podem passar por uma casa de botão, uma da esquerda para a direita e outra de cima para baixo; a que vai de lado fica por cima. Uma linha passa reto: não pode virar, começar nem terminar numa casa de botão. Uma linha passando já cobre o quadrado.'},
            {kind: 'tip', text: 'Uma linha que passa por uma casa de botão só corta outra que passe por ela no mesmo sentido.'},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'As setas movem o cursor. **Enter** ou **Espaço** pega a linha ou o botão embaixo dele, as setas desenham e **Enter** solta. **Escape** descarta o que você está desenhando e devolve o que ela cortou. **Z** é Desfazer.'},
              {label: 'Controle', value: 'O direcional ou o analógico esquerdo movem, **A** pega e solta, **B** descarta o que você está desenhando, **X** é Desfazer, **Y** é Dica e **Back** é Recomeçar. Sem nada na mão, **B** vai para os botões de cima.'},
            ]},
          ],
        },
        {
          id: 'stars',
          title: 'Estrelas',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Resolvido', value: 'Todos os pares ligados e todos os quadrados cobertos.'},
              {label: 'Sem dicas', value: 'Resolvido sem apertar **Dica**.'},
              {label: 'Cada linha de uma vez', value: 'Desenhe uma linha e passe para a próxima. Pode ajustar a que você acabou de desenhar, mas voltar a uma que você já deixou tira esta estrela. Linhas que uma dica colocou não contam, então você precisa desenhar pelo menos uma.'},
            ]},
            {kind: 'text', text: '**Recomeçar** pergunta uma vez, depois limpa o tabuleiro e te dá uma nova chance nas três. Não dá para desfazer. Suas melhores estrelas em cada fase ficam guardadas.'},
          ],
        },
        {
          id: 'hints',
          title: 'Dicas',
          blocks: [
            {kind: 'text', text: '**Dica** coloca uma linha da solução do próprio quebra-cabeça, a do primeiro par que ainda não está ligado. Linhas no caminho são cortadas, e como a maioria dos tabuleiros tem mais de uma solução, ela pode não bater com a que você está montando. Use quantas precisar: qualquer dica tira a estrela de sem dicas nessa tentativa. A primeira **Dica** de uma tentativa pergunta antes: aperte de novo para usar. Uma linha que uma dica colocou tem um pequeno ponto de alinhavo.'},
          ],
        },
        {
          id: 'boards',
          title: 'Tabuleiros e fases',
          blocks: [
            {kind: 'list', items: [
              'São cinco tamanhos de tabuleiro, de 5×5 a 9×9.',
              'Cada tamanho tem suas próprias fases, e elas nunca acabam. O cartão dele começa na fase seguinte à mais alta que você já resolveu; use ‹ e › para voltar a qualquer fase resolvida e jogá-la de novo atrás de mais estrelas. Suas melhores estrelas em cada fase ficam guardadas, e você não perde o seu avanço.',
              'Cada tamanho começa fácil, com muitas linhas curtas, e vai ficando mais difícil até mais ou menos a fase 40. Tabuleiros difíceis têm menos linhas, mais compridas, e menos jogadas forçadas.',
              'Depois da fase 40, todas as fases continuam difíceis, cada uma do seu jeito.',
              'Não há limite de tempo nem de jogadas, recomeços ou dicas. Uma dica só custa a estrela Sem dicas.',
              'Cada fase é o mesmo quebra-cabeça para todo mundo que joga.',
              'Quando você resolve uma, **Próxima fase** leva direto para a seguinte.',
            ]},
          ],
        },
        {
          id: 'daily',
          title: 'O Desafio do dia',
          blocks: [
            {kind: 'list', items: [
              'Todo dia tem um quebra-cabeça de 8×8, razoavelmente difícil, com casas de botão, e o mesmo para todo mundo.',
              'Um novo chega à meia-noite UTC.',
              'Depois de resolver, suas estrelas aparecem do lado dele, e **Jogar de novo** deixa você ir atrás de mais.',
              '**Copiar resultado** copia a data e as suas estrelas (nunca a solução) para colar onde quiser. **Próximo** abre a próxima fase não resolvida do tamanho que você jogou por último.',
            ]},
          ],
        },
        {
          id: 'progress',
          title: 'Onde fica o seu progresso',
          blocks: [
            {kind: 'list', items: [
              '**Com login:** suas fases, estrelas e desafios do dia ficam na sua conta, então vão com você para outros dispositivos e entre o notsogames.com e a Atividade. Na Atividade você está sempre logado.',
              '**Sem login:** ficam neste navegador. Se depois você entrar na sua conta nele, eles passam para a conta.',
              '**Um quebra-cabeça pela metade** fica como estava neste navegador: abra a mesma fase ou o desafio do dia de novo e suas linhas estão lá.',
            ]},
          ],
        },
      ],
    },

    'lantern-siege': {
      title: 'Lantern Siege',
      summary: 'Em desvantagem? Converta as sombras ao lado e mantenha o farol aceso durante a resposta.',
      quick: [
        'Escolha uma peça. **Crescer** avança uma casa e deixa uma cópia. **Saltar** avança duas e deixa um espaço.',
        'Todos os rivais ao lado do destino mudam de lado. Toque de novo para confirmar.',
        'Na campanha, defenda os anéis de latão durante o contra-ataque.',
        'No duelo, cada lado começa uma vez. Vence quem somar mais peças em duas rodadas.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Encontre uma casa segura',
          blocks: [
            {kind: 'text', text: 'Escolha uma peça sua e uma casa vazia. Um **sinal de mais** cria uma vizinha. Um **arco tracejado** salta dois passos, mesmo em curva ou sobre outra peça. Só a chegada converte inimigos. Os novos aliados não convertem outros.'},
            {kind: 'text', text: 'Veja os contornos e a contagem prevista. O rival pode cair no espaço que você deixar? Toque em outra casa para comparar.'},
          ],
        },
        {
          id: 'campaign',
          title: 'Mantenha o farol aceso',
          blocks: [
            {kind: 'text', text: 'A **Campanha** tem 30 batalhas em cinco regiões. Você começa com um guardião. Ocupe um anel de latão ou converta a sombra que o protege. Mantenha o número de faróis indicado ao mesmo tempo após a resposta. Na última batalha são cinco. Converter todas as sombras também garante a vitória.'},
            {kind: 'text', text: 'Você pode **saltar sobre um vão**, mas ninguém pode pousar nele. As **agulhas roxas** bloqueiam os saltos. Na diagonal, um dos dois caminhos precisa estar livre de agulhas. O arco tracejado mostra os destinos possíveis.'},
            {kind: 'text', text: 'As **casas rachadas** caem quando uma peça salta delas. Cresça para manter a casa. Os dois lados podem saltar sobre o novo vão. Trocar de lado não derruba a casa.'},
            {kind: 'text', text: 'Sem jogadas, o lado passa. Seu passe custa uma jogada e o do rival conta como resposta. Ao acabar as jogadas ou encher o tabuleiro, confira os faróis após a resposta. Perder o último guardião encerra a batalha. **Desfazer** volta as duas jogadas. Em **Batalhas**, repita qualquer batalha e veja seus recordes.'},
          ],
        },
        {
          id: 'duels',
          title: 'Pontuação do duelo',
          blocks: [
            {kind: 'text', text: 'Três peças por lado, sem faróis. Com o tabuleiro cheio, cada peça vale um ponto. Eliminar o último rival vale **19 a 0**. O outro começa em um novo tabuleiro. Some as duas rodadas. Totais iguais dão empate. Em salas, desistir encerra a partida inteira.'},
            {kind: 'text', text: 'Após seis saltos seguidos entre os dois, é obrigatório crescer. Crescer zera a contagem. Se não houver jogada válida, você passa automaticamente.'},
          ],
        },
        {
          id: 'controls',
          title: 'Controles',
          blocks: [
            {kind: 'text', text: 'Toque numa casa pequena para ampliar, arraste para mover a vista e use o botão de zoom para voltar. Toque duas vezes no destino ou pressione **Mover**. Use as setas ou o direcional para navegar, Enter, espaço ou A para escolher e confirmar, e Esc ou B para voltar. Na campanha, X desfaz e Y abre Batalhas.'},
          ],
        },
      ],
    },
    'zen-fabric-lab': {
      title: 'Zen Fabric Lab',
      summary: 'Estique seis tecidos, descubra figuras douradas ou veja qual fio derruba o peso.',
      quick: [
        'No **Ateliê zen**, estique, rasgue e remende seis tecidos. Escolha **Modos** para experimentar um desafio.',
        'Revele 90% do dourado. Prenda as costuras vermelhas com alfinetes para deter o rasgo.',
        'Na **Corrida**, termine três tecidos antes dos outros. No **Tear coletivo**, trabalhem juntos no mesmo tecido.',
        'Em **Não deixe o peso cair**, rompa 12 fios e espere dois segundos. Se o peso cair na sua vez, você perde.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Escolha como jogar',
          blocks: [
            {kind: 'text', text: 'Abra **Zen Fabric Lab** em Jogos, no site ou na Atividade. Jogue sozinho para usar o ateliê sem relógio, a campanha, o desafio diário ou o peso contra o NotSoBot. Crie uma sala para jogar em grupo.'},
          ],
        },
        {
          id: 'unveil',
          title: 'Revelação e desafio diário',
          blocks: [
            {kind: 'text', text: 'Puxe devagar ou escolha **Espiar** para ver sob o tecido. Um puxão completo rasga o tecido. Desfiar abre um rasgo vertical menor. Observe o caminho destacado antes de cortar.'},
            {kind: 'text', text: 'Coloque um alfinete sobre a costura vermelha. Ele detém o rasgo nessa coluna e nas duas vizinhas. Se romper a costura, desfaça o corte ou tente de novo. No ripstop, as faixas também seguram os rasgos.'},
            {kind: 'text', text: 'Revele 90% para passar. Para três estrelas, faça 95% dos cortes no dourado, respeite a meta de puxões e guarde um alfinete. São 24 tecidos em quatro capítulos. O desafio muda à meia-noite UTC. Compartilhe o resultado sem mostrar a estampa.'},
            {kind: 'text', text: 'Mire com as setas ou o direcional e use Enter ou A. Escolha ferramentas com 1 a 5 ou X. Espie com P ou Y. Em telas sensíveis ao toque, toque para mirar, ajuste com as setas e escolha **Aplicar**.'},
          ],
        },
        {
          id: 'weight',
          title: 'Não deixe o peso cair',
          blocks: [
            {kind: 'text', text: 'De duas a oito pessoas jogam em turnos. Puxe ou desfie até encher o aro. Deixe fios entre o peso e a borda. Durante a pausa de dois segundos, outros fios podem se romper. Esgotar o tempo também conta como queda.'},
            {kind: 'text', text: 'Em **Crescente**, uma bolinha chega a cada quatro turnos, até quatro pesos. Corte o aro dourado para reduzir a meta pela metade. Na partida de uma queda, vence quem completou o último turno. Na eliminação, sai uma pessoa a cada queda até sobrar uma.'},
          ],
        },
        {
          id: 'together',
          title: 'Colabore ou aposte corrida',
          blocks: [
            {kind: 'text', text: 'Até seis pessoas dividem o tear para puxar, prender, cortar e costurar. Trocar o material apaga o trabalho de todos. Quem criou a sala pode ajustar o tecido ou ativar uma demonstração enquanto os outros assistem e reagem.'},
            {kind: 'text', text: 'Na corrida, até oito pessoas recebem as mesmas estampas em tecidos individuais. Acima do tear aparecem os tecidos concluídos, o dourado revelado e as estrelas. Se romper a costura vermelha, repita apenas o tecido atual.'},
          ],
        },
        {
          id: 'materials',
          title: 'Tramas disponíveis',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Organza de Seda', value: 'Trama translúcida fina que corre em longos fios puxados verticais.'},
              {label: 'Cetim Duquesa', value: 'Brilho perolado diagonal com dobras macias e rasgos limpos no sentido do fio.'},
              {label: 'Malha Canelada', value: 'Malha canelada elástica com cones amplos e retorno firme.'},
              {label: 'Sarja Espinha de Peixe', value: 'Sarja em zigue-zague com alta estabilidade estrutural.'},
              {label: 'Linho Rústico', value: 'Trama orgânica de linho com fios texturizados irregulares.'},
              {label: 'Ripstop Técnico', value: 'Grade reforçada 8×8 com costura dupla que trava rasgos longos nas emendas.'},
            ]},
          ],
        },
        {
          id: 'tools',
          title: 'Ferramentas',
          blocks: [
            {kind: 'list', items: [
              '**Puxar (`1`):** Puxe para fora para erguer um cone suave e levar a Tensão de 0% a 100%. Solte antes para voltar intacto ou passe de 100% para rasgar continuamente. Segure `Shift` e clique para fixar uma 2ª mão.',
              '**Desfiar (`2`):** Inicia um fio puxado vertical limpo em qualquer ponto.',
              '**Cortador (`3`):** Deslize para fazer cortes orientados que separam abas reais.',
              '**Alfinete (`4`):** Toque para prender ou arraste uma dobra em 3D antes de soltar; toque em um alfinete existente para soltá-lo.',
              '**Costurar (`5`):** Passe sobre um rasgo aberto para puxar e fechar com pontos dourados.',
              '**Vapor (`6`):** Passe vapor morno sobre vincos ou áreas esticadas para relaxar a memória plástica.',
              '**Desfazer (`Z`) e Reiniciar (`R`):** Volta até doze ações ou monta um tecido novo.',
            ]},
          ],
        },
        {
          id: 'lab',
          title: 'Ajustes do ateliê',
          blocks: [
            {kind: 'text', text: 'Abra **Ajustar** (`L`) para regular **Gramatura**, **Elasticidade**, **Tendência a correr**, **Pré-tensão**, **Gravidade**, **Origem da brisa**, **Raio de pega**, **Brisa suave**, **Luz lateral**, **Peso de latão** e **Mapa de tensão** em tempo real. Arraste o biruta 3D para mirar a direção do vento.'},
            {kind: 'text', text: 'Solte a esfera **Peso de latão** (`W`) para afundar um bolso real no pano (ou vê-la atravessar um corte) e ative o **Mapa de tensão** (`H`) para visualizar os contornos de carga da trama.'},
            {kind: 'text', text: 'Troque o suporte 3D entre **Tear tensionado**, **Bastidor redondo** e **Cortina plissada**, ou a placa base entre **Linho Alabastro**, **Ardósia Petróleo**, **Base de corte** e **Nogueira Defumada**.'},
          ],
        },
        {
          id: 'controls',
          title: 'Controles e atalhos',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: '`1–6` ferramentas · `[` / `]` ou `Shift + Roda` raio de pega · `W` peso de latão · `H` mapa de tensão · `Z` / `Ctrl+Z` desfazer · `Shift+Z` / `Ctrl+Y` refazer · `R` novo tecido · `L` ajustes · `C` / `0` centralizar câmera · `Esc` fechar ou soltar 2ª mão.'},
              {label: 'Câmera 3D', value: 'Arraste o fundo (ou clique direito / Alt+arrastar) para girar suavemente, clique duas vezes para centralizar e role para aproximar.'},
            ]},
          ],
        },
      ],
    },

    'twin-stacks': {
      title: 'Twin Stacks',
      summary: 'Paciência Mahjong: tire das pilhas pares de peças livres iguais até esvaziar o tabuleiro. Toda partida tem solução.',
      quick: [
        'Tire as peças em pares iguais até não sobrar nenhuma.',
        'Você só pode tirar uma peça **livre**: nada em cima dela e o lado esquerdo ou o direito aberto.',
        'Um par são duas peças idênticas. Qualquer flor combina com qualquer flor, e qualquer estação com qualquer estação.',
        'Toque numa peça livre para pegá-la e depois toque no par dela. Toque nela de novo para soltá-la.',
        '**Desfazer** quantas vezes quiser. **Dica** mostra um par que mantém o tabuleiro com solução.',
        'Três níveis em cada tabuleiro: **Tranquilo**, **Normal** e **Complicado**. Toda partida tem solução.',
        'Também dá para jogar com as setas e **Enter**, ou com um controle.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [
            {kind: 'text', text: 'Twin Stacks é Paciência Mahjong, um jogo de formar pares de peças para jogar sozinho. Não precisa saber jogar Mahjong: ele só usa as peças. Não tem salas, e não soma nos seus [pontos de jogo](guide:game-points).'},
            {kind: 'list', items: [
              '**No notsogames.com:** abra o **Twin Stacks** em Jogos, ou vá para `notsogames.com/games/twin-stacks`.',
              '**Na Atividade:** use `/games play` (ou toque em **Zoar** no NotSoBot no lançador de apps do Discord e escolha **Jogos**) e escolha **Twin Stacks** na aba Jogos.',
            ]},
            {kind: 'text', text: 'Depois escolha um tabuleiro e um nível e aperte **Jogar**. Primeira vez? Comece pelo menor tabuleiro no **Tranquilo**.'},
          ],
        },
        {
          id: 'free',
          title: 'Peças livres',
          blocks: [
            {kind: 'text', text: 'As peças ficam empilhadas em algumas camadas. Uma peça está **livre** quando as duas coisas são verdade:'},
            {kind: 'list', items: [
              'Não tem nada em cima dela, nem em parte.',
              'O lado esquerdo ou o lado direito dela está aberto: nenhuma peça encostada daquele lado, na mesma camada.',
            ]},
            {kind: 'text', text: 'Só dá para tirar peças livres. As do meio de uma fileira esperam as de uma das pontas saírem, e uma peça debaixo de uma pilha espera o que está em cima dela sair.'},
            {kind: 'text', text: 'Toque numa peça que não está livre e ela dá uma tremidinha, as peças no caminho ficam marcadas e o texto acima do tabuleiro diz o motivo: **Coberta** ou **Os dois lados fechados**.'},
            {kind: 'tip', text: 'As peças que aparecem mas ainda não estão livres ficam um pouco apagadas, para as livres se destacarem. Dá para desligar isso nas configurações.'},
          ],
        },
        {
          id: 'matching',
          title: 'Formar pares',
          blocks: [
            {kind: 'steps', items: [
              'Toque numa peça livre para pegá-la. Os pares livres dela ficam marcados.',
              'Toque num deles: as duas saem do tabuleiro juntas.',
              'Mudou de ideia? Toque de novo na peça que você pegou (ou aperte **Esc**) para soltá-la.',
            ]},
            {kind: 'text', text: 'Um par são duas peças com a mesma face: dois 5 de Círculos, dois ventos Leste, dois dragões vermelhos. As únicas exceções são as **flores** e as **estações**: há uma de cada, e qualquer flor forma par com qualquer outra flor, qualquer estação com qualquer outra estação.'},
            {kind: 'text', text: 'Tire todas as peças do tabuleiro e você venceu. Aparecem o seu tempo, as dicas e os desfazer que você usou, e **Novo recorde** quando for a sua partida mais rápida.'},
          ],
        },
        {
          id: 'tiles',
          title: 'As peças',
          blocks: [
            {kind: 'text', text: 'Há quatro de cada peça, menos as flores e as estações. Todas têm o número num canto, então não precisa ler os caracteres chineses.'},
            {kind: 'facts', items: [
              {label: 'Círculos', value: 'Círculos, de 1 a 9.'},
              {label: 'Bambus', value: 'Varetas, de 1 a 9.'},
              {label: 'Caracteres', value: 'Um número com o caractere 萬 embaixo, de 1 a 9.'},
              {label: 'Ventos', value: 'Leste, Sul, Oeste e Norte.'},
              {label: 'Dragões', value: 'Vermelho, verde e branco.'},
              {label: 'Flores e estações', value: 'Quatro de cada, uma peça de cada uma. Só no maior tabuleiro, onde qualquer flor forma par com qualquer flor e qualquer estação com qualquer estação.'},
            ]},
          ],
        },
        {
          id: 'helpers',
          title: 'Desfazer, Dica e recomeçar',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Desfazer', value: 'Devolve o seu último par. Use quantas vezes quiser, até o começo. É assim que se conserta um par tirado cedo demais.'},
              {label: 'Dica', value: 'Marca um par livre que ainda deixa o tabuleiro com solução. Nunca diz que o tabuleiro está perdido.'},
              {label: 'Recomeçar', value: 'A mesma partida desde o começo. Pergunta antes.'},
              {label: 'Nova partida', value: 'Um tabuleiro novo no mesmo formato e no mesmo nível.'},
            ]},
            {kind: 'text', text: 'Se acabarem os pares livres, você travou. Isso não conta como derrota: **desfaça** alguns pares e tente outro caminho, **recomece** ou peça uma **Nova partida**.'},
            {kind: 'tip', text: 'Esvaziar um tabuleiro sem dicas nem desfazer conta como uma partida limpa.'},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'As setas andam entre as peças que aparecem. **Tab** e **Shift+Tab** pulam entre as peças livres (só para os pares quando você está com uma na mão). **Enter** ou **Espaço** pega uma peça ou forma o par. **Esc** solta a peça e depois volta. **Z** ou **Backspace** é Desfazer, **H** é Dica.'},
              {label: 'Controle', value: 'O direcional ou o analógico esquerdo movem, **RB** e **LB** pulam entre peças livres, **A** pega ou forma o par, **B** solta e depois volta, **X** é Desfazer, **Y** é Dica e **Back** (ou **Select**) é Recomeçar, que pergunta antes.'},
            ]},
          ],
        },
        {
          id: 'levels',
          title: 'Tabuleiros e níveis',
          blocks: [
            {kind: 'list', items: [
              'São seis tabuleiros, do **Sprout** (72 peças) ao **Full Bloom** (todas as 144, o único com flores e estações).',
              'Cada tabuleiro tem três níveis. No **Tranquilo** há muitos caminhos até o fim, no **Normal** menos e no **Complicado** bem poucos, então um par tirado cedo demais pesa mais.',
              'Toda partida é montada para ter solução: nunca depende de sorte. Se você travar, outra ordem teria dado certo, e o **Desfazer** pode levar você de volta a ela.',
              'Não há limite de tempo nem de desfazer, dicas ou partidas novas.',
            ]},
          ],
        },
        {
          id: 'progress',
          title: 'Onde o seu progresso fica salvo',
          blocks: [
            {kind: 'list', items: [
              '**Com login:** os tabuleiros que você esvazia e os seus melhores tempos em cada tabuleiro e nível ficam na sua conta, então vão com você para outros dispositivos e entre o notsogames.com e a Atividade. Na Atividade você está sempre logado.',
              '**Sem login:** ficam neste navegador. Se depois você entrar na sua conta nele, eles passam para a conta.',
              '**Um tabuleiro pela metade** fica neste navegador, um por tabuleiro e nível: **Continuar** retoma de onde você parou.',
            ]},
          ],
        },
      ],
    },

    'tower-of-power': {
      title: 'Tower of Power',
      summary: 'Salte da torre do Pip para as torres inimigas, derrote monstros mais fracos para absorver o poder deles e derrube cada andar.',
      quick: [
        'Toque em **qualquer sala desbloqueada** em qualquer andar de qualquer torre inimiga.',
        'Derrote monstros estritamente **mais fracos** que o poder atual do Pip (números verdes) para absorver a força deles. Atacar um mais forte (vermelho) falha a fase.',
        'Quando o Pip salta de uma sala inimiga conquistada, esse andar desaba e os andares de cima caem.',
        'Pegue **poções (`+n`)**, **espadas (`×m`)** e **chaves** para abrir salas com grades, e evite **venenos (`−n`)** e **baús amaldiçoados (`÷d`)**.',
        'Derrote todos os monstros (`💀 x0`) para concluir o nível.',
        'Toque na **lâmpada** abaixo da ilha para ver a melhor próxima jogada.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar um ataque',
          blocks: [
            {kind: 'text', text: 'Tower of Power é um quebra-cabeça solo de conquista de torres. Não tem salas e não soma aos seus [pontos de jogo](guide:game-points).'},
            {kind: 'list', items: [
              '**No notsogames.com:** abra **Tower of Power** em Jogos, ou acesse `notsogames.com/games/tower-of-power`.',
              '**Na Atividade:** abra **Jogos** e escolha **Tower of Power** em **Sozinho**.',
            ]},
          ],
        },
        {
          id: 'stalks',
          title: 'Torres e andares que desabam',
          blocks: [
            {kind: 'text', text: 'O Pip começa na torre de um andar à esquerda (bandeira azul), com uma ou duas torres inimigas à direita (bandeiras vermelhas), três a partir do capítulo 4 e quatro no capítulo 6. Quando nem todas cabem, arraste a cena, role ou use as setas nas bordas para percorrê-las.'},
            {kind: 'text', text: 'Você pode saltar direto para **qualquer sala desbloqueada em qualquer andar**. Ao sair de uma sala inimiga conquistada, esse andar desaba e os andares acima descem.'},
          ],
        },
        {
          id: 'stops',
          title: 'Monstros, itens e grades',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Monstros', value: 'Números verdes são mais fracos que o Pip e somam o poder deles ao seu. Números vermelhos são fortes demais e bloqueiam o ataque.'},
              {label: 'Poções (+n)', value: 'Somam `n` direto ao poder do Pip.'},
              {label: 'Espadas (×m)', value: 'Multiplicam o poder do Pip por `m`. Guarde para depois de somar.'},
              {label: 'Venenos (−n)', value: 'Subtraem `n` do poder do Pip.'},
              {label: 'Baús amaldiçoados (÷d)', value: 'Dividem o poder do Pip por `d` (para baixo); alguns trazem uma chave dourada.'},
              {label: 'Chaves e salas com grades', value: 'Pegue uma chave dourada para abrir uma sala fechada com cadeado.'},
            ]},
          ],
        },
        {
          id: 'par',
          title: 'Vitória e estrelas',
          blocks: [
            {kind: 'text', text: 'A fase termina no instante em que **todos os monstros são derrotados (`💀 x0`)**.'},
            {kind: 'facts', items: [
              {label: '3 estrelas', value: 'Conclua no poder máximo possível sem usar dica.'},
              {label: '2 estrelas', value: 'Conclua sem dica (ou alcance o poder máximo usando dica).'},
              {label: '1 estrela', value: 'Conclua abaixo do máximo usando dica.'},
            ]},
          ],
        },
        {
          id: 'helpers',
          title: 'Dica e Pausa',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Dica (lâmpada)', value: 'Destaca a próxima sala ideal com cantos amarelos.'},
              {label: 'Pausa (||)', value: 'Reinicie a fase ou volte para qualquer fase já desbloqueada.'},
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Setas (D-pad)', value: 'Move o seletor entre torres e andares.'},
              {label: 'Enter / Espaço (A)', value: 'Salta para a sala selecionada.'},
              {label: 'H (Y)', value: 'Destaca a próxima sala ideal.'},
              {label: 'R (Select) / Esc', value: 'Reinicia a fase ou abre a pausa.'},
            ]},
          ],
        },
        {
          id: 'progress',
          title: 'Seu progresso',
          blocks: [
            {kind: 'text', text: 'Sua fase mais alta e melhores estrelas ficam salvas neste navegador e sincronizam na sua conta quando você entra.'},
          ],
        },
      ],
    },

    'head-count': {
      title: 'Head Count',
      summary: 'Guie o bando de sapinhos do Pip por um riacho, escolha ou divida portais matemáticos, desvie de armadilhas e chegue ao fim.',
      quick: [
        'Arraste para a esquerda e direita no riacho (ou use **Esquerda/Direita**, **A/D** ou o analógico) para guiar o bando.',
        'Portais verdes/azuis (**`+n`**, **`×m`**) aumentam seu bando; portais vermelhos (**`−n`**, **`÷d`**) reduzem.',
        'Um bando largo que **passa entre dois portais** divide a conta proporcionalmente entre os dois lados.',
        'Fique dentro das **pontes estreitas** e desvie de **serras**, **troncos giratórios**, **tartarugas** e **bandos vermelhos**.',
        'Suba as **escadas da cachoeira** ou derrote o **chefe do rio** no fim para vencer a fase com até 3 estrelas.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar uma corrida',
          blocks: [
            {kind: 'text', text: 'Head Count é uma corrida solo em 5 capítulos (50 fases). Não tem salas e não soma aos seus [pontos de jogo](guide:game-points).'},
            {kind: 'list', items: [
              '**No notsogames.com:** abra **Head Count** em Jogos, ou acesse `notsogames.com/games/head-count`.',
              '**Na Atividade:** abra **Jogos** e escolha **Head Count** em **Sozinho**.',
            ]},
          ],
        },
        {
          id: 'steering',
          title: 'Guiando o bando',
          blocks: [
            {kind: 'text', text: 'Arraste na horizontal sobre o riacho, toque rumo a uma faixa, use as **setas** ou **A/D**, ou guie com o analógico esquerdo ou D-pad.'},
            {kind: 'text', text: 'Pressione **R** (ou **Y** / **Select** no controle) para reiniciar na hora, ou **Esc** para voltar ao mapa.'},
          ],
        },
        {
          id: 'gates',
          title: 'Portais matemáticos e divisão',
          blocks: [
            {kind: 'text', text: 'Se 85% ou mais dos sapinhos passarem por um único lado, todo o bando usa esse portal. Se o bando largo **atravessar o meio**, ele divide proporcionalmente entre os dois lados.'},
            {kind: 'facts', items: [
              {label: 'Portais +n / ×m', value: 'Somam `n` sapinhos ou multiplicam o bando por `m`.'},
              {label: 'Portais −n / ÷d', value: 'Subtraem `n` sapinhos ou dividem o bando por `d` (arredondado para baixo). Chegar a 0 encerra a tentativa.'},
              {label: 'Portais móveis', value: 'Capítulos avançados trazem portais bônus que deslizam de um lado ao outro.'},
            ]},
          ],
        },
        {
          id: 'hazards',
          title: 'Perigos do rio e rivais',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Bandos vermelhos', value: 'Chocam-se 1 por 1 ao encontrar seu bando. Enfrente apenas quando estiver em maior número.'},
              {label: 'Pontes estreitas', value: 'Pilares de pedra estreitam o canal; sapinhos fora da ponte caem na água.'},
              {label: 'Serras e troncos', value: 'Serras d’água e martelos de madeira varrem faixas e reduzem quem tocarem.'},
              {label: 'Tartarugas mordedoras', value: 'Patrulham de um lado ao outro nos desfiladeiros avançados — desvie do casco.'},
            ]},
          ],
        },
        {
          id: 'finish',
          title: 'Escadas e chefes do rio',
          blocks: [
            {kind: 'text', text: 'Fases normais terminam numa **cascata em degraus** (`×1` a `×5`). Toda fase 5 e 10 termina num poço guardado por um **Lagostim**, **Tartaruga gigante** ou **Rei Caranguejo** que enfrenta seu bando até zerar o HP.'},
          ],
        },
        {
          id: 'stars',
          title: 'Estrelas',
          blocks: [
            {kind: 'text', text: 'Todas as fases são verificadas para 3 estrelas. A quantidade de sapinhos na chegada define 1, 2 ou 3 estrelas.'},
          ],
        },
        {
          id: 'progress',
          title: 'Seu progresso',
          blocks: [
            {kind: 'text', text: 'Sua fase mais alta e melhores estrelas ficam salvas neste navegador e sincronizam na sua conta quando você entra.'},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: '**Esquerda** e **Direita** (ou **A** e **D**) guiam, e o primeiro toque começa a corrida. **R** repete a fase e **Esc** volta para o mapa.'},
              {label: 'Controle', value: 'O analógico esquerdo ou o direcional guiam e começam a corrida. **Y** ou **Select** repetem a fase.'},
            ]},
          ],
        },
      ],
    },

    'pond-patrol': {
      title: 'Pond Patrol',
      summary: 'Lidere a patrulha de sapinhos do Pip pelo riacho, dispare jatos d’água em portais sem rachá-los, quebre potes por conchas e derrote chefes do rio.',
      quick: [
        'Seus sapinhos atiram jatos d’água automaticamente para a frente; arraste (ou use **Esquerda/Direita**, **A/D** ou controle) para mirar.',
        'Atirar num **portal** aumenta o bônus até a faixa vermelha listrada; passar do limite **racha** o portal de volta ao início.',
        'Portais melhoram o bando (`+n`, `×m`), cadência (`SPD`), força (`PWR`) ou arma (`Duplo`, `Bolha`, `Gêiser`).',
        'Detenha ondas de besouros e quebre **troncos** e **potes** para coletar **conchas**.',
        'Gaste conchas na **Loja de conchas** entre partidas e derrote o **chefe do rio** no fim de cada fase.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Como começar',
          blocks: [
            {kind: 'text', text: 'Pond Patrol é uma corrida de tiro solo em 5 capítulos (50 fases). Não tem salas e não soma aos seus [pontos de jogo](guide:game-points).'},
            {kind: 'list', items: [
              '**No notsogames.com:** abra **Pond Patrol** em Jogos, ou acesse `notsogames.com/games/pond-patrol`.',
              '**Na Atividade:** abra **Jogos** e escolha **Pond Patrol** em **Sozinho**.',
            ]},
          ],
        },
        {
          id: 'shooting',
          title: 'Movimento e tiro automático',
          blocks: [
            {kind: 'text', text: 'Sua patrulha avança atirando para a frente sem parar. Arraste na horizontal pelo riacho, use as **setas** ou **A/D**, ou o controle para alinhar os disparos.'},
            {kind: 'text', text: 'Pressione **R** (ou **Y** / **Select** no controle) para reiniciar na hora, ou **Esc** para voltar ao mapa.'},
          ],
        },
        {
          id: 'gates',
          title: 'Portais que racham e armas',
          blocks: [
            {kind: 'text', text: 'Cada portal começa num valor base e sobe a cada acerto. Fique de olho na barra e na faixa vermelha listrada: passar do limite racha o portal de volta ao começo.'},
            {kind: 'facts', items: [
              {label: 'Bando e Multiplicador', value: 'Somam sapinhos (`+n`) ou multiplicam a patrulha (`×m`) ao atravessar.'},
              {label: 'Portais SPD e PWR', value: 'Aumentam a cadência ou o dano dos jatos até o fim da fase.'},
              {label: 'Portais de arma', value: 'Evoluem de `PEBBLE` para `TWIN` (duplo), `BUBBLE` (área) e `GEYSER` (perfurante).'},
            ]},
          ],
        },
        {
          id: 'waves',
          title: 'Ondas, objetos e chefes',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Horda de besouros', value: 'Rastejantes, esquivos rápidos, cascudos blindados e besouros-veado que soltam conchas extras.'},
              {label: 'Troncos e potes', value: 'Quebre para juntar conchas — mesmo se perder a partida, as conchas coletadas ficam com você.'},
              {label: 'Chefes do rio', value: 'Duelo final contra lagostins gigantes no fim de cada trecho.'},
            ]},
          ],
        },
        {
          id: 'shop',
          title: 'A Loja de conchas',
          blocks: [
            {kind: 'text', text: 'Abra a **Loja de conchas** no mapa para melhorar **Sapinhos iniciais**, **Disparo rápido**, **Gotas pesadas** e **Visão de racha**. Todas as 50 fases são verificadas para 3 estrelas sem melhorias.'},
          ],
        },
        {
          id: 'stars',
          title: 'Estrelas',
          blocks: [
            {kind: 'text', text: 'Derrotar o chefe conclui a fase; seus sapinhos restantes definem 1, 2 ou 3 estrelas.'},
          ],
        },
        {
          id: 'progress',
          title: 'Seu progresso',
          blocks: [
            {kind: 'text', text: 'Sua fase mais alta, melhores estrelas, conchas totais e melhorias ficam salvas neste navegador e sincronizam na sua conta quando você entra.'},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: '**Esquerda** e **Direita** (ou **A** e **D**) guiam e miram; o tiro é automático. **Espaço**, **Enter** ou o primeiro movimento começam a corrida. **R** repete a fase e **Esc** volta para o mapa.'},
              {label: 'Controle', value: 'O analógico esquerdo ou o direcional guiam e começam a corrida. **Y** ou **Select** repetem a fase. Na Loja de conchas o direcional move, **A** compra e **B** fecha.'},
            ]},
          ],
        },
      ],
    },

    'tide-clash': {
      title: 'Tide Clash',
      summary: 'Duelos abissais de 2–4 jogadores: alterne entre espécies assimétricas no recife, rebata tiros com Sifão, esmague rivais nas rochas e devore espécimes vivos online ou localmente.',
      quick: [
        'Jogue **Duelo 1v1**, **Frenesi 3–4p**, **Cardumes 2v2**, **Salas Online** ou **Fossa Sem Fim** (com chefes Ápice a cada 3 ondas).',
        'Ative o **Sifão** (`Botão dir.`, `Shift`, `E`, `LT/B` ou o botão tátil) para disparar um cone hidráulico que devolve tiros e lança rivais contra paredes.',
        'Entre lutas, fontes liberam **4–6 bio-espécimes flutuantes** na arena: nade até a cápsula e abocanhe órgãos vivos (até **Frenesi duplo** em lutas profundas).',
        'Cada choque desce mais fundo por 4 zonas e 16 arenas esculpidas até a **Fervura Termal** subir do fundo após 22 segundos.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Como começar',
          blocks: [
            {kind: 'text', text: 'Tide Clash suporta 1–4 jogadores localmente, **Salas da Fossa Online (2–4p)** ou partidas solo com bots (suas vitórias solo, melhor onda e Bio-Códice sincronizam na sua conta; salas não somam aos seus [pontos de jogo](guide:game-points)). Você começa no recife jogável: nade para uma **Alcova de espécie** para mudar ao vivo, abra **Online** para criar ou entrar em uma sala, ou fique no **Vórtice central** para mergulhar.'},
            {kind: 'list', items: [
              '**No notsogames.com:** abra **Tide Clash** em Jogos, ou acesse `notsogames.com/games/tide-clash`.',
              '**Na Atividade:** abra **Jogos** e escolha **Tide Clash** em **Por sua conta**.',
            ]},
          ],
        },
        {
          id: 'combat',
          title: 'Espécies, Sifão e Impacto em Rocha',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Espécies assimétricas', value: '**Peixe-Lanterna** puxa alvos no impacto; **Camarão Mantis** dispara cavitação sônica e causa dano em investida; **Água-Viva Fantasma** tem 2 impulsos Fin-Kick; **Ouriço Coroa** lança leque de 3 espinhos e fere no contato.'},
              {label: 'Sifão direcional', value: 'Cone hidráulico de `75°` (`Dir.` / `Shift` / `E` / `LT`) que rebate projéteis (`1.3×` vel.), empurra inimigos e ativa órgãos do sifão.'},
              {label: 'Impacto na parede', value: 'Arremessar um rival em alta velocidade contra rochas ou amêijoas causa dano bônus.'},
            ]},
          ],
        },
        {
          id: 'drafting',
          title: 'Frenesi Alimentar & Bio-Códice',
          blocks: [
            {kind: 'text', text: 'Entre lutas, a bacia de alimentação revela **4–6 bio-espécimes flutuantes** (`Mandíbula`, `Sifão`, `Casco`, `Nervo`) em cartões de concha (`1–6`, controle `LB/RB` + `X` ou clique/toque) —incluindo arcos elétricos, prismas ctenóforos, rêmoras piloto, nuvens de tinta, emaranhados de sargaço e placas de leviatã. No Abismo Hadal, viradas e ondas Ápice ativam **Frenesi duplo (Escolha 2)**. Abra o **Bio-Códice** ou aperte `Tab` para explorar todos os 40 espécimes.'},
          ],
        },
        {
          id: 'arenas',
          title: 'Descida, Chefes Ápice e Fervura Termal',
          blocks: [
            {kind: 'text', text: 'Os combates descem por 16 arenas esculpidas do **Recife Ensolarado**, **Algas Crepusculares** e **Fontes Termais** até o **Abismo Hadal**. Na **Fossa Sem Fim**, a cada 3 ondas surge um **Chefe Ápice** blindado. Após 22 segundos, uma **Fervura Termal** sobe do fundo.'},
          ],
        },
        {
          id: 'controls',
          title: 'Controles',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado + Mouse', value: '`WASD` nadar 360°, `Espaço` impulso Fin-Kick, Mouse mirar, `Clique` atirar, `Dir. / Shift / E` Sifão.'},
              {label: 'Teclado Div. (J2)', value: '`Setas` nadar 360°, `M` impulso, `K` atirar, `L` Sifão.'},
              {label: 'Controles (1–4)', value: 'Analógico esq. nadar 360°, `A` impulso, Analógico dir. mirar, `RT/X` atirar, `LT/B` Sifão, `LB/RB` + `X` escolher cápsula, `Start` pausa.'},
              {label: 'Toque celular', value: 'Analógico esq. nadar 360°, Analógico dir. mirar e atirar, botões dedicados de **Impulso** e **Sifão**, toque nos cartões para devorar.'},
            ]},
          ],
        },
      ],
    },

    'pull-through': {
      title: 'Pull Through',
      summary: 'Puxe pinos e deslize comportas de duas vias na ordem certa para resfriar lama quente em pontes de basalto, coletar gemas, vencer lúcios e proteger Pip.',
      quick: [
        'Toque ou arraste um pino dourado na direção da argola para retirá-lo.',
        'Jogue água do lago sobre a lama quente para transformá-la em pedra de basalto porosa.',
        'Mantenha a lava longe das gemas douradas: o calor vaporiza as pedras brilhantes.',
        'Deslize as comportas azuis entre dois batentes para redirecionar ou vedar fluxos duas vezes.',
        'Conclua a câmara sem dicas e dentro do par de puxadas para ganhar 3 estrelas.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Como começar',
          blocks: [
            {kind: 'text', text: 'Pull Through é um quebra-cabeça de física solo com 3 capítulos (30 câmaras: Cofres Submersos, Comportas Móveis e Cisternas Fundas). Não tem salas nem conta para seus [pontos de jogo](guide:game-points).'},
            {kind: 'list', items: [
              '**No notsogames.com:** abra **Pull Through** em Jogos, ou acesse `notsogames.com/games/pull-through`.',
              '**Na Atividade:** abra **Jogos** e escolha **Pull Through** em **Por sua conta**.',
            ]},
          ],
        },
        {
          id: 'pins',
          title: 'Puxando pinos e objetivos',
          blocks: [
            {kind: 'text', text: 'Toque ou arraste um pino dourado para puxá-lo para fora da câmara. Dependendo da fase, você vence levando gemas até Pip, derrotando todos os lúcios ou salvando Pip e um amigo.'},
          ],
        },
        {
          id: 'elements',
          title: 'Água, lama quente, rochas e lúcios',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Água + lama quente', value: 'A água resfria a lava em pedra de basalto porosa; água extra atravessa o basalto superior para resfriar o fundo.'},
              {label: 'Perigos da lava', value: 'A lava encerra a tentativa se atingir Pip ou um amigo, e vaporiza gemas douradas.'},
              {label: 'Rochas e lúcios', value: 'Rochas pesadas descem rampas e esmagam lúcios; não deixe um lúcio alcançar Pip.'},
            ]},
          ],
        },
        {
          id: 'sliders',
          title: 'Comportas de duas vias',
          blocks: [
            {kind: 'text', text: 'A partir do Capítulo 2, pinos azuis deslizam entre dois batentes sem sumir. Abra para liberar um fluxo e deslize de volta para bloquear ou desviar o seguinte.'},
          ],
        },
        {
          id: 'stars',
          title: 'Estrelas e dicas',
          blocks: [
            {kind: 'text', text: 'Vença sem dicas e dentro do par para garantir 3 estrelas. Passar do par ou usar **Dica** limita a vitória a 2 estrelas (ou 1 se os dois ocorrerem).'},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Setas', value: 'Alternam entre os pinos ativos.'},
              {label: 'Enter ou Espaço', value: 'Puxa ou desliza o pino selecionado.'},
              {label: 'H / R / Esc', value: 'Mostra a dica, reinicia a câmara ou fecha avisos e volta à trilha.'},
            ]},
          ],
        },
        {
          id: 'progress',
          title: 'Seu progresso',
          blocks: [
            {kind: 'text', text: 'Suas câmaras concluídas e estrelas ficam salvas localmente e sincronizam com sua conta ao entrar.'},
          ],
        },
      ],
    },

    'game-points': {
      title: 'Pontos de jogo',
      summary: 'Um total de pontos para todos os jogos do NotSoBot, com rankings do servidor e globais.',
      quick: [
        'Os pontos de todos os jogos do NotSoBot somam um total só.',
        'Os do Flag Guesser contam um para um: uma bandeira que vale 3 soma 3. O Letter Trail soma um quarto da pontuação, arredondado para cima.',
        'Cada jogo conta até 300 pontos por dia.',
        'No chat contam quando você acerta, na Atividade quando o jogo acaba.',
        '`/games points` mostra seu total, `/games leaderboard` os melhores jogadores.',
      ],
      sections: [
        {
          id: 'earning',
          title: 'Ganhar pontos',
          blocks: [
            {kind: 'text', text: 'Todos os jogos somam no mesmo total. Os pontos do [Flag Guesser](guide:flag-guesser) contam um para um. No [Letter Trail](guide:letter-trail) se marca mais no mesmo tempo, então conta um quarto da pontuação, arredondado para cima: um jogo de 50 soma 13. No [Drop Four](guide:drop-four), vencer soma 12, empatar 6 e perder 3.'},
            {kind: 'list', items: [
              '**No chat:** cada bandeira que você acerta no `/games flag-guesser` conta na hora.',
              '**Na Atividade:** sua pontuação conta quando o jogo acaba: depois da última bandeira ou rodada, quando o anfitrião encerra antes, ou um minuto depois que todos saíram (fecharam a Atividade, perderam a conexão) se ninguém voltar. Todos que têm pontos recebem, até quem foi removido no meio.',
              'Pontos ganhos em um servidor contam para o ranking desse servidor. Os de uma sala global ou de uma DM só contam para o ranking global.',
            ]},
            {kind: 'tip', text: 'As pontuações finais de um jogo na Atividade dizem quantos pontos ele somou ao seu total.'},
          ],
        },
        {
          id: 'daily-limit',
          title: 'O limite diário',
          blocks: [
            {kind: 'text', text: 'Cada jogo conta até 300 pontos por pessoa por dia. O dia começa à meia-noite UTC. Passando do limite, o resto não conta. Na Atividade, as pontuações finais avisam quando o limite diário é atingido.'},
            {kind: 'text', text: 'São umas 100 bandeiras com todos os pontos, ou jogos de Letter Trail que somam uma pontuação de 1.200: o bastante para jogar muito, e os rankings continuam justos.'},
          ],
        },
        {
          id: 'commands',
          title: 'Ver os pontos no chat',
          blocks: [
            {kind: 'facts', items: [
              {label: '`/games points`', value: 'O total de alguém, os pontos por jogo, os desta semana, a posição no servidor e no mundo, e o histórico em cada jogo de salas (vitórias, derrotas, empates, partidas abandonadas, sequência e melhores estatísticas; o do Spill por colocação: 1º, 2º, 3º e 4º). Sem escolher um usuário, você vê os seus.'},
              {label: '`/games leaderboard`', value: 'Os 10 melhores. Escolha **onde**: Servidor (o padrão) ou Global, e o **período**: Todo o período (o padrão) ou Esta semana. Sua posição aparece embaixo se você não estiver entre os 10.'},
            ]},
            {kind: 'text', text: 'Em uma DM, o ranking do servidor mostra o global. As semanas começam na segunda-feira à meia-noite UTC.'},
          ],
        },
        {
          id: 'activity',
          title: 'Os pontos na Atividade',
          blocks: [
            {kind: 'list', items: [
              '**Seus pontos** fica no topo da aba Jogos: seu total, os pontos desta semana e sua posição no servidor (sua posição global em uma DM).',
              'O **Ranking** embaixo dos jogos mostra os melhores jogadores do servidor (de todo mundo em uma DM), desta semana ou de sempre.',
            ]},
          ],
        },
      ],
    },

    'retro': {
      title: 'Retro',
      summary: 'Jogue jogos de consoles clássicos a partir dos seus próprios arquivos, sozinho ou junto, no notsogames.com ou na Atividade.',
      quick: [
        'Escolha ou solte um arquivo de jogo seu, ou um .zip com ele dentro, e o jogo começa.',
        'Os jogos que você carrega ficam em **Seus jogos** neste dispositivo para a próxima vez.',
        'As setas movem, X é A, Z é B e Enter é Start. Esc abre o menu.',
        'Controles de videogame também funcionam, e telas sensíveis ao toque ganham botões na tela.',
        'O menu tem 4 espaços de estados salvos, seus controles e o som.',
        '**Jogar junto** em um jogo cria uma sala: versus para 2 a 4 jogadores no NES e no SNES, ou uma multidão de até 12 dividindo os controles em qualquer console. Cada um traz a própria cópia do mesmo arquivo.',
        'Seus arquivos de jogo nunca saem do seu dispositivo. Nada é enviado.',
        'Jogue só jogos que você tenha o direito de usar.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Abrir o Retro',
          blocks: [
            {kind: 'text', text: 'O Retro roda jogos a partir de arquivos que você já tem, direto no navegador. Jogue sozinho, ou junto em um dos seus servidores. Não soma nos seus pontos de jogo.'},
            {kind: 'list', items: [
              '**No notsogames.com:** abra o **Retro** em Jogos, ou vá para `notsogames.com/games/retro`.',
              '**Na Atividade:** use `/games play` (ou toque em **Zoar** no NotSoBot no lançador de apps do Discord e escolha **Jogos**) e escolha **Retro** na aba Jogos.',
            ]},
            {kind: 'tip', text: 'O Retro não vem com nenhum jogo, quem traz é você. Jogue só jogos que você tenha o direito de usar.'},
          ],
        },
        {
          id: 'loading',
          title: 'Carregar um jogo',
          blocks: [
            {kind: 'steps', items: [
              'Toque em **Escolher um arquivo de jogo**, ou solte um arquivo na caixa embaixo.',
              'O jogo começa na hora e entra em **Seus jogos**.',
            ]},
            {kind: 'text', text: 'O Retro roda jogos de NES, SNES, Game Boy, Game Boy Color e Game Boy Advance.'},
            {kind: 'list', items: [
              'Ele lê o próprio arquivo para saber de qual console é, então o nome não importa.',
              'Um .zip também serve. Com um jogo dentro, ele começa; com vários, todos vão para **Seus jogos** para você escolher. Você também pode escolher ou soltar vários arquivos de uma vez.',
              'Um arquivo que não é um jogo que o Retro roda é recusado, com uma linha dizendo por quê.',
            ]},
          ],
        },
        {
          id: 'your-games',
          title: 'Seus jogos',
          blocks: [
            {kind: 'list', items: [
              'Todo jogo que você carrega aparece em **Seus jogos**, com o console e o tamanho. Toque em um para jogar de novo.',
              'Ele mantém o nome do próprio arquivo. O mesmo arquivo carregado duas vezes é um jogo só, seja qual for o nome.',
              '**Remover** (a lixeira ao lado de um jogo) apaga o jogo e todos os saves dele deste dispositivo.',
            ]},
          ],
        },
        {
          id: 'controls',
          title: 'Controles',
          blocks: [
            {kind: 'text', text: 'No teclado, estas são as teclas padrão:'},
            {kind: 'facts', items: [
              {label: 'Mover', value: 'Setas'},
              {label: 'A e B', value: '**X** e **Z**'},
              {label: 'Start', value: '**Enter**'},
              {label: 'Select', value: '**Shift direito** ou **Backspace**'},
              {label: 'Menu', value: '**Esc**'},
            ]},
            {kind: 'text', text: 'Consoles com mais botões, como L e R ou X e Y, têm teclas para eles também. **Controles**, no menu, mostra cada botão do console do jogo com as teclas dele.'},
            {kind: 'text', text: 'Para trocar uma tecla, abra o menu, clique em **Trocar** ao lado de um botão e aperte a tecla nova. Se outro botão tinha essa tecla, ela passa para este. **Teclas padrão** restaura todas. O Esc não pode ser trocado: ele sempre abre o menu. Suas teclas ficam neste dispositivo, para todos os jogos.'},
            {kind: 'text', text: '**Controles de videogame** também funcionam: conecte um e aperte um botão. O Retro segue a posição dos botões, então o botão frontal de baixo é B e o da direita é A, com X e Y no de cima e no da esquerda nos consoles que têm esses botões. O direcional ou o analógico esquerdo movem, os botões superiores são L e R, Start ou Menu é Start, e Back ou Exibir é Select. Só as teclas do teclado podem ser trocadas.'},
          ],
        },
        {
          id: 'touch',
          title: 'Controles de toque',
          blocks: [
            {kind: 'text', text: 'Numa tela sensível ao toque, um direcional e botões aparecem embaixo do jogo.'},
            {kind: 'list', items: [
              'Toque entre duas setas do direcional para ir na diagonal.',
              'Deslize de um botão para outro sem tirar o dedo.',
              'Botões extras, como L e R, só aparecem quando o console do jogo tem esses botões.',
              'Vire o celular de lado e os controles vão para os lados da tela.',
            ]},
            {kind: 'text', text: 'No menu, **Controles de toque** pode ficar em **Auto** (só em telas sensíveis ao toque, o padrão), **Ligados** ou **Desligados**.'},
          ],
        },
        {
          id: 'menu',
          title: 'O menu de pausa',
          blocks: [
            {kind: 'text', text: 'Aperte **Esc**, ou o botão de menu no canto de cima à direita, para pausar. O jogo espera até você tocar em **Continuar**.'},
            {kind: 'list', items: [
              '**Estados salvos:** salve e carregue seus 4 espaços.',
              '**Controles:** suas teclas, os botões do controle e os controles de toque.',
              '**Saves do jogo:** exporte e importe o save do próprio jogo, no notsogames.com.',
              '**Som:** **Sem som** e **Volume**, guardados neste dispositivo.',
              '**Reiniciar jogo:** começa de novo. Tudo o que você fez depois do último save do jogo se perde; seus estados salvos continuam.',
            ]},
            {kind: 'tip', text: 'O X no canto de cima à esquerda fecha o jogo e volta para Seus jogos. O Retro salva seu progresso, e o save do próprio jogo, então da próxima vez que você abrir o jogo pode **Continuar** de onde parou ou **Começar de novo**. Ele só pergunta antes se não deu para salvar seu progresso (por exemplo, com o dispositivo cheio). No notsogames.com, o botão Voltar do navegador faz o mesmo.'},
          ],
        },
        {
          id: 'saves',
          title: 'Estados salvos e saves do jogo',
          blocks: [
            {kind: 'text', text: 'O Retro guarda três tipos de save, todos neste dispositivo:'},
            {kind: 'facts', items: [
              {label: 'Estados salvos', value: 'Uma captura do jogo como está agora, feita pelo menu. Cada jogo tem 4 espaços, cada um com uma imagem da tela e quando foi salvo. **Salvar** preenche um espaço (substituindo o que tinha nele), **Carregar** leva você de volta a ele.'},
              {label: 'Saves do jogo', value: 'Os saves que o próprio jogo faz, nos jogos que salvam. O Retro guarda esses saves automaticamente cada vez que o jogo salva, e eles estão lá da próxima vez que você abrir o jogo.'},
              {label: 'Onde você parou', value: 'O Retro também guarda o jogo como estava quando você fechou, quando trocou para outra coisa, ou a cada 30 segundos enquanto você joga. Ele não ocupa nenhum dos seus 4 espaços. Quando você abre o jogo de novo, **Continuar** leva você de volta para lá e **Começar de novo** abre o jogo a partir do último save dele. Se o jogo salvou sozinho depois desse ponto, o Retro avisa e sugere **Começar de novo**.'},
            ]},
            {kind: 'text', text: 'No notsogames.com, **Exportar save** baixa o save do próprio jogo como um arquivo .sav, e **Importar save** carrega um: o jogo reinicia com ele, e ele substitui o que estava guardado aqui. A Atividade não tem exportar nem importar.'},
          ],
        },
        {
          id: 'together',
          title: 'Jogar junto',
          blocks: [
            {kind: 'text', text: 'Qualquer jogo do Retro pode ser jogado junto em um dos seus servidores, cada jogador com a própria cópia do mesmo arquivo. O arquivo de ninguém é enviado para nós nem para os outros.'},
            {kind: 'steps', items: [
              'Em **Seus jogos**, toque em **Jogar junto** em um jogo. O Retro cria uma sala no seu servidor. No notsogames.com, escolha o servidor primeiro.',
              'Convide pessoas para a sala. Cada uma toca em **Carregar sua cópia** e escolhe o próprio arquivo. O Retro confere no dispositivo dela: tem que ser exatamente o mesmo arquivo que o seu. Para assistir também é preciso o arquivo.',
              'Escolha o **Modo** e quantos **Controles** a sala tem.',
              'Quando todo mundo aparecer como **Pronto**, comece o jogo.',
            ]},
            {kind: 'facts', items: [
              {label: 'Versus', value: 'Jogos de NES e SNES. Cada jogador tem o seu próprio controle: de 2 a 4 no NES, 2 no SNES. Eles vão para os jogadores na ordem em que entraram, e o resto assiste.'},
              {label: 'Multidão', value: 'Qualquer console. Até 12 jogadores formam times, um em cada controle (de 1 a 4 no NES, 1 ou 2 no SNES, 1 nos outros). Dá para começar só com você, e dá para entrar no meio da partida.'},
            ]},
            {kind: 'text', text: 'Numa multidão, **Como cada time aperta** decide o que o controle de um time faz:'},
            {kind: 'facts', items: [
              {label: 'Votação', value: 'Um botão é apertado quando uma parte suficiente do time o segura. **Votos necessários** define quanto, de 10% a 100%. Barras embaixo do jogo mostram quanto do seu time segura cada botão, com uma linha onde ele é apertado.'},
              {label: 'Divisão', value: 'Os botões são divididos, então cada jogador fica com alguns, como o direcional ou o A. Os seus aparecem embaixo do jogo.'},
              {label: 'Anarquia', value: 'Vale o botão de qualquer um. Barras embaixo do jogo mostram o que o seu time está apertando.'},
              {label: 'Passe o controle', value: 'Um jogador de cada time fica com o controle, e só os botões dele valem. Com **Passar** ele entrega para alguém do time. O anfitrião pode passar o controle de qualquer time, e **Pegar de volta** no time dele.'},
            ]},
            {kind: 'list', items: [
              'Jogos de Game Boy, Game Boy Color e Game Boy Advance têm um controle só, então as salas deles são sempre uma multidão. Passe o controle transforma eles num jogo de sofá.',
              'Todo mundo joga o mesmo jogo ao mesmo tempo. No versus, se a conexão de alguém estiver lenta, o jogo mostra **Esperando** essa pessoa; numa multidão ele mostra **Esperando a partida**. Se duas cópias se desencontrarem, ele mostra **Corrigindo uma dessincronização…** e coloca todo mundo de volta no jogo do anfitrião.',
              'No versus, **Sair** para o seu controle para os outros e o jogo continua sem você. Numa multidão o seu time continua jogando. O anfitrião pode encerrar o jogo pelo menu da sala.',
              'As salas são criadas em um servidor, não como salas globais. Jogar junto não soma nos seus pontos de jogo.',
            ]},
            {kind: 'tip', text: 'Cada pessoa precisa ter o direito de usar o jogo que joga. O Retro nunca compartilha o arquivo, então cada jogador traz a própria cópia.'},
          ],
        },
        {
          id: 'storage',
          title: 'Onde fica guardado',
          blocks: [
            {kind: 'text', text: 'Seus jogos, saves, estados salvos e configurações ficam neste navegador, neste dispositivo. Nunca são enviados, então ninguém vê, nem a gente.'},
            {kind: 'text', text: 'Quando você joga junto, suas jogadas e, para corrigir uma dessincronização, o estado salvo do anfitrião vão para os outros jogadores pelos nossos servidores. Eles não ficam guardados, e o arquivo do jogo nunca é enviado.'},
            {kind: 'list', items: [
              'O notsogames.com e a Atividade guardam cada um o seu. Um jogo carregado em um não está no outro.',
              'Saves feitos na Atividade ficam no Discord, nesse dispositivo. Ainda não dá para levá-los para o notsogames.com.',
              'Outro dispositivo ou navegador começa vazio.',
              'Uma janela anônima guarda seus jogos e saves só até a página ser fechada, e limpar os dados do site apaga tudo. O Retro avisa quando este navegador não está guardando nada.',
            ]},
            {kind: 'tip', text: 'Quer uma cópia do seu progresso? No notsogames.com, exporte o save do jogo e guarde o arquivo.'},
          ],
        },
        {
          id: 'sound',
          title: 'Som',
          blocks: [
            {kind: 'text', text: 'Alguns celulares e navegadores só tocam som depois que você toca na página. Se um jogo começar sem som, toque nele uma vez.'},
            {kind: 'text', text: '**Sem som** e **Volume** ficam no menu, em **Som**.'},
          ],
        },
        {
          id: 'source',
          title: 'Emuladores e código',
          blocks: [
            {kind: 'text', text: 'O Retro usa emuladores de código aberto no seu navegador. **Emuladores e código**, no fim da tela do Retro, mostra quais são, com as licenças.'},
            {kind: 'text', text: 'O código do player, com cada mudança que fizemos nos emuladores, está no [GitHub](https://github.com/NotSoLLC/notsogames.retro).'},
          ],
        },
      ],
    },

    'linux': {
      title: 'Linux',
      summary: 'Um computador Linux de verdade que roda no seu dispositivo, com área de trabalho, terminais, apps e tela.',
      quick: [
        'O Linux é o Alpine Linux num kernel Linux de verdade, rodando no navegador, no seu próprio dispositivo.',
        'A primeira inicialização baixa alguns MB. Barras mostram quanto falta.',
        '**Todos os apps**, o primeiro botão do dock, abre Python, Node.js, editores, jogos e mais.',
        'Os terminais rodam tudo o que está instalado: digite o nome.',
        'Ligue **Manter minhas alterações** e seus arquivos ficam neste dispositivo para a próxima vez.',
        'Não tem internet dentro do Linux, a não ser que você dê a ele seu próprio servidor Wisp.',
        'Na Atividade você pode compartilhar seu Linux com o servidor.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Abrir o Linux',
          blocks: [
            {kind: 'text', text: 'O Linux é um computador de verdade rodando no navegador: o Alpine Linux no unkernel, o kernel Linux compilado para WebAssembly. Ele roda no seu dispositivo, não nos nossos servidores, então o que você faz nele fica com você.'},
            {kind: 'list', items: [
              '**No notsogames.com:** abra o **Linux** em Jogos, ou vá para `notsogames.com/apps/linux`.',
              '**Na Atividade:** use `/games play` (ou toque em **Zoar** no NotSoBot no lançador de apps do Discord e escolha **Jogos**) e escolha **Linux** na aba Jogos.',
            ]},
            {kind: 'text', text: 'A primeira inicialização baixa o kernel e os primeiros MB do sistema. Três barras mostram isso: o kernel, os arquivos do sistema e a inicialização. Depois disso, ele inicia num instante.'},
          ],
        },
        {
          id: 'desktop',
          title: 'A área de trabalho',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Barra de cima', value: 'À esquerda, o app que está na frente. À direita, os ícones de rede e armazenamento (toque num deles para abrir as configurações dele), o relógio e o menu de energia com **Reiniciar** e **Desligar**.'},
              {label: 'Dock', value: 'Embaixo: primeiro **Todos os apps**, depois Terminal, Tela, Sistema, Configurações e, na Atividade, Pessoas. Um ponto mostra quais têm uma janela aberta.'},
              {label: 'Janelas', value: 'Arraste uma pela barra de título, mude o tamanho pelo canto inferior direito, e minimize, maximize ou feche com os botões da barra de título. Dê dois cliques numa barra de título para maximizar.'},
            ]},
            {kind: 'text', text: 'No celular, uma janela ocupa a tela de cada vez. O dock troca entre elas.'},
            {kind: 'text', text: '**Sistema** mostra há quanto tempo o Linux está ligado, a memória e o disco, e o registro de inicialização.'},
          ],
        },
        {
          id: 'apps',
          title: 'Apps',
          blocks: [
            {kind: 'text', text: 'Toque em **Todos os apps** no dock e depois num app, ou digite para buscar e aperte Enter. Cada app abre num terminal próprio, e o terminal fica quando o app termina.'},
            {kind: 'facts', items: [
              {label: 'Código', value: 'Python, Node.js, Lua, SQLite e um compilador de C (`gcc` e `make`)'},
              {label: 'Ferramentas', value: 'Vim, Nano, Micro, Processos (`htop`), Uso do disco (`ncdu`), tmux, Calculadora (`bc`)'},
              {label: 'Mídia', value: 'ffmpeg e ImageMagick'},
              {label: 'Jogar', value: 'Glimmer, NetHack, Chuva digital, Trem a vapor, Sorte, Letras grandes'},
            ]},
            {kind: 'text', text: 'Os programas só são baixados quando rodam, então a primeira vez que você abre um grande pode demorar um pouco. Tudo o que está instalado também roda num terminal: digite o nome, como `python3` ou `git`.'},
          ],
        },
        {
          id: 'terminals',
          title: 'Terminais',
          blocks: [
            {kind: 'text', text: 'Cada terminal é um shell próprio. Toque em **Terminal** no dock para trazer um para a frente, ou no **+** da barra de título de um terminal para abrir outro, até 6.'},
            {kind: 'text', text: 'Fechar a janela de um terminal encerra o shell dele, e digitar `exit` fecha a janela.'},
          ],
        },
        {
          id: 'files',
          title: 'Arquivos',
          blocks: [
            {kind: 'text', text: '**Arquivos** no dock mostra as pastas do Linux, começando pelo seu início. Clique numa pasta para abrir, e num arquivo para escolher.'},
            {kind: 'list', items: [
              '**Enviar** (ou soltar arquivos na janela) copia arquivos do seu dispositivo para a pasta em que você está, até 64 MB cada.',
              '**Baixar** salva um arquivo no seu dispositivo. Uma pasta é baixada como um único `.tar.gz`.',
              'Abra um arquivo de texto para mudar no **Editor** (Ctrl+S salva), ou uma imagem para ver. **Novo arquivo** cria um vazio e abre.',
              '**Terminal aqui** abre um terminal já nessa pasta.',
              'Pelo teclado: setas para mover, Enter para abrir, Backspace para subir, F2 para renomear, Delete para apagar.',
            ]},
          ],
        },
        {
          id: 'screen',
          title: 'A tela',
          blocks: [
            {kind: 'text', text: 'Alguns programas desenham imagens em vez de texto, como o **Glimmer**. A janela **Tela** abre sozinha quando um deles começa a desenhar.'},
            {kind: 'list', items: [
              'Enquanto a Tela está na frente, seu teclado e seu mouse vão para o programa nela.',
              'Alguns navegadores só tocam som depois que você toca na página: clique na tela uma vez se ela começar sem som. **Silenciar** fica na barra da Tela.',
            ]},
          ],
        },
        {
          id: 'saving',
          title: 'Manter seus arquivos',
          blocks: [
            {kind: 'text', text: 'Com **Manter minhas alterações** ligado (Configurações, **Armazenamento**), seus arquivos e o que você mudar ficam neste navegador, neste dispositivo, para a próxima vez. Desligado, o Linux começa do zero toda vez.'},
            {kind: 'list', items: [
              'Nada é enviado: seus arquivos nunca saem do seu dispositivo e ninguém vê, nem a gente.',
              'O notsogames.com e a Atividade guardam cada um os seus. Outro dispositivo ou navegador começa do zero.',
              'Apagar os dados do site, ou fechar uma janela anônima, apaga tudo.',
              '**Começar do zero** nas Configurações apaga tudo o que você guardou e começa com um sistema novo.',
            ]},
          ],
        },
        {
          id: 'network',
          title: 'A internet',
          blocks: [
            {kind: 'text', text: 'O Linux não tem internet. Tudo em **Todos os apps** funciona sem ela.'},
            {kind: 'text', text: 'Para ficar online, cole em Configurações, **Rede**, o endereço de um servidor Wisp que você roda ou em que confia (um endereço `wss://`). O Linux testa antes de usar, e ele vale a partir do próximo reinício. O endereço fica no seu navegador: a gente nunca vê ele nem o seu tráfego.'},
            {kind: 'tip', text: 'O Discord não deixa as Atividades se conectarem a outros servidores, então um servidor Wisp só funciona no notsogames.com.'},
          ],
        },
        {
          id: 'sharing',
          title: 'Compartilhar com o servidor',
          blocks: [
            {kind: 'text', text: 'Na Atividade, abra **Pessoas** no dock e toque em **Começar a compartilhar**. Qualquer um nas Atividades do servidor pode entrar pelas próprias Pessoas, ver seus terminais e sua tela, e digitar neles. Tudo acontece no seu Linux.'},
            {kind: 'list', items: [
              '**Só eu posso digitar** deixa os outros olharem e apontarem sem digitar.',
              '**Remover** tira alguém, e **Parar de compartilhar** encerra para todo mundo.',
              'Entrar no de outra pessoa guarda o seu próprio Linux até você sair.',
              '**Convidar** (enquanto compartilha) envia um link ou publica no canal. Quem você convidar pode entrar mesmo com **Deixar gente nova entrar** desligado.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Máquina', value: 'A memória, o **Modo rápido** (desligue se um programa agir de um jeito estranho) e opções extras do kernel. Valem a partir do próximo reinício.'},
              {label: 'Armazenamento', value: '**Manter minhas alterações** e **Começar do zero**.'},
              {label: 'Rede', value: 'Seu próprio servidor Wisp.'},
              {label: 'Área de trabalho', value: 'O papel de parede e o tamanho do texto dos terminais. Esses mudam na hora.'},
              {label: 'Sobre', value: 'O que o Linux roda, e as licenças e o código-fonte.'},
            ]},
            {kind: 'text', text: 'Quando uma mudança precisa de reinício, a parte de baixo das Configurações avisa, com um botão **Reiniciar**.'},
          ],
        },
        {
          id: 'requirements',
          title: 'O que ele precisa',
          blocks: [
            {kind: 'text', text: 'O Linux precisa de um navegador recente: Chrome ou Edge 137 ou mais novo, Firefox 153 ou mais novo, ou Safari 27 ou mais novo. Ele funciona no Discord no computador e no iPhone. Num dispositivo que não consegue rodá-lo, o Linux diz o que falta.'},
          ],
        },
        {
          id: 'source',
          title: 'Licenças e código-fonte',
          blocks: [
            {kind: 'text', text: 'O Linux e os apps dele são software livre. Em Configurações, **Sobre**, tem **Licenças e código-fonte**: o que o Linux roda, a licença de cada parte e onde está o código-fonte completo, e como conseguir uma cópia.'},
          ],
        },
      ],
    },

    'realm-table': {
      title: 'Realm Table',
      summary: 'Experimente um turno, jogue com amigos ou prepare uma aventura de 5E. Comece com um herói pronto e traga sua ficha depois.',
      quick: [
        'Primeira vez? Escolha **Experimente um turno**. Siga a rota dourada, mire no goblin e role os dados com Ser Rowan.',
        'Recebeu um convite? Abra o link ou escolha **Entrar na mesa**. **Jogar solo** inicia uma partida temporária.',
        'Vai mestrar? Escolha **Mestrar uma partida** para treinar como mestre, preparar um mapa ou abrir uma campanha salva.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Treino e biblioteca',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Como jogador', value: 'Vá até as pegadas, escolha o goblin e role os dados. As rolagens são exemplos. Acertar ou errar gasta uma ação. Passe a vez para Orin. Escolha **Tentar sem dicas** para jogar outro turno com o goblin do outro lado. Você escolhe a rota. Vale mesmo se errar.'},
              {label: 'Como mestre', value: 'Posicione o grupo, veja como jogador e revele a entrada. Compare as visões para confirmar que a nota privada da chave continua oculta.'},
              {label: 'Volte depois', value: 'Saia quando quiser. **Retomar treino** usa seu progresso neste dispositivo. Na mesa, abra **Mais** e escolha **Treino guiado**. Seu herói e a campanha continuam iguais.'},
            ]},
            {kind: 'text', text: 'Abra **Biblioteca** e escolha **Importar ficha**. Use um PDF com formulário ou texto, um JSON do Realm Table ou texto com rótulos. Confira os campos excluídos, corrija os demais e decida se quer incluir notas privadas antes de salvar um novo herói.'},
            {kind: 'tip', text: 'Use **Exportar** para salvar um personagem em JSON ou um resumo da campanha. Confira a sinopse antes de compartilhar. A **Cópia do mestre** é privada e inclui mapas completos, peças ocultas e atributos. As fichas pessoais ficam separadas.'},
            {kind: 'text', text: 'Antes de substituir um andar salvo, escolha **Salvar cópia do andar**. Na **Biblioteca**, o mestre pode usar **Restaurar andar** com esse arquivo ou com uma cópia do mestre de até 32 MB. Escolha um andar e confira o mapa. Ele vira um novo rascunho privado sem peças, notas, ligações entre escadas ou áreas reveladas.'},
          ],
        },
        {
          id: 'playing',
          title: 'Jogue um turno',
          blocks: [
            {kind: 'steps', items: [
              'Toque em uma casa livre ou escolha **Mover** para ver os destinos válidos. Use **Desfazer** antes de atacar para voltar à posição inicial.',
              'Toque em um inimigo ou escolha **Atacar** e selecione um alvo. Toque no nome do alvo para trocar de arma, magia ou alvo. Confira a distância, a cobertura e o custo.',
              'Escolha **Rolar ataque** ou **Conjurar** quando quiser agir. Se o caminho estiver bloqueado ou o alvo estiver longe, cancele e se aproxime.',
              'Abra **Mais** para ver sua **Ficha**, magias e outras ações. **Rolar dados** abre o **Histórico**, onde você pode digitar uma rolagem da ficha de papel.',
              'Escolha **Fim do turno** para passar a vez ao próximo personagem.',
            ]},
            {kind: 'tip', text: 'Se o mestre pedir **Vantagem** ou **Desvantagem**, escolha antes de rolar. As rolagens públicas aparecem no **Histórico**.'},
          ],
        },
        {
          id: 'editing',
          title: 'Prepare uma mesa',
          blocks: [
            {kind: 'steps', items: [
              'Escolha **Mestrar uma partida** e depois **Nova campanha**. Selecione a comunidade que salvará a campanha, o mapa inicial e um nome. Em **Mais opções**, adicione uma sinopse ou um herói.',
              'Escolha **Salvar e preparar**. Preparar o mapa não inicia combate nem conta como sessão. Aguarde **Salvo** antes de sair.',
              'Em **Editar mapa**, use **Selecionar** para escolher uma peça ou **Importar mapa** para carregar uma imagem. Adicione **Paredes e portas** e use **Névoa de guerra** para revelar só a entrada.',
              'Abra **Mais** para ver as **Ferramentas do mapa**. Use **Desenhar e anotar** para as notas, **Iluminação** para mudar o ambiente e **Escadas** para ligar andares. Guarde os segredos em notas privadas do mestre.',
              'Confira a **Visão do jogador** antes de mostrar o mapa ao grupo. Escolha **Pronto** para sair do editor.',
            ]},
            {kind: 'tip', text: 'Sem comunidade? **Abrir mesa de teste** cria uma mesa temporária. Use **Guardar mapa** para baixar o andar atual ou salvar um rascunho privado em uma campanha que você mestra. Guarde cada andar separadamente. Peças, notas e ligações entre andares ficam de fora.'},
          ],
        },
        {
          id: 'scanning',
          title: 'Transforme uma imagem em mapa',
          blocks: [
            {kind: 'steps', items: [
              'Em **Escolher**, selecione uma imagem, um arquivo Universal VTT compatível ou o exemplo. Importe dentro de uma campanha para salvar vários andares juntos.',
              'Em **Revisar**, alinhe a grade de cada andar com as casas impressas. Confira as paredes âmbar e as portas azuis. Teste o caminho a partir do marcador verde e corrija passagens bloqueadas.',
              'Use **Só grade** para dispensar as paredes automáticas ou **Imagem** para uma referência sem movimento tático.',
              'Em **Colocar**, salve o rascunho privado. Revele a entrada e confira a visão do jogador. Em uma campanha ou sala ao vivo, escolha **Mostrar ao grupo** quando o mapa estiver pronto.',
            ]},
            {kind: 'text', text: 'Se só alguns andares forem salvos, **Tentar de novo** conclui a importação e conecta as escadas. **Manter andares** permite sair com o que já foi salvo.'},
            {kind: 'tip', text: '**Remova segredos da imagem original.** Os jogadores recebem a imagem inteira, inclusive o que está sob a névoa. Adicione pistas privadas como notas do mestre.'},
          ],
        },
        {
          id: 'coop',
          title: 'Convide o grupo',
          blocks: [
            {kind: 'steps', items: [
              'As salas vinculadas a uma campanha salva exigem convite. Abra o andar certo, escolha **Convidar grupo** e envie o link em particular com **Convidar**. Quem receber o link pode encaminhá-lo.',
              'Os jogadores podem usar um herói pronto ou escolher um do cofre em **Grupo**. Também podem usar uma ficha de papel e rolar dados manualmente.',
              'O mestre escolhe **Iniciar mesa** quando todos estiverem prontos. Só então a campanha conta uma sessão. Use **Iniciar combate** separadamente quando começar o encontro.',
            ]},
            {kind: 'text', text: 'Para jogar uma partida aberta de **Dungeon Delve**, escolha **Entrar na mesa** e depois **Encontrar mesa**. Selecione uma sala com vaga.'},
            {kind: 'text', text: 'Chegou mais tarde? Escolha **Ocupar lugar**. Quando o mestre pedir um teste, escolha **Rolar teste** uma vez. Fora de combate, **Usar escadas** em uma casa conectada move o grupo. Escolha **Voltar à mesa** para retornar à sala ativa.'},
            {kind: 'text', text: 'Se a partida não for salva, use **Tentar salvar**. Se outra mudança foi salva antes, escolha **Baixar registro do andar** antes de sair. Use esse registro privado para comparar. Ele não restaura o andar. Reabra a campanha para ver a versão mais recente.'},
            {kind: 'tip', text: 'Use **Retomar mesa** para preparar a próxima partida. Uma partida solo ou mesa de teste termina ao sair.'},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'No mapa', value: 'Mova o cursor com as setas. Pressione `Enter` para escolher uma casa e `Esc` para voltar aos controles.'},
              {label: 'Atalhos do mestre', value: '`E` alterna entre jogar e editar o mapa. Segure `V` para ver como jogador. Desfaça uma edição com `Ctrl+Z` ou `Cmd+Z` no Mac.'},
              {label: 'Controle', value: 'Use o direcional para mover o foco, **A** para escolher e **B** para voltar. Como mestre, pressione **Y** para alternar entre os modos.'},
            ]},
          ],
        },
      ],
    },
    'tic-tac-toe': {
      title: 'Jogo da Velha',
      summary: 'Três jeitos de alinhar três: Clássico melhor de N com regra Desvanecer, peças aninhadas e Grade Suprema 9×9.',
      quick: [
        'Alterne turnos colocando X ou O.',
        'No modo **Desvanecer**, sua marca mais antiga some ao colocar a quarta.',
        'No modo Aninhado, descobrir uma linha adversária faz você perder na hora.',
        'No 9×9 Supremo, sua jogada define o minitabuleiro do oponente.',
      ],
      sections: [
        {id: 'starting', title: 'Começando', blocks: [{kind: 'text', text: 'Abra uma sala para dois, enfrente o NotSoBot ou jogue Passa e Joga.'}]},
        {id: 'classic', title: 'Clássico e Desvanecer', blocks: [{kind: 'text', text: 'Forme 3 em linha para vencer a rodada. No modo Desvanecer só ficam 3 peças ativas por jogador.'}]},
        {id: 'nested', title: 'Peças aninhadas', blocks: [{kind: 'text', text: 'Coloque da reserva S · M · L ou deslize uma peça exposta sobre espaços vazios ou menores.'}]},
        {id: 'ultimate', title: 'Grade 9×9 Suprema', blocks: [{kind: 'text', text: 'Conquiste minitabuleiros para formar três seguidos no quadro maior.'}]},
        {id: 'settings', title: 'Configurações', blocks: [{kind: 'facts', items: [{label: 'Modos', value: 'Clássico, Aninhado, Supremo'}]}]},
        {id: 'rooms', title: 'Salas e pontos', blocks: [{kind: 'text', text: 'Partidas pontuadas exigem pelo menos 8 jogadas (5 em Melhor de 1).'}]},
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'As setas andam entre as casas, **Home** e **End** pulam para a primeira e a última, e **Enter** ou **Espaço** joga na casa. **Esc** solta a peça escolhida no Aninhado, e sai do tabuleiro pequeno no Ultimate.'},
              {label: 'Controle', value: 'O direcional ou o analógico esquerdo andam entre as casas e **A** põe a sua marca. No Aninhado, baixo a partir do tabuleiro chega aos seus copos, onde esquerda e direita escolhem um tamanho e **A** o pega. **Start** é **Desistir**, que pergunta antes.'},
            ]},
          ],
        },
      ],
    },

    'reversi': {
      title: 'Reversi',
      summary: 'Prenda os discos adversários entre os seus em linha reta ou diagonal nos tabuleiros 8×8 ou 6×6.',
      quick: [
        'Jogue onde pelo menos uma fileira adversária fique cercada.',
        'Todos os discos cercados viram para a sua cor.',
        'Sem jogadas válidas, o turno passa automaticamente.',
        'Vence quem tiver mais discos no final.',
      ],
      sections: [
        {id: 'starting', title: 'Início', blocks: [{kind: 'text', text: 'Escolha 8×8 clássico ou 6×6 rápido.'}]},
        {id: 'playing', title: 'Viradas', blocks: [{kind: 'text', text: 'Pontos guia mostram cada casa válida.'}]},
        {id: 'corners', title: 'Cantos e bordas', blocks: [{kind: 'text', text: 'Discos nos cantos nunca podem ser virados.'}]},
        {id: 'passing', title: 'Passe automático', blocks: [{kind: 'text', text: 'Se um lado ficar sem capturas, o turno passa direto.'}]},
        {id: 'settings', title: 'Configurações', blocks: [{kind: 'facts', items: [{label: 'Tamanhos', value: '8×8 ou 6×6'}]}]},
        {id: 'rooms', title: 'Salas e pontos', blocks: [{kind: 'text', text: 'Exige ao menos 14 jogadas no 8×8 ou 10 no 6×6.'}]},
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'As setas andam entre as casas e **Enter** ou **Espaço** coloca um disco.'},
              {label: 'Controle', value: 'O direcional ou o analógico esquerdo andam entre as casas e **A** coloca o seu disco. **Start** é **Desistir**, que pergunta antes.'},
            ]},
          ],
        },
      ],
    },

    'president': {
      title: 'Presidente',
      summary: 'Descarte sua mão em grupos de um mesmo valor que sobem. Quem sai primeiro é presidente na mão seguinte; quem sai por último, o estagiário.',
      quick: [
        'O 3 de paus abre a primeira mão: jogue uma carta, um par, uma trinca ou uma quadra de um valor.',
        'Responda com o mesmo número de cartas de um valor mais alto, ou passe. Depois de passar você ainda pode jogar quando a vez voltar.',
        'Quando todos os outros passam em seguida, as cartas saem da mesa e quem jogou por último abre com o que quiser.',
        'Cada mão paga colocações: um ponto por cada lugar que você termina à frente. Vence quem somar mais após a última mão.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [{kind: 'text', text: 'Jogam de três a seis; lugares do NotSoBot completam a mesa. Todas as cartas são distribuídas, então alguns lugares ficam com uma a mais. O 2 é o valor mais alto, depois o ás e assim até o 3.'}],
        },
        {
          id: 'playing',
          title: 'Jogar uma vaza',
          blocks: [{kind: 'steps', items: ['Selecione as cartas na sua mão (toque ou arraste por cima) e aperte Jogar.', 'Supere a mesa com a mesma quantidade de cartas de um valor mais alto, ou passe. Passar não é definitivo: se alguém jogar depois de você, a vez volta para você.', 'Uma vaza acaba quando todos os outros que têm cartas passam em seguida desde a última jogada. Quem jogou por último abre a próxima; se acabou de sair, abre o próximo lugar com cartas.']}],
        },
        {
          id: 'exchange',
          title: 'Títulos e troca',
          blocks: [
            {kind: 'text', text: 'A partir da segunda mão a ordem de saída dá títulos: Presidente, Vice-presidente, Cidadão, Escriturário e Estagiário. Antes de jogar, o estagiário dá ao presidente suas duas cartas mais altas e o presidente devolve duas quaisquer; com quatro ou mais lugares, o escriturário e o vice-presidente trocam uma carta do mesmo jeito. O estagiário abre.'},
            {kind: 'tip', text: 'Os títulos passam para a revanche, então a primeira mão dela também começa com troca.'},
          ],
        },
        {
          id: 'revolution',
          title: 'Revolução (regra da casa)',
          blocks: [{kind: 'text', text: 'Com Revolução ligada, jogar uma quadra inverte os valores: o 3 vence o 4 e o 2 é o mais baixo. Outra quadra desfaz; a mão seguinte começa na ordem normal.'}],
        },
        {
          id: 'helper',
          title: 'A ajuda de jogadas',
          blocks: [{kind: 'text', text: 'A fileira sobre sua mão percorre as jogadas que você pode fazer agora, da mais barata à mais cara. Percorrer seleciona uma jogada; nunca a joga. A linha acima da mesa diz por que uma seleção não vale.'}],
        },
        {
          id: 'keys',
          title: 'Teclas e controle',
          blocks: [{kind: 'facts', items: [{label: 'Setas', value: 'Percorrem sua mão; para cima e para baixo trocam de fileira'}, {label: 'Espaço ou A', value: 'Seleciona ou tira uma carta'}, {label: 'Enter ou X', value: 'Joga a seleção'}, {label: 'P ou Y', value: 'Passa'}, {label: '[ e ] ou LB e RB', value: 'Jogada anterior e seguinte'}, {label: 'S ou Select', value: 'Ordena por valor ou por combinação'}, {label: 'Escape ou B', value: 'Limpa a seleção'}]}],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [{kind: 'facts', items: [{label: 'Mãos', value: '3, 5 (padrão) ou 7'}, {label: 'Relógio da vez', value: '30 s por padrão, 15 s, 60 s, ou sem relógio em salas de servidor. Se o tempo acabar, você passa ou abre com sua carta mais baixa'}, {label: 'Revolução', value: 'Desligada por padrão'}, {label: 'Passar é definitivo', value: 'Desligado por padrão. Ligado, quem passa fica de fora pelo resto da vaza'}]}],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos',
          blocks: [{kind: 'text', text: 'As colocações pagam pontos de jogo pelos totais finais. O NotSoBot nunca ganha pontos para pessoas.'}],
        },
      ],
    },

    'big-two': {
      title: 'Big Two',
      summary: 'Suba com cartas únicas, pares, trincas e jogadas de cinco. Cada carta que sobrar quando alguém sai vira penalidade.',
      quick: [
        'O 3 de ouros abre e precisa estar na primeira jogada.',
        'Supere a mesa com o mesmo tipo de jogada, mais alta. Jogadas de cinco vencem jogadas de cinco mais baixas.',
        'Os naipes desempatam: ouros, paus, copas, espadas (o mais alto). O 2 é o valor mais alto.',
        'A mão acaba quando alguém sai; os outros somam um ponto de penalidade por carta. Vence o menor total.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [{kind: 'text', text: 'Jogam de dois a quatro; lugares do NotSoBot completam a mesa. Cada um recebe 13 cartas; com menos de quatro lugares o resto fica sem distribuir e sem ver. Se o 3 de ouros não foi distribuído, abre a carta mais baixa distribuída. Nas mãos seguintes abre quem venceu a anterior.'}],
        },
        {
          id: 'playing',
          title: 'Jogar uma vaza',
          blocks: [{kind: 'steps', items: ['Abra com uma carta, um par, uma trinca ou uma jogada de cinco.', 'Responda com o mesmo tipo e número de cartas que a supere, ou passe. Se alguém jogar depois de você, você pode jogar de novo quando a vez voltar.', 'Quando todos os outros passam em seguida, quem jogou por último abre com o que quiser.']}],
        },
        {
          id: 'five-card',
          title: 'Jogadas de cinco',
          blocks: [
            {kind: 'list', items: ['Sequência: cinco valores seguidos, de 3-4-5-6-7 até 10-J-Q-K-A. Nenhuma sequência tem um 2.', 'Flush: cinco de um naipe, comparado primeiro pelo naipe (espadas o mais alto) e depois pela carta mais alta e pelas seguintes.', 'Full house: uma trinca e um par, comparado pela trinca.', 'Quadra e mais uma carta qualquer, comparada pela quadra.', 'Straight flush: comparado pela carta mais alta e depois pelo naipe.']},
            {kind: 'text', text: 'Cada tipo vence todos os que estão acima dele nesta lista.'},
          ],
        },
        {
          id: 'scoring',
          title: 'Penalidades',
          blocks: [{kind: 'facts', items: [{label: 'De 1 a 9 cartas', value: 'Um ponto cada'}, {label: 'De 10 a 12 cartas', value: 'Dois pontos cada'}, {label: '13 cartas', value: 'Três pontos cada'}]}],
        },
        {
          id: 'helper',
          title: 'A ajuda de jogadas',
          blocks: [{kind: 'text', text: 'A fileira sobre sua mão percorre as jogadas que você pode fazer agora, da mais barata à mais cara. Percorrer seleciona uma jogada; nunca a joga. A linha acima da mesa diz por que uma seleção não vale.'}],
        },
        {
          id: 'keys',
          title: 'Teclas e controle',
          blocks: [{kind: 'facts', items: [{label: 'Setas', value: 'Percorrem sua mão; para cima e para baixo trocam de fileira'}, {label: 'Espaço ou A', value: 'Seleciona ou tira uma carta'}, {label: 'Enter ou X', value: 'Joga a seleção'}, {label: 'P ou Y', value: 'Passa'}, {label: '[ e ] ou LB e RB', value: 'Jogada anterior e seguinte'}, {label: 'S ou Select', value: 'Ordena por valor ou por combinação'}, {label: 'Escape ou B', value: 'Limpa a seleção'}]}],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [{kind: 'facts', items: [{label: 'Mãos', value: '1 (padrão), 3 ou 5'}, {label: 'Relógio da vez', value: '30 s por padrão, 15 s, 60 s, ou sem relógio em salas de servidor. Se o tempo acabar, você passa ou abre com sua carta mais baixa'}, {label: 'Passar é definitivo', value: 'Desligado por padrão. Ligado, quem passa fica de fora pelo resto da vaza'}]}],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos',
          blocks: [{kind: 'text', text: 'Com uma mão, as colocações vão por quem tem menos cartas; com mais, pelo menor total de penalidade. As colocações pagam pontos de jogo; o NotSoBot nunca ganha pontos para pessoas.'}],
        },
      ],
    },

    'whist': {
      title: 'Whist',
      summary: 'O clássico jogo de vazas em duplas: a última carta de quem dá define o trunfo, e cada vaza além da sexta pontua.',
      quick: [
        'Quatro jogam em duas duplas; os parceiros sentam de frente.',
        'A última carta de quem dá fica virada para cima: o naipe dela é o trunfo da mão.',
        'Siga o naipe de saída se puder. Se não, jogue qualquer carta, um trunfo para ganhar.',
        'Sua dupla marca um ponto por vaza além da sexta. Vence a primeira dupla a chegar a 5.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [{kind: 'text', text: 'O Whist precisa de quatro lugares: Começar preenche os vazios com NotSoBots. Lugares de frente são parceiros, marcados com a mesma estrela ou lua. Cada um recebe 13 cartas. A última carta de quem dá aparece no espaço do trunfo até ser jogada.'}],
        },
        {
          id: 'playing',
          title: 'Jogar uma vaza',
          blocks: [{kind: 'steps', items: ['Sai o jogador à esquerda de quem dá, com qualquer carta.', 'Na sua vez, cada um segue o naipe de saída se puder; se não, joga qualquer carta.', 'Ganha a vaza o trunfo mais alto ou, sem trunfo, a carta mais alta do naipe de saída.', 'Quem ganha a vaza sai na próxima.']}],
        },
        {
          id: 'scoring',
          title: 'Pontuação',
          blocks: [{kind: 'text', text: 'Depois de 13 vazas, cada dupla conta as suas. As seis primeiras não pontuam; cada vaza além da sexta vale um ponto. O placar aparece entre as mãos e o próximo dá as cartas.'}],
        },
        {
          id: 'winning',
          title: 'Vencer',
          blocks: [{kind: 'text', text: 'A primeira dupla a chegar ao alvo (5 ou 7) vence o jogo. Na melhor de três, o placar zera depois de cada jogo e dois jogos vencem a partida.'}],
        },
        {
          id: 'keys',
          title: 'Teclas e controle',
          blocks: [{kind: 'facts', items: [{label: 'Setas', value: 'Andar pela sua mão, para cima e para baixo entre as fileiras'}, {label: 'Enter, Espaço ou A', value: 'Levantar uma carta e depois jogá-la'}, {label: 'L ou Y', value: 'Segure para ver a última vaza'}]}],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [{kind: 'facts', items: [{label: 'Jogar até', value: '5 (padrão) ou 7 pontos'}, {label: 'Partida', value: 'Um jogo (padrão) ou melhor de três, em Regras da casa'}, {label: 'Relógio da vez', value: '30 s por padrão, 15 s, 60 s ou sem relógio em salas de servidor. Se acabar, sai a sua carta válida mais baixa'}]}],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos',
          blocks: [{kind: 'text', text: 'As colocações dão pontos de jogo como uma partida de duas duplas. Uma dupla de NotSoBots nunca ganha pontos para pessoas.'}],
        },
      ],
    },

    'truco': {
      title: 'Truco',
      summary: 'Três cartas e uma chance de blefar. Jogue Truco Argentino, Paulista ou Mineiro, com até seis pessoas no Argentino.',
      quick: [
        'Jogue um contra um, em duplas ou, no Argentino, em dois trios.',
        'Cada um recebe três cartas. Não é preciso seguir o naipe: jogue qualquer carta e vença duas de três vazas para levar a mão.',
        'Aumente a mão na sua vez com Truco, ou corra para esconder o jogo.',
        'O Argentino tem Envido. O Paulista usa a vira para definir as manilhas. O Mineiro tem quatro manilhas fixas.',
        'Jogue solo contra o NotSoBot no Fácil, Normal ou Difícil.',
        'As colocações dão [pontos de jogo](guide:game-points) como partida individual ou em duplas. O NotSoBot nunca ganha pontos para pessoas.',
      ],
      ruleSets: {
        argentino: [
          'Três cartas espanholas cada. Jogue qualquer carta: não segue naipe e duas de três vazas vencem a mão.',
          'Mais altas: 1♠, 1♣, 7♠, 7♦, depois 3, 2, 1♥/1♦, 12, 11, 10, 7♥/7♣, 6, 5, 4.',
          'Na primeira jogada, peça Envido por pontos extras nas suas duas melhores cartas do mesmo naipe (10, 11 e 12 valem 0, mais 20 pelo par).',
          'Peça Truco na sua vez para valer 2, Retruco para 3 e Vale cuatro para 4. Responda Quiero, No quiero ou aumente.',
          'O Argentino vai até 30 ou 15 pontos. Com seis pessoas, dos 5 pontos até faltarem 5, alterne mãos em equipe e pica-pica.',
        ],
        paulista: [
          'Três cartas francesas cada e uma vira aberta na mesa. A carta logo acima da vira forma as quatro manilhas (♣ > ♥ > ♠ > ♦).',
          'As outras valem de 3 (maior) até 2, A, K, J, Q, 7, 6, 5, 4.',
          'Não há envido. Duas de três vazas vencem a mão.',
          'Peça Truco na sua vez para valer 3, Seis para 6, Nove para 9 e Doze para 12. Responda Aceitar, Correr ou aumente.',
          'Quem chega a 12 pontos vence o jogo. Com 11 pontos, olhe suas cartas e escolha Jogar por 3 ou Correr por 1.',
        ],
        mineiro: [
          'As maiores cartas são 4♣ > 7♥ > A♠ > 7♦, nessa ordem. Não há vira. As outras seguem a ordem 3 > 2 > A > K > J > Q > 7 > 6 > 5 > 4.',
          'A mão vale 2. Peça Truco para valer 4, depois Seis para 6, Dez para 10 e Doze para 12.',
          'Com o pedido de oito, os aumentos são para 4, 8 e 12. Aceitar confirma o pedido. Correr dá à outra equipe o valor anterior.',
          'Na mão de 10, os parceiros podem ver as cartas um do outro. Escolha Jogar para disputar 4 ou Correr para dar 2 ao adversário. Não vale pedir truco.',
          'Em 10 a 10, escolha uma carta virada para baixo. Ela é revelada ao jogar. Sem sinais nem pedidos. Quem chega a 12 vence.',
        ],
      },
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [{kind: 'text', text: 'Convide amigos ou adicione NotSoBots antes de começar. Jogue um contra um, em duplas com o parceiro à frente ou em dois trios alternados no Argentino. Cada pessoa recebe três cartas de um baralho de 40. Você pode jogar qualquer naipe.'}],
        },
        {
          id: 'playing',
          title: 'Jogar uma mão',
          blocks: [{kind: 'steps', items: ['O jogador depois de quem dá (mão) abre com qualquer carta.', 'Cada vaza vai para a carta mais alta. Se os dois lados empatarem na maior, a vaza empata (parda).', 'Vença duas vazas para levar a mão. Se a primeira empatar, a segunda decide; se empatar depois, vence quem levou a primeira.', 'Se as três vazas empatarem, no Argentino ganha a equipe de quem abriu a mão. No Paulista e no Mineiro ninguém pontua.']}],
        },
        {
          id: 'argentino',
          title: 'Truco Argentino',
          blocks: [{kind: 'list', items: ['As cartas espanholas seguem a ordem: **1♠ > 1♣ > 7♠ > 7♦ > 3 > 2 > 1♥/1♦ > 12 > 11 > 10 > 7♥/7♣ > 6 > 5 > 4**.', 'Uma mão limpa vale 1 ponto. Na sua vez peça **Truco** (2); o outro lado responde **Quiero**, **No quiero** (entrega a mão) ou aumenta com **Retruco** (3) e **Vale cuatro** (4).', 'Quem aumentou não pode aumentar de novo até o rival responder. Pedir **Mazo** na sua vez encerra a mão pelo valor atual.', 'O primeiro lado a atingir 30 pontos (ou 15) vence a partida.']}],
        },
        {
          id: 'pica-pica',
          title: 'Seis pessoas e pica-pica',
          blocks: [{kind: 'list', items: ['Com seis pessoas no Argentino, as duas equipes se sentam em lugares alternados. Na **redonda**, todos jogam juntos.', 'Quando a equipe na frente tem de 5 a 24 pontos em uma partida de 30, ou de 5 a 9 em uma de 15, a próxima mão é **pica-pica**. Depois, alterne com redondas. Quando faltam 5 pontos, só se jogam redondas.', 'As cartas são distribuídas uma vez para três duelos. Quem abre a mão enfrenta o adversário à frente e os outros dois pares jogam na sequência. Só os dois do duelo podem jogar e fazer pedidos. Sem sinais.', 'Cada duelo soma pontos diretamente para a equipe. Uma **Falta envido** aceita vale 6 pontos no total. A partida termina assim que uma equipe atinge a meta.']}],
        },
        {
          id: 'envido',
          title: 'Envido e Flor',
          blocks: [{kind: 'list', items: ['No Argentino, antes de jogar na primeira vaza e antes de responder a um Truco aberto, você pode pedir **Envido** (2), **Real envido** (3) ou **Falta envido** (os pontos que faltam ao líder).', 'Seu envido soma suas duas cartas mais altas do mesmo naipe mais 20 (10, 11 e 12 valem 0), ou sua carta mais alta se todas forem de naipes diferentes. Empates ficam com o mão.', 'Se um Truco acabou de ser pedido antes do envido, quem responde pode pedir envido primeiro: resolve-se o envido e depois segue o Truco.', 'Com **Flor** ligada em Regras da casa, três cartas do mesmo naipe cantam 3 pontos (ou 6 se ambos os lados tiverem flor) no lugar do envido.', 'Com **Contraflor**, se os dois tiverem flor, podem jogar por 4 ou aumentar para 6 (**T**). **Al resto** (**R**) aposta o que falta ao líder para vencer. Ao correr, você cede 3 na flor, 4 no aumento ou 6 se o al resto vier depois da contraflor.']}],
        },
        {
          id: 'paulista',
          title: 'Truco Paulista',
          blocks: [{kind: 'list', items: ['Usa 40 cartas francesas na ordem **3 > 2 > A > K > J > Q > 7 > 6 > 5 > 4**, mais a **vira** aberta na mesa a cada mão.', 'O valor logo acima da vira (após o 3 volta ao 4) vira as quatro **manilhas**, na ordem de naipes: **paus (♣) > copas (♥) > espadas (♠) > ouros (♦)**.', 'Os aumentos sobem de três em três: **Truco** (3), **Seis** (6), **Nove** (9) e **Doze** (12), respondidos com **Aceitar** ou **Correr**. Não há envido.', 'Os jogos vão a 12 pontos, em jogo único ou melhor de três.']}],
        },
        {
          id: 'eleven',
          title: 'Mão de onze',
          blocks: [{kind: 'text', text: 'No Paulista, quando um lado chega a 11 pontos, olha suas cartas antes de jogar e escolhe **Jogar** (jogar a mão valendo 3 pontos) ou **Correr** (dar 1 ponto ao outro lado). Se os dois estiverem com 11, a mão vale 1 ponto sem truco. Com **Mão de ferro às cegas**, ninguém vê as cartas até a hora de jogar.'}, {kind: 'text', text: 'Com **Encobrir cartas**, a partir da segunda rodada selecione uma carta e toque no olho riscado (**C**). Ela perde para qualquer carta aberta e continua oculta. Não vale encobrir na mão às cegas.'}],
        },
        {
          id: 'mineiro',
          title: 'Truco Mineiro',
          blocks: [{kind: 'list', items: ['As maiores cartas são **4♣ > 7♥ > A♠ > 7♦**, nessa ordem. Não há vira. As outras seguem a ordem **3 > 2 > A > K > J > Q > 7 > 6 > 5 > 4**.', 'A mão vale 2. Peça **Truco** para valer 4, depois **Seis** para 6, **Dez** para 10 e **Doze** para 12.', 'Com o pedido de oito, os aumentos são para 4, 8 e 12. **Aceitar** confirma o pedido. **Correr** dá à outra equipe o valor anterior.', 'Na mão de 10, os parceiros podem ver as cartas um do outro. Escolha **Jogar** para disputar 4 ou **Correr** para dar 2 ao adversário. Não vale pedir truco.', 'Em 10 a 10, escolha uma carta virada para baixo. Ela é revelada ao jogar. Sem sinais nem pedidos. Quem chega a 12 vence.']}],
        },
        {
          id: 'keys',
          title: 'Teclas e controle',
          blocks: [{kind: 'facts', items: [{label: 'Setas ou direcional', value: 'Andar pela sua mão e pela barra de pedidos'}, {label: 'Enter, Espaço ou A', value: 'Levantar uma carta e depois jogá-la'}, {label: 'T', value: 'Pedir Truco ou aumentar'}, {label: 'Q', value: 'Quiero ou Aceitar'}, {label: 'N', value: 'No quiero, Correr ou Mazo'}, {label: 'E, depois 1, 2 ou 3', value: 'Abrir pedidos de Envido (E ou Esc volta)'}, {label: 'F', value: 'Cantar Flor (quando ligada)'}, {label: 'L ou Y', value: 'Segure para ver a última vaza'}, {label: 'R', value: 'Pedir Contraflor al resto'}, {label: 'S, depois 1–4', value: 'Sinalizar para a equipe'}, {label: 'C', value: 'Jogar a carta selecionada encoberta quando permitido'}]}],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [{kind: 'facts', items: [{label: 'Regras', value: 'Argentino, Paulista ou Mineiro'}, {label: 'Pontos para vencer', value: '30 ou 15 no Argentino. As versões brasileiras vão até 12, em um jogo ou melhor de três.'}, {label: 'Regras da casa', value: 'O Argentino oferece Flor e Contraflor. O Paulista permite jogar às cegas em 11 a 11. O Mineiro oferece o pedido de oito. Nas duas versões brasileiras você pode permitir cartas encobertas a partir da segunda vaza.'}, {label: 'Sinais em equipe', value: 'Uma vez por mão, na sua vez, toque na mão ou aperte S e escolha de 1 a 4 para avisar a equipe se tem a maior carta, um três, um sete ou nada.'}, {label: 'Relógio da vez', value: '30 segundos por padrão, 15, 60 ou sem relógio em salas de servidor.'}]}],
        },
        {
          id: 'solo',
          title: 'Jogar solo',
          blocks: [{kind: 'text', text: 'Escolha Fácil, Normal ou Difícil e jogue contra NotSoBots. O Argentino aceita duas, quatro ou seis pessoas. O Paulista e o Mineiro aceitam duas ou quatro. No modo solo, as vitórias ficam salvas, sem relógio nem pontos de jogo.'}],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos',
          blocks: [{kind: 'text', text: 'As colocações dão [pontos de jogo](guide:game-points) como partida individual ou por equipes. O NotSoBot nunca ganha pontos para pessoas.'}],
        },
      ],
    },

    'dou-dizhu': {
      title: 'Dou Dizhu',
      summary: 'Três jogadores, um senhorio contra dois camponeses: dê o lance por três cartas a mais e fique sem cartas antes de todos.',
      quick: [
        'Cada jogador dá um lance, 1, 2 ou 3, ou passa. O maior lance é o senhorio e leva as três cartas da mesa, à vista de todos.',
        'O senhorio abre. Supere a mesa com uma jogada do mesmo tipo e tamanho, mais alta, ou passe.',
        'Uma bomba (quatro iguais) vence tudo, menos uma bomba mais alta ou o foguete. O foguete (os dois curingas) vence tudo.',
        'O senhorio vence se ficar sem cartas primeiro; os camponeses vencem juntos quando qualquer um dos dois fica.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [{kind: 'text', text: 'Jogam exatamente três; os lugares de NotSoBot completam a mesa. O baralho tem 54 cartas com dois curingas. Cada um recebe 17 cartas e três ficam viradas para baixo na mesa. As cartas vão do 3 (a mais baixa) ao ás, depois o 2, o curinga pequeno e o curinga grande. Os naipes não contam.'}],
        },
        {
          id: 'auction',
          title: 'O leilão',
          blocks: [{kind: 'steps', items: ['Quem dá o primeiro lance muda a cada rodada. Em uma só volta, cada jogador dá 1, 2 ou 3, acima do lance anterior, ou passa.', 'Um lance de 3 encerra o leilão na hora. Senão, vence o maior lance.', 'O vencedor é o senhorio: as três cartas são viradas para cima e entram na mão dele, 20 cartas contra 17 e 17.', 'Se os três passarem, as cartas são dadas de novo. Depois de três rodadas anuladas, quem dá o primeiro lance vira o senhorio com 1.']}],
        },
        {
          id: 'playing',
          title: 'Jogar uma vaza',
          blocks: [{kind: 'steps', items: ['O senhorio abre com qualquer combinação.', 'Na sua vez, cada jogador supera com o mesmo tipo e o mesmo número de cartas, mais alto, ou passa. Passar não é definitivo: você pode jogar quando a vez voltar.', 'Quando os outros dois passam em seguida, o último que jogou abre com o que quiser.', 'A rodada termina assim que alguém joga sua última carta.']}],
        },
        {
          id: 'combos',
          title: 'Combinações',
          blocks: [{kind: 'list', items: ['Carta única, par, trinca.', 'Trinca com uma carta ou trinca com um par. A trinca decide o valor.', 'Sequência de cinco ou mais cartas únicas; três ou mais pares seguidos. Nem o 2 nem os curingas entram em uma sequência.', 'Avião: duas ou mais trincas seguidas, sozinhas, com uma carta única por trinca ou com um par por trinca.', 'Quadra com duas cartas únicas ou quadra com dois pares. Não é uma bomba.']}],
        },
        {
          id: 'bombs',
          title: 'Bombas e o foguete',
          blocks: [{kind: 'text', text: 'Quatro iguais são uma bomba: vence qualquer jogada que não seja uma bomba, e uma bomba mais alta vence uma mais baixa. Os dois curingas juntos são o foguete, que vence tudo. Cada bomba e o foguete dobram a rodada.'}],
        },
        {
          id: 'scoring',
          title: 'Pontuação',
          blocks: [{kind: 'list', items: ['A rodada vale o lance vencedor, dobrado por cada bomba e pelo foguete.', 'Primavera: o senhorio fica sem cartas e nenhum camponês jogou uma carta. A rodada dobra.', 'Antiprimavera: um camponês fica sem cartas e o senhorio só jogou sua primeira abertura. A rodada dobra.', 'Se o senhorio vence, soma o dobro da rodada e cada camponês a perde uma vez. Se os camponeses vencem, cada um a soma uma vez e o senhorio a perde duas vezes.', 'Vence o maior total após a última rodada.']}],
        },
        {
          id: 'helper',
          title: 'A ajuda de jogadas',
          blocks: [{kind: 'text', text: 'A fila acima da sua mão percorre as jogadas que você pode fazer agora. Toque antes em uma ou duas cartas e ela percorre só as jogadas que têm esses valores, a maior primeiro, então um avião com suas asas sai em um par de toques. Percorrer seleciona uma jogada; nunca a joga. A linha acima da mesa diz por que uma seleção não vale.'}],
        },
        {
          id: 'keys',
          title: 'Teclas e controle',
          blocks: [{kind: 'facts', items: [{label: 'Setas', value: 'Percorrem sua mão; para cima e para baixo trocam de fileira'}, {label: 'Espaço ou A', value: 'Seleciona ou tira uma carta'}, {label: 'Enter ou X', value: 'Joga a seleção'}, {label: 'P ou Y', value: 'Passa'}, {label: '[ e ] ou LB e RB', value: 'Jogada anterior e seguinte'}, {label: 'S ou Select', value: 'Ordena por valor ou por combinação'}, {label: 'Escape ou B', value: 'Limpa a seleção'}, {label: '1, 2 ou 3', value: 'Dar o lance no leilão (P passa)'}]}],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [{kind: 'facts', items: [{label: 'Rodadas', value: '3, 6 (padrão) ou 9'}, {label: 'Relógio da vez', value: '30 s por padrão, 15 s, 60 s, ou sem relógio em salas de servidor. Se o tempo acabar, você passa ou abre com sua carta mais baixa'}]}],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos',
          blocks: [{kind: 'text', text: 'As colocações pagam pontos de jogo pelos totais finais. O NotSoBot nunca ganha pontos para pessoas.'}],
        },
      ],
    },

    'tien-len': {
      title: 'Tiến Lên',
      summary: 'O jogo vietnamita de subir: cartas únicas, grupos, sequências e pares seguidos, com cortes que derrubam um 2.',
      quick: [
        'O 3 de espadas abre e precisa estar na primeira jogada.',
        'Supere a mesa com o mesmo tipo e tamanho de jogada, mais alta. Decide a carta mais alta, primeiro o valor e depois o naipe.',
        'Naipes do menor ao maior: espadas, paus, ouros, copas. O 2 é o valor mais alto e nunca entra numa sequência.',
        'Cortes vencem 2: três pares seguidos ou uma quadra vencem um 2 sozinho; quatro pares seguidos vencem um par de 2.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [{kind: 'text', text: 'Jogam de dois a quatro; lugares do NotSoBot completam a mesa. Cada um recebe 13 cartas. Se o 3 de espadas não foi distribuído, abre a carta mais baixa distribuída. Nas mãos seguintes abre quem venceu a anterior.'}],
        },
        {
          id: 'playing',
          title: 'Jogar uma vaza',
          blocks: [{kind: 'steps', items: ['Abra com uma carta, um par, uma trinca, uma quadra, uma sequência de três ou mais valores, ou três ou mais pares seguidos.', 'Responda com o mesmo tipo e tamanho que a supere, ou passe. Um passe vale até a vaza acabar.', 'Quando todos os outros passam, quem jogou por último abre com o que quiser.']}],
        },
        {
          id: 'chops',
          title: 'Cortes',
          blocks: [{kind: 'list', items: ['Três pares seguidos vencem um 2 sozinho.', 'Uma quadra vence um 2 sozinho ou três pares seguidos.', 'Quatro pares seguidos vencem um 2 sozinho, um par de 2, uma quadra, três pares seguidos ou quatro pares seguidos mais baixos.']}],
        },
        {
          id: 'instant',
          title: 'Vitórias na distribuição',
          blocks: [{kind: 'text', text: 'Com esta regra ligada, receber quatro 2, um dragão (uma carta de cada valor do 3 ao ás) ou seis pares vence a mão na hora: quem tem fica em primeiro e os outros empatam atrás.'}],
        },
        {
          id: 'scoring',
          title: 'Pontuação',
          blocks: [{kind: 'text', text: 'Cada mão paga colocações: um ponto por cada lugar que você termina à frente. Vence quem somar mais após a última mão.'}],
        },
        {
          id: 'helper',
          title: 'A ajuda de jogadas',
          blocks: [{kind: 'text', text: 'A fileira sobre sua mão percorre as jogadas que você pode fazer agora, da mais barata à mais cara. Percorrer seleciona uma jogada; nunca a joga. A linha acima da mesa diz por que uma seleção não vale.'}],
        },
        {
          id: 'keys',
          title: 'Teclas e controle',
          blocks: [{kind: 'facts', items: [{label: 'Setas', value: 'Percorrem sua mão; para cima e para baixo trocam de fileira'}, {label: 'Espaço ou A', value: 'Seleciona ou tira uma carta'}, {label: 'Enter ou X', value: 'Joga a seleção'}, {label: 'P ou Y', value: 'Passa'}, {label: '[ e ] ou LB e RB', value: 'Jogada anterior e seguinte'}, {label: 'S ou Select', value: 'Ordena por valor ou por combinação'}, {label: 'Escape ou B', value: 'Limpa a seleção'}]}],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [{kind: 'facts', items: [{label: 'Mãos', value: '1, 3 (padrão) ou 5'}, {label: 'Relógio da vez', value: '30 s por padrão, 15 s, 60 s, ou sem relógio em salas de servidor. Se o tempo acabar, você passa ou abre com sua carta mais baixa'}, {label: 'Vitórias na distribuição', value: 'Ligadas por padrão'}]}],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos',
          blocks: [{kind: 'text', text: 'As colocações pagam pontos de jogo pelos totais finais. O NotSoBot nunca ganha pontos para pessoas.'}],
        },
      ],
    },

    'martial-grid': {
      title: 'Tabuleiro Marcial 5×5',
      summary: 'Duelo tático em 5×5 com 5 cartas de postura rotativas: capture o Mestre ou pise no Santuário.',
      quick: [
        'Cada partida sorteia 5 de 16 cartas de postura.',
        'Escolha uma carta e mova qualquer peça sua por um dos saltos dela.',
        'Após jogar, troque a carta usada com a carta neutra central.',
        'Vença capturando o **Mestre** inimigo ou pisando no **Santuário** dele.',
      ],
      sections: [
        {id: 'starting', title: 'Posicionamento', blocks: [{kind: 'text', text: '1 Mestre e 4 Aprendizes por lado. O selo da carta central decide quem começa.'}]},
        {id: 'stances', title: 'Cartas de postura', blocks: [{kind: 'text', text: 'As grades mostram os saltos a partir da sua perspectiva.'}]},
        {id: 'winning', title: 'Vitória', blocks: [{kind: 'text', text: 'Capture o Mestre adversário ou entre no Santuário dourado.'}]},
        {id: 'passing', title: 'Passar e repetição', blocks: [{kind: 'text', text: 'Só passe se não houver jogada legal. Repetição tripla empata.'}]},
        {id: 'settings', title: 'Configurações', blocks: [{kind: 'facts', items: [{label: 'Relógio', value: '30s padrão'}]}]},
        {id: 'rooms', title: 'Salas e bots', blocks: [{kind: 'text', text: 'Salas online, NotSoBot em 3 níveis e Passa e Joga.'}]},
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'As setas andam entre as casas, **Enter** ou **Espaço** escolhe uma peça, uma casa ou uma carta de postura, e **Esc** solta a peça.'},
              {label: 'Controle', value: 'O direcional ou o analógico esquerdo andam entre as casas e **A** escolhe uma peça e depois a casa para onde ela vai. Baixo a partir do tabuleiro chega às suas cartas de postura, onde esquerda e direita escolhem uma e **A** a pega. **Start** é **Desistir**, que pergunta antes.'},
            ]},
          ],
        },
      ],
    },

    'wall-maze': {
      title: 'Labirinto de Muros',
      summary: 'Leve seu peão até o lado oposto erguendo muros sem jamais trancar o último caminho.',
      quick: [
        'Mova o peão uma casa ou coloque um muro por turno.',
        'Pule sobre um peão vizinho ou desvie na diagonal se houver muro atrás.',
        'Muros não podem se sobrepor nem cruzar outros muros.',
        'Nunca é permitido fechar totalmente o caminho até a meta.',
      ],
      sections: [
        {id: 'starting', title: 'Corrida até o outro lado', blocks: [{kind: 'text', text: 'Cada peão parte do centro da sua borda rumo à fila oposta.'}]},
        {id: 'moving', title: 'Movimentos e saltos', blocks: [{kind: 'text', text: 'Use **Mover** para destacar todas as casas legais.'}]},
        {id: 'walls', title: 'Prévia de muros', blocks: [{kind: 'text', text: 'Toque em **Muro**, alterne **H / V**, veja a prévia e toque em **Confirmar**.'}]},
        {id: 'settings', title: 'Configurações', blocks: [{kind: 'facts', items: [{label: 'Tabuleiros', value: '9×9 (10 muros) ou 7×7 (6 muros)'}]}]},
        {id: 'rooms', title: 'Salas e pontos', blocks: [{kind: 'text', text: 'Exige pelo menos 6 lances totais para pontuar.'}]},
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'As setas movem o seu peão, ou o muro enquanto você coloca um. **W** alterna entre mover e colocar um muro, **R** gira o muro, **Enter** confirma e **Esc** volta a mover.'},
              {label: 'Controle', value: '**X** alterna entre mover e colocar um muro, **Y** gira o muro, **A** confirma e **B** volta a mover. **Start** é **Desistir**, que pergunta antes.'},
            ]},
          ],
        },
      ],
    },

    'chute-sort': {
      title: 'Organiza Tubos',
      summary: 'Deslize sequências iguais pelas canaletas inclinadas, use bolsos livres e revele peças ? abaixo do Par.',
      quick: [
        'Deslize uma sequência igual até uma canaleta vazia ou topo do mesmo tipo.',
        'Peças ocultas `?` viram para cima automaticamente ao serem descobertas.',
        'Estacione uma peça livre em qualquer **Bolso** disponível.',
        'Complete toda uma canaleta revelada para travá-la.',
      ],
      sections: [
        {id: 'starting', title: 'Como jogar', blocks: [{kind: 'text', text: 'Todos os tabuleiros têm solução verificada.'}]},
        {id: 'sliding', title: 'Sequências', blocks: [{kind: 'text', text: 'O máximo da sequência que couber desliza para o destino.'}]},
        {id: 'pockets', title: 'Bolsos e Desfazer', blocks: [{kind: 'text', text: 'Desfaça lances à vontade ou peça uma Dica do resolvedor.'}]},
        {id: 'presets', title: 'Modos e Par', blocks: [{kind: 'facts', items: [{label: 'Rápido', value: '7×8, 6 tipos, 2 bolsos'}, {label: 'Clássico', value: '10×12, 9 tipos, 2 bolsos'}, {label: 'Justo', value: '10×12, 9 tipos, 1 bolso'}]}]},
        {id: 'daily', title: 'Desafio diário UTC', blocks: [{kind: 'text', text: 'Um novo quebra-cabeça Clássico igual para todos à meia-noite UTC.'}]},
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'De **1** a **9** e **0** escolhem uma calha ou movem para ela, e **P** é o bolso. As setas movem o cursor e **Enter** ou **Espaço** age. **Z** ou **Backspace** desfaz, **H** dá uma dica, **R** reinicia e **Esc** limpa o que você escolheu.'},
              {label: 'Controle', value: 'Este jogo ainda não se joga com controle.'},
            ]},
          ],
        },
      ],
    },

    'cinch': {
      title: 'Cinch',
      summary: 'Trace um laço do cabrestante de latão ao redor de cada bolinha desviando de estacas de ferro, polias, poços, minas espinhosas e travas de tensão.',
      quick: [
        'Arraste do cabrestante ao redor de todas as bolinhas e volte ao carretel ou toque em **Cinch**.',
        'Deixe as estacas quadradas **fora** do laço: prender uma dentro trava o cordão.',
        'Contorne polias de latão por fora para desviar a puxada dos poços fundos.',
        'Solte o dedo no meio para pausar e continuar da ponta, ou recue pelo traço para recolher.',
        'Conclua sem dicas e abaixo do **Par** de comprimento para ganhar 3 estrelas.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começando uma placa',
          blocks: [
            {kind: 'text', text: 'Cinch é um quebra-cabeça solo de laços. Ele não soma [pontos de jogo](guide:game-points).'},
            {kind: 'list', items: [
              '**No notsogames.com:** abra **Cinch** em Jogos ou acesse `notsogames.com/games/cinch`.',
              '**Na Atividade:** abra **Jogos** e escolha **Cinch** em **Por sua conta**.',
            ]},
          ],
        },
        {
          id: 'drawing',
          title: 'Traçar e recolher',
          blocks: [
            {kind: 'list', items: [
              'Toque no cabrestante de latão (ou na placa) e arraste para envolver as bolinhas.',
              'Soltar o dedo pausa com segurança para continuar da ponta, recuar ou tocar em **Cinch**.',
              'Se uma tentativa travar, o tabuleiro mostra o ponto exato e **Retraçar** mantém um guia discreto.',
            ]},
          ],
        },
        {
          id: 'obstacles',
          title: 'Estacas, polias, poços, minas e travas',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Estacas de ferro', value: 'Pinos de alto atrito que travam o cordão se ficarem dentro do laço.'},
              {label: 'Polias de latão', value: 'Roletes lisos que desviam o puxão quando contornados por fora.'},
              {label: 'Poços e minas', value: 'Poços engolem bolinhas e minas encerram a tentativa ao tocar cordão ou bolinha.'},
              {label: 'Ágatas pesadas e comportas', value: 'Ágatas maiores exigem passagem em fila única pelas fendas estreitas.'},
              {label: 'Travas de tensão', value: 'Pressionar o cordão contra o pino de mola abre a comporta deslizante.'},
            ]},
          ],
        },
        {
          id: 'modes',
          title: 'Capítulos, Oficina e Laço diário',
          blocks: [
            {kind: 'text', text: 'Avance por 48 placas em 4 capítulos, desafios infinitos conferidos na **Oficina** (**Rápido**, **Clássico**, **Embolado**) ou o **Laço diário** à meia-noite UTC.'},
          ],
        },
        {
          id: 'stars',
          title: 'Estrelas e dicas',
          blocks: [
            {kind: 'facts', items: [
              {label: '1 estrela', value: 'Recolha todas as bolinhas no cabrestante.'},
              {label: '2 estrelas', value: 'Vença sem **Dica**, ou estoure o Par usando uma dica.'},
              {label: '3 estrelas', value: 'Vença sem dicas e dentro da marca Par de comprimento.'},
            ]},
          ],
        },
        {
          id: 'keys',
          title: 'Teclado e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Teclado', value: 'As setas movem o cursor (**Shift** para passos finos). **Backspace** ou **Z** recua/retraça, **Espaço** ou **Enter** fecha e recolhe, **H** pede dica, **R** reinicia e **Esc** volta às placas.'},
              {label: 'Controle', value: 'O analógico ou direcional move o cursor, **A** recolhe ou avança, **B** recua, **X** pede dica e **Y** reinicia.'},
            ]},
          ],
        },
        {
          id: 'progress',
          title: 'Onde seu progresso fica guardado',
          blocks: [
            {kind: 'text', text: 'Conectado à sua conta, fases, estrelas, recordes da Oficina e sequências diárias sincronizam entre notsogames.com e a Atividade; como convidado ficam neste navegador.'},
          ],
        },
      ],
    },

    'peg-solitaire': {
      title: 'Resta Um',
      summary: 'Salte pinos uns sobre os outros e tire-os do tabuleiro até sobrar um, no triângulo de 15 furos ou na cruz de 33.',
      quick: [
        'Salte com um pino sobre um vizinho, em linha reta, até o furo vazio logo atrás.',
        'O pino saltado sai do tabuleiro. A partida acaba quando não resta nenhum salto.',
        'Se sobrar um só pino, está resolvido.',
        'Vários saltos seguidos com o mesmo pino são uma **varrida**. O par conta varridas.',
      ],
      sections: [
        {id: 'starting', title: 'Saltar', blocks: [{kind: 'text', text: 'Escolha um pino e salte com ele sobre um vizinho, em linha reta, até o furo vazio logo atrás. O pino saltado sai do tabuleiro. Quando não resta nenhum salto, a partida acaba: se sobrar um só pino, está resolvido. **Desfazer** não tem limite.'}]},
        {id: 'boards', title: 'Os dois tabuleiros', blocks: [
          {kind: 'facts', items: [{label: 'Triângulo', value: '15 furos em fileiras de 1 a 5, saltos em seis direções'}, {label: 'Cruz', value: '33 furos, saltos em quatro direções, começa com o centro vazio'}]},
          {kind: 'text', text: 'Todo começo no triângulo tem solução. Os três começos internos só podem terminar em um furo cada, e nunca no próprio.'},
        ]},
        {id: 'sweeps', title: 'Varridas e par', blocks: [
          {kind: 'text', text: 'Uma varrida são vários saltos seguidos com o mesmo pino, e o par conta varridas. No triângulo, o mínimo depende do furo que começa vazio:'},
          {kind: 'facts', items: [{label: 'No meio de um lado', value: '9 varridas'}, {label: 'Um canto ou ao lado de um', value: '10 varridas'}, {label: 'Um dos três internos', value: '11 varridas'}]},
        ]},
        {id: 'goals', title: 'Objetivos', blocks: [{kind: 'facts', items: [{label: 'Resolver', value: 'Sobrar um pino, a partir de cada começo'}, {label: 'Diga o furo', value: 'Termine no furo indicado'}, {label: 'De volta para casa', value: 'Termine no furo que começou vazio'}, {label: 'Travado', value: 'Deixe o máximo de pinos presos: 8 a partir de um canto, 10 a partir de um começo interno'}, {label: 'No par', value: 'Cumpra o objetivo dentro do par'}]}]},
        {id: 'help', title: 'Estrelas, a lâmpada e as dicas', blocks: [
          {kind: 'list', items: ['Uma estrela por cumprir o objetivo.', 'Outra por não usar dicas, com a lâmpada apagada.', 'Outra por terminar no par.']},
          {kind: 'text', text: 'A chave **Ajuda** acende a lâmpada, que mostra se a partida ainda pode cumprir o objetivo. Com ela acesa, uma partida ganha no máximo duas estrelas. **Dica** mostra um salto que mantém o objetivo vivo, e custa a estrela de não usar dicas.'},
        ]},
        {id: 'daily', title: 'Objetivo diário', blocks: [{kind: 'text', text: 'Um objetivo diário novo a cada dia UTC, o mesmo para todo mundo.'}]},
        {id: 'keys', title: 'Teclas', blocks: [{kind: 'facts', items: [{label: 'Setas', value: 'Andar pelos furos'}, {label: 'Enter ou Espaço', value: 'Escolher um pino e saltar'}, {label: 'Esc', value: 'Soltar o pino'}, {label: 'Z', value: 'Desfazer'}, {label: 'H', value: 'Dica'}, {label: 'R', value: 'Reiniciar'}]}]},
      ],
    },

    'patience': {
      title: 'Paciência',
      summary: 'Três paciências numa mesa: Klondike, Aranha e Células livres. Nosso programa confere que cada distribuição pode ser vencida antes de você recebê-la.',
      quick: [
        'Escolha um jogo, o ajuste e a dificuldade, e toque em **Jogar**.',
        'Toque numa carta para levantá-la com as que estão em cima. Cada lugar para onde ela pode ir fica marcado: toque num para mover.',
        'Toque de novo na carta levantada para mandá-la ao melhor lugar: primeiro uma base, senão o único lugar onde cabe.',
        '**Desfazer** não tem limite. A **dica** nunca olha as cartas viradas para baixo.',
        'Leve todas as cartas para o lugar para vencer.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Escolher um jogo',
          blocks: [
            {kind: 'facts', items: [{label: 'Klondike', value: 'Sete colunas e um monte para comprar. De 1 ou de 3'}, {label: 'Aranha', value: 'Dois baralhos, dez colunas e oito sequências para completar. 1, 2 ou 4 naipes'}, {label: 'Células livres', value: 'Todas as cartas à vista desde o começo, com 4, 3 ou 2 células'}]},
            {kind: 'text', text: 'As distribuições de Klondike e Aranha vêm em três níveis: **Tranquilo**, **Normal** e **Difícil**. Todas podem ser vencidas; o nível diz com que frequência vence quem não vê as cartas viradas. Quando as distribuições de um ajuste não se espalham pelos níveis, há um grupo só.'},
          ],
        },
        {
          id: 'klondike',
          title: 'Klondike',
          blocks: [
            {kind: 'text', text: 'O jogo aberto mostra as 28 cartas das colunas e a ordem do monte. Só é possível mover sequências decrescentes de cores alternadas. O jogo aberto tem recordes próprios para compras de 1 e de 3. O diário mantém a distribuição habitual.'},
            {kind: 'list', items: ['Desça nas colunas alternando cores: um 6 vermelho sobre um 7 preto.', 'Qualquer sequência aberta e em ordem se move junta. Uma carta virada que fica por cima se vira sozinha.', 'Só um rei, ou uma sequência que começa num rei, vai para uma coluna vazia.', 'Toque no monte para virar 1 ou 3 cartas no descarte. Só a de cima do descarte joga. Com o monte vazio, o descarte volta a ser o monte, quantas vezes quiser.', 'Suba as quatro bases por naipe, do ás ao rei. A carta de cima de uma base pode voltar para a mesa.']}],
        },
        {
          id: 'spider',
          title: 'Aranha',
          blocks: [{kind: 'list', items: ['Qualquer carta vai sobre outra um valor acima, seja do naipe que for.', 'Só se move junta uma sequência de um naipe só e em ordem. Uma coluna vazia aceita qualquer carta ou sequência.', 'Toque no monte para distribuir uma carta em cada coluna. Não dá para distribuir com uma coluna vazia.', 'Uma sequência completa do rei ao ás de um naipe só sai da mesa sozinha. Complete as oito para vencer.', 'Em um celular estreito, use as setas laterais para escolher uma coluna. As setas para cima e para baixo mudam a quantidade de cartas. Toque em Pegar, escolha uma coluna marcada e toque em Pôr. Volte à coluna de origem para cancelar.']}],
        },
        {
          id: 'freecell',
          title: 'Células livres',
          blocks: [{kind: 'list', items: ['Desça nas colunas alternando cores. Uma coluna vazia aceita qualquer carta.', 'Cada célula livre guarda uma carta.', 'Uma sequência se move numa jogada só quando há espaço para movê-la carta por carta pelas células e colunas vazias.']}],
        },
        {
          id: 'help',
          title: 'Envios seguros, dicas e Terminar',
          blocks: [
            {kind: 'text', text: 'Os **envios seguros** (ligados de início, em Mais) levam uma carta para a base sozinhos quando nada em jogo pode precisar dela. Nunca contam como jogadas.'},
            {kind: 'text', text: 'A **dica** marca uma boa jogada ou diz para comprar ou distribuir. **Terminar** joga o resto por você quando só faltam jogadas para as bases. Em Células livres a **lâmpada** (em Mais) diz se a distribuição ainda pode ser vencida; com ela acesa, a vitória não é limpa.'},
          ],
        },
        {
          id: 'records',
          title: 'Recordes',
          blocks: [{kind: 'text', text: 'Cada jogo, ajuste e nível guarda as vitórias, o melhor tempo, menos jogadas, vitórias limpas (sem dica nem desfazer) e a melhor sequência. Conta como jogada cada movimento, compra ou distribuição que você faz; o tempo começa na sua primeira jogada.'}],
        },
        {
          id: 'daily',
          title: 'Distribuição diária',
          blocks: [{kind: 'text', text: 'Uma distribuição por dia, a mesma para todos, e o jogo muda conforme o dia da semana. Vira à meia-noite UTC.'}],
        },
        {
          id: 'keys',
          title: 'Teclas',
          blocks: [{kind: 'facts', items: [{label: 'Setas', value: 'Andar pelos montes'}, {label: 'Enter ou Espaço', value: 'Levantar e depois soltar num lugar marcado'}, {label: 'Esc', value: 'Devolver'}, {label: 'Z', value: 'Desfazer'}, {label: 'H', value: 'Dica'}, {label: 'D', value: 'Comprar ou distribuir'}, {label: 'F', value: 'Terminar'}]}],
        },
      ],
    },

    'rummy': {
      title: 'Rummy',
      summary: 'Compre, descarte e forme trincas e sequências. Três regras: Gin (o padrão), Rummy 500 e Rummy indiano.',
      quick: [
        'Os jogos são trincas (três ou quatro do mesmo valor) e sequências (três ou mais seguidas do mesmo naipe).',
        'Na sua vez, compre do monte ou do lixo e depois descarte uma carta.',
        'Gin: bata quando suas cartas soltas somarem 10 ou menos, ou faça gin sem nenhuma. 500: baixe jogos na mesa e marque-os. Indiano: declare com duas sequências, uma delas pura.',
        'Cada passo da vez tem relógio. Se acabar, a jogada é feita por você.',
        'Jogue sozinho contra NotSoBots no Fácil, Normal ou Difícil.',
        'As colocações pagam [pontos de jogo](guide:game-points): um por cada lugar que você termina à frente. NotSoBots nunca ganham pontos para pessoas.',
      ],
      ruleSets: {
        gin: [
          'Dois jogadores, dez cartas cada. Forme trincas (três ou quatro do mesmo valor) e sequências (três ou mais seguidas do mesmo naipe). Os ases são baixos.',
          'A primeira carta virada é oferecida: pegue ou passe. Depois, em cada vez, compre do monte ou pegue a de cima do lixo, e descarte uma carta.',
          'Cartas fora de jogos são soltas: números valem seu valor, figuras 10, ases 1.',
          'Com 10 ou menos soltas, bata: o outro encaixa o que couber nos seus jogos e a contagem mais baixa marca a diferença. Nenhuma solta é gin, que vale 25 a mais.',
          'Se você bate e perde nas soltas, é um contragolpe: o outro marca 25 a mais. Vence quem chega primeiro à meta.',
        ],
        '500': [
          'De dois a quatro jogadores. Forme trincas e sequências e baixe-as na mesa durante a sua vez. Os ases vão embaixo ou em cima, nunca os dois.',
          'Compre do monte, ou pegue qualquer carta do lixo aberto junto com todas as que estão por cima. A mais funda que pegar tem de ser jogada na hora.',
          'Baixe jogos e encaixe cartas nos jogos de qualquer um, depois descarte. Jogar sua última carta encerra a mão.',
          'Você marca o que baixou: ases 15, números seu valor, dez e figuras 10. O que ficar na mão desconta.',
          'Vence quem chega primeiro à meta.',
        ],
        indian: [
          'De dois a seis jogadores, treze cartas cada, dois baralhos com curingas. Uma carta virada na distribuição é o curinga cortado: todas do seu valor são curingas.',
          'Em cada vez, compre do monte ou do lixo e descarte uma carta.',
          'Para declarar, organize as treze em jogos com pelo menos duas sequências. Uma tem de ser pura, sem curinga.',
          'Quando alguém declara, os outros contam suas cartas soltas, até 80. Uma contagem baixa é boa.',
          'Na sua vez, desista de uma mão ruim por uma contagem fixa. Num pool, chegue ao limite e você está fora. Vence o último que resta.',
        ],
      },
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [{kind: 'text', text: 'O anfitrião escolhe as regras na sala: Gin para dois, Rummy 500 para dois a seis, Rummy indiano para dois a seis. Começar preenche os lugares vazios com NotSoBots. Cada um recebe uma mão, uma carta virada abre o lixo e o resto é o monte.'}],
        },
        {
          id: 'melds',
          title: 'Trincas e sequências',
          blocks: [
            {kind: 'list', items: ['Uma **trinca** são três ou quatro cartas do mesmo valor, cada uma de um naipe diferente.', 'Uma **sequência** são três ou mais cartas seguidas do mesmo naipe, como 4, 5 e 6 de copas.', 'No Gin os ases só vão embaixo. No 500 e no Indiano um ás pode ficar antes do 2 ou depois do rei, nunca os dois numa sequência.']},
            {kind: 'tip', text: 'Com a ajuda de jogos ligada, as cartas que já formam um jogo ficam sublinhadas na cor dele. Organizar as agrupa.'},
          ],
        },
        {
          id: 'gin',
          title: 'Gin',
          blocks: [
            {kind: 'steps', items: ['A primeira carta virada é oferecida ao jogador que não deu as cartas e depois a quem deu. Pegue ou passe.', 'Em cada vez, compre do monte ou pegue a de cima do lixo e depois descarte. Você não pode devolver a carta que acabou de pegar do lixo.', 'Com as soltas no limite ou abaixo, escolha uma carta e toque em Bater: ela vai virada para baixo e sua mão é mostrada.', 'O outro jogador encaixa as cartas que couberem nos seus jogos. A contagem mais baixa marca a diferença.']},
            {kind: 'facts', items: [{label: 'Soltas', value: 'Ases 1, números seu valor, dez e figuras 10'}, {label: 'Gin', value: 'Sem soltas: 25 a mais, e ninguém encaixa'}, {label: 'Gin grande', value: 'As onze em jogos depois de comprar, se o anfitrião ligar: 31 a mais'}, {label: 'Contragolpe', value: 'As soltas de quem bateu não são menores: o outro marca a diferença mais 25'}, {label: 'Mão nula', value: 'Só restam duas cartas no monte: ninguém marca'}]},
          ],
        },
        {
          id: 'five-hundred',
          title: 'Rummy 500',
          blocks: [
            {kind: 'text', text: 'Com cinco ou seis jogadores, usam-se dois baralhos. Os curingas opcionais são dois por baralho e valem 15 pontos cada. A sequência começa o mais baixo possível e cada curinga mantém seu lugar.'},
            {kind: 'text', text: 'Com a **Prévia de compra**, toque em uma carta sob o topo para ver quais cartas usar com ela. Toque de novo ou pressione **Pegar** para comprar.'},
            {kind: 'text', text: 'Com **Rummy!**, qualquer pessoa menos quem descartou pode pedir antes da próxima compra. Pressione **R** para pegar as primeiras cartas que servem no lixo. Elas são baixadas ou encaixadas automaticamente, sem usar cartas da sua mão. Termine sua vez e a partida segue a partir de você.'},
            {kind: 'steps', items: ['Compre do monte, ou toque numa carta do lixo aberto para pegá-la com tudo o que está por cima.', 'A carta mais funda que você pegou tem de ir logo para um jogo ou para cima de um jogo da mesa.', 'Escolha três ou mais cartas e toque em Baixar, ou escolha uma e toque em Encaixar para colocá-la num jogo da mesa.', 'Descarte para terminar sua vez. Jogar sua última carta, baixando ou descartando, encerra a mão.']},
            {kind: 'facts', items: [{label: 'Ases', value: '15, ou 1 na ponta baixa de uma sequência'}, {label: '2 a 9', value: 'Seu valor'}, {label: '10, J, Q, K', value: '10 cada'}, {label: 'Pontos', value: 'As cartas que você baixou, menos as que ficaram na mão'}, {label: 'Monte vazio', value: 'Pegue do lixo, ou encerre a mão ali'}]},
          ],
        },
        {
          id: 'indian',
          title: 'Rummy indiano',
          blocks: [
            {kind: 'text', text: 'Dois baralhos e dois curingas impressos. Depois da distribuição uma carta é cortada do monte: seu valor é curinga nesta mão, em todos os naipes. Se a carta cortada for um curinga impresso, os ases são curingas. Curingas impressos sempre são.'},
            {kind: 'steps', items: ['Compre e depois descarte. Quando sua mão estiver pronta, escolha a carta para terminar e toque em Declarar.', 'Suas outras treze cartas têm de formar jogos com pelo menos duas sequências, uma delas pura (sem curinga no lugar). Uma declaração que não fecha é recusada, então você não perde nada.', 'Os outros contam suas cartas soltas no melhor arranjo, até 80. Quem declarou conta 0.']},
            {kind: 'facts', items: [{label: 'Contagem', value: 'Ases e figuras 10, números seu valor, curingas 0'}, {label: 'Desistir', value: 'Antes da sua primeira compra 20, depois 40 (Pool 201: 25 e 50)'}, {label: 'Pool 101 / 201', value: 'Chegue ao limite e você está fora. Vence o último que resta'}, {label: 'Uma distribuição', value: 'Uma só mão: vence a contagem mais baixa'}]},
          ],
        },
        {
          id: 'helper',
          title: 'Ajuda de jogos',
          blocks: [{kind: 'text', text: 'Ligada por padrão. Sublinha seus jogos, mostra suas soltas ou sua contagem enquanto joga e acrescenta Organizar, que agrupa sua mão nos jogos dela. O anfitrião pode desligá-la em Regras da casa para uma partida mais difícil.'}],
        },
        {
          id: 'keys',
          title: 'Teclas e controle',
          blocks: [{kind: 'facts', items: [{label: 'Setas', value: 'Mover pela sua mão'}, {label: 'Espaço ou A', value: 'Escolher uma carta, ou mais para um jogo'}, {label: 'Enter', value: 'O botão aceso: comprar, descartar, bater e o resto'}, {label: 'Esc', value: 'Soltar as cartas escolhidas'}, {label: 'T', value: 'Organizar sua mão'}]}],
        },
        {
          id: 'clock',
          title: 'Relógio da vez',
          blocks: [{kind: 'text', text: 'Cada passo da vez corre no relógio. Quando acaba, a carta virada é passada, uma carta é comprada do monte ou a carta que menos ajuda é descartada. O relógio nunca bate, declara nem desiste por você.'}],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [{kind: 'facts', items: [{label: 'Regras', value: 'Gin (padrão), Rummy 500 ou Rummy indiano'}, {label: 'Partida', value: 'Gin: 100 (padrão), 50 ou uma mão. 500: 500 (padrão), 250 ou uma mão. Indiano: Pool 101 (padrão), Pool 201 ou uma distribuição'}, {label: 'Bater com', value: 'Gin: 10 ou menos (padrão), ou o valor da primeira carta virada'}, {label: 'Gin grande', value: 'Gin, desligado por padrão, em Regras da casa'}, {label: 'Ajuda de jogos', value: 'Ligada por padrão, em Regras da casa'}, {label: 'Relógio da vez', value: '30 s por padrão, 15 s, 60 s, ou sem relógio em salas de servidor'}]}],
        },
        {
          id: 'solo',
          title: 'Jogar sozinho',
          blocks: [{kind: 'text', text: 'Jogue qualquer uma das regras no seu navegador contra NotSoBots no Fácil, Normal ou Difícil, com os lugares que essas regras permitem. O Difícil joga o Gin com mais cuidado, de olho no que você pega e joga fora. Partidas sozinho não têm relógio nem dão pontos, mas suas vitórias ficam guardadas.'}],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos',
          blocks: [{kind: 'text', text: 'As colocações pagam [pontos de jogo](guide:game-points): um por cada lugar que você termina à frente. NotSoBots nunca ganham pontos para pessoas.'}],
        },
      ],
    },

    'chinchon': {
      title: 'Chinchón',
      summary: 'O rummy espanhol com 40 ou 48 cartas. Feche com poucos pontos soltos, fique abaixo de 100, ou vença de uma vez com um Chinchón.',
      quick: [
        'Sete cartas cada de um baralho espanhol. Os jogos são trincas de três ou quatro do mesmo valor e sequências de três ou mais do mesmo naipe.',
        'Na sua vez, compre do monte ou do lixo e depois descarte.',
        'Feche quando sua mão permitir: os outros encaixam o que couber e contam o que sobrou. As sete em jogos marcam menos 10.',
        'Passe de 100 e você está fora. Vence o último que resta. As sete numa sequência do mesmo naipe é um Chinchón e vence a partida.',
        'Jogue sozinho contra NotSoBots no Fácil, Normal ou Difícil.',
        'As colocações pagam [pontos de jogo](guide:game-points): um por cada lugar que você termina à frente. NotSoBots nunca ganham pontos para pessoas.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [{kind: 'text', text: 'De dois a quatro jogadores. Começar preenche os lugares vazios com NotSoBots. O baralho espanhol padrão tem 40 cartas. Escolha 48 nas Regras da casa para incluir o 8 e o 9 de cada naipe. Cada um recebe sete cartas, uma carta virada abre o lixo e o resto é o monte.'}],
        },
        {
          id: 'melds',
          title: 'Trincas e sequências',
          blocks: [{kind: 'list', items: ['Uma **trinca** são três ou quatro cartas do mesmo valor.', 'Uma **sequência** são três ou mais cartas seguidas do mesmo naipe. A ordem é do 1 ao 7 (até o 9 com 48 cartas), depois sota, cavalo e rei.', 'As sequências não dão a volta: depois do rei nunca vem o 1.']}],
        },
        {
          id: 'playing',
          title: 'Sua vez',
          blocks: [{kind: 'steps', items: ['Compre do monte ou pegue a carta de cima do lixo.', 'Descarte uma carta, ou feche se sua mão permitir.', 'Quando o monte acaba, o lixo é virado para formar um novo, mantendo a carta de cima.']}],
        },
        {
          id: 'closing',
          title: 'Fechar',
          blocks: [
            {kind: 'text', text: 'Depois de comprar, escolha uma carta e toque em Fechar quando sua mão permitir. Essa carta vai virada para baixo e seus jogos são mostrados. Os outros encaixam as cartas que couberem nos seus jogos e contam o que sobrou na mão.'},
            {kind: 'facts', items: [{label: 'Uma carta abaixo de 5', value: 'Tudo em jogos menos no máximo uma carta, que valha 4 ou menos. A regra comum na Espanha, e a das salas criadas em espanhol'}, {label: 'Pontos soltos', value: 'Suas cartas soltas somam o limite ou menos (5, ou 3), sejam quantas forem. A dos outros idiomas'}]},
            {kind: 'tip', text: 'O anfitrião escolhe a regra para fechar em Regras da casa. A ficha ao lado do monte mostra a que está valendo.'},
          ],
        },
        {
          id: 'scoring',
          title: 'Pontos',
          blocks: [{kind: 'facts', items: [{label: '1 a 9', value: 'Seu valor'}, {label: 'Sota, cavalo, rei', value: '10, 11 e 12'}, {label: 'Quem fecha', value: 'Suas cartas soltas, ou menos 10 com as sete em jogos'}, {label: 'Fora', value: 'Mais de 100 pontos. Vence o último que resta'}]}],
        },
        {
          id: 'chinchon',
          title: 'Chinchón',
          blocks: [{kind: 'text', text: 'Feche com as sete cartas numa sequência do mesmo naipe, sem curinga, e é um Chinchón: você vence a partida na hora, sejam quais forem os pontos.'}],
        },
        {
          id: 'jokers',
          title: 'Curingas',
          blocks: [{kind: 'text', text: 'Desligados por padrão. Com curingas, dois entram no baralho. Um curinga substitui qualquer carta num jogo, mas um que fique solto na sua mão vale 50.'}],
        },
        {
          id: 'keys',
          title: 'Teclas e controle',
          blocks: [{kind: 'facts', items: [{label: 'Setas', value: 'Mover pela sua mão'}, {label: 'Espaço ou A', value: 'Escolher uma carta'}, {label: 'Enter', value: 'O botão aceso: comprar, descartar ou fechar'}, {label: 'Esc', value: 'Soltar a carta escolhida'}, {label: 'T', value: 'Organizar sua mão'}]}],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [{kind: 'facts', items: [{label: 'Relógio da vez', value: '30 s por padrão, 15 s, 60 s, ou sem relógio em salas de servidor'}, {label: 'Regra para fechar', value: 'Uma carta abaixo de 5, ou pontos soltos. Uma sala nova começa com a do idioma de quem a cria: uma carta em espanhol, pontos nos outros'}, {label: 'Fechar com', value: 'Só na regra de pontos: 5 ou menos (padrão), ou 3 ou menos, em Regras da casa'}, {label: 'Curingas', value: 'Desligados por padrão, em Regras da casa'}, {label: 'Cartas', value: 'Naipes espanhóis (padrão) ou franceses. Só o desenho muda'}, {label: 'Ajuda de jogos', value: 'Ligada por padrão, em Regras da casa'}]}],
        },
        {
          id: 'solo',
          title: 'Jogar sozinho',
          blocks: [{kind: 'text', text: 'Jogue no seu navegador contra um a três NotSoBots no Fácil, Normal ou Difícil. Partidas sozinho não têm relógio nem dão pontos, mas suas vitórias ficam guardadas.'}],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos',
          blocks: [{kind: 'text', text: 'As colocações pagam [pontos de jogo](guide:game-points): um por cada lugar que você termina à frente. NotSoBots nunca ganham pontos para pessoas.'}],
        },
      ],
    },

    'canasta': {
      title: 'Canastra',
      summary: 'Dois baralhos, dois e curingas que valem por qualquer carta. Monte canastras de sete, dispute o monte e chegue à meta antes do outro lado.',
      quick: [
        'Jogue a dois ou três, cada um por si, ou a quatro em duplas. Começar preenche os lugares livres com NotSoBots.',
        'Na sua vez, compre do baralho ou pegue o monte inteiro, baixe se quiser e descarte uma carta.',
        'Um jogo são três ou mais cartas do mesmo valor. Os dois e os curingas valem por qualquer carta. Sete ou mais cartas formam uma canastra.',
        'Sua dupla precisa de uma canastra antes de bater. Com dois jogadores você precisa de duas.',
        'Vence o primeiro lado a chegar a 2.500. Jogue sozinho contra NotSoBots no Fácil, Normal ou Difícil.',
        'As posições pagam [pontos de jogo](guide:game-points): um para cada lugar que você deixa para trás. A dupla divide a posição. NotSoBots nunca ganham pontos para pessoas.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [{kind: 'text', text: 'A Canastra usa 108 cartas: dois baralhos e quatro curingas. Com quatro jogadores cada um recebe 11 cartas e os parceiros sentam frente a frente. Com três jogadores cada um recebe 13 cartas e pontua por conta própria. Com dois, cada um recebe 15. Nos dois casos, compre duas cartas do baralho por vez. Uma carta abre o monte virada para cima.'}],
        },
        {
          id: 'melds',
          title: 'Jogos e canastras',
          blocks: [{kind: 'list', items: ['Um **jogo** são três ou mais cartas do mesmo valor, do quatro ao ás. Os naipes não importam.', '**Os dois e os curingas valem por qualquer carta.** Um jogo precisa de pelo menos duas cartas naturais e aceita no máximo três curingas.', 'Sua dupla tem um jogo por valor. As outras cartas desse valor entram nele, suas ou do seu parceiro.', 'Sete ou mais cartas são uma **canastra**: limpa sem curingas (um anel ao lado da contagem), mista com algum (um ponto).']}, {kind: 'tip', text: 'Sua mão fica empilhada por valor. Toque numa pilha para escolher uma carta e de novo para escolher outra. Baixar põe na mesa tudo o que foi escolhido, um jogo por valor. Toque num dos seus jogos na mesa para juntar a ele as cartas escolhidas.'}],
        },
        {
          id: 'first-meld',
          title: 'Sua primeira baixada',
          blocks: [{kind: 'text', text: 'Na primeira vez que sua dupla baixa numa mão, as cartas dessa jogada precisam somar um mínimo que cresce com a sua pontuação.'}, {kind: 'facts', items: [{label: 'Abaixo de 0', value: '15 pontos'}, {label: 'De 0 a 1.495', value: '50 pontos'}, {label: 'De 1.500 a 2.995', value: '90 pontos'}, {label: '3.000 ou mais', value: '120 pontos'}]}],
        },
        {
          id: 'pile',
          title: 'Pegar o monte',
          blocks: [{kind: 'list', items: ['Você pode pegar o monte inteiro se baixar a carta de cima na hora: com duas cartas naturais desse valor da sua mão, com uma natural e um curinga, ou sobre um jogo desse valor que sua dupla já tenha.', 'O monte está **congelado** quando tem um curinga ou um três vermelho, e para a sua dupla até ela baixar. Um monte congelado pede duas cartas naturais do valor de cima da sua mão.', 'Um curinga ou um três preto em cima trava o monte para o próximo jogador.']}, {kind: 'tip', text: 'Toque no monte para pegá-lo. Sem nada escolhido, o jogo usa suas cartas naturais desse valor. Escolha antes outros valores para baixá-los na mesma jogada quando sua primeira baixada precisa de mais pontos.'}],
        },
        {
          id: 'threes',
          title: 'Três vermelhos e pretos',
          blocks: [{kind: 'list', items: ['Os **três vermelhos** vão para a mesa virados para cima assim que você recebe um, e você compra outra carta. Cada um vale 100 para a sua dupla, os quatro 800. Eles descontam se a sua dupla não baixar.', 'Os **três pretos** travam o monte quando descartados. Só quem bate pode baixá-los, três ou quatro juntos e sem curingas.']}],
        },
        {
          id: 'going-out',
          title: 'Bater',
          blocks: [{kind: 'text', text: 'Você bate ao jogar sua última carta, baixando ou descartando. Sua dupla precisa antes de uma canastra, ou de duas numa partida de dois jogadores. Sem isso você nunca pode ficar com uma carta ou nenhuma. Bater vale 100, ou 200 se você baixar a mão inteira numa só vez sem ter baixado nada antes, com uma canastra entre essas cartas.'}, {kind: 'text', text: 'Quando o baralho acaba, quem está na vez pega o monte ou encerra a mão. Se a carta de cima entra num jogo seu e o monte não está congelado, é obrigatório pegar.'}],
        },
        {
          id: 'scoring',
          title: 'Pontuação',
          blocks: [{kind: 'facts', items: [{label: 'Curinga', value: '50'}, {label: 'Dois, ás', value: '20'}, {label: 'Do rei ao oito', value: '10'}, {label: 'Do sete ao quatro, três preto', value: '5'}, {label: 'Canastra limpa', value: '500'}, {label: 'Canastra mista', value: '300'}, {label: 'Bater', value: '100, ou 200 de mão'}, {label: 'Três vermelho', value: '100 cada, 800 os quatro'}]}, {kind: 'text', text: 'Uma mão soma seus jogos e bônus menos as cartas que sobram nas mãos da sua dupla.'}],
        },
        {
          id: 'keys',
          title: 'Teclas e controle',
          blocks: [{kind: 'facts', items: [{label: 'Setas', value: 'Andar pela sua mão'}, {label: 'Espaço ou A', value: 'Escolher uma carta da pilha'}, {label: 'Enter', value: 'O botão aceso: comprar, pegar, baixar ou descartar'}, {label: 'M, D', value: 'Baixar, descartar'}, {label: 'Esc', value: 'Devolver as cartas escolhidas'}]}],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [{kind: 'facts', items: [{label: 'Partida', value: 'Até 2.500 (padrão), até 5.000 ou uma mão'}, {label: 'Pontos do monte', value: 'Mostra o valor dos descartes junto da quantidade de cartas.'}, {label: 'Pedir para bater', value: 'Em duplas, depois da compra, selecione os jogos que deixem no máximo uma carta para descartar. Toque na pergunta ou pressione A. Se o parceiro disser sim, você bate na hora. Se disser não, fique com uma carta depois de descartar.'}, {label: 'Relógio da vez', value: '60 s por padrão, 15 s, 30 s, ou sem relógio em salas de servidor'}]}],
        },
        {
          id: 'solo',
          title: 'Jogar sozinho',
          blocks: [{kind: 'text', text: 'Jogue no navegador contra um NotSoBot, ou com quatro lugares e um NotSoBot de parceiro, no Fácil, Normal ou Difícil. Partidas solo não têm relógio nem dão pontos, mas suas vitórias ficam guardadas.'}],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos',
          blocks: [{kind: 'text', text: 'As posições pagam [pontos de jogo](guide:game-points): um para cada lugar que você deixa para trás. A dupla divide a posição. NotSoBots nunca ganham pontos para pessoas.'}],
        },
      ],
    },

    'buraco': {
      title: 'Buraco',
      summary: 'O jogo de duplas do Brasil. Baixe sequências por naipe, esvazie a mão para pegar o morto e feche uma canastra limpa para bater.',
      quick: [
        'Dois jogadores um contra um, ou quatro em duas duplas. Começar preenche os lugares livres com NotSoBots.',
        'Na sua vez, compre do baralho ou pegue o monte inteiro, baixe sequências se quiser e descarte uma carta. O monte só é seu se a carta de cima for direto para uma sequência.',
        'Uma sequência são três ou mais cartas seguidas do mesmo naipe. Os dois são curinga, um por sequência. Sete ou mais é uma canastra.',
        'Esvazie a mão e você pega o morto da sua dupla, uma mão extra de onze cartas.',
        'Bata com o morto pego e uma canastra limpa na mesa. Vence o primeiro lado a chegar a 1.500.',
        'As posições pagam [pontos de jogo](guide:game-points): um para cada lugar que você deixa para trás. A dupla divide a posição. NotSoBots nunca ganham pontos para pessoas.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [{kind: 'text', text: 'O Buraco usa 104 cartas: dois baralhos sem curingas. Cada jogador recebe 11 cartas. Outras duas mãos de 11, os mortos, esperam viradas para baixo ao lado do baralho. O monte começa vazio. No jogo aberto, toque no olho ou pressione P para ver os descartes a partir do mais recente.'}],
        },
        {
          id: 'runs',
          title: 'Sequências e canastras',
          blocks: [{kind: 'list', items: ['Uma **sequência** são três ou mais cartas seguidas do mesmo naipe. As trincas são opcionais em Regras da casa.', 'O ás fica embaixo, antes do dois, ou em cima, depois do rei, e uma sequência completa pode ter um em cada ponta.', '**Os dois são curinga**, no máximo um por sequência. O dois do próprio naipe também pode ficar no lugar natural dele, abaixo do três.', 'Sete ou mais cartas são uma **canastra**: limpa sem curinga (um anel ao lado da contagem), suja com um (um ponto). Uma sequência suja fica limpa se chegar a carta que o dois substituía e o dois for do mesmo naipe.']}, {kind: 'tip', text: 'Escolha as cartas da sua mão e aperte Baixar para pôr uma sequência nova. Toque numa das suas sequências na mesa para juntar a ela as cartas escolhidas.'}],
        },
        {
          id: 'pile',
          title: 'Pegar o monte',
          blocks: [{kind: 'text', text: 'Em vez de comprar, você pode levar o monte inteiro para a mão, mas só se você baixar a carta de cima na hora. Use cartas da mão ou do monte para fazer um novo jogo ou complete um jogo do seu lado. Um curinga no topo precisa entrar em um jogo novo.'}, {kind: 'list', items: ['Pegar monte fica desligado, e a linha acima da sua mão diz por quê, quando você não pode baixar a carta de cima.', 'Depois de pegar o monte, a carta de cima já fica escolhida. Ela tem que descer antes de você baixar outra coisa ou descartar.', 'Se o seu tempo acabar antes, a carta é baixada por você.']}],
        },
        {
          id: 'morto',
          title: 'O morto',
          blocks: [{kind: 'list', items: ['O primeiro jogador de uma dupla a jogar a última carta pega um morto. Cada dupla pega só um.', 'Se esvaziar a mão baixando, você pega o morto na hora e continua jogando.', 'Se esvaziar descartando, você joga com o morto na próxima vez.', 'Se o baralho acabar com um morto esperando, esse morto vira o novo baralho.']}],
        },
        {
          id: 'going-out',
          title: 'Bater',
          blocks: [{kind: 'text', text: 'Você bate ao jogar sua última carta quando sua dupla já pegou o morto e tem uma canastra limpa na mesa. Até lá você nunca pode ficar com uma carta ou nenhuma, a não ser que um morto esteja esperando por você. A mão também termina quando acabam o baralho e os mortos.'}],
        },
        {
          id: 'scoring',
          title: 'Pontuação',
          blocks: [{kind: 'facts', items: [{label: 'Ás', value: '15'}, {label: 'Dois, do rei ao oito', value: '10'}, {label: 'Do sete ao três', value: '5'}, {label: 'Canastra limpa', value: '200'}, {label: 'Canastra suja', value: '100'}, {label: 'Sequência limpa de 13 ou 14', value: '500 ou 1.000'}, {label: 'Bater', value: '100'}, {label: 'Morto não pego', value: 'Menos 100'}]}, {kind: 'text', text: 'Uma mão soma suas sequências e bônus menos as cartas que sobram nas mãos da sua dupla.'}],
        },
        {
          id: 'keys',
          title: 'Teclas e controle',
          blocks: [{kind: 'facts', items: [{label: 'Setas', value: 'Andar pela sua mão'}, {label: 'Espaço ou A', value: 'Escolher uma carta'}, {label: 'Enter', value: 'O botão aceso: comprar, pegar, baixar ou descartar'}, {label: 'M, D', value: 'Baixar, descartar'}, {label: 'Esc', value: 'Devolver as cartas escolhidas'}]}],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [{kind: 'facts', items: [{label: 'Partida', value: 'Até 1.500 (padrão) ou até 3.000'}, {label: 'Buraco fechado', value: 'Só a carta de cima fica visível. Permite trincas e bater com qualquer canastra. Você pode mudar as duas regras.'}, {label: 'Trincas', value: 'Baixe três ou mais cartas de mesmo valor com no máximo um curinga. Uma canastra de dois vale 1.000 pontos.'}, {label: 'Abertura de 75 pontos', value: 'Ao alcançar metade da meta, selecione os primeiros jogos juntos. Eles devem somar pelo menos 75 pontos.'}, {label: 'Relógio da vez', value: '60 s por padrão, 15 s, 30 s, ou sem relógio em salas de servidor'}, {label: 'Canastra limpa para bater', value: 'Ligada por padrão. Desligada, qualquer canastra serve, em Regras da casa'}, {label: 'Curingas', value: 'Desligados por padrão. Ligados, quatro curingas entram no baralho, em Regras da casa'}]}],
        },
        {
          id: 'solo',
          title: 'Jogar sozinho',
          blocks: [{kind: 'text', text: 'Jogue no navegador contra um NotSoBot, ou com quatro lugares e um NotSoBot de parceiro, no Fácil, Normal ou Difícil. Partidas solo não têm relógio nem dão pontos, mas suas vitórias ficam guardadas.'}],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos',
          blocks: [{kind: 'text', text: 'As posições pagam [pontos de jogo](guide:game-points): um para cada lugar que você deixa para trás. A dupla divide a posição. NotSoBots nunca ganham pontos para pessoas.'}],
        },
      ],
    },

    'spades': {
      title: 'Espadas',
      summary: 'Aposte as vazas que sua dupla vai fazer, com espadas sempre como trunfo. Cumpra a aposta, arrisque um Nil e cuide dos sacos—ou jogue Call Break cada um por si.',
      quick: [
        'Quatro jogadores em duas duplas sentadas de frente; espadas sempre são trunfo.',
        'Cada jogador aposta de 1 a 13 vazas (ou Nil para 0). As apostas da dupla somam o contrato da equipe.',
        'Siga o naipe de saída se puder; não é permitido abrir com espadas antes de sair uma, a menos que você só tenha espadas.',
        'Cumpra o contrato para ganhar 10 pontos por vaza apostada mais 1 por vaza extra (saco). Vence quem chegar a 300; no Call Break, cada um joga por si.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [{kind: 'text', text: 'Espadas reúne quatro jogadores: Começar preenche os lugares vazios com NotSoBots. Em Duplas, os lugares de frente jogam juntos (marcados com a mesma estrela ou lua). Todas as 52 cartas são dadas, 13 para cada um, de **2** (baixa) a **A** (alta), com espadas sempre como trunfo.'}],
        },
        {
          id: 'bidding',
          title: 'Apostas',
          blocks: [{kind: 'text', text: 'As apostas começam à esquerda de quem dá as cartas e dão uma volta. Escolha de **1** a **13** vazas, ou **Nil** (**0**) quando ligado em Duplas (sua mão estima suas vazas certas). As apostas que não são Nil formam o contrato da dupla; o Nil pontua separado.'}],
        },
        {
          id: 'playing',
          title: 'Jogar uma vaza',
          blocks: [{kind: 'steps', items: ['Quem está à esquerda de quem dá abre com qualquer carta que não seja espadas—a menos que só tenha espadas.', 'Na sua vez, siga o naipe de saída se puder; senão jogue qualquer carta, inclusive espadas para cortar.', 'Espadas não podem abrir antes de uma espada cair na mesa (quebradas), salvo se quem sai só tiver espadas.', 'Vence a vaza a espada mais alta ou a carta mais alta do naipe de saída. Quem ganha sai na próxima.']}],
        },
        {
          id: 'scoring',
          title: 'Pontuação (Duplas)',
          blocks: [{kind: 'list', items: ['**Contrato cumprido:** Soma **10 pontos** por vaza apostada mais **1 ponto** por vaza extra (**saco**).', '**Quebrado (não cumpriu):** Perde **10 pontos** por vaza apostada.', '**Nil (0):** Soma **+100** se quem apostou Nil não fizer nenhuma vaza, ou **-100** se fizer uma ou mais. Vazas feitas pelo Nil não ajudam a aposta do parceiro e ainda contam como sacos.', '**Sacos:** Com **Sacos** ligado, cada 10 sacos acumulados descontam **100 pontos** e tiram 10 da contagem de sacos.']}],
        },
        {
          id: 'call-break',
          title: 'Call Break',
          blocks: [{kind: 'text', text: "Os lances e as jogadas seguem no sentido horário. Quem está à esquerda de quem deu abre o leilão e sai na primeira vaza."}, {kind: 'list', items: ['Mude **Jogo** para **Call Break** para jogar quatro cada um por si em **5** (padrão) ou **10** mãos.', 'Espadas sempre são trunfo e podem abrir a qualquer momento. Cada jogador aposta de **1** a **8**.', '**É preciso vencer se puder:** Se puder bater a carta que ganha no naipe de saída (sem espadas na vaza), você precisa jogá-la. Se não tiver o naipe, precisa jogar espadas (superando as espadas da vaza se puder).', 'Cumprir a aposta soma **aposta + 0,1** por vaza extra; não cumprir perde **-aposta**.']}],
        },
        {
          id: 'winning',
          title: 'Vencer',
          blocks: [{kind: 'text', text: 'Em Duplas vence a primeira equipe a chegar a **300** (ou **500**); cair para **-200** ou menos perde na hora. Se as duas duplas passarem a meta na mesma mão, vence o maior placar (empate joga mais uma mão). No Call Break vence o maior total após todas as mãos.'}],
        },
        {
          id: 'keys',
          title: 'Teclas e controle',
          blocks: [{kind: 'facts', items: [{label: 'Cima / Baixo', value: 'Ajustar sua aposta (N aposta Nil em Duplas; Enter confirma)'}, {label: 'Setas ou direcional', value: 'Andar pela sua mão, para cima e para baixo entre as fileiras'}, {label: 'Enter, Espaço ou A', value: 'Levantar uma carta e depois jogá-la (Esc ou B devolve)'}, {label: 'L', value: 'Segure para ver a última vaza'}, {label: 'Start', value: 'Desistir'}]}],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [{kind: 'facts', items: [{label: 'Jogo', value: 'Duplas (padrão) ou Call Break'}, {label: 'Jogar até', value: 'Duplas: 300 (padrão) ou 500 pontos'}, {label: 'Mãos', value: 'Call Break: 5 (padrão) ou 10 mãos'}, {label: 'Regras da casa (Duplas)', value: 'Nil ligado por padrão; Sacos ligados por padrão'}, {label: 'Relógio da vez', value: '30 s por padrão, 15 s, 60 s ou sem relógio em salas de servidor. Se o tempo acabar na aposta, vale a conta do NotSoBot; na jogada, sai sua carta válida mais baixa'}]}],
        },
        {
          id: 'solo',
          title: 'Jogar solo',
          blocks: [{kind: 'text', text: 'Jogue contra três NotSoBots (**Fácil**, **Normal** ou **Difícil**) no navegador em Duplas ou Call Break, sem relógio e sem pontos de jogo. Desistir deixa um NotSoBot Fácil terminar sua mão e permite ir direto para o fim; suas vitórias ficam salvas por nível.'}],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos',
          blocks: [{kind: 'text', text: 'Duplas paga [pontos de jogo](guide:game-points) como partida de duas equipes; Call Break paga por colocação do 1.º ao 4.º. Partidas com menos de 8 cartas jogadas não somam, e o NotSoBot nunca ganha pontos para pessoas.'}],
        },
      ],
    },

    'hearts': {
      title: 'Copas',
      summary: 'Passe três cartas, fuja de toda copa e da dama de espadas, ou pegue todos os 26 pontos de uma vez. Vence o menor placar.',
      quick: [
        'Quatro jogadores, cada um por si. Cada copa vale 1 ponto de penalidade e a dama de espadas vale 13.',
        'Antes de jogar, passe três cartas (esquerda, direita, em frente e sem passe a cada quarta mão).',
        'O 2 de paus abre a primeira vaza. Nada de copas nem dama de espadas na primeira vaza, e não se abre com copas antes de serem quebradas.',
        'Quando alguém chega a 100 pontos vence o menor total—a menos que alguém pegue todos os 26 pontos numa mão.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [{kind: 'text', text: 'Copas reúne quatro jogadores, cada um por si: Começar preenche os lugares vazios com NotSoBots. Todas as 52 cartas são dadas, 13 para cada um, de **2** (baixa) a **A** (alta), sem trunfo.'}],
        },
        {
          id: 'passing',
          title: 'O passe',
          blocks: [{kind: 'text', text: 'Antes de cada mão começar, todos escolhem três cartas ao mesmo tempo: mão 1 passa à **esquerda**, mão 2 à **direita**, mão 3 **em frente** e mão 4 **sem passe** (repetindo o ciclo). Cartas passadas para você ficam marcadas até a primeira vaza ser feita.'}],
        },
        {
          id: 'playing',
          title: 'Jogar uma vaza',
          blocks: [{kind: 'steps', items: ['Quem tem o **2♣** sai com ele na primeira vaza.', 'Na primeira vaza ninguém pode jogar copas nem a **Q♠**, salvo se só tiver cartas de penalidade.', 'Siga o naipe de saída se puder; senão jogue qualquer carta.', 'Não é permitido abrir com copas até que uma copa tenha sido jogada antes (copas quebradas), a menos que você só tenha copas. A **Q♠** pode abrir a qualquer hora.', 'A carta mais alta do naipe de saída vence a vaza e sai na próxima.']}],
        },
        {
          id: 'scoring',
          title: 'Pontuação e pegar tudo',
          blocks: [{kind: 'list', items: ['Cada **copa** feita soma **1 ponto**; a **dama de espadas (Q♠)** soma **13 pontos** (26 por mão).', '**Pegar tudo:** Quem faz todos os 26 pontos numa única mão não soma esses pontos: por padrão cada rival leva **26 pontos**, ou com **Menos 26 para você** em Regras da casa, **26** saem do seu total.']}],
        },
        {
          id: 'winning',
          title: 'Vencer',
          blocks: [{kind: 'text', text: 'A partida termina quando alguém atinge o limite (**100** por padrão ou **50**). Vence o menor total; em caso de empate no primeiro lugar, joga-se mais uma mão.'}],
        },
        {
          id: 'keys',
          title: 'Teclas e controle',
          blocks: [{kind: 'facts', items: [{label: 'Passe', value: 'Setas andam pela mão; Espaço, Enter ou A escolhem três cartas (Esc ou B limpa); Enter envia'}, {label: 'Setas ou direcional', value: 'Andar pela sua mão, para cima e para baixo entre as fileiras'}, {label: 'Enter, Espaço ou A', value: 'Levantar uma carta e depois jogá-la (Esc ou B devolve)'}, {label: 'L', value: 'Segure para ver a última vaza'}, {label: 'Start', value: 'Desistir'}]}],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [{kind: 'facts', items: [{label: 'Termina em', value: '100 (padrão) ou 50 pontos'}, {label: 'Pegar tudo', value: 'Aos outros (padrão) ou Menos 26 para você, em Regras da casa'}, {label: 'Relógio da vez', value: '30 s por padrão, 15 s, 60 s ou sem relógio em salas de servidor. Se acabar no passe, vão as três do NotSoBot; na jogada, sai sua carta válida mais baixa'}]}],
        },
        {
          id: 'solo',
          title: 'Jogar solo',
          blocks: [{kind: 'text', text: 'Jogue contra três NotSoBots (**Fácil**, **Normal** ou **Difícil**) no navegador, sem relógio e sem pontos de jogo. Desistir deixa um NotSoBot Fácil terminar a mão e permite ir direto para o fim; suas vitórias ficam salvas por nível.'}],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos',
          blocks: [{kind: 'text', text: 'As colocações dão [pontos de jogo](guide:game-points) por posição do 1.º (menor placar) ao 4.º. Partidas com menos de 8 cartas jogadas não somam, e o NotSoBot nunca ganha pontos para pessoas.'}],
        },
      ],
    },

    'euchre': {
      title: 'Euchre',
      summary: 'Vinte e quatro cartas, dois valetes acima do trunfo. Peça a carta virada, jogue sozinho e faça três de cinco vazas.',
      quick: [
        'Quatro jogadores em duas duplas sentadas de frente, com 24 cartas (9 até A), cinco cada e uma carta virada no monte.',
        'Defina o trunfo: peça o naipe da carta virada na primeira rodada (quem dá pega a carta e descarta), ou diga outro naipe na segunda.',
        'O valete do trunfo (bower direito) e o outro valete da mesma cor (bower esquerdo) são os dois trunfos mais altos.',
        'Faça 3 ou 4 vazas por 1 ponto, as 5 por 2 (4 se sozinho), ou perca e dê 2 aos defensores. Vence quem chegar a 10.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [{kind: 'text', text: 'Euchre reúne quatro jogadores: Começar preenche os lugares vazios com NotSoBots. Parceiros sentam de frente, marcados com a mesma estrela ou lua. Usa apenas **9, 10, J, Q, K, A** de cada naipe (24 cartas): cinco para cada um e quatro no monte com a de cima virada para cima.'}],
        },
        {
          id: 'trump',
          title: 'Escolher o trunfo',
          blocks: [{kind: 'steps', items: ['Rodada 1 (à esquerda de quem dá): **Pedir** o naipe da carta virada como trunfo, ou **Passo**. Se pedido, quem dá pega a carta virada e descarta uma virada para baixo—a menos que o parceiro tenha pedido **Sozinho**, caso em que quem dá fica fora da mão.', 'Rodada 2 (se todos passarem na rodada 1, a carta virada fica para baixo): diga qualquer um dos outros três naipes ou **Passo**.', 'Com **Obrigar quem dá** ligado (padrão), se os três primeiros passarem na rodada 2, quem dá precisa dizer um naipe. Desligado, quatro passes passam a vez de dar as cartas.', 'Você pode marcar **Sozinho** ao pedir ou dizer o trunfo para jogar sem parceiro por pontos em dobro ao fazer todas as cinco.']}],
        },
        {
          id: 'ranks',
          title: 'Ordem das cartas e bowers',
          blocks: [{kind: 'list', items: ['**Naipe de trunfo (maior para menor):** **Bower direito** (valete do trunfo) > **Bower esquerdo** (outro valete da mesma cor: **♠↔♣** ou **♥↔♦**) > **A > K > Q > 10 > 9**.', '**Regra de naipe do bower esquerdo:** O bower esquerdo conta como **trunfo**, não como seu naipe impresso, tanto ao seguir naipe quanto ao vencer vazas.', '**Outros naipes:** **A > K > Q > J > 10 > 9**.']}],
        },
        {
          id: 'playing',
          title: 'Jogar uma vaza',
          blocks: [{kind: 'text', text: 'Sai quem está à esquerda de quem dá (pulando o parceiro se alguém for **Sozinho**). Siga o naipe de saída se puder (lembrando que o bower esquerdo é trunfo), ou jogue qualquer carta. Vence o trunfo mais alto ou a carta mais alta do naipe de saída; quem vence sai na próxima das cinco vazas.'}],
        },
        {
          id: 'scoring',
          title: 'Pontuação',
          blocks: [{kind: 'list', items: ['**Cumprido (3 ou 4 vazas):** Quem escolheu o trunfo soma **1 ponto**.', '**Marcha (todas as 5 vazas):** Soma **2 pontos**, ou **4 pontos** jogando **Sozinho**.', '**Euchre (menos de 3 vazas):** Os defensores somam **2 pontos**.']}],
        },
        {
          id: 'winning',
          title: 'Vencer',
          blocks: [{kind: 'text', text: 'A primeira dupla a chegar a **10** (ou **5**) pontos vence. Quem dá as cartas gira no sentido horário a cada mão.'}],
        },
        {
          id: 'keys',
          title: 'Teclas e controle',
          blocks: [{kind: 'facts', items: [{label: 'Escolher o trunfo', value: '1–4 escolhem naipes (1 ♠, 2 ♥, 3 ♦, 4 ♣), G alterna Sozinho, P passa'}, {label: 'Setas ou direcional', value: 'Andar pela sua mão, para cima e para baixo entre as fileiras'}, {label: 'Enter, Espaço ou A', value: 'Escolher descarte, ou levantar e jogar carta (Esc ou B devolve)'}, {label: 'L', value: 'Segure para ver a última vaza'}, {label: 'Start', value: 'Desistir'}]}],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [{kind: 'facts', items: [{label: 'Jogar até', value: '10 (padrão) ou 5 pontos'}, {label: 'Obrigar quem dá', value: 'Ligado por padrão, em Regras da casa'}, {label: 'Relógio da vez', value: '30 s por padrão, 15 s, 60 s ou sem relógio em salas de servidor. Se acabar na escolha, você passa (ou vale o naipe do NotSoBot se for obrigado); na jogada, sai sua carta válida mais baixa'}]}],
        },
        {
          id: 'solo',
          title: 'Jogar solo',
          blocks: [{kind: 'text', text: 'Jogue contra três NotSoBots (**Fácil**, **Normal** ou **Difícil**) no navegador, sem relógio e sem pontos de jogo. Desistir deixa um NotSoBot Fácil terminar a mão e permite ir direto para o fim; suas vitórias ficam salvas por nível.'}],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos',
          blocks: [{kind: 'text', text: 'As colocações dão [pontos de jogo](guide:game-points) como partida de duas duplas. Partidas com menos de 8 cartas jogadas não somam, e uma dupla de NotSoBots nunca ganha pontos para pessoas.'}],
        },
      ],
    },

    'chinese-checkers': {
      title: 'Damas chinesas',
      summary: 'Leve seus pinos de ponta a ponta da estrela de seis pontas. Ande uma casa ou pule em cadeia até encher a ponta oposta.',
      quick: [
        'Dois a seis jogadores começam numa ponta da estrela e disputam quem enche primeiro a ponta do lado oposto.',
        'Na sua vez você move um pino: um passo para uma casa vazia vizinha, ou uma cadeia de pulos.',
        'Um pulo passa por cima do pino ao lado, de qualquer cor, até a casa vazia logo atrás. Continue pulando enquanto puder e pare onde quiser.',
        'Nada é capturado e não vale parar dentro da ponta inicial de outro jogador. Vence quem encher sua meta primeiro.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [{kind: 'text', text: 'Damas chinesas joga de **2 a 6** pessoas ao redor da estrela (**Estrela inteira**: 121 casas, 10 pinos cada; **Estrela pequena**: 73 casas, 6 pinos cada). Sua ponta de partida aparece sempre embaixo e sua meta em cima. Cada lugar tem sua cor e marca própria, e quem cria a sala pode preencher lugares livres com NotSoBots **Fácil** ou **Normal**.'}],
        },
        {
          id: 'playing',
          title: 'Mover e pular',
          blocks: [{kind: 'steps', items: ['Escolha um dos seus pinos para ver todas as casas alcançáveis.', 'Dê **um passo** para uma casa vazia vizinha, ou **pule** sobre um pino vizinho (de qualquer cor) até a casa vazia logo atrás.', 'Encadeie quantos pulos quiser sem passar duas vezes pela mesma casa e pare após qualquer pulo. Nada nunca é capturado.', 'Em telas táteis pequenas, o primeiro toque dá zoom na estrela; conclua a jogada ou toque em **Tabuleiro todo** para voltar.']}],
        },
        {
          id: 'rules',
          title: 'Regras da casa',
          blocks: [{kind: 'list', items: ['**Proibido estacionar:** Um pino pode atravessar a ponta inicial de outro jogador durante um pulo, mas nunca terminar nela (a menos que seja sua meta).', '**Meta bloqueada:** Quando todas as casas da sua meta estão ocupadas e há ao menos um pino seu lá dentro, pinos adversários parados nela há **3** turnos próprios passam a contar como seus.', '**Sair de casa:** Depois de **30** turnos, cada pino ainda na sua ponta inicial soma **10** pontos de penalidade à sua distância restante se a partida travar.']}],
        },
        {
          id: 'winning',
          title: 'Vencer e travamentos',
          blocks: [{kind: 'text', text: 'Vence quem encher primeiro sua ponta meta. Com três ou mais jogadores, os demais seguem pelas colocações até restar um humano (ou só NotSoBots). Se todos atingirem **150** turnos, não houver jogadas válidas ou estourar o limite de 25 minutos, as posições são definidas pela distância restante até a meta (mais a penalidade por continuar em casa).'}],
        },
        {
          id: 'clock',
          title: 'Relógio da vez',
          blocks: [{kind: 'text', text: 'Salas privadas usam **30 s** por padrão (ou **Sem relógio**, **15 s**, **60 s**; salas globais usam **30 s** se estiver Sem relógio). Esgotar o tempo joga pelo NotSoBot; duas vezes seguidas e você perde.'}],
        },
        {
          id: 'daily',
          title: 'Desafio diário',
          blocks: [{kind: 'text', text: 'Um tabuleiro diário compartilhado abre à meia-noite UTC na estrela inteira: leve seus 10 pinos até a ponta de cima no menor número de jogadas frente ao **Par**, pulando sobre pinos cinza fixos. Traz **Desfazer** (jogadas contam) e **Recomeçar**, salvando sua sequência e melhor marca.'}],
        },
        {
          id: 'solo',
          title: 'Jogar sozinho',
          blocks: [{kind: 'text', text: 'Jogue no navegador com **2 a 6** jogadores contra NotSoBots (**Fácil**, **Normal** ou **Difícil**) na estrela inteira ou pequena. Sem relógio nem pontos de jogo; seus primeiros lugares ficam salvos por dificuldade.'}],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [{kind: 'facts', items: [{label: 'Tabuleiro', value: 'Estrela inteira (121 casas, 10 pinos — padrão) ou Estrela pequena (73 casas, 6 pinos)'}, {label: 'Relógio da vez', value: '30 s por padrão, Sem relógio, 15 s ou 60 s'}, {label: 'Opções solo', value: 'Jogadores (2–6) e NotSoBot (Fácil, Normal, Difícil)'}]}],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos',
          blocks: [{kind: 'text', text: 'As colocações pagam [pontos de jogo](guide:game-points) de 12 para o 1.º até 3 para o último (6 em empate geral). Partidas com menos de 8 jogadas não somam, e o NotSoBot nunca ganha pontos para pessoas.'}],
        },
        {
          id: 'keys',
          title: 'Teclas e controle',
          blocks: [{kind: 'facts', items: [{label: 'Setas ou direcional', value: 'Navegar entre pinos disponíveis e casas alcançáveis (Baixo no fundo sai do tabuleiro)'}, {label: 'Enter, Espaço ou A', value: 'Escolher pino e mover para a casa destacada'}, {label: 'Esc ou B', value: 'Cancelar o pino escolhido'}, {label: 'Start', value: 'Desistir'}]}],
        },
      ],
    },

    'chinese-chess': {
      title: 'Xadrez chinês',
      summary: 'Generais, carros e canhões em nove colunas e um rio. Xeque-mate e afogamento vencem; no Revelado as peças começam viradas para baixo.',
      quick: [
        'As peças ficam nas interseções das linhas de um tabuleiro 9×10 dividido por um rio. O vermelho começa.',
        'Mantenha o general e seus dois conselheiros dentro do palácio de 3×3 e nunca deixe os dois generais frente a frente numa coluna livre.',
        'Xeque-mate vence, e deixar o adversário sem jogada legal (afogamento) também vence.',
        'Jogue Padrão (virado para cima) ou Revelado (todas menos os generais começam viradas para baixo e se revelam ao mover).',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [{kind: 'text', text: 'O Xadrez chinês (Xiangqi) coloca dois jogadores em **9 colunas** e **10 fileiras** separadas por um **rio** central, com um **palácio 3×3 com diagonais** em cada lado. O vermelho sai primeiro. Ao lado do tabuleiro você pode girá-lo, alternar na sua tela entre **Símbolos** e **Caracteres**, acompanhar vantagem material e capturas, e ler os lances em **notação WXF** (como **H2+3**).'}],
        },
        {
          id: 'pieces',
          title: 'Peças e movimentos',
          blocks: [{kind: 'list', items: ['**General:** Anda 1 ponto na ortogonal dentro do palácio. Os dois generais nunca podem ficar frente a frente numa coluna aberta.', '**Conselheiro:** Anda 1 ponto na diagonal dentro do palácio.', '**Elefante:** Anda 2 pontos na diagonal, é bloqueado se houver peça no ponto do meio e nunca cruza o rio.', '**Cavalo:** Anda 1 ponto reto e 1 na diagonal para fora; é bloqueado por qualquer peça no primeiro passo reto.', '**Carro:** Anda qualquer distância em linha reta na horizontal ou vertical.', '**Canhão:** Anda como o carro, mas captura pulando sobre **exatamente uma** peça até uma peça adversária atrás.', '**Soldado:** Avança 1 ponto; depois de cruzar o rio também pode andar 1 ponto para os lados (nunca para trás).']}],
        },
        {
          id: 'reveal',
          title: 'Revelado (Jieqi)',
          blocks: [{kind: 'text', text: 'No **Revelado**, todas as peças menos os generais começam viradas para baixo, embaralhadas nos 15 pontos iniciais de cada lado. Uma peça virada anda como a peça do ponto onde está e então se revela como sua peça real. Depois de revelados, **conselheiros** podem sair do palácio e **elefantes** podem cruzar o rio. Peças capturadas viradas seguem escondidas até o fim da partida.'}],
        },
        {
          id: 'ending',
          title: 'Xeque-mate, afogamento e xeque perpétuo',
          blocks: [{kind: 'list', items: ['**Xeque-mate** vence, e **afogamento** (deixar o rival sem lance legal) também vence.', '**Xeque perpétuo:** Repetir uma posição pela terceira vez com um lado dando xeque em todo lance seu do ciclo faz quem deu xeque perder.', '**Tempo esgotado:** Ficar sem tempo perde, salvo se o adversário não tiver peças capazes de dar xeque (empate).']}],
        },
        {
          id: 'draws',
          title: 'Empates',
          blocks: [{kind: 'text', text: 'A partida empata por **tripla repetição** (sem xeque perpétuo unilateral), **60 jogadas** de cada lado sem captura ou **material insuficiente** quando nenhum lado consegue dar xeque.'}],
        },
        {
          id: 'clock',
          title: 'Controle de tempo',
          blocks: [{kind: 'text', text: 'As salas oferecem Bullet (**1|0**, **1|1**, **2|1**), Blitz (**3|0**, **3|2**, **5|0**, **5|3**), Rápida (**10|0**, **10|5**, **15|10** padrão), Clássica (**30|0**, **30|20**) ou **Sem relógio** em salas privadas (salas globais usam **15|10**). O relógio pausa se o adversário sair.'}],
        },
        {
          id: 'solo',
          title: 'Jogar solo',
          blocks: [{kind: 'text', text: 'Jogue no navegador contra o NotSoBot (**Fácil**, **Normal** ou **Difícil**) de **Vermelho**, **Preto** ou **Aleatório** no Padrão ou Revelado, com **Desfazer** e partidas salvas (**Continuar**), sem relógio e sem pontos de jogo.'}],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [{kind: 'facts', items: [{label: 'Variante', value: 'Padrão (padrão) ou Revelado'}, {label: 'Controle de tempo', value: '15|10 padrão, ritmos de relógio ou Sem relógio em salas privadas'}, {label: 'Faces das peças', value: 'Símbolos (padrão) ou Caracteres, salvo na sua tela'}]}],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos',
          blocks: [{kind: 'text', text: 'Vencer soma **12** [pontos de jogo](guide:game-points), empatar **6** e perder **3**; partidas com menos de **10** jogadas não somam. Quem cria a sala pode convidar ou adicionar um NotSoBot Fácil ou Normal.'}],
        },
        {
          id: 'keys',
          title: 'Teclas e controle',
          blocks: [{kind: 'facts', items: [{label: 'Setas ou direcional', value: 'Mover pelos 9×10 pontos (Baixo no fundo sai do tabuleiro)'}, {label: 'Enter, Espaço ou A', value: 'Escolher peça e mover para o ponto destacado'}, {label: 'Esc ou B', value: 'Soltar a peça escolhida'}, {label: 'Start', value: 'Desistir'}]}],
        },
      ],
    },

    'four-field-kono': {
      title: 'Kono de quatro campos',
      summary: 'Dezesseis pontos, oito peças para cada lado e o tabuleiro cheio. Pule sobre uma peça sua para capturar a do outro e deixe-o com uma peça ou sem jogada.',
      quick: [
        'Todos os 16 pontos da grade 4×4 começam ocupados: oito peças osso embaixo e oito argila em cima. O osso começa.',
        'Ande um ponto na ortogonal (cima, baixo, esquerda ou direita) por uma linha até um ponto vazio—nunca na diagonal.',
        'Capture pulando em linha reta ortogonal sobre uma peça sua vizinha até cair numa peça adversária logo atrás.',
        'Capturar nunca é obrigatório. Vença deixando o adversário com uma peça ou sem jogada legal.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [{kind: 'text', text: 'Dois jogadores se enfrentam numa grade de **4×4 pontos** (16 cruzamentos). **Osso** (duas fileiras de baixo) começa contra **Argila** (duas fileiras de cima). Como todo ponto começa cheio, a primeira jogada é sempre uma captura.'}],
        },
        {
          id: 'playing',
          title: 'Passos e capturas',
          blocks: [{kind: 'list', items: ['**Passo:** Mova uma peça um ponto na ortogonal (cima, baixo, esquerda ou direita) para um ponto vazio. Movimentos na diagonal nunca valem.', '**Captura:** Pule na ortogonal por cima de uma peça sua vizinha até uma peça adversária logo atrás, tirando a dele do tabuleiro.', 'Só se faz um pulo por turno (sem correntes), e capturar nunca é obrigatório. **Marcas de captura** (ligadas por padrão) mostram um anel nas peças que podem capturar neste turno.']}],
        },
        {
          id: 'winning',
          title: 'Vencer e confrontos',
          blocks: [{kind: 'text', text: 'Você vence uma partida quando o adversário fica com **1 peça** ou **não tem jogada legal** na vez dele. Em **Melhor de três**, vence quem conquistar **2 partidas** primeiro (quem sai primeiro alterna a cada partida, com limite de 5 partidas).'}],
        },
        {
          id: 'draws',
          title: 'Contagem final e repetição',
          blocks: [{kind: 'list', items: ['**Contagem final:** Depois dos turnos definidos para cada um (**20** por padrão, ou **12** / **30**) sem captura, vence quem tiver **mais peças**; peças iguais dá **empate**.', '**Repetição:** Repetir a mesma posição com o mesmo lado para jogar **3 vezes** desde a última captura termina do mesmo jeito (vence quem tiver mais peças; iguais empata).']}],
        },
        {
          id: 'clock',
          title: 'Relógio da vez',
          blocks: [{kind: 'text', text: 'Salas privadas usam **60 s** por padrão (ou **Sem relógio**, **15 s**, **30 s**; salas globais usam **60 s** se estiver Sem relógio). Estourar o tempo faz a jogada mais segura; duas vezes seguidas e você perde.'}],
        },
        {
          id: 'daily',
          title: 'Desafio diário',
          blocks: [{kind: 'text', text: 'Um desafio diário em UTC traz uma posição 4×4: jogando de **Osso** embaixo, vença no limite de jogadas mostrado. Apenas uma primeira jogada funciona; erros voltam e contam como tentativas erradas (após três erros libera **Mostrar a peça**). Dias resolvidos e sequência ficam salvos.'}],
        },
        {
          id: 'solo',
          title: 'Jugar sozinho',
          blocks: [{kind: 'text', text: 'Jogue contra o NotSoBot (**Fácil**, **Normal** ou **Difícil**) no navegador em **Uma partida** ou **Melhor de três** (Contagem final fixa em 20), sem relógio nem pontos de jogo; suas vitórias ficam salvas por nível.'}],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [{kind: 'facts', items: [{label: 'Partida', value: 'Uma partida (padrão) ou Melhor de três'}, {label: 'Relógio da vez', value: '60 s por padrão, Sem relógio, 15 s ou 30 s'}, {label: 'Contagem final', value: '20 turnos (padrão), 12 turnos ou 30 turnos, em Regras da casa'}, {label: 'Marcas de captura', value: 'Ligadas (padrão) ou desligadas, em Regras da casa'}]}],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos',
          blocks: [{kind: 'text', text: 'Vencer soma **12** [pontos de jogo](guide:game-points), empatar **6** e perder **3**. Partidas com menos de **6** jogadas não somam, e uma Melhor de três paga uma vez. Quem cria a sala pode adicionar um NotSoBot Fácil ou Normal.'}],
        },
        {
          id: 'keys',
          title: 'Teclas e controle',
          blocks: [{kind: 'facts', items: [{label: 'Setas ou direcional', value: 'Mover pelos 16 pontos (Baixo no fundo sai do tabuleiro)'}, {label: 'Enter, Espaço ou A', value: 'Escolher peça e mover para o ponto destacado'}, {label: 'Esc ou B', value: 'Soltar a peça escolhida'}, {label: 'Start', value: 'Desistir'}]}],
        },
      ],
    },

    'sungka': {
      title: 'Sungka',
      summary: 'Semeadura contínua no sentido horário por fileiras de sete covas, abertura simultânea às cegas e confronto com covas queimadas em até cinco partidas.',
      quick: [
        'Cada jogador tem sete covas e uma cabeça (cova grande) à esquerda; toda cova começa com sete conchas.',
        'Semeie no sentido horário deixando uma concha por cova, entrando na sua cabeça e pulando a cabeça do adversário.',
        'Se a última concha cair numa cova ocupada, pegue todas as conchas dali e continue semeando. Se cair na sua cabeça, jogue de novo.',
        'Se cair numa cova sua vazia com conchas à frente, capture ambas para sua cabeça. Vence quem tiver mais conchas na cabeça.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [{kind: 'text', text: 'Dois jogadores se enfrentam num tabuleiro com **7 covas** por lado e uma **cabeça** à **esquerda** de cada jogador. Cada cova começa com **7 conchas** (**98** ao todo), ou numa divisão desigual espelhada com **Início misturado** ligado.'}],
        },
        {
          id: 'opening',
          title: 'Abertura às cegas',
          blocks: [{kind: 'text', text: 'Com **Abertura às cegas** ligada (padrão), os dois escolhem a primeira cova ao mesmo tempo sem ver a do outro. Depois que ambos confirmam, a abertura do lugar 0 semeia primeiro e a do lugar 1 em seguida (ou uma jogada automática caso a primeira tenha esvaziado a cova escolhida). Desligue para alternar desde o primeiro lance.'}],
        },
        {
          id: 'playing',
          title: 'Semeadura, corrente e capturas',
          blocks: [{kind: 'steps', items: ['Escolha qualquer cova sua com conchas e semeie no **sentido horário**, uma concha por cova, entrando na sua cabeça e pulando a cabeça rival (e covas queimadas).', '**Corrente:** Se a última concha cair numa cova que já tem conchas (em qualquer lado), pegue todas dali e continue semeando da cova seguinte.', '**Vez extra:** Se a última concha cair na sua cabeça, jogue de novo.', '**Captura:** Se cair numa cova sua vazia e a cova logo à frente tiver conchas, essa concha e todas as da frente vão para sua cabeça.', 'Se sua fileira estiver vazia quando chegar sua vez, você passa e o outro joga de novo. Segurar ou focar uma cova mostra o **Rastro da semeadura** quando ligado.']}],
        },
        {
          id: 'burnt-holes',
          title: 'Confronto com covas queimadas',
          blocks: [{kind: 'text', text: 'Com **Confronto** em **Covas queimadas**, após cada partida cada lado reabastece suas covas de **7 em 7** a partir da cabeça, começando pela cova mais próxima dela. Toda cova que não puder encher com 7 fica **queimada** pelo resto do confronto e é pulada por ambos (sobras ficam na cabeça). Quem perdeu a partida anterior sai primeiro (ou alterna no empate). Termina em até **5 partidas**, ou antes se um lado não conseguir encher nenhuma cova.'}],
        },
        {
          id: 'winning',
          title: 'Vencer',
          blocks: [{kind: 'text', text: 'Uma partida acaba quando todas as covas esvaziam (ou em **400** jogadas, varrendo cada fileira para sua cabeça). Quem tiver mais conchas na cabeça vence (**49–49** empata em partida única). Em Covas queimadas, vence a maior cabeça ao fim do confronto.'}],
        },
        {
          id: 'clock',
          title: 'Relógio da vez',
          blocks: [{kind: 'text', text: 'Salas privadas usam **30 s** por padrão (ou **Sem relógio**, **15 s**, **60 s**; salas globais usam **30 s** se estiver Sem relógio). Estourar o tempo semeia por você; duas vezes seguidas e você perde.'}],
        },
        {
          id: 'solo',
          title: 'Jogar sozinho',
          blocks: [{kind: 'text', text: 'Jogue no navegador contra o NotSoBot (**Fácil**, **Normal** ou **Difícil**) em Uma partida ou Covas queimadas, sem relógio e sem pontos de jogo; vitórias e recordes ficam salvos localmente.'}],
        },
        {
          id: 'settings',
          title: 'Ajustes',
          blocks: [{kind: 'facts', items: [{label: 'Confronto', value: 'Uma partida (padrão) ou Covas queimadas (até 5 partidas)'}, {label: 'Regras da casa', value: 'Abertura às cegas (ligada por padrão), Início misturado (desligado por padrão), Rastro da semeadura (ligado por padrão)'}, {label: 'Relógio da vez', value: '30 s por padrão, Sem relógio, 15 s ou 60 s'}]}],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos',
          blocks: [{kind: 'text', text: 'Vencer soma **12** [pontos de jogo](guide:game-points), empatar **6** e perder **3**; partidas com menos de **8** jogadas não somam. Quem cria a sala pode adicionar um NotSoBot Fácil ou Normal.'}],
        },
        {
          id: 'keys',
          title: 'Teclas e controle',
          blocks: [{kind: 'facts', items: [{label: 'Setas ou direcional', value: 'Andar pelas covas abertas (Home e End pulam para a primeira ou última)'}, {label: 'Enter, Espaço ou A', value: 'Semear a cova em foco'}, {label: 'Start', value: 'Desistir'}]}],
        },
      ],
    },

    'go-fish': {
      title: 'Vai pescar',
      summary: 'Peça valores que você tem na mão, compre do lago se errar e baixe quadras para vencer.',
      quick: [
        'Distribua 7 cartas com 2–3 jogadores, ou 5 com 4–6; quadras iniciais já descem para a mesa na hora.',
        'Escolha quem ainda tem cartas e peça um valor que você possua: leve todas as cartas desse valor e peça de novo.',
        'Se o alvo não tiver nenhuma, compre 1 do lago; se vier o valor pedido, ela é revelada e você continua, ou passa à esquerda.',
        'Mão vazia compra 1 do lago; a partida termina com 13 quadras e vence quem fizer mais.',
        'Jogue sozinho contra 1–5 NotSoBots no Fácil, Normal ou Difícil, ou em salas por pontos de jogo.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Preparação',
          blocks: [
            {
              kind: 'text',
              text: 'De 2 a 6 jogadores dividem um baralho de 52 cartas. Com 2 ou 3 jogadores cada um recebe 7 cartas; com 4 a 6 recebe 5. O restante fica virado para baixo no Lago.',
            },
            {
              kind: 'text',
              text: 'Qualquer quadra vinda na distribuição inicial desce virada para cima na mesma hora. Vagas abertas em sala podem ser preenchidas com NotSoBots.',
            },
          ],
        },
        {
          id: 'asking',
          title: 'Pedir e pescar',
          blocks: [
            {
              kind: 'steps',
              items: [
                'Escolha um jogador que ainda tenha cartas e um valor do qual você tenha ao menos uma carta, depois clique em Pedir.',
                'Se esse jogador tiver cartas desse valor, ele entrega todas e você pede novamente.',
                'Se não tiver nenhuma, clique em Comprar para pegar 1 carta do Lago.',
                'Se a compra for do valor pedido, ela é mostrada à mesa e você continua pedindo; caso contrário, a vez passa para a esquerda (com o Lago vazio ao errar, passa na hora).',
              ],
            },
            {
              kind: 'text',
              text: 'Se na sua vez você estiver sem cartas ou ninguém mais tiver cartas na mão, você compra 1 do Lago e segue—a menos que o Lago também esteja vazio, encerrando sua participação com as quadras já feitas.',
            },
          ],
        },
        {
          id: 'books',
          title: 'Quadras e grande pescaria',
          blocks: [
            {
              kind: 'list',
              items: [
                'Quadra: ao juntar as 4 cartas de um valor, elas baixam automaticamente viradas para cima.',
                'Grande pescaria: segurar apenas 1 carta de um valor e levar as outras 3 em um único pedido marca uma grande pescaria (com estrela).',
              ],
            },
          ],
        },
        {
          id: 'winning',
          title: 'Como vencer',
          blocks: [
            {
              kind: 'text',
              text: 'A partida termina quando todas as 13 quadras estiverem na mesa ou quando restarem apenas NotSoBots jogando. Vence quem tiver mais quadras; empates são decididos por mais grandes pescarias e, se seguirem iguais, dividem a colocação.',
            },
          ],
        },
        {
          id: 'keys',
          title: 'Teclas e controle',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Escolher jogador', value: 'Setas Cima / Baixo (Esquerda / Direita quando focado em um jogador)'},
                {label: 'Escolher valor', value: 'Setas Esquerda / Direita pela sua mão'},
                {label: 'Pedir ou comprar', value: 'Enter, Espaço ou botão A do controle'},
                {label: 'Controle', value: 'Direcional ou analógico esquerdo navega entre jogadores e cartas, A confirma, Start abre desistir'},
              ],
            },
          ],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Relógio da vez', value: '20s por padrão, ou 30s / Sem relógio em salas de servidor (salas globais sempre usam relógio). Esgotar o tempo compra quando obrigatório ou pede ao jogador com mais cartas o valor que você mais tem; dois seguidos tiram você.'},
                {label: 'Registro de pedidos', value: 'Regra da casa, desativada por padrão. Ative para mostrar os últimos 6 pedidos para todos.'},
              ],
            },
          ],
        },
        {
          id: 'solo',
          title: 'Jogar sozinho',
          blocks: [
            {
              kind: 'text',
              text: 'Roda no navegador contra 1 a 5 NotSoBots (2 por padrão) no Fácil, Normal ou Difícil, sem relógio e com Registro de pedidos opcional. Fácil esquece metade do que vê e pede ao acaso; Normal lembra cada pedido e carta mostrada; Difícil calcula probabilidades de cada valor em cada mão. Ao terminar ou desistir, você pode pular para o fim. Não soma pontos de jogo.',
            },
          ],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos',
          blocks: [
            {
              kind: 'text',
              text: 'Mesas de 2 a 6 jogadores. As colocações finais rendem [pontos de jogo](guide:game-points) pelas quadras feitas (de 12 para 1.º até 3 para último em mesas de 3–6; 12 na vitória, 6 no empate e 3 na derrota em 2 jogadores). Partidas com menos de 8 jogadas não somam pontos, e bots nunca dão pontos a ninguém.',
            },
          ],
        },
      ],
    },

    'cheat': {
      title: 'Duvido',
      summary: 'Jogue de 1 a 4 cartas viradas para baixo declarando o próximo valor da sequência e pegue os blefes na hora.',
      quick: [
        'Distribua todas as 52 cartas entre 3–6 jogadores; os valores sobem em ordem do A ao K e voltam para o A.',
        'Coloque de 1 a 4 cartas viradas para baixo e declare o valor da vez, sendo verdade ou blefe.',
        'Os outros têm 4 segundos para dizer Duvido: se houver erro, quem jogou leva o monte; se todas baterem, leva quem duvidou.',
        'Esvazie a mão após passar sem dúvida ou após uma dúvida verdadeira para sair (por padrão continua até restarem 2).',
        'Jogue sozinho contra 2–5 NotSoBots no Fácil, Normal ou Difícil, ou em salas por pontos de jogo.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Distribuição e sequência',
          blocks: [
            {
              kind: 'text',
              text: 'De 3 a 6 jogadores recebem todas as 52 cartas uma a uma (alguns começam com uma carta a mais). Acima de 14 cartas, a mão se empilha por valor para tudo continuar visível.',
            },
            {
              kind: 'text',
              text: 'Toda rodada segue o ciclo em ordem: A, 2, 3, 4, 5, 6, 7, 8, 9, 10, J, Q, K e novamente A.',
            },
          ],
        },
        {
          id: 'claiming',
          title: 'Jogar e declarar',
          blocks: [
            {
              kind: 'steps',
              items: [
                'Selecione de 1 a 4 cartas da mão e pressione Jogar.',
                'Elas vão viradas para baixo no monte valendo como o valor daquela vez—não dá para passar.',
                'Podem todas ser daquele valor ou um blefe qualquer.',
              ],
            },
          ],
        },
        {
          id: 'doubting',
          title: 'Janela de dúvida e Sua contagem',
          blocks: [
            {
              kind: 'text',
              text: 'Toda jogada abre uma janela de 4 segundos para os demais jogadores com cartas apertarem Duvido ou Deixar passar. A janela fecha na primeira dúvida, quando todos deixam passar ou ao fim dos 4 segundos.',
            },
            {
              kind: 'list',
              items: [
                'Carta errada (blefe): quem jogou recolhe o monte inteiro.',
                'Todas certas (verdade): quem apertou Duvido recolhe o monte inteiro.',
                'Próxima vez: o próximo jogador à esquerda que ainda tiver cartas declara o valor seguinte.',
              ],
            },
            {
              kind: 'tip',
              text: 'Com Sua contagem ligada, durante a dúvida aparece quantas cartas daquele valor você já controla (na mão, colocadas no monte ou reveladas em dúvidas anteriores), com o aviso "Isso passa de 4" se a jogada for impossível.',
            },
          ],
        },
        {
          id: 'going-out',
          title: 'Sair e colocações',
          blocks: [
            {
              kind: 'text',
              text: 'Ficar sem cartas quando a janela termina sem dúvidas—ou após uma dúvida provar que você falou a verdade—tira você da mesa.',
            },
            {
              kind: 'text',
              text: 'Por padrão, Continuar por colocações mantém a partida até restarem apenas 2 jogadores com cartas, classificando quem tem menos cartas na mão. Desative para encerrar assim que o primeiro sair.',
            },
          ],
        },
        {
          id: 'keys',
          title: 'Teclas e controle',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Mover mão', value: 'Setas Esquerda / Direita (Cima / Baixo entre linhas)'},
                {label: 'Selecionar cartas', value: 'Espaço ou botão A do controle (1 a 4 cartas)'},
                {label: 'Jogar', value: 'Enter ou botão X'},
                {label: 'Duvido / Deixar passar', value: 'D ou gatilho RT para Duvido; P ou botão Y para Deixar passar'},
                {label: 'Limpar / Desistir', value: 'Esc ou B limpa a seleção; Start abre desistir'},
              ],
            },
          ],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Relógio da vez', value: '30s por padrão, ou 15s / 60s / Sem relógio em salas de servidor (a janela de dúvida sempre dura 4s e nunca pune por tempo). Estourar o tempo joga 1 carta do valor pedido ou sua menor carta; dois seguidos tiram você.'},
                {label: 'Continuar por colocações', value: 'Regra da casa, ativada por padrão. Segue jogando até só restarem 2 mãos com cartas.'},
                {label: 'Sua contagem', value: 'Regra da casa, ativada por padrão. Mostra durante a dúvida quantas cartas vistas há do valor declarado.'},
              ],
            },
          ],
        },
        {
          id: 'solo',
          title: 'Jogar sozinho',
          blocks: [
            {
              kind: 'text',
              text: 'Roda no navegador contra 2 a 5 NotSoBots (3 por padrão) no Fácil, Normal ou Difícil, com Continuar por colocações ajustável e Sua contagem ativa. Fácil duvida às vezes e blefa ao acaso; Normal conta cartas vistas para pegar jogadas impossíveis e saídas suspeitas; Difícil também marca quem já foi pego blefando. Não soma pontos de jogo.',
            },
          ],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos',
          blocks: [
            {
              kind: 'text',
              text: 'Mesas de 3 a 6 jogadores. As colocações finais rendem [pontos de jogo](guide:game-points) (de 12 para 1.º até 3 para último; menos de 8 jogadas não somam pontos).',
            },
          ],
        },
      ],
    },

    'palace': {
      title: 'Palácio',
      summary: 'Suba o monte, reinicie com 2, queime com 10 ou quadra e limpe sua mão, as cartas viradas para cima e as ocultas.',
      quick: [
        'Cada jogador recebe 3 cartas para baixo, 3 para cima em cima delas e 3 na mão, com 30 segundos para trocar.',
        'Jogue uma ou mais cartas de um valor igual ou maior que o topo do monte, comprando até 3 enquanto houver estoque.',
        'O 2 reinicia o monte; o 10 ou quatro iguais seguidas queimam o monte e dão outra jogada a você.',
        'Se não puder jogar, pegue o monte—exceto se o mesmo monte já tiver sido pego nas últimas 4 pegadas, quando ele queima.',
        'Jogue suas cartas para cima e depois vire uma a uma as de baixo para esvaziar seu lugar primeiro.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Distribuição e troca',
          blocks: [
            {
              kind: 'text',
              text: 'De 2 a 5 jogadores usam um baralho de 52 cartas. Cada jogador recebe 3 viradas para baixo, 3 para cima por cima delas e 3 na mão; o resto vira o monte de compra.',
            },
            {
              kind: 'steps',
              items: [
                'Na fase de troca de 30 segundos, todos trocam ao mesmo tempo: toque numa carta da mão e numa virada para cima para trocar (guarde 2, 10 e cartas altas para cima).',
                'Aperte Pronto ao terminar. Quando todos estiverem prontos ou passarem 30 segundos, abre a menor carta comum da mão (de 3 até A, depois 2 e depois 10; desempate paus, ouros, copas, espadas).',
              ],
            },
          ],
        },
        {
          id: 'playing',
          title: 'Jogar e comprar',
          blocks: [
            {
              kind: 'text',
              text: 'Cartas comuns vão do 3 baixo ao Ás alto; 2 e 10 são especiais. Na sua vez, jogue uma ou mais cartas do mesmo valor iguais ou maiores que o topo do monte (ou qualquer uma sobre monte vazio ou um 2).',
            },
            {
              kind: 'text',
              text: 'Sempre que jogar da mão enquanto houver compra, você repõe até voltar a 3 cartas. Toque no monte a qualquer hora para espiar as 5 cartas do topo.',
            },
          ],
        },
        {
          id: 'specials',
          title: 'Cartas especiais e queimar',
          blocks: [
            {
              kind: 'list',
              items: [
                '2 (Reinício): joga sobre qualquer carta e reinicia o monte para que qualquer carta possa seguir.',
                '10 (Queimar): joga sobre qualquer carta, queima o monte fora do jogo e dá outro turno a você.',
                'Quatro iguais seguidas: quatro cartas do mesmo valor em sequência no topo—de um jogador só ou entre turnos—queimam o monte, e quem pôs a quarta joga de novo.',
              ],
            },
          ],
        },
        {
          id: 'pickup',
          title: 'Pegar o monte e queima antitravamento',
          blocks: [
            {
              kind: 'text',
              text: 'Se nada da sua zona ativa servir no monte, aperte Pegar o monte para recolher tudo para a mão e passar a vez.',
            },
            {
              kind: 'tip',
              text: 'Regra antitravamento de 4 montes: se um monte com 2 ou mais cartas tiver exatamente as mesmas cartas de um dos últimos 4 montes pegos, ele queima fora de jogo em vez de ir para a mão e a vez passa (ao errar uma carta virada para baixo, você ainda fica com a carta virada).',
            },
          ],
        },
        {
          id: 'table',
          title: 'Cartas da mesa e vitória',
          blocks: [
            {
              kind: 'text',
              text: 'Quando o estoque e sua mão acabarem, jogue das 3 cartas para cima (também uma ou mais do mesmo valor). Se precisar pegar o monte, esvazie a mão de novo antes de voltar às cartas da mesa.',
            },
            {
              kind: 'text',
              text: 'Sem cartas para cima, revele suas 3 cartas para baixo da esquerda para a direita com Virar. Se servir, ela entra no monte (inclusive 2 e 10); se não, você pega a carta e o monte. Quem limpar as três zonas primeiro vence, e o jogo segue até sobrar o último jogador com cartas.',
            },
          ],
        },
        {
          id: 'keys',
          title: 'Teclas e controle',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Mover cartas', value: 'Setas Esquerda / Direita'},
                {label: 'Selecionar', value: 'Espaço ou botão A do controle (um valor por vez, ou 1 carta da mão na troca)'},
                {label: 'Jogar / Pronto / Virar', value: 'Enter ou botão X'},
                {label: 'Pegar o monte', value: 'P ou botão Y'},
                {label: 'Limpar / Desistir', value: 'Esc ou B limpa a seleção; Start abre desistir'},
              ],
            },
          ],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Relógio da vez', value: '30s por padrão, ou 15s / 60s / Sem relógio em salas de servidor (a troca dura sempre 30s). Ao estourar o tempo, joga o menor conjunto válido (2 antes de 10), pega o monte ou vira; dois seguidos tiram você.'},
              ],
            },
          ],
        },
        {
          id: 'solo',
          title: 'Jogar sozinho',
          blocks: [
            {
              kind: 'text',
              text: 'Roda no navegador contra 1 a 4 NotSoBots (2 por padrão) no Fácil, Normal ou Difícil sem relógio de turno. Fácil confirma na hora e joga conjuntos válidos ao acaso; Normal guarda 2, 10 e cartas altas para cima e desce primeiro cartas comuns baixas; Difícil também pressiona com cartas altas quando alguém está perto de bater. Não soma pontos de jogo.',
            },
          ],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos',
          blocks: [
            {
              kind: 'text',
              text: 'Mesas de 2 a 5 jogadores. As colocações finais rendem [pontos de jogo](guide:game-points) (de 12 para 1.º até 3 para último em mesas de 3–5; 12 na vitória e 3 na derrota em 2 jogadores; menos de 8 jogadas não somam pontos).',
            },
          ],
        },
      ],
    },

    'scopa': {
      title: 'Escova',
      summary: 'Capture cartas da mesa somando 15 (Escova) ou igualando valores (Scopa), faça escovas e vença nas maiorias.',
      quick: [
        'Usa baralho espanhol de 40 cartas (1–7, Valete 8, Cavalo 9, Rei 10) para 2 ou 3 jogadores, 3 na mão e 4 na mesa.',
        'Na Escova (padrão em português e espanhol), capture cartas da mesa que somem 15 com a carta jogada.',
        'Na Scopa, capture 1 carta do mesmo valor ou várias que somem o seu (carta única é obrigatória quando existir).',
        'Limpar a mesa vale 1 ponto de escova (exceto na última carta da mão); as restantes ficam para o último capturador.',
        'Alcance primeiro a meta (15 na Escova, 11 na Scopa) isolado na liderança para vencer.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Baralho e distribuição',
          blocks: [
            {
              kind: 'text',
              text: '2 ou 3 jogadores usam o baralho espanhol de 40 cartas em quatro naipes: ouros, copas, espadas e paus. De 1 a 7 valem o próprio número; Valete (Sota) vale 8, Cavalo 9 e Rei 10. O 7 de ouros é o Settebello.',
            },
            {
              kind: 'text',
              text: 'São dadas 3 cartas para cada jogador e 4 viradas para cima na mesa. Cada um joga 1 carta por vez; quando todas acabarem, distribuem-se mais 3 até esgotar o monte (6 mãos em 2 jogadores, 4 em 3). As cartas restantes na mesa ao fim da mão vão para quem capturou por último, sem contar escova.',
            },
          ],
        },
        {
          id: 'scopa',
          title: 'Regras da Scopa italiana',
          blocks: [
            {
              kind: 'text',
              text: 'Padrão em salas criadas em inglês. Joga-se até 11 pontos (ou 21).',
            },
            {
              kind: 'list',
              items: [
                'Captura: leve 1 carta da mesa de mesmo valor ou várias cartas cuja soma dê o valor da sua.',
                'Captura obrigatória: se houver captura possível é obrigatório pegar, e se houver 1 carta avulsa de mesmo valor você deve pegá-la em vez de uma soma.',
                'Scopa (limpar mesa): esvaziar a mesa vale 1 ponto na hora, exceto na última jogada da mão (ou ao varrer com Ás).',
                'Regras opcionais: Redar com reis (ligada por padrão: reembaralha se caírem 3 ou 4 reis na mesa inicial) e Ases varrem (desligada por padrão: o Ás leva toda a mesa sem marcar scopa).',
              ],
            },
          ],
        },
        {
          id: 'escoba',
          title: 'Regras da Escova portuguesa e espanhola',
          blocks: [
            {
              kind: 'text',
              text: 'Padrão em salas criadas em português ou espanhol. Joga-se até 15 pontos (ou 21 / 31).',
            },
            {
              kind: 'list',
              items: [
                'Escova de saída: se as 4 cartas iniciais da mesa somarem 15 (ou 30), quem deu as cartas recolhe tudo de imediato por 1 escova (ou 2).',
                'Captura: pegue cartas da mesa que somem 15 junto com a carta que você joga.',
                'Descartar na mesa: se não der 15—ou preferir não pegar salvo com Obrigatório capturar ligado—deixe sua carta na mesa.',
                'Escova (limpar mesa): zerar a mesa marca 1 ponto na hora, exceto na última jogada da mão.',
              ],
            },
          ],
        },
        {
          id: 'scoring',
          title: 'Pontuação e vitória',
          blocks: [
            {
              kind: 'text',
              text: 'Ao fim de cada mão, cada categoria de maioria dá 1 ponto apenas ao líder isolado (0 em empate):',
            },
            {
              kind: 'facts',
              items: [
                {label: 'Escovas / Scopas', value: '1 ponto por cada limpeza de mesa feita durante a mão.'},
                {label: 'Cartas', value: '1 ponto para quem capturou mais cartas.'},
                {label: 'Ouros', value: '1 ponto para quem capturou mais cartas de ouros.'},
                {label: 'Sete de ouros', value: '1 ponto por capturar o 7 de ouros.'},
                {label: 'Primiera (Scopa)', value: '1 ponto para a maior soma usando sua melhor carta nos 4 naipes (7=21, 6=18, A=16, 5=15, 4=14, 3=13, 2=12, 8/9/10=10; sem algum naipe não vence).'},
                {label: 'Setes (Escova)', value: '1 ponto para quem capturou mais setes.'},
              ],
            },
            {
              kind: 'text',
              text: 'Ao encerrar uma mão, quem atingir a meta isolado no topo vence a partida; se houver empate igual ou acima da meta, joga-se outra mão.',
            },
          ],
        },
        {
          id: 'keys',
          title: 'Teclas e controle',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Percorrer mão', value: 'Setas Esquerda / Direita'},
                {label: 'Ergue ou joga', value: 'Enter, Espaço ou botão A do controle'},
                {label: 'Escolher captura', value: 'Havendo mais de uma captura, Cima entra na faixa de opções, Esquerda / Direita pré-visualizam, Enter / Espaço / A joga a opção e Baixo / Esc / B volta à mão'},
                {label: 'Desistir', value: 'Start abre desistir'},
              ],
            },
          ],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Regras', value: 'Escova (padrão em PT / ES) ou Scopa (padrão em EN).'},
                {label: 'Jogar até', value: '15 (padrão), 21 ou 31 na Escova; 11 (padrão) ou 21 na Scopa.'},
                {label: 'Relógio da vez', value: '30s por padrão, ou 15s / 60s / Sem relógio em salas de servidor. Ao esgotar o tempo, joga a escolha de um bot Normal; dois seguidos tiram você.'},
                {label: 'Regras da casa', value: 'Contadores de monte (ligado por padrão, mostra ou esconde contagens ao vivo), além de Obrigatório capturar (desligado) na Escova, ou Ases varrem (desligado) e Redar com reis (ligado) na Scopa.'},
              ],
            },
          ],
        },
        {
          id: 'solo',
          title: 'Jogar sozinho',
          blocks: [
            {
              kind: 'text',
              text: 'Roda no navegador contra 1 ou 2 NotSoBots (1 por padrão) no Fácil, Normal ou Difícil, com todas as regras e opções liberadas e sem relógio. Fácil pega ao acaso uma das maiores capturas; Normal pesa ouros, setes, sete de ouros, Primiera e risco de escova; Difícil simula distribuições das cartas ocultas. Em 3 lugares sozinho você pode pular para o fim se desistir. Não soma pontos de jogo.',
            },
          ],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos',
          blocks: [
            {
              kind: 'text',
              text: 'Mesas de 2 ou 3 jogadores. As colocações finais rendem [pontos de jogo](guide:game-points) (12 para 1.º, 7 para 2.º e 3 para 3.º em mesas de 3; 12 na vitória e 3 na derrota em mesas de 2; menos de 8 jogadas não somam pontos).',
            },
          ],
        },
      ],
    },

    'spoons': {
      title: 'Colheres',
      summary: 'Passe cartas sem turnos em tempo real, junte quatro iguais e pegue uma colher antes que acabem.',
      quick: [
        'Todos jogam ao mesmo tempo com 4 cartas na mão e uma colher a menos que o número de jogadores.',
        'Quem dá as cartas compra do baralho e todos passam 1 carta por vez em círculo até o descarte.',
        'Junte quatro iguais para pegar uma colher primeiro; nesse segundo todos correm pelas que sobraram.',
        'Pegar sem ter quatro iguais congela suas mãos por 1,5s, e travar a fila aciona o limite de espera.',
        'Jogue Eliminação (quem fica sem colher sai) ou modos de 5 ou 3 faltas sozinho contra NotSoBots ou em salas.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Início simultâneo',
          blocks: [
            {
              kind: 'text',
              text: 'De 3 a 8 jogadores dividem um baralho de 52 cartas em tempo real sem turnos. Cada um começa com 4 cartas e fica 1 colher a menos que o total de participantes no centro.',
            },
          ],
        },
        {
          id: 'passing',
          title: 'Comprar e passar',
          blocks: [
            {
              kind: 'steps',
              items: [
                'Quem distribui compra do baralho para um 5.º espaço temporário e passa 1 carta ao próximo jogador em sentido horário.',
                'Cada outro jogador pega do monte passado pelo anterior e envia 1 carta adiante; o último manda ao descarte, que é reembaralhado quando o monte acaba.',
                'Pegar sozinho (ligado por padrão no seu aparelho) puxa cartas que chegam automaticamente, exceto quando você já tem quatro iguais.',
              ],
            },
            {
              kind: 'text',
              text: 'Limite de espera (5s por padrão, ou 3s): segurar 5 cartas, poder comprar como carteador ou acumular 3 cartas esperando (2 no Turbo) enche sua barra e passa uma carta do valor que você menos tem sem quebrar seu maior grupo.',
            },
          ],
        },
        {
          id: 'grabbing',
          title: 'Pegar e erros',
          blocks: [
            {
              kind: 'text',
              text: 'Assim que tiver quatro iguais, aperte Pegar para garantir a primeira colher. No mesmo instante a corrida abre para todo mundo, tenha ou não quatro iguais. Se passarem 120 segundos sem ninguém abrir, a corrida abre sozinha (8 segundos sem ninguém pegar anulam a mão).',
            },
            {
              kind: 'tip',
              text: 'Pegar sem quatro iguais antes da corrida abrir é erro: suas mãos congelam por 1,5 segundo (e nos modos de faltas com Congelar e falta também soma uma falta).',
            },
          ],
        },
        {
          id: 'formats',
          title: 'Formatos e vitória',
          blocks: [
            {
              kind: 'list',
              items: [
                'Eliminação (padrão): quem ficar sem colher é eliminado; a mão seguinte distribui para 1 jogador a menos com 1 colher a menos até restar um campeão.',
                '5 faltas / 3 faltas: todos seguem jogando todas as mãos; ficar sem colher dá 1 falta. Quando alguém atinge 5 (ou 3) faltas, vence quem tiver menos.',
              ],
            },
          ],
        },
        {
          id: 'keys',
          title: 'Teclas e controle',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Passar carta', value: 'Teclas 1–5 passam aquela posição; Esquerda / Direita + Enter passa a focada'},
                {label: 'Pegar / Comprar', value: 'D, Seta Cima ou botão Y do controle'},
                {label: 'Pegar colher', value: 'Espaço ou botão X (o botão A pega quando liberado ou aciona o botão focado)'},
                {label: 'Desistir', value: 'Start abre desistir'},
              ],
            },
          ],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Formato', value: 'Eliminação (padrão), 5 faltas ou 3 faltas.'},
                {label: 'Ritmo', value: 'Clássico (padrão, até 3 cartas em espera) ou Turbo (2 em espera e bots mais rápidos).'},
                {label: 'Pegada errada', value: 'Congelar (padrão, trava de 1,5s) ou Congelar e falta (soma falta nos modos de 5 ou 3 faltas).'},
                {label: 'Limite de espera', value: '5s (padrão) ou 3s antes do passe automático.'},
              ],
            },
          ],
        },
        {
          id: 'solo',
          title: 'Jogar sozinho',
          blocks: [
            {
              kind: 'text',
              text: 'Roda no navegador contra 2 a 7 NotSoBots (3 por padrão) no Fácil, Normal ou Difícil com todos os formatos e regras da casa liberados. Não soma pontos de jogo.',
            },
          ],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos',
          blocks: [
            {
              kind: 'text',
              text: 'Mesas de 3 a 8 jogadores. As colocações finais rendem [pontos de jogo](guide:game-points) (de 12 para 1.º até 3 para último; menos de 8 jogadas não somam pontos).',
            },
          ],
        },
      ],
    },

    'cribbage': {
      title: 'Cribbage',
      summary: 'Mande duas cartas para o crib, marque pontos no tabuleiro contando até 31 e some mãos e crib para chegar a 121 primeiro.',
      quick: [
        'Dois jogadores recebem 6 cartas cada e enviam 2 viradas para baixo ao crib de quem deu antes de abrir a carta inicial.',
        'Alternem jogadas somando até 31 para marcar 15s, 31s, pares, sequências e pontos de Go no fechamento.',
        'Na contagem final, mãos e crib somam com a carta inicial por quinzes, pares, sequências, flush e nobs.',
        'Quem atingir 121 (ou 61) primeiro vence na hora, mesmo no meio do jogo ou da contagem.',
        'Jogue sozinho contra NotSoBot no Fácil, Normal ou Difícil, ou em salas de 2 jogadores por pontos de jogo.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Distribuição e valores',
          blocks: [
            {
              kind: 'text',
              text: '2 jogadores dividem um baralho de 52 cartas com Ás baixo até Rei alto. Cada um recebe 6 cartas e quem distribui alterna a cada mão.',
            },
          ],
        },
        {
          id: 'throw',
          title: 'Descarte e carta inicial',
          blocks: [
            {
              kind: 'steps',
              items: [
                'Cada jogador escolhe 2 cartas para enviar ao crib e fica com 4 na mão.',
                'O crib é uma mão extra de 4 cartas contada por quem deu as cartas ao fim da rodada.',
                'Corta-se uma carta inicial do baralho; se for Valete, quem distribuiu marca 2 pontos na hora.',
              ],
            },
          ],
        },
        {
          id: 'pegging',
          title: 'Contagem até 31 (Pegging)',
          blocks: [
            {
              kind: 'text',
              text: 'Quem não deu as cartas começa. Alternem descendo 1 carta sobre a soma acumulada (Ás = 1, 2–10 = valor facial, J/Q/K = 10) sem passar de 31:',
            },
            {
              kind: 'facts',
              items: [
                {label: '15 ou 31', value: '2 pontos ao cravar a soma exata em 15 ou 31.'},
                {label: 'Pares', value: '2 pontos por par, 6 por trinca e 12 por quadra jogados em seguida nessa série.'},
                {label: 'Sequências', value: '1 ponto por carta com 3 ou mais valores consecutivos nas últimas cartas da série (em qualquer ordem).'},
                {label: 'Go e última carta', value: 'Se nenhuma carta couber até 31, você passa (Go automático). Quem pôs a última carta antes do reinício marca 1 ponto (2 ao fazer 31) e a soma volta a 0 saindo o outro jogador. A última carta da mão dá 1 ponto, salvo se fechar 31.'},
              ],
            },
          ],
        },
        {
          id: 'show',
          title: 'Contagem final (Show)',
          blocks: [
            {
              kind: 'text',
              text: 'Todas as mãos são contadas automaticamente junto com a carta inicial em ordem fixa: primeiro a mão de quem não distribuiu, depois a de quem distribuiu e por fim o crib.',
            },
            {
              kind: 'facts',
              items: [
                {label: 'Quinzes', value: '2 pontos para cada combinação de cartas que some 15.'},
                {label: 'Pares', value: '2 pontos por par (6 por trinca, 12 por quadra).'},
                {label: 'Sequências', value: '1 ponto por carta na maior sequência de 3 ou mais, multiplicado por repetições.'},
                {label: 'Flush', value: '4 pontos se as 4 cartas da mão forem do mesmo naipe, ou 5 com a inicial (o crib só pontua flush de 5 cartas).'},
                {label: 'Nobs', value: '1 ponto por ter o Valete do mesmo naipe da carta inicial.'},
              ],
            },
            {
              kind: 'text',
              text: 'A tabela de pontos fica na tela por 15 segundos ou até os dois avançarem para a próxima mão.',
            },
          ],
        },
        {
          id: 'winning',
          title: 'Vitória e skunk',
          blocks: [
            {
              kind: 'text',
              text: 'Quem cruzar primeiro a linha final (121 por padrão, ou 61) vence na hora—mesmo no meio do pegging ou antes de contar a mão de quem deu ou o crib.',
            },
            {
              kind: 'text',
              text: 'Vencer deixando o rival abaixo de 91 até 121 pontos (ou abaixo de 31 até 61) é skunk; abaixo de 61 até 121 é skunk duplo. Os dois dão os mesmos pontos de jogo.',
            },
          ],
        },
        {
          id: 'keys',
          title: 'Teclas e controle',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Mover mão', value: 'Setas Esquerda / Direita'},
                {label: 'Selecionar descarte', value: 'Espaço ou botão A do controle marca suas 2 cartas para o crib'},
                {label: 'Jogar / Confirmar', value: 'Enter ou botão A desce uma carta ou aciona o botão principal'},
                {label: 'Desistir', value: 'Start abre desistir'},
              ],
            },
          ],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [
            {
              kind: 'facts',
              items: [
                {label: 'Jogar até', value: '121 pontos (padrão) ou 61 pontos.'},
                {label: 'Relógio da vez', value: '30s por padrão, ou 15s / 60s / Sem relógio em salas de servidor. Estourar o tempo faz a jogada de um bot Normal; dois seguidos perdem a partida (um Go obrigatório nunca conta como estouro de tempo).'},
              ],
            },
          ],
        },
        {
          id: 'solo',
          title: 'Jogar sozinho',
          blocks: [
            {
              kind: 'text',
              text: 'Roda no navegador contra NotSoBot no Fácil, Normal ou Difícil até 121 ou 61 pontos sem relógio. Fácil descarta uma dupla razoável e joga ao acaso dentro das regras; Normal escolhe o melhor descarte na média e dosa o jogo; Difícil simula o pegging contra mãos ocultas. Não soma pontos de jogo.',
            },
          ],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos',
          blocks: [
            {
              kind: 'text',
              text: 'Salas de 2 jogadores. Vitória soma 12 [pontos de jogo](guide:game-points) e derrota soma 3 (menos de 8 jogadas não somam pontos).',
            },
          ],
        },
      ],
    },

    'war': {
      title: 'Guerra',
      summary: 'Três cartas na mão, escolha uma em segredo e a mais alta leva as duas. Lembre o que o outro ganhou: isso volta.',
      quick: [
        'Cada jogador começa com 26 cartas viradas para baixo e segura uma mão de **3 cartas** tiradas do próprio monte.',
        'Os dois escolhem uma carta virada para baixo (alternando quem escolhe primeiro); quando ambas viram, o valor mais alto (2–A, sem contar naipes) leva as duas para baixo do monte.',
        'As cartas ganhas vão para baixo do monte do vencedor visíveis por um instante, então os dois sabem quais são quando voltarem à mão.',
        'Empate é **Guerra**: ambos compram até ter 3, põem até **3 cartas** viradas para baixo na mesa e escolhem de novo até alguém levar tudo.',
        'Ficou sem cartas para escolher, perdeu; ao atingir a **Duração da partida** (`60`, `100` ou `150` jogadas), vence quem tiver mais cartas.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [
            {kind: 'text', text: 'Guerra é um duelo de cartas para dois jogadores em salas na Atividade do Discord do NotSoBot e no notsogames.com.'},
            {kind: 'steps', items: [
              'Abra uma sala de Guerra com `/games play` (ou no notsogames.com), ou aperte **Jogar sozinho** para enfrentar o NotSoBot no navegador.',
              'Cada um recebe **26 cartas** de um baralho de 52 embaralhado como monte virado para baixo e compra **3 cartas** para a mão.',
              'Quem escolhe primeiro alterna a cada jogada; numa revanche, começa quem perdeu (ou o primeiro assento de novo após um empate).',
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Escolher e cartas conhecidas',
          blocks: [
            {kind: 'list', items: [
              '**Escolha secreta:** o primeiro jogador põe uma carta virada para baixo; ela fica escondida até o segundo escolher a dele, resolvendo como se fossem jogadas juntas.',
              '**Comparação:** os valores vão de **2** (menor) até **ás** (maior). Naipes nunca contam. A carta mais alta leva as duas para o fundo do monte e cada um compra até voltar a ter 3.',
              '**Cartas conhecidas:** as cartas levadas numa jogada aparecem brevemente antes de ir para baixo do monte do vencedor, ficando viradas para cima na fileira dele quando voltarem à mão.',
            ]},
          ],
        },
        {
          id: 'war',
          title: 'Guerra no empate',
          blocks: [
            {kind: 'text', text: 'Quando as duas cartas empatam em valor, começa uma **Guerra**:'},
            {kind: 'steps', items: [
              'As duas cartas empatadas ficam em jogo sobre a mesa.',
              'Cada jogador compra até ter 3 cartas na mão e depois põe até **3 cartas** viradas para baixo do próprio monte na mesa.',
              'Os dois escolhem outra carta da mão. Quem vencer leva tudo da mesa; outro empate empilha mais uma guerra por cima.',
            ]},
            {kind: 'tip', text: 'Se um jogador ficar sem cartas para escolher durante uma guerra, tudo que está na mesa vai para quem ainda tiver cartas.'},
          ],
        },
        {
          id: 'ending',
          title: 'Vencer e o relógio da vez',
          blocks: [
            {kind: 'list', items: [
              '**Sem cartas:** quem não tiver carta na mão para escolher perde (se ambos ficarem sem cartas juntos numa guerra, empata).',
              '**Duração da partida:** após **60**, **100** (padrão) ou **150** jogadas, vence quem tiver mais cartas no total (mão + monte + mesa); quantidades iguais empatam.',
              '**Relógio da vez:** se o seu tempo acabar, sua **carta mais baixa** é jogada automaticamente. Estourar o tempo duas vezes seguidas, sair por mais de 15 segundos ou apertar **Desistir** perde a partida.',
            ]},
          ],
        },
        {
          id: 'controls',
          title: 'Controles',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Toque / mouse', value: 'Toque numa carta da sua mão para levantá-la e toque de novo ou aperte **Jogar**.'},
              {label: 'Teclado', value: '**Esquerda** / **Direita** percorrem sua mão; **Enter** ou **Espaço** levanta uma carta e joga a levantada.'},
              {label: 'Controle', value: 'Direcional ou analógico percorre sua mão e a barra de ações; **A** levanta ou joga; **B** cancela; **Start** abre **Desistir**.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jogar sozinho',
          blocks: [
            {kind: 'text', text: '**Jogar sozinho** roda no navegador contra o NotSoBot, sem relógio e sem pontos de jogo:'},
            {kind: 'list', items: [
              '**Fácil:** escolhe qualquer carta ao acaso.',
              '**Normal** (padrão): joga a carta mais baixa que vence a maior carta que sabe que você tem (tratando as ocultas como um 9), ou a mais baixa se nenhuma vencer; numa guerra joga a carta mais alta.',
              '**Difícil:** lembra cada carta que viu e varia as jogadas para você não prever.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes da sala',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Relógio da vez', value: 'Sem relógio, **10 s** (padrão) ou 20 s. Salas globais sempre usam relógio (30 s se estiver em Sem relógio).'},
              {label: 'Duração da partida', value: '60, **100** (padrão) ou 150 jogadas (em **Regras da casa**).'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos de jogo',
          blocks: [
            {kind: 'list', items: [
              'Guerra acomoda **2 jogadores** (ou 1 pessoa e um NotSoBot no **Fácil** ou **Normal**); outros visitantes assistem ao vivo sem ver mãos ocultas.',
              'Vencer soma **12** aos seus [pontos de jogo](guide:game-points), empatar **6** e perder **3**. Partidas com menos de 8 jogadas, com convidados ou solo contra o NotSoBot não somam.',
            ]},
          ],
        },
      ],
    },

    'old-maid': {
      title: 'Mico',
      summary: 'Tire do leque seguinte, forme pares, destaque uma carta para blefar e não fique com a dama sem par.',
      quick: [
        'Uma dama (`Q♣`) fica fora do baralho de 52. Todas as 51 cartas são distribuídas e os pares do mesmo valor descem sozinhos.',
        'Na sua vez, tire uma carta virada para baixo do leque do próximo jogador — se formar par com uma sua, ambas descem; senão, ela entra num lugar oculto do seu leque.',
        'Na sua vez ou fora dela, **Destaque** uma carta (todos veem a posição, nunca a face), troque cartas ou aperte **Embaralhar seu leque** para blefar.',
        'Fique sem cartas para ficar **a salvo**; quem sobrar por último com a **dama sem par** perde.',
        'Acomoda **2 a 6 jogadores** em salas ou **Jogar sozinho** contra 1–5 NotSoBots (**Fácil**, **Normal** ou **Difícil**).',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [
            {kind: 'text', text: 'Mico acomoda **2 a 6 jogadores** (pessoas ou NotSoBots) com um baralho de 51 cartas — 52 menos a dama de paus (`Q♣`), deixando três damas para que uma nunca tenha par.'},
            {kind: 'steps', items: [
              'Abra uma sala de Mico com `/games play` (ou no notsogames.com), ou escolha **Jogar sozinho** contra 1–5 NotSoBots.',
              'Todas as 51 cartas são distribuídas pela mesa e os pares iniciais do mesmo valor (naipes não importam) descem abertos sozinhos.',
              'Quem receber apenas pares começa **a salvo**, e a vez passa ao próximo assento com cartas.',
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Tirar e formar pares',
          blocks: [
            {kind: 'list', items: [
              'Na sua vez, o próximo assento com cartas fica contornado na sua cor e o leque dele virado para baixo aparece no centro.',
              'Escolha uma carta do leque dele e aperte **Tirar**. Se o valor combinar com uma carta sua, as duas descem abertas como par.',
              'Se não formar par, ela entra no seu leque numa posição aleatória que mais ninguém vê.',
            ]},
          ],
        },
        {
          id: 'bluffing',
          title: 'Destacar e organizar seu leque',
          blocks: [
            {kind: 'text', text: 'Seu leque é de onde o jogador anterior tira, então a ordem e a carta destacada são o seu blefe. Enquanto tiver cartas (até **6 vezes** entre jogadas, na sua vez ou fora dela):'},
            {kind: 'list', items: [
              '**Destacar / Baixar:** levante uma carta da sua mão e aperte **Destacar** para puxá-la à frente para todos verem (só a posição, nunca a face). Aperte **Baixar** para recolhê-la.',
              '**Trocar:** toque numa carta sua e depois em outra para trocar as posições.',
              '**Embaralhar:** aperte **Embaralhar seu leque** para misturar a ordem do seu leque.',
            ]},
          ],
        },
        {
          id: 'ending',
          title: 'Ficar a salvo e fim de jogo',
          blocks: [
            {kind: 'list', items: [
              '**A salvo:** assim que chega a 0 cartas, o jogador fica a salvo e ganha sua colocação por ordem de saída (1.º, 2.º, etc.).',
              '**Fim:** a partida termina quando resta apenas um jogador com a **dama sem par** (último lugar), quando só NotSoBots têm cartas numa sala ou após **300 jogadas** (quem restar é ordenado por menos cartas).',
              '**Relógio da vez:** se o tempo acabar, uma carta é tirada por você automaticamente. Dois estouros seguidos tiram você da partida (em mesas de 3+ lugares, um NotSoBot **Fácil** continua jogando seu leque).',
            ]},
          ],
        },
        {
          id: 'controls',
          title: 'Controles',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Toque / mouse', value: 'Toque numa carta do leque seguinte e toque de novo ou aperte **Tirar**. Toque em duas cartas do seu leque para trocar, ou levante uma e aperte **Destacar** / **Baixar** ou **Embaralhar seu leque**.'},
              {label: 'Teclado', value: '**Esquerda** / **Direita** percorrem o leque de onde você tira (ou o seu quando focado); **Cima** foca o leque rival, **Baixo** o seu; **Enter** / **Espaço** escolhe/tira ou levanta/troca; **L** destaca/baixa; **S** embaralha.'},
              {label: 'Controle', value: 'Direcional ou analógico navega entre fileiras e cartas; **A** escolhe, tira, levanta ou troca; **B** cancela; **Start** abre **Desistir**.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jogar sozinho',
          blocks: [
            {kind: 'text', text: '**Jogar sozinho** coloca você contra **1–5 NotSoBots** (**3** por padrão), sem relógio e sem pontos de jogo:'},
            {kind: 'list', items: [
              '**Fácil:** tira ao acaso, pega a carta que você destaca metade das vezes e nunca destaca.',
              '**Normal** (padrão): ignora a carta que você destaca e destaca cartas dele (muitas vezes a dama, às vezes blefando).',
              '**Difícil:** costuma evitar a carta destacada (a menos que já tenha uma dama) e sempre destaca uma carta quando segura 2 ou mais.',
            ]},
            {kind: 'tip', text: 'Quando você ficar a salvo (ou desistir) em Jogar sozinho, aperte **Pular para o fim** para os NotSoBots terminarem na hora.'},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes da sala',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Relógio da vez', value: 'Sem relógio, **20 s** (padrão) ou 30 s. Salas globais sempre usam relógio (30 s se estiver em Sem relógio).'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos de jogo',
          blocks: [
            {kind: 'list', items: [
              'As salas acomodam **2 a 6 jogadores** (preenchíveis com NotSoBots no **Fácil** ou **Normal**); visitantes assistem ao vivo sem ver mãos ocultas.',
              'Os [pontos de jogo](guide:game-points) seguem a colocação final (até **12** para o 1.º a salvo e **3** para o último). NotSoBots nunca ganham pontos para pessoas; Jogar sozinho e partidas com menos de 8 jogadas não somam.',
            ]},
          ],
        },
      ],
    },

    'pai-gow': {
      title: 'Pai Gow',
      summary: 'Divida dominós chineses (Peças) ou sete cartas com curinga (Cartas) em uma mão baixa e uma alta para vencer a banca.',
      quick: [
        'Todos começam com **1.000 fichas de mesa** (aposta de **10 a 500** em passos de 10). As fichas valem somente para essa partida — nunca tocam pontos ou créditos.',
        'Escolha **Peças** (4 dominós chineses divididos em 2 Baixa / 2 Alta) ou **Cartas** (7 cartas com um curinga divididas em 2 Baixa / 5 Alta; a Alta deve empatar ou vencer a Baixa).',
        'Compare **Baixa contra Baixa** e **Alta contra Alta** com a Banca: vença as duas para ganhar **1:1**, uma cada para **empate**, perca as duas para perder.',
        'Empates exatos (**cópias**) vão para a Banca; em **Peças**, **0 pontos contra 0 pontos** também fica com a Banca.',
        'Jogue **Corrida de fichas** (10, 15 ou 20 mãos contra a casa, 1–6 assentos) ou **Banca rotativa** (2–6 assentos), ou **Jogar sozinho** com 0–3 NotSoBots.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começando uma mesa',
          blocks: [
            {kind: 'text', text: 'Pai Gow acomoda **1 a 6 jogadores** em Corrida de fichas, ou **2 a 6** em Banca rotativa. Todos começam com **1.000 fichas de mesa** e apostam **10–500** por mão (em passos de 10). As fichas da mesa nunca saem da partida nem tocam pontos.'},
            {kind: 'steps', items: [
              'Abra uma sala de Pai Gow com `/games play` (ou no notsogames.com), ou escolha **Jogar sozinho** contra a casa com 0–3 NotSoBots.',
              'Faça sua aposta na janela de apostas, receba **4 peças** (Peças) ou **7 cartas** (Cartas) e divida em **Baixa** e **Alta**.',
              'Aperte **Pronto** (ou **Jeito da casa** com a Ajuda para dividir ligada). Vença ambas contra a banca para ganhar **1:1** sem comissão; uma e uma empata.',
            ]},
          ],
        },
        {
          id: 'tiles',
          title: 'Variante de Peças (32 dominós)',
          blocks: [
            {kind: 'text', text: 'Cada jogador recebe **4 dominós chineses** e divide em duas mãos de 2 peças. A dupla mais forte é sempre a **Alta** (se deixar a mais forte na Baixa, **Pronto** troca automaticamente).'},
            {kind: 'facts', items: [
              {label: '1. Pares (mais fortes)', value: '**Gee Joon** (`1-2` + `2-4`, maior par), depois **Céu** (`6-6`), **Terra** (`1-1`), **Homem** (`4-4`), **Ganso** (`1-3`), **Flor** (`5-5`), **Longo** (`3-3`), **Tábua** (`2-2`), **Machado** (`5-6`), **Biombo** (`4-6`), **Perna longa** (`1-6`), **Cabeça grande** (`1-5`), depois **noves mistos** (`3-6`/`4-5`), **oitos** (`2-6`/`3-5`), **setes** (`2-5`/`3-4`), **cincos** (`1-4`/`2-3`).'},
              {label: '2. Wong e Gong', value: '**Wong** (`6-6` ou `1-1` com um 9 misto `3-6`/`4-5`) vence **Gong** (`6-6` ou `1-1` com um 8 `2-6`/`3-5`/`4-4`).'},
              {label: '3. Pontos (0–9)', value: 'Some os pontos das duas peças e fique só com o **último dígito** (`9` melhor, `0` pior). Peças **Gee Joon** (`1-2` e `2-4`) valem **3 ou 6**, o que der o maior total. Empates de pontos são quebrados pela peça individual de maior posição.'},
              {label: 'Cópias e 0–0', value: 'Empates exatos (cópias) vão para a **Banca**. Qualquer **0 contra 0** também fica com a Banca.'},
            ]},
            {kind: 'tip', text: 'Toque no botão **`#` Posição das peças** no canto inferior direito para mostrar no canto de cada peça com par o número da posição (`1` Céu a `11` Cabeça grande).'},
          ],
        },
        {
          id: 'cards',
          title: 'Variante de Cartas (52 + Curinga)',
          blocks: [
            {kind: 'text', text: 'Jogada com um baralho de 53 cartas (**52 cartas mais 1 curinga**). Cada jogador recebe **7 cartas** e levanta **2 cartas** para a mão **Baixa**, deixando **5 cartas** na **Alta**. Sua mão de 5 deve empatar ou superar sua mão de 2.'},
            {kind: 'list', items: [
              '**Mão Alta de 5 cartas:** segue a [ordem das mãos do pôquer](guide:poker#hands), com **Cinco ases** (quatro ases + curinga) acima de Royal Flush. `A-2-3-4-5` é a menor sequência.',
              '**Mão Baixa de 2 cartas:** Par (Ases maiores) ou Carta alta.',
              '**O curinga:** completa **sequência**, **flush**, **straight flush** ou **royal flush**, e nos demais casos vale como um **ás** (inclusive na mão Baixa de 2 cartas).',
              '**Cópias:** empates exatos em qualquer das duas mãos ficam com a **Banca**.',
            ]},
          ],
        },
        {
          id: 'formats',
          title: 'Corrida de fichas e Banca rotativa',
          blocks: [
            {kind: 'list', items: [
              '**Corrida de fichas** (padrão, 1–6 assentos): todos jogam contra a **Casa**, que sempre divide do **Jeito da casa**. Quem tiver mais fichas após **10**, **15** ou **20** mãos vence.',
              '**Banca rotativa** (2–6 assentos): a banca passa um assento no sentido horário a cada mão. Quem está com a banca não aposta, divide a própria mão e paga ou cobra da mesa (apostas limitam-se ao que a banca cobre e pagamentos dividem proporcionalmente se faltar).',
            ]},
          ],
        },
        {
          id: 'helper',
          title: 'Ajuda para dividir e Jeito da casa',
          blocks: [
            {kind: 'text', text: 'Com **Ajuda para dividir** ligada (padrão), cada bandeja mostra o nome da mão atual e o botão **Jeito da casa** organiza sua mão exatamente como a casa dividiria. O anfitrião pode desligá-la para que todos leiam e dividam por conta própria.'},
          ],
        },
        {
          id: 'controls',
          title: 'Controles',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Apostas', value: 'Toque nas fichas (`+10`, `+50`, `+100`, `+500`), **Limpar** (`C`), **2×** (`R`) e **Apostar** (`Enter`).'},
              {label: 'Dividir (toque / mouse)', value: 'Em **Peças**, toque numa peça de uma bandeja e depois numa da outra para trocá-las. Em **Cartas**, toque em duas cartas para levantá-las para Baixa. Aperte **Pronto** ou **Jeito da casa**.'},
              {label: 'Teclado', value: '**Esquerda** / **Direita** percorrem as peças; **Enter** / **Espaço** escolhe ou levanta; **H** aplica **Jeito da casa**; **S** aperta **Pronto**; **Enter** na abertura avança no solo para a próxima mão.'},
              {label: 'Controle', value: 'Direcional ou analógico navega entre peças e fileiras; **A** escolhe/confirma; **Y** aplica **Jeito da casa**; **X** aperta **Pronto**.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jugar sozinho',
          blocks: [
            {kind: 'text', text: '**Jogar sozinho** roda **Corrida de fichas** contra a casa no navegador com **0 a 3 assentos de NotSoBot** (**2** padrão), sem relógio e sem pontos de jogo:'},
            {kind: 'list', items: [
              '**Fácil:** aposta baixo (20) e às vezes escolhe a segunda melhor divisão.',
              '**Normal** (padrão): aposta 50 e divide do jeito da casa.',
              '**Difícil:** testa divisões contra mãos da casa e ajusta apostas para alcançar o líder.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes da sala',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Jogar com', value: '**Peças** (padrão) ou **Cartas**.'},
              {label: 'Formato', value: '**Corrida de fichas** (padrão) ou **Banca rotativa**.'},
              {label: 'Mãos', value: '**10** (padrão), 15 ou 20 mãos.'},
              {label: 'Ajuda para dividir', value: '**Ligada** (padrão) ou Desligada (em **Regras da casa**).'},
              {label: 'Relógio', value: '**Normal** (padrão: 15 s apostar, 40 s peças, 60 s cartas) ou **Tranquilo** (o dobro). Sem tempo aposta o mínimo ou divide do jeito da casa.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos de jogo',
          blocks: [
            {kind: 'list', items: [
              'As salas acomodam **1 a 6 jogadores** em Corrida de fichas ou **2 a 6** em Banca rotativa; visitantes assistem ao vivo sem ver mãos ocultas.',
              'Os [pontos de jogo](guide:game-points) seguem a colocação final em mesas com **2 ou mais humanos** (até **12** no 1.º, **3** no último). Partidas com menos de **3 mãos**, menos de 8 jogadas pontuáveis, mesas com 1 humano e Jogar sozinho não somam.',
            ]},
          ],
        },
      ],
    },

    'teen-patti': {
      title: 'Teen Patti',
      summary: 'Três cartas cada. Jogue às cegas ou olhe, ponha fichas, peça duelo privado ou para ver e leve o pote.',
      quick: [
        'Todos começam com **1.000 fichas de mesa**, põem a **entrada de 10** e recebem **3 cartas viradas para baixo**. As fichas valem somente nesta partida — nunca tocam pontos ou créditos.',
        'Jogue **Às cegas** (`1×–2×` a aposta atual) ou toque em **Olhar** para jogar vendo (**Chaal**, `2×–4×`). Olhar é grátis e mantém sua vez, mas dobra o valor a pôr.',
        'Na sua vez, ponha fichas, **Desistir**, peça para **Ver** (2 jogadores ativos) ou peça um **Duelo privado** ao jogador anterior que olhou (3+ ativos, ambos olharam).',
        'A melhor mão vence (**Trinca** > **Sequência de naipe** > **Sequência** > **Cor** > **Par** > **Carta alta**), ou a menor vence em **Muflis**.',
        'Jogue **Mãos** (`10`, `20` ou `30`) ou **Eliminação** (entrada dobra a cada 2 voltas até 160) em salas de 2–6 assentos ou **Jogar sozinho** contra 1–5 NotSoBots.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começando uma mesa',
          blocks: [
            {kind: 'text', text: 'Teen Patti acomoda **2 a 6 jogadores** (pessoas ou NotSoBots). Todos começam com **1.000 fichas de mesa**; as fichas pertencem somente à partida atual e nunca acumulam nem tocam pontos ou créditos.'},
            {kind: 'steps', items: [
              'Abra uma sala de Teen Patti com `/games play` (ou no notsogames.com), ou escolha **Jogar sozinho** contra 1–5 NotSoBots.',
              'A cada mão, todos com fichas pagam a **entrada** (`10` no início) e recebem **3 cartas viradas para baixo**.',
              'O botão de Carteador gira no sentido horário a cada mão; começa a jogar quem está à esquerda dele, com a aposta mínima igual à entrada.',
            ]},
          ],
        },
        {
          id: 'playing',
          title: 'Às cegas, Chaal e potes paralelos',
          blocks: [
            {kind: 'list', items: [
              '**Olhar:** toque nas suas cartas ou aperte **Olhar** na sua vez (grátis, definitivo, mantém sua vez). Com **Ajuda de mão** ligada, mostra o nome da mão e quantos % das 22.100 mãos ela vence.',
              '**Às cegas:** ponha de **1× a 2×** a aposta atual (em passos da entrada). A aposta atual passa a ser o que você pôs.',
              '**Chaal (já olhou):** ponha de **2× a 4×** a aposta atual (em passos de 2× a entrada). A aposta atual passa a ser metade do que você pôs.',
              '**Desistir:** sai da mão atual.',
              '**Tudo e potes paralelos:** se não cobrir o mínimo, você vai com **Tudo** que tem. Os potes paralelos dividem sozinhos para que apostas menores às cegas nunca tirem você dos potes em disputa.',
            ]},
          ],
        },
        {
          id: 'hands',
          title: 'Ordem das mãos de três cartas',
          blocks: [
            {kind: 'text', text: 'Da mais forte para a mais fraca (naipes nunca desempatam):'},
            {kind: 'facts', items: [
              {label: 'Trinca', value: 'Três cartas do mesmo valor (`A-A-A` a maior).'},
              {label: 'Sequência de naipe', value: 'Três cartas seguidas do mesmo naipe. **`A-K-Q` é a mais alta, depois `A-2-3`**, e de `K-Q-J` até `4-3-2`.'},
              {label: 'Sequência', value: 'Três cartas seguidas de naipes misturados (`A-K-Q` > `A-2-3` > `K-Q-J` … > `4-3-2`).'},
              {label: 'Cor', value: 'Três cartas quaisquer do mesmo naipe, comparadas da maior para baixo.'},
              {label: 'Par', value: 'Duas cartas do mesmo valor mais um kicker.'},
              {label: 'Carta alta', value: 'A maior carta de cima para baixo quando não há outra combinação.'},
            ]},
            {kind: 'tip', text: 'Com **Muflis** ligado, a ordem inverte totalmente: a mão **mais baixa** vence!'},
          ],
        },
        {
          id: 'show',
          title: 'Ver, Duelo privado e Limite do pote',
          blocks: [
            {kind: 'list', items: [
              '**Ver:** quando restam apenas **2 jogadores ativos** (e nenhum está com Tudo), qualquer um pode pagar **1×** a aposta (às cegas) ou **2×** (se olhou) para abrir as duas mãos. A melhor leva o pote — em **empate exato**, perde quem pediu para Ver.',
              '**Duelo privado:** com **3 ou mais** ativos, quem já olhou pode pôr o **Chaal** mínimo (`2×` a aposta) e pedir uma comparação privada ao jogador anterior que também olhou. Ele pode **Aceitar** ou **Recusar**: se aceitar, só os dois veem as cartas e a pior mão **desiste** (empate perde para quem pediu).',
              '**Limite do pote:** quando o pote atinge **32×**, **64×** (padrão) ou **128×** a entrada, todos que seguem na mão abrem as cartas automaticamente (empates exatos dividem o pote).',
            ]},
          ],
        },
        {
          id: 'variants',
          title: 'Formatos e Muflis',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Mãos (padrão)', value: 'Jogue **10**, **20** (padrão) ou **30** mãos com entrada fixa de 10; quem tiver mais fichas no fim vence.'},
              {label: 'Eliminação', value: 'Até um jogador ficar com todas as fichas. A entrada dobra a cada **2 voltas** da mesa até `160`.'},
              {label: 'Muflis', value: 'Regra da casa (**Desligada** por padrão). Ligada, a mão mais baixa de três cartas vence.'},
            ]},
          ],
        },
        {
          id: 'controls',
          title: 'Controles',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Toque / mouse', value: 'Toque nas suas cartas ou **Olhar**; ajuste fichas com `-`/`+` e aperte **Às cegas**, **Chaal** ou **Tudo**; aperte **Desistir**, **Ver** ou **Duelo privado** (ou **Aceitar** / **Recusar**).'},
              {label: 'Teclado', value: '**Esquerda** / **Direita** percorrem **Desistir**, valor e **Às cegas / Chaal**; **Cima** / **Baixo** mudam o valor; **Enter** / **Espaço** põe fichas (ou aceita duelo); **L** ou **Y** **Olhar**; **S** ou **X** **Ver / Duelo privado** (ou **Aceitar**); **Esc** ou **B** **Desistir** (aperte duas vezes para confirmar) ou **Recusar**.'},
              {label: 'Controle', value: 'Direcional ou analógico entre controles; **A** confirma; **Y** **Olhar**; **X** **Ver / Duelo privado / Aceitar**; **B** **Desistir / Recusar**.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jogar sozinho',
          blocks: [
            {kind: 'text', text: '**Jogar sozinho** senta você contra **1–5 NotSoBots** (**3** padrão), sem relógio e sem pontos de jogo:'},
            {kind: 'list', items: [
              '**Fácil:** olha cedo, desiste fácil e quase nunca pede para ver.',
              '**Normal** (padrão): mistura trechos curtos às cegas, aposta pela força da mão e blefa às vezes.',
              '**Difícil:** avalia a mão contra a mesa e mistura blefes para ficar difícil de ler.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes da sala',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Formato e Mãos', value: '**Mãos** (padrão: 10, **20** ou 30) ou **Eliminação**.'},
              {label: 'Limite do pote', value: '32×, **64×** (padrão) ou 128× a entrada (em **Regras da casa**).'},
              {label: 'Muflis e Ajuda de mão', value: 'Muflis **Desligado** (padrão) ou Ligado; Ajuda de mão **Ligada** (padrão) ou Desligada.'},
              {label: 'Relógio da vez', value: '15 s, **20 s** (padrão) ou 30 s. Se acabar, você desiste (ou recusa o duelo); dois seguidos passam seu assento para um NotSoBot Fácil.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos de jogo',
          blocks: [
            {kind: 'list', items: [
              'As salas acomodam **2 a 6 jogadores** (preenchíveis com NotSoBots no **Fácil** ou **Normal**); visitantes assistem ao vivo sem ver cartas ocultas.',
              'Os [pontos de jogo](guide:game-points) seguem a colocação final (até **12** no 1.º e **3** no último). Partidas com menos de **3 mãos**, menos de 8 jogadas pontuáveis, mesas com 1 humano e Jogar sozinho não somam.',
            ]},
          ],
        },
      ],
    },

    'baccarat': {
      title: 'Bacará',
      summary: 'Aposte em Jogador, Banca ou Empate e veja duas mãos correrem até o nove. Com a maior aposta em Jogador, a decisão com 5 é sua.',
      quick: [
        'Todos começam com **1.000 fichas de mesa** (aposta de **20 a 500** em passos de 20). As fichas valem somente nesta partida — nunca tocam pontos ou créditos.',
        'Escolha um lado por mão: **Jogador** (**1:1**), **Banca** (**19:20**) ou **Empate** (**8:1**, devolvendo apostas em Jogador e Banca).',
        'Ases valem **1**, 2–9 o próprio número e 10/J/Q/K **0**, contando só o último dígito. Vence quem chegar mais perto de **9**; **8 ou 9** nas duas primeiras cartas é **natural** e ambas param.',
        'Jogador pede com **0–4** e para com **6–7**. Com **5**, o assento com a maior aposta em **Jogador** escolhe **Pedir** ou **Parar** com as quatro cartas à vista; Banca segue sua tabela fixa.',
        'Jogue **Corrida de fichas** (10, 15 ou 20 mãos contra a casa, 1–6 assentos) ou **Banca rotativa** (2–6 assentos), ou **Jogar sozinho** com 0–3 NotSoBots.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começando uma mesa',
          blocks: [
            {kind: 'text', text: 'Bacará acomoda **1 a 6 jogadores** em Corrida de fichas, ou **2 a 6** em Banca rotativa. Todos começam com **1.000 fichas de mesa** e apostam **20–500** por mão em passos de 20. As fichas da mesa nunca saem da partida nem tocam pontos.'},
            {kind: 'steps', items: [
              'Abra uma sala de Bacará com `/games play` (ou no notsogames.com), ou escolha **Jogar sozinho** contra a casa com 0–3 NotSoBots.',
              'Escolha **Jogador**, **Empate** ou **Banca**, monte sua aposta e aperte **Apostar**.',
              'São distribuídas duas cartas para Jogador e duas para Banca de um **sabot de 6 baralhos** recém-embaralhado.',
            ]},
          ],
        },
        {
          id: 'bets',
          title: 'Lados e pagamentos',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Jogador', value: 'Paga **1:1** (par). Volta em caso de Empate.'},
              {label: 'Banca', value: 'Paga **19:20** (1:1 menos 5% de comissão, arredondado para baixo em fichas inteiras). Volta em caso de Empate.'},
              {label: 'Empate', value: 'Paga **8:1** quando Jogador e Banca terminam com o mesmo total.'},
            ]},
          ],
        },
        {
          id: 'dealing',
          title: 'Totais e a decisão com 5',
          blocks: [
            {kind: 'text', text: 'Ases valem **1**, 2–9 o próprio valor e dez e figuras **0**. Só o último dígito da soma conta (`14` vira `4`).'},
            {kind: 'list', items: [
              '**Natural (8 ou 9):** se alguma mão somar **8 ou 9** nas duas cartas iniciais, ambas param imediatamente.',
              '**Mão do Jogador:** pede uma terceira carta com **0–4** e para com **6–7**. Com **5**, o assento com a **maior aposta em Jogador** (menor assento desempata) escolhe **Pedir** ou **Parar** com as quatro cartas abertas (`8 s` normal / `16 s` tranquilo). Se ninguém apostou em Jogador ou o tempo acabar, pede automaticamente.',
              '**Mão da Banca:** se Jogador parou, Banca pede com **0–5** e para com **6–7**. Se Jogador pediu uma terceira carta (`P3`), Banca pede sempre com **0–2**, com **3** salvo se `P3` for `8`, com **4** se `P3` for `2–7`, com **5** se `P3` for `4–7`, com **6** se `P3` for `6–7`, e para com **7**.',
            ]},
          ],
        },
        {
          id: 'formats',
          title: 'Corrida de fichas e Banca rotativa',
          blocks: [
            {kind: 'list', items: [
              '**Corrida de fichas** (padrão, 1–6 assentos): todos apostam contra a **Casa** em **10**, **15** ou **20** mãos; quem tiver mais fichas vence.',
              '**Banca rotativa** (2–6 assentos): a banca passa um assento no sentido horário a cada mão. O banqueiro não aposta e paga ou recebe pela própria pilha (apostas limitam-se ao que a banca cobre e pagamentos dividem proporcionalmente se faltar).',
            ]},
          ],
        },
        {
          id: 'controls',
          title: 'Controles',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Toque / mouse', value: 'Escolha **Jogador**, **Empate** ou **Banca**, toque nas fichas (`+20`, `+40`, `+100`, `+500`), **Limpar**, **2×** e **Apostar**. Na decisão com 5, toque em **Pedir** ou **Parar**.'},
              {label: 'Teclado', value: '**Esquerda** / **Direita** escolhem o lado; **Cima** / **Baixo** ajustam a aposta; **C** limpa; **R** dobra (`2×`); **Enter** aposta (e avança para **Próxima mão** no solo). Com 5: **D** pede, **S** para.'},
              {label: 'Controle', value: 'Direcional ou analógico escolhe lados e botões; **A** aperta o botão focado; **X** limpa (apostando) ou **Pedir** (com 5); **Y** dobra (apostando) ou **Parar** (com 5); **Start** abre **Desistir**.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jogar sozinho',
          blocks: [
            {kind: 'text', text: '**Jogar sozinho** roda **Corrida de fichas** contra a casa no navegador com **0 a 3 assentos de NotSoBot** (**2** padrão), sem relógio e sem pontos de jogo:'},
            {kind: 'list', items: [
              '**Fácil:** aposta pouco (20) em qualquer lado, inclusive Empate, e decide no 5 na sorte.',
              '**Normal** (padrão): aposta fixo em Banca (40) e sempre pede com 5.',
              '**Difícil:** aposta em Jogador para ficar com a decisão do 5, decide pelas cartas visíveis e ajusta as últimas apostas para vencer.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes da sala',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Formato', value: '**Corrida de fichas** (padrão) ou **Banca rotativa**.'},
              {label: 'Mãos', value: '**10** (padrão), 15 ou 20 mãos.'},
              {label: 'Relógio', value: '**Normal** (padrão: 15 s para apostar, 8 s no 5) ou **Tranquilo** (o dobro), em **Regras da casa**. Sem tempo aposta o mínimo no último lado, ou pede no 5.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos de jogo',
          blocks: [
            {kind: 'list', items: [
              'As salas acomodam **1 a 6 jogadores** em Corrida de fichas ou **2 a 6** em Banca rotativa; visitantes assistem ao vivo.',
              'Os [pontos de jogo](guide:game-points) seguem a colocação final em mesas com **2 ou mais humanos** (até **12** no 1.º, **3** no último). Partidas com menos de **3 mãos**, menos de 8 jogadas pontuáveis, mesas com 1 humano e Jogar sozinho não somam.',
            ]},
          ],
        },
      ],
    },

    'andar-bahar': {
      title: 'Andar Bahar',
      summary: 'Uma carta vira como coringa. Aposte em Andar ou Bahar e as cartas caem alternando até igualar o valor dela.',
      quick: [
        'Todos começam com **1.000 fichas de mesa** (aposta de **10 a 500** em passos de 10). As fichas valem somente nesta partida — nunca tocam pontos ou créditos.',
        'Uma carta de um baralho de 52 embaralhado vira para cima no meio como o **coringa** (só o valor dela importa).',
        'Aposte em **Andar** ou **Bahar**: um coringa preto (`♠`/`♣`) manda a primeira carta para **Andar**; um vermelho (`♥`/`♦`), para **Bahar**.',
        'As cartas saem uma a uma alternando os lados até aparecer uma do mesmo valor do coringa — esse lado vence (**9:10** no lado da primeira carta, **1:1** no outro).',
        'Jogue **Corrida de fichas** (10, 15 ou 20 mãos contra a casa, 1–6 assentos) ou **Banca rotativa** (2–6 assentos), ou **Jogar sozinho** com 0–3 NotSoBots.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começando uma mesa',
          blocks: [
            {kind: 'text', text: 'Andar Bahar acomoda **1 a 6 jogadores** em Corrida de fichas, ou **2 a 6** em Banca rotativa. Todos começam com **1.000 fichas de mesa** e apostam **10–500** por mão em passos de 10. As fichas da mesa nunca saem da partida nem tocam pontos.'},
            {kind: 'steps', items: [
              'Abra uma sala de Andar Bahar com `/games play` (ou no notsogames.com), ou escolha **Jogar sozinho** contra a casa com 0–3 NotSoBots.',
              'Veja o **coringa** aberto no centro (e qual lado tem o selo **Primeira carta**), escolha **Andar** ou **Bahar** e aperte **Apostar**.',
              'As cartas saem alternando entre Andar e Bahar até cair uma do mesmo valor do coringa.',
            ]},
          ],
        },
        {
          id: 'bets',
          title: 'Primeira carta e pagamentos',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Coringa preto (♠ / ♣)', value: 'A primeira carta vai para **Andar**.'},
              {label: 'Coringa vermelho (♥ / ♦)', value: 'A primeira carta vai para **Bahar**.'},
              {label: 'Lado da primeira carta', value: 'Vence um pouco mais vezes (~51,5%), então paga **9:10** (arredondado para baixo em fichas inteiras).'},
              {label: 'O outro lado', value: 'Paga **1:1** (par).'},
            ]},
          ],
        },
        {
          id: 'dealing',
          title: 'A distribuição',
          blocks: [
            {kind: 'text', text: 'De um **baralho de 52 cartas** recém-embaralhado, a carta do topo fica no centro como coringa. Depois das apostas, as cartas saem uma por vez começando pelo lado da **Primeira carta** e alternando esquerda e direita até sair uma do **mesmo valor** do coringa. Naipes não importam; o lado onde ela cair vence na hora.'},
          ],
        },
        {
          id: 'formats',
          title: 'Corrida de fichas e Banca rotativa',
          blocks: [
            {kind: 'list', items: [
              '**Corrida de fichas** (padrão, 1–6 assentos): todos apostam contra a **Casa** em **10**, **15** ou **20** mãos; quem tiver mais fichas vence.',
              '**Banca rotativa** (2–6 assentos): a banca passa um assento no sentido horário a cada mão. O banqueiro não aposta e paga ou recebe pela própria pilha (apostas limitam-se ao que a banca cobre e pagamentos dividem proporcionalmente se faltar).',
            ]},
          ],
        },
        {
          id: 'controls',
          title: 'Controles',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Toque / mouse', value: 'Escolha **Andar** ou **Bahar**, toque nas fichas (`+10`, `+50`, `+100`, `+500`), **Limpar**, **2×** e **Apostar**.'},
              {label: 'Teclado', value: '**Esquerda** / **Direita** escolhem **Andar** ou **Bahar**; **Cima** / **Baixo** ajustam a aposta; **C** limpa; **R** dobra (`2×`); **Enter** aposta (e avança para **Próxima mão** no solo).'},
              {label: 'Controle', value: 'Direcional ou analógico escolhe lados e botões; **A** aperta o botão focado; **X** limpa; **Y** dobra; **Start** abre **Desistir**.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jogar sozinho',
          blocks: [
            {kind: 'text', text: '**Jogar sozinho** roda **Corrida de fichas** contra a casa no navegador com **0 a 3 assentos de NotSoBot** (**2** padrão), sem relógio e sem pontos de jogo:'},
            {kind: 'list', items: [
              '**Fácil:** aposta baixo (20) em qualquer lado.',
              '**Normal** (padrão): aposta fixo (30) no lado que recebe a primeira carta.',
              '**Difícil:** aposta no lado da primeira carta e ajusta as últimas apostas para vencer a corrida.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Ajustes da sala',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Formato', value: '**Corrida de fichas** (padrão) ou **Banca rotativa**.'},
              {label: 'Mãos', value: '**10** (padrão), 15 ou 20 mãos.'},
              {label: 'Relógio', value: '**Normal** (padrão: 15 s para apostar) ou **Tranquilo** (30 s), em **Regras da casa**. Sem tempo aposta o mínimo no último lado.'},
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas e pontos de jogo',
          blocks: [
            {kind: 'list', items: [
              'As salas acomodam **1 a 6 jogadores** em Corrida de fichas ou **2 a 6** em Banca rotativa; visitantes assistem ao vivo.',
              'Os [pontos de jogo](guide:game-points) seguem a colocação final em mesas com **2 ou mais humanos** (até **12** no 1.º, **3** no último). Partidas com menos de **3 mãos**, menos de 8 jogadas pontuáveis, mesas com 1 humano e Jogar sozinho não somam.',
            ]},
          ],
        },
      ],
    },

    'letter-heap': {
      title: 'Monte de letras',
      summary: 'Corra para montar sua própria cruzadinha de um monte compartilhado de peças. Use todas para Comprar e seja o primeiro a Fechar quando o monte esvaziar.',
      quick: [
        'Todos começam com a mesma quantidade de peças (**12**, **16** ou **20**) e montam sua própria cruzadinha privada de **31×31**.',
        'Toda linha horizontal ou vertical de **2 ou mais letras** precisa ser uma palavra válida em inglês, com todas as peças ligadas numa só peça contínua.',
        'Quando todas as peças estiverem na grade, aperte **Comprar** para todos pegarem mais uma do monte. Travou? **Trocar** devolve 1 peça por 3.',
        'Quando restarem menos peças no monte que jogadores ativos, **Comprar** vira **Fechar** — a primeira cruzadinha válida vence a rodada. Chamadas erradas travam o botão por **5 segundos**.',
        'Os rivais veem apenas quantas peças restam na sua prateleira e uma silhueta sem letras da sua grade.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [
            {kind: 'text', text: 'Monte de letras é uma corrida de palavras para **2 a 8 jogadores** na Atividade do Discord do NotSoBot e no notsogames.com (sem lugares do NotSoBot), além de um modo cronometrado solo.'},
            {kind: 'steps', items: [
              'Escolha **Monte de letras** e entre numa sala, ou crie uma e convide outras pessoas.',
              'O anfitrião define peças no começo, rodadas, modo de letras e marcas de palavras, e aperta **Começar jogo**.',
              'Uma contagem de 3 segundos aparece antes das primeiras peças (partidas solo começam na hora).',
            ]},
            {kind: 'text', text: 'Por enquanto as palavras são em inglês, em qualquer idioma em que você use a Atividade.'},
          ],
        },
        {
          id: 'playing',
          title: 'Montar sua cruzadinha',
          blocks: [
            {kind: 'text', text: 'Cada jogador monta num campo privado de **31×31**. Sua grade é salva automaticamente enquanto você joga e mantida no navegador se você recarregar.'},
            {kind: 'list', items: [
              '**Uma peça só ligada:** todas as suas peças precisam estar na grade se tocando lado a lado (não na diagonal), sem peças soltas nem ilhas separadas.',
              '**Palavras válidas:** toda sequência horizontal ou vertical de **2 ou mais letras** precisa estar na lista de palavras em inglês.',
              '**Peças em branco (`?`):** cerca de 2 a cada 100 peças são em branco. Elas valem qualquer letra de `A–Z`.',
              '**Marcas de palavras:** com **Marcas de palavras** ligadas (padrão), qualquer sequência que não seja palavra recebe um sublinhado ondulado ao vivo. Desligado, você só vê erros após uma chamada errada.',
            ]},
            {kind: 'tip', text: 'A barra de rivais mostra o avatar de cada jogador, quantas peças ainda estão fora da grade e uma silhueta sem letras do layout — nunca as letras.'},
          ],
        },
        {
          id: 'draw-and-out',
          title: 'Comprar, Fechar e chamadas erradas',
          blocks: [
            {kind: 'text', text: 'O monte começa com **12 peças por jogador** além das peças iniciais.'},
            {kind: 'facts', items: [
              {label: 'Comprar', value: 'Coloque todas as peças da sua prateleira numa cruzadinha válida e ligada, depois aperte **Comprar**. Todos na rodada recebem uma nova peça.'},
              {label: 'Fechar', value: 'Quando houver menos peças no monte que jogadores ativos, **Comprar** vira **Fechar**. O primeiro a chamar **Fechar** com uma grade válida vence a rodada na hora.'},
              {label: 'Chamada errada (5 s parado)', value: 'Chamar **Comprar** ou **Fechar** com peça solta, partes separadas ou palavra inválida trava seu botão por **5 segundos** e avisa os rivais. Chamar com peças ainda na prateleira avisa localmente sem trava.'},
              {label: 'Limite por rodada', value: 'Cada rodada dura no máximo **15 minutos**. Se o tempo acabar antes de alguém fechar, ninguém vence a rodada.'},
            ]},
          ],
        },
        {
          id: 'trading',
          title: 'Trocar peças',
          blocks: [
            {kind: 'text', text: 'Ficou preso com uma letra difícil? Aperte **Trocar** e toque em qualquer peça da prateleira ou grade (ou selecione uma antes e aperte **Trocar**) para devolver **1 peça** e pegar **3 novas**.'},
            {kind: 'list', items: [
              '**A qualquer momento:** você pode trocar até mesmo durante a pausa de 5 segundos após uma chamada errada.',
              '**Mínimo de 3 peças:** Trocar fica disponível enquanto houver pelo menos **3 peças** na pilha de troca (em **Iguais**) ou no monte (em **Misturadas**).',
              '**Iguais vs Misturadas:** em **Iguais**, as trocas usam uma pilha separada para não mexer na sequência compartilhada de compras (embora sua mão passe a divergir ao trocar). Em **Misturadas**, as trocas usam o próprio monte principal.',
            ]},
          ],
        },
        {
          id: 'scoring',
          title: 'Pontuação, revelação e conquistas',
          blocks: [
            {kind: 'text', text: 'No fim da rodada, todas as grades aparecem lado a lado por **12 segundos** (o anfitrião pode apertar **Próxima rodada** ou **Resultado final** antes). A tela mostra o tempo de quem fechou, a maior palavra de cada um e as palavras **Só você** que ninguém mais formou.'},
            {kind: 'facts', items: [
              {label: '1.º (Fechar)', value: '**125** pontos'},
              {label: '2.º–8.º lugar', value: '**60**, **40**, **30**, **20**, **15**, **10**, **5** pontos (ordenados por menos peças fora da grade; empates dividem a posição; quem saiu marca **0**)'},
              {label: 'Pontos de jogo', value: 'Em rodadas com 2 ou mais jogadores conectados desde a rodada 1 (sem pausa, não solo), sua pontuação total dividida por **15** arredondada para cima (`ceil(score / 15)`) vai para seus [pontos de jogo](guide:game-points), até 300 por dia.'},
            ]},
            {kind: 'list', items: [
              '**Primeiro fechamento:** feche pela primeira vez no Monte de letras.',
              '**Jogada limpa:** feche uma rodada sem nenhuma chamada errada.',
              '**Oito ou mais:** termine uma rodada com uma palavra de 8 letras ou mais na sua cruzadinha.',
              '**A melhor de oito:** vença uma rodada com oito jogadores nela.',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [
            {kind: 'text', text: 'Apenas o anfitrião altera as opções antes de a partida começar ou entre jogos.'},
            {kind: 'facts', items: [
              {label: 'Peças no começo', value: '**12**, **16** (padrão) ou **20** peças distribuídas a cada jogador.'},
              {label: 'Rodadas', value: '**1**, **3** (padrão) ou **5** rodadas. As pontuações se somam.'},
              {label: 'Letras', value: '**Iguais** (padrão): todos recebem as mesmas letras e compram a mesma próxima. **Misturadas**: cada um compra peças diferentes de um mesmo monte.'},
              {label: 'Marcas de palavras', value: '**Ligado** (padrão): sublinhado ondulado em não-palavras ao montar. **Desligado**: sem avisos ao vivo.'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jogar sozinho (contrarrelógio)',
          blocks: [
            {kind: 'text', text: 'Aperte **Jogar sozinho** no cartão de como jogar da sala de espera para iniciar uma **partida contrarrelógio de 1 rodada** usando as opções de **Peças no começo**, **Letras** e **Marcas de palavras** da sala.'},
            {kind: 'list', items: [
              'Não há contagem regressiva nem barra de rivais — um cronômetro marca o quão rápido você fecha.',
              'Partidas solo rendem **0 pontos de jogo**, mas seu tempo de **Fechou mais rápido** e **Palavra mais longa** ainda contam nas estatísticas (salvo se houver pausa).',
            ]},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas, assistir e saídas',
          blocks: [
            {kind: 'text', text: 'As salas funcionam como nos outros jogos (de servidor ou globais, senha, só assistir, convites, anfitrião e moderação). Veja [as salas do Flag Guesser](guide:flag-guesser#rooms) para os detalhes.'},
            {kind: 'list', items: [
              'Quem assiste vê as contagens de peças e silhuetas ao vivo, e todas as cruzadinhas no fim da rodada.',
              'Se um jogador sair por mais de **15 segundos** ou for removido no meio da rodada, suas peças voltam para a pilha de troca (**Iguais**) ou para o monte (**Misturadas**) e ele aguarda a próxima rodada.',
            ]},
          ],
        },
        {
          id: 'word-list',
          title: 'Lista de palavras e créditos',
          blocks: [
            {kind: 'text', text: 'A lista de palavras em inglês do Monte de letras (**2 a 15 letras**, `A–Z`) usa como base a lista de domínio público **ENABLE** (`WORD.LST`), compilada por **Alan Beale** e mantida por **M. Cooper**, combinada à nossa lista comum de inglês.'},
            {kind: 'text', text: 'Também incluímos algumas palavras curtas esperadas (`ew`, `ok`, `qi`, `za`, `qis`, `zas`) e aplicamos uma lista de bloqueio para filtrar termos ofensivos.'},
          ],
        },
        {
          id: 'keys',
          title: 'Controles, zoom e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Tocar ou arrastar', value: 'Toque numa peça da prateleira e depois numa casa (ou toque numa colocada para mover ou devolver). Você também pode **arrastar** peças livremente entre a prateleira e a grade.'},
              {label: 'Zoom e Enquadrar', value: 'No toque, abre com zoom no cursor central. Faça pinça para dar zoom, arraste o espaço vazio para mover, toque em **Tabuleiro inteiro** para afastar ou em **Enquadrar** para ajustar todas as peças.'},
              {label: 'Teclado', value: 'Setas movem o cursor; digite `A–Z` para colocar peças da prateleira; **Espaço** gira horizontal/vertical; `?` prepara uma peça em branco (ou escolha no menu); **Backspace** tira a última peça; **Esc** solta ou recolhe todas; **Enter** chama **Comprar** / **Fechar**.'},
              {label: 'Controle', value: 'Direcional / analógico esquerdo move o cursor; **A** abre/percorre a prateleira e coloca; **X** gira a direção; **B** solta ou recolhe a última peça; **Y** embaralha a prateleira; **RB / R1** chama **Comprar** / **Fechar**.'},
            ]},
          ],
        },
      ],
    },

    'crossings': {
      title: 'Cruzadas',
      summary: 'Em turnos, coloque peças de letras num tabuleiro compartilhado. Use casas de bônus, jogue as 7 peças para ganhar +40 e vença com a maior pontuação.',
      quick: [
        'Para **2 a 4 jogadores** (ou bots) num tabuleiro compartilhado de **11×11** (**60 peças**) ou **15×15** (**100 peças**).',
        'Na sua vez, coloque **1 a 7 peças** numa linha ou coluna encostando em peças já no tabuleiro (a primeira jogada cobre o **losango do centro**). Toda linha de **2+ letras** deve ser uma palavra válida em inglês.',
        'Casas de bônus (**Letra x2/x3**, **Palavra x2/x3**) só valem na vez em que você as cobre. Usar todas as **7 peças** de uma vez dá **+40 pontos**.',
        'Travou? **Trocar** 1–7 peças enquanto houver **7 ou mais** no saco, ou **Passar**.',
        'Quando o saco esvazia e alguém joga a última peça, ganha os pontos que sobraram nos suportes dos outros; vence quem tiver mais pontos.',
      ],
      sections: [
        {
          id: 'starting',
          title: 'Começar uma partida',
          blocks: [
            {kind: 'text', text: 'Cruzadas reúne **2 a 4 jogadores** num tabuleiro compartilhado na Atividade do Discord do NotSoBot e no notsogames.com.'},
            {kind: 'steps', items: [
              'Escolha **Cruzadas** e entre numa sala, ou toque em **Jogar solo** no saguão para jogar offline contra o NotSoBot.',
              'Numa sala, o anfitrião pode tocar em lugares vazios para adicionar o **NotSoBot** (**Fácil** ou **Normal**) ou convidar amigos, ajustar regras e apertar **Começar jogo**.',
              'Espectadores também podem assumir o lugar de um NotSoBot no meio da partida (esse lugar joga de modo casual, sem pontos de jogo nem histórico).',
            ]},
            {kind: 'text', text: 'Por enquanto as palavras são em inglês, seja qual for o idioma em que você joga.'},
          ],
        },
        {
          id: 'playing',
          title: 'Colocar peças e modo Rígido',
          blocks: [
            {kind: 'list', items: [
              '**Em linha e ligado:** coloque **1 a 7 peças** do seu suporte numa única linha ou coluna sem espaços vazios entre elas (peças já no tabuleiro preenchem o caminho). A primeira jogada cobre o **losango do centro** com pelo menos 2 letras; as seguintes precisam tocar ortogonalmente uma peça no tabuleiro.',
              '**Prévia ao vivo:** ao posicionar peças, a barra mostra cada palavra formada, a pontuação, o bônus **+40** das 7 peças e o total. Você pode posicionar peças enquanto espera sua vez (se alguém ocupar uma casa sua, a peça volta ao suporte).',
              '**Rígido desligado (padrão):** não-palavras recebem um sublinhado ondulado na prévia, e enviar uma palavra inválida devolve suas peças sem penalidade.',
              '**Rígido ligado (Regra da casa):** a prévia não verifica o dicionário; enviar uma jogada com palavra inválida faz você **perder a vez**.',
            ]},
          ],
        },
        {
          id: 'tiles-and-bonuses',
          title: 'Valores das peças e casas de bônus',
          blocks: [
            {kind: 'text', text: 'Cada partida usa um saco com **60 peças** (1 curinga) no **11×11** ou **100 peças** (2 curingas) no **15×15**. Peças em branco (`?`) valem como qualquer letra de `A–Z` e têm valor **0** em todo lugar.'},
            {kind: 'facts', items: [
              {label: '1 ponto', value: '`A`, `E`, `I`, `N`, `R`, `S`, `T`'},
              {label: '2 pontos', value: '`C`, `D`, `L`, `O`, `U`'},
              {label: '3 pontos', value: '`G`, `H`, `M`, `P`'},
              {label: '4 pontos', value: '`B`, `F`, `Y`'},
              {label: '5 pontos', value: '`K`, `V`, `W`'},
              {label: '7 / 9 / 10 pontos', value: '`Z` (7), `X` (9), `J` e `Q` (10)'},
            ]},
            {kind: 'text', text: 'As casas de bônus só contam **na vez em que você as cobre** com uma peça nova (para todas as palavras formadas por ela; vários bônus de palavra se multiplicam). A **Casa de saída** no centro não tem multiplicador.'},
            {kind: 'facts', items: [
              {label: 'Letra x2 (1 ponto)', value: 'Dobra o valor daquela peça.'},
              {label: 'Letra x3 (3 pontos)', value: 'Triplica o valor daquela peça.'},
              {label: 'Palavra x2 (1 anel)', value: 'Dobra a pontuação da palavra inteira.'},
              {label: 'Palavra x3 (2 anéis)', value: 'Triplica a pontuação da palavra inteira.'},
              {label: 'Novas vs Da casa', value: '**Novas** (padrão) gera um layout simétrico diferente por partida (`11×11`: 4 Palavra x3, 8 Palavra x2, 8 Letra x3, 12 Letra x2; `15×15`: 8 Palavra x3, 12 Palavra x2, 12 Letra x3, 20 Letra x2). **Da casa** usa sempre o mesmo mapa fixo.'},
            ]},
          ],
        },
        {
          id: 'scoring',
          title: 'Pontuação e fim da partida',
          blocks: [
            {kind: 'text', text: 'Cada palavra formada ou estendida soma suas peças (com multiplicadores nas casas recém-cobertas), mais **+40 pontos** ao usar todas as **7 peças** numa jogada. Depois de jogar, você compra até ter 7 peças enquanto houver no saco.'},
            {kind: 'list', items: [
              '**Esvaziar o suporte:** quando o saco está vazio e alguém joga a última peça, a partida acaba na hora. Quem saiu **ganha** a soma das peças que sobraram nos suportes ativos dos outros, e cada adversário **perde** o valor das suas próprias peças.',
              '**Partida travada:** se ocorrerem **2 × lugares ativos** turnos seguidos sem pontos (passes, tempo esgotado ou erros no Rígido), a partida acaba e cada jogador ativo **perde** o valor das peças que ainda segura.',
              '**Limite da partida:** há um limite de **60 minutos**; ao terminar, vale o placar atual.',
            ]},
            {kind: 'text', text: 'Vence quem tiver a maior pontuação final (empates dividem o primeiro lugar). Em **Jogar de novo**, o último colocado começa.'},
          ],
        },
        {
          id: 'swapping-and-passing',
          title: 'Trocar e passar',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Trocar', value: 'Escolha de **1 a 7 peças** do seu suporte para devolver ao saco e comprar a mesma quantidade, encerrando sua vez. Disponível apenas enquanto houver **7 ou mais peças** no saco. Trocar zera a contagem de turnos sem pontos.'},
              {label: 'Passar', value: 'Marca 0 pontos e mantém seu suporte. A caixa informa quantos turnos seguidos sem pontos faltam até o limite de **2 × lugares ativos**.'},
            ]},
          ],
        },
        {
          id: 'clock',
          title: 'O relógio por turno',
          blocks: [
            {kind: 'text', text: 'Cada turno tem um relógio (**2 minutos** por padrão). Se o tempo acabar, você passa a vez automaticamente. Ficar sem tempo **duas vezes seguidas** tira você da partida.'},
            {kind: 'list', items: [
              'Com **2 jogadores**, sair da partida (por tempo, desconexão >15 s ou desistência) encerra a partida na hora.',
              'Com **3 ou 4 jogadores**, as peças de quem saiu voltam para o saco e os demais continuam.',
              'Salas globais sempre jogam com relógio: se estiver **Sem relógio**, rodam a **1 minuto** por turno. Desconectar pausa brevemente o relógio (até 30 s por turno / 60 s por partida, com 15 s de tolerância antes de sair).',
            ]},
          ],
        },
        {
          id: 'settings',
          title: 'Configurações',
          blocks: [
            {kind: 'text', text: 'Apenas o anfitrião muda as regras antes de a partida começar ou após o fim.'},
            {kind: 'facts', items: [
              {label: 'Tabuleiro', value: '**11 × 11** (padrão, ~60 peças) ou **15 × 15** (~100 peças).'},
              {label: 'Casas de bônus', value: '**Novas** (padrão, novas a cada partida) ou **Da casa** (layout fixo).'},
              {label: 'Relógio por turno', value: '**Sem relógio**, **1 min**, **2 min** (padrão), **3 min** ou **5 min** (salas globais exigem no mínimo 1 min).'},
              {label: 'Rígido (Regra da casa)', value: '**Desligado** (padrão) ou **Ligado** (palavras inválidas perdem a vez).'},
            ]},
          ],
        },
        {
          id: 'solo',
          title: 'Jogar solo contra o NotSoBot',
          blocks: [
            {kind: 'text', text: 'Toque em **Jogar solo** no saguão para jogar offline no navegador contra **1, 2 ou 3 bots NotSoBot**, sem relógio e sem pontos de jogo.'},
            {kind: 'facts', items: [
              {label: 'Fácil', value: 'Joga palavras comuns (e de 2 letras) entre 75% e 90% da melhor pontuação possível.'},
              {label: 'Normal (padrão)', value: 'Joga a palavra comum (ou de 2 letras) de maior pontuação.'},
              {label: 'Difícil (só offline)', value: 'Conhece todo o dicionário e avalia o que sobra no suporte (guarda curingas e `S`, evita `Q` sem `U`, letras repetidas e desequilíbrio entre vogais e consoantes).'},
            ]},
            {kind: 'text', text: 'Partidas solo inacabadas ficam salvas localmente após cada jogada: ao reabrir **Jogar solo** com os mesmos ajustes, você pode escolher **Continuar** ou **Nova partida**. Seu histórico é salvo por tamanho de tabuleiro e dificuldade.'},
          ],
        },
        {
          id: 'rooms',
          title: 'Salas, pontos e conquistas',
          blocks: [
            {kind: 'text', text: 'As salas funcionam como em outros jogos de mesa (deste servidor ou globais, senha, só para assistir, convites, anfitrião e moderação). Veja [as salas do Flag Guesser](guide:flag-guesser#rooms) para os detalhes.'},
            {kind: 'facts', items: [
              {label: 'Pontos de jogo', value: '1.º lugar soma **12** aos seus [pontos de jogo](guide:game-points), último **3**, e colocações intermediárias escalam linearmente (**6** em empate). Requer **2+ jogadores humanos** e **6+ jogadas**; partidas só com bots, com convidados ou encerradas por remoção dão **0**. Limite: 300/dia.'},
              {label: 'Conquistas', value: '**Primeira cruzada** (vencer partida valendo pontos com 6+ jogadas contra outro jogador), **Todas as sete** (jogar as 7 peças num turno), **Cinquenta de uma vez** (50+ pontos numa jogada), **Cruzamento a quatro** (vencer partida valendo pontos com 4 humanos).'},
            ]},
          ],
        },
        {
          id: 'word-list',
          title: 'Lista de palavras e créditos',
          blocks: [
            {kind: 'text', text: 'A lista de palavras em inglês do Cruzadas (**2 a 15 letras**, `A–Z`) usa como base a lista de domínio público **ENABLE** (`WORD.LST`), compilada por **Alan Beale** e mantida por **M. Cooper**, combinada à nossa lista comum de inglês.'},
            {kind: 'text', text: 'Também incluímos algumas palavras curtas esperadas (`ew`, `ok`, `qi`, `za`, `qis`, `zas`) e aplicamos uma lista de bloqueio para filtrar termos ofensivos.'},
          ],
        },
        {
          id: 'keys',
          title: 'Controles, zoom e controle',
          blocks: [
            {kind: 'facts', items: [
              {label: 'Tocar ou arrastar', value: 'Toque numa peça do suporte e depois numa casa (toque numa colocada para recolher), ou **arraste** peças entre o suporte e o tabuleiro. Use **Embaralhar o suporte** ou **Recolher todas as peças**.'},
              {label: 'Zoom', value: 'No celular, o primeiro toque aproxima a região. Faça pinça para dar zoom, arraste o espaço vazio para mover ou toque em **Tabuleiro inteiro** para afastar (também afasta automaticamente após sua jogada).'},
              {label: 'Teclado', value: 'Setas movem o cursor; digite `A–Z` para colocar peças do suporte; **Espaço** gira horizontal/vertical; `?` prepara uma peça em branco; **Backspace** tira a última peça; **Esc** solta ou recolhe todas; **Enter** envia a jogada.'},
              {label: 'Controle', value: 'Direcional / analógico esquerdo move o cursor; **A** abre/percorre o suporte e coloca; **X** gira a direção; **B** solta ou recolhe a última peça; **Y** embaralha o suporte; **RB / R1** aperta **Jogar**; **Start** abre **Desistir**.'},
            ]},
          ],
        },
      ],
    },

    'media-editor': {
      title: 'Studio Editor',
      summary: 'Edite imagens, GIFs, vídeos e sons dentro do Discord, sozinho ou junto em uma sala.',
      quick: [
        'Abra com `/editor`, com **Editar mídia** ou **Editar avatar**, ou pelo inicializador de apps.',
        'Escolha **Só eu** para editar sozinho, ou **Todos** ou **Senha** para criar uma sala.',
        'Até 10 pessoas editam uma sala juntas e veem os cursores umas das outras.',
        'Um passo que alguém está ajustando é dessa pessoa até ela soltar.',
        'Renderize em qualidade total no final e publique no canal.',
        'Salve seus efeitos como modelo, ou experimente um da Galeria de modelos.',
      ],
      sections: [
        {
          id: 'opening',
          title: 'Abrir o editor',
          blocks: [
            {kind: 'list', items: [
              '`/editor` abre no canal. Anexe um arquivo ou um link e ele abre com essa mídia. Sem nada, abre nas salas do editor.',
              '**Editar mídia** em uma mensagem (no menu Apps dela) abre o editor com a imagem, GIF, vídeo ou som dessa mensagem. **Editar avatar** em uma pessoa faz o mesmo com o avatar dela.',
              'Abra o NotSoBot pelo inicializador de apps do Discord e escolha **Editar mídia**.',
              '`/editor template:` com o link ou o código de um modelo abre com esse modelo pronto.',
            ]},
            {kind: 'text', text: 'O NotSoBot costuma publicar também uma mensagem no canal com um botão **Entrar**, para os outros editarem com você.'},
            {kind: 'tip', text: 'O editor também está na web, em [notsostudio.com/editor](https://notsostudio.com/editor). Os modelos funcionam nos dois.'},
          ],
        },
        {
          id: 'start-screen',
          title: 'A tela inicial',
          blocks: [
            {kind: 'text', text: 'Pelo inicializador de apps, a Atividade primeiro pergunta o que você quer fazer: **Editar mídia** ou **Jogos**. Cada opção mostra quantas pessoas estão editando ou quantos jogos estão rolando agora, e dá para trocar quando quiser. Se tiver gente numa sala do editor ou numa sala de jogo, **Entre junto com alguém** mostra essas pessoas com um botão **Entrar** que leva direto à sala delas. Se você tocou em **Entrar** na mensagem de Zoar de alguém, essa pessoa aparece primeiro.'},
            {kind: 'text', text: 'Para começar uma edição, escolha um arquivo (envie, arraste ou cole um link), uma das suas edições recentes, ou comece por **Ou crie um**: uma tela em branco, um QR code ou um dos modelos de texto do bot. Imagens, GIFs, vídeos e áudio de até 10 minutos funcionam.'},
          ],
        },
        {
          id: 'who',
          title: 'Só eu, Todos ou Senha',
          blocks: [
            {kind: 'text', text: 'Antes de começar, escolha para quem é a edição:'},
            {kind: 'facts', items: [
              {label: 'Só eu', value: 'Sua própria edição. Ninguém mais na Atividade vê.'},
              {label: 'Todos', value: 'Uma sala nova em que qualquer um na Atividade pode entrar, até 10 pessoas por vez.'},
              {label: 'Senha', value: 'Uma sala nova em que só entra quem tem a senha. Ela precisa de pelo menos 4 caracteres.'},
            ]},
            {kind: 'text', text: 'Uma sala pode ter nome e pode ser só para assistir. Em um servidor, a Atividade de cada canal compartilha as mesmas salas. Uma sala fica até ser fechada ou passar uma semana sem edições.'},
            {kind: 'tip', text: '**Bifurcar** copia a mídia e os efeitos, do jeito que estão, para uma sala nova ou para a sua própria edição. Nada muda no original.'},
          ],
        },
        {
          id: 'together',
          title: 'Editar junto',
          blocks: [
            {kind: 'list', items: [
              'Até 10 pessoas podem estar em uma sala ao mesmo tempo, contando quem assiste.',
              'Todo mundo vê cada mudança ao vivo, na mesma prévia.',
              '**Cursores ao vivo:** setas coloridas com nomes mostram para onde cada um está apontando, na prévia, nos efeitos e nos passos.',
              '**Passos travados:** enquanto alguém ajusta um passo, ele é dessa pessoa até ela soltar, e os outros veem quem está ajustando.',
              'Uma renderização pausa a edição para todos até terminar.',
              'O cabeçalho mostra quem está na sala. Toque nele para ver a lista toda.',
            ]},
            {kind: 'text', text: 'Na lista de salas dá para buscar salas, pessoas ou efeitos, e filtrar por visibilidade, tipo de mídia, salas com vaga ou as suas.'},
          ],
        },
        {
          id: 'watch-only',
          title: 'Salas só para assistir',
          blocks: [
            {kind: 'text', text: 'Em uma sala só para assistir, só quem criou muda as coisas. Os outros assistem ao vivo e podem **Bifurcar** a própria cópia para editar. Escolha ao criar a sala, ou ligue e desligue em **Configurações da sala**.'},
            {kind: 'text', text: 'Quem assiste ainda pode renderizar, copiar o MediaScript e salvar um modelo.'},
          ],
        },
        {
          id: 'managing',
          title: 'Gerenciar uma sala',
          blocks: [
            {kind: 'list', items: [
              'Quem cria a sala pode mudar o nome e a senha, e ligar ou desligar só assistir, em **Configurações da sala**. Quem já está dentro continua.',
              'Quem cria e os moderadores do servidor podem remover pessoas, e fechar ou excluir a sala.',
              '**Fechar** manda todo mundo para a lista de salas e ninguém consegue entrar de novo, mas quem criou fica com a edição. **Excluir** apaga a edição para todos.',
              'Quem foi removido de uma sala não pode entrar nela de novo.',
            ]},
          ],
        },
        {
          id: 'invites',
          title: 'Convites',
          blocks: [
            {kind: 'text', text: 'Em uma sala, aperte **Convidar**. **Compartilhar link** manda pelo Discord, e **Publicar neste canal** publica com um botão para entrar. Ele abre a Atividade direto na sala.'},
            {kind: 'list', items: [
              'Ele deixa entrar em uma sala com senha sem a senha.',
              'Quem foi removido da sala continua de fora.',
              'Dura 24 horas.',
            ]},
          ],
        },
        {
          id: 'templates',
          title: 'Modelos',
          blocks: [
            {kind: 'list', items: [
              '**Salvar como modelo** salva seus efeitos, nunca a sua mídia, como um link que qualquer um pode usar no próprio arquivo. Coloque uma senha para que só quem sabe use.',
              '**Pedir às pessoas…** escolhe configurações que as pessoas preenchem ao usar, como a própria legenda.',
              '**Modelos** no cabeçalho carrega um dos seus na mídia aberta. Desfazer traz de volta o que você tinha.',
              '**Compartilhar no chat** publica um cartão com os efeitos do modelo, um exemplo e um botão para experimentar.',
              'A **Galeria de modelos** tem os modelos que as pessoas publicaram. Abra **Explorar modelos** na tela inicial, ou [notsostudio.com/editor/hub](https://notsostudio.com/editor/hub). **Experimentar** começa uma edição com ele.',
              'Para publicar um seu, aperte **Publicar** na sua lista de modelos. Antes, o texto, os desenhos e uma renderização de teste são verificados. Modelos com senha não podem ser publicados.',
            ]},
          ],
        },
        {
          id: 'posting',
          title: 'Renderizar e publicar',
          blocks: [
            {kind: 'steps', items: [
              'Aperte **Renderizar em qualidade total**. Roda no arquivo original. Escolha um formato, ou deixe em Automático.',
              'Quando estiver pronto, **Compartilhar no canal** publica com quem fez, os efeitos e um botão para editar.',
              'Onde o NotSoBot não pode publicar (como uma DM, ou um canal em que você não pode enviar arquivos), abre o compartilhamento do próprio Discord.',
            ]},
            {kind: 'tip', text: '**MediaScript** no cabeçalho copia seus efeitos como uma tag, ou como linhas para um script seu.'},
          ],
        },
        {
          id: 'premium',
          title: 'O que muda com o Premium',
          blocks: [
            {kind: 'text', text: 'Editar, as salas, os convites e os modelos são grátis. O [Premium](/premium) aumenta alguns limites:'},
            {kind: 'facts', items: [
              {label: 'Tamanho da renderização', value: 'Até 1.080 quadros no Free, 2.160 com Premium.'},
              {label: 'Premium do servidor', value: 'As renderizações nas salas de um servidor usam também o Premium do servidor.'},
              {label: 'Modelos salvos', value: '15 no Free, 200 com Premium.'},
              {label: 'Na galeria', value: '5 publicados ao mesmo tempo no Free, 50 com Premium.'},
            ]},
          ],
        },
      ],
    },
  },

  upcoming: {},
};
