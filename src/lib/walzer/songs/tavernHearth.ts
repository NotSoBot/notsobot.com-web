// Adaptive Tavern & Hearth (G Mixolydian / E Dorian, 118 BPM, 16 bars)
//   0.00+ (Hearth Ballad):  warm harp arpeggios, lute pluck accompaniment, kalimba hearth motifs, gentle wooden pulse
//   0.35+ (Lively Jig):     bouncy folk bass, tambourine & shaker dance groove, marimba chords, merry pipe/whistle tune
//   0.70+ (Tavern Brawl):   stomping bassDrum & claps, brass stab hits, rollicking keys/brass brawl lead, cymbal crash
import { chord, degree, rand, song, sound, stack, type Part, type Program } from 'walzerjs';

const lilt = (p: Part, t: number, v: number, o: number): Part =>
  p.swing(0.14, 4).nudge(rand.seed(o).range(0, t)).postgain(rand.seed(o + 0.53).range(1 - v, 1));
const tavern = (p: Part): Part =>
  p.roomsize(1.5).roomlp(5200).roomdim(1350).roompredelay(0.014);

const changes = `<G F C D G Em C D
  G F C G Em C D7 G>`;

export function tavernHearthSong(): Program {
  // --- Base Layer (0.00+: Lute & Harp Hearth Ballad) ---
  const harp = tavern(
    lilt(
      chord(changes)
        .arp('<[0 2 1 3 2 1 0 2] [0 1 2 3 2 0 1 2]>')
        .sound('harp')
        .gate(1.3)
        .release(0.32)
        .hpf(220)
        .lpf(6800)
        .velocity('0.9 0.68 0.84 0.65 0.88 0.7 0.8 0.66')
        .pan(0.36)
        .gain(0.46),
      0.009,
      0.13,
      0.17,
    ),
  )
    .delay(0.14)
    .delaysync(3 / 16)
    .delayfeedback(0.22)
    .room(0.26);

  const lute = tavern(
    lilt(
      chord(changes)
        .voicing('close')
        .struct('<[x ~ x ~ x x ~ x] [x ~ x x ~ x ~ x]>')
        .sound('pluck')
        .gate(0.75)
        .hpf(210)
        .lpf(4200)
        .velocity('0.88 0.62 0.78 0.68')
        .pan(0.62)
        .gain(0.3),
      0.008,
      0.14,
      0.41,
    ),
  ).room(0.22);

  const kalimba = tavern(
    lilt(
      degree('<[0 ~ 2 ~ 4 ~ 2 ~] [3 ~ 2 ~ 1 ~ 0 ~] [2 ~ 4 ~ 5 ~ 4 ~] [2 ~ 1 ~ 0 ~ ~ ~]>')
        .scale('G4:mixolydian')
        .sound('kalimba')
        .hpf(320)
        .lpf(6200)
        .pan(0.48)
        .gain(0.34),
      0.009,
      0.14,
      0.67,
    ),
  ).room(0.24);

  const hearthPulse = lilt(
    sound('rimclick ~ [~ rimclick?0.5] ~')
      .hpf(440)
      .lpf(5000)
      .velocity('0.75 0.45')
      .pan(0.44)
      .gain(0.26),
    0.01,
    0.18,
    0.89,
  ).room(0.14);

  // --- Mid Layer (0.35+: Lively Tavern Jig) ---
  const bass = lilt(
    chord(changes)
      .rootNotes(2)
      .struct('<[x ~ x ~ x ~ x x] [x ~ x x ~ x ~ x]>')
      .sound('bass')
      .adsr(0.006, 0.16, 0.58, 0.08)
      .hpf(42)
      .lpf(920)
      .lpenv(1.4)
      .lpdecay(0.12)
      .gain(0.56),
    0.006,
    0.1,
    1.13,
  ).duck(0.25, 0.12);

  const jigPerc = lilt(
    stack(
      sound('kickSoft ~ kickSoft [~ kickSoft?0.5]').lpf(1800).gain(0.36),
      sound('~ tb ~ [tb tb?0.6]').hpf(2000).lpf(8000).pan(0.62).gain(0.42),
      sound('[sh shaker]*4').hpf(2200).velocity('0.55 0.88 0.5 0.8').pan(0.38).gain(0.36),
      sound('~ rimclick ~ [rimclick ~ rim:1 ~]').hpf(480).pan(0.45).gain(0.32),
    ),
    0.008,
    0.16,
    1.41,
  ).room(0.18);

  const marimba = tavern(
    lilt(
      chord(changes)
        .arp('<[0 2 1 3]*2 [3 1 2 0]*2>')
        .add(12)
        .sound('marimba')
        .hpf(280)
        .lpf(6400)
        .velocity('0.85 0.6 0.78 0.55')
        .pan(0.64)
        .gain(0.38),
      0.007,
      0.14,
      1.67,
    ),
  ).room(0.2);

  const pipe = tavern(
    lilt(
      degree(`<
        [0 2 4 5 4 2 0 ~] [6 5 4 2 4 ~ 2 ~] [3 4 5 7 5 4 3 2] [4 ~ 2 1 2 ~ ~ ~]
        [0 2 4 6 5 4 2 0] [4 5 6 7 6 5 4 ~] [3 2 1 0 2 4 5 4] [2 ~ 1 0 0 ~ ~ ~]
        [4 5 6 7 6 5 4 2] [6 5 4 3 4 5 6 ~] [5 4 3 2 3 4 5 7] [4 ~ 2 0 2 ~ ~ ~]
        [7 6 5 4 5 6 7 8] [5 4 3 2 1 2 3 4] [2 4 5 6 5 4 2 1] [0@4 ~ ~ ~ ~]
      >`)
        .scale('G4:mixolydian')
        .sound('triangle')
        .adsr(0.022, 0.14, 0.72, 0.12)
        .gate(0.88)
        .vib(5.2, 0.14)
        .hpf(340)
        .lpf(4200)
        .pan(0.46)
        .gain(0.25),
      0.007,
      0.12,
      1.93,
    ),
  )
    .delay(0.14)
    .delaysync(3 / 16)
    .delayfeedback(0.24)
    .room(0.26);

  // --- High Layer (0.70+: Rowdy Tavern Brawl) ---
  const stomp = lilt(
    stack(
      sound('<[bassDrum ~ bassDrum ~]!3 [bassDrum ~ bassDrum [bassDrum bassDrum]]>').lpf(1500).gain(0.56),
      sound('~ [snareSoft,cp] ~ [snareSoft,cp]').hpf(260).pan(0.54).gain(0.38),
      sound('<crash ~!7>').hpf(450).gain(0.24),
      sound('timpaniRoll').during('7-8 15-16').gain(0.36),
    ),
    0.005,
    0.1,
    2.21,
  ).room(0.24);

  const brassStabs = tavern(
    lilt(
      chord(changes)
        .voicing('drop2')
        .struct('<[x@3 x@3 x@2] [x@2 x@2 x x@3]>')
        .sound('brassChord')
        .adsr(0.015, 0.18, 0.72, 0.14)
        .hpf(240)
        .lpf(4400)
        .pan(0.4)
        .gain(0.28),
      0.005,
      0.1,
      2.47,
    ),
  )
    .duck(0.3, 0.12)
    .room(0.28);

  const brawlLead = tavern(
    lilt(
      degree(`<
        [4 5 7 5 4 2 4 5] [6 5 4 2 0 2 4 ~] [3 5 7 5 4 3 2 1] [2 4 5 4 2 ~ ~ ~]
        [4 5 7 8 7 5 4 2] [5 7 8 7 5 4 2 ~] [3 5 4 2 0 2 4 5] [4 2 0 2 0 ~ ~ ~]
        [7 5 4 5 7 8 7 5] [6 5 4 2 4 5 6 ~] [5 7 8 7 5 4 3 2] [4 5 7 5 4 ~ ~ ~]
        [8 7 5 4 5 7 8 9] [7 5 4 3 2 4 5 7] [5 4 2 1 2 4 5 4] [4@4 ~ ~ ~ ~]
      >`)
        .scale('G4:mixolydian')
        .sound('brassLead')
        .adsr(0.018, 0.16, 0.76, 0.16)
        .gate(0.88)
        .hpf(300)
        .lpf(5600)
        .pan(0.55)
        .gain(0.24),
      0.006,
      0.1,
      2.79,
    ),
  )
    .delay(0.16)
    .delaysync(3 / 16)
    .delayfeedback(0.26)
    .room(0.3);

  return song(
    {
      title: 'Adaptive Tavern & Hearth',
      each: tavern,
      bpm: 118,
      bars: 16,
      seed: 31,
      master: {
        gain: 1.22,
        ceiling: -1,
        compressor: { threshold: -14, ratio: 2.1, attack: 0.016, release: 0.14 },
      },
    },
    {
      harp,
      lute,
      kalimba,
      hearthPulse,
      0.35: { bass, jigPerc, marimba, pipe },
      0.7: { stomp, brassStabs, brawlLead },
    },
  );
}
