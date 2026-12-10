// Adaptive Dungeon & Bastion (D Dorian / D minor, 108 BPM, 16 bars)
//   0.00+ (Exploration): harp arpeggios, warmPad harmony, kalimba motifs
//   0.35+ (Tension):     timpani pulse, bass ostinato, marimba drive, hand percussion
//   0.70+ (Combat):      bassDrum + timpaniRoll fills, brassChord stabs, heroic lead, cymbalSwell
import { chord, degree, note, rand, saw, song, sound, stack, type Part, type Program } from 'walzerjs';

const feel = (p: Part, t: number, v: number, o: number): Part =>
  p.nudge(rand.seed(o).range(0, t)).postgain(rand.seed(o + 0.53).range(1 - v, 1));
const hall = (p: Part): Part =>
  p.roomsize(2.6).roomlp(5000).roomdim(1200).roompredelay(0.02);

const changes = `<Dm9 Bbmaj7 C6 Am7 Dm9 Gm7 Bbmaj7 A7sus4
  Dm9 Bbmaj7 C6 Am7 Gm7 Dm7 Bbmaj7 A7>`;

export function realmTableSong(): Program {
  const pad = hall(
    chord(changes)
      .voicing()
      .sound('warmPad')
      .adsr(0.25, 0.3, 0.85, 0.6)
      .hpf(180)
      .lpf(saw.slow(8).range(1100, 2800))
      .gain(0.28),
  ).room(0.42);

  const harp = hall(
    feel(
      chord(changes)
        .arp('<[0 1 2 3 2 1 0 2] [0 2 1 3 2 0 1 3]>')
        .sound('harp')
        .gate(1.35)
        .release(0.35)
        .hpf(240)
        .lpf(7200)
        .velocity('0.9 0.7 0.85 0.65 0.9 0.72 0.8 0.68')
        .pan(0.36)
        .gain(0.46),
      0.008,
      0.12,
      0.17,
    ),
  )
    .delay(0.18)
    .delaysync(3 / 8)
    .delayfeedback(0.28)
    .room(0.28);

  const kalimba = hall(
    feel(
      degree('<[~ 4 ~ 2 0 ~ 1 ~] [~ 3 ~ 5 4 ~ 2 ~] [~ 4 ~ 6 5 ~ 3 ~] [~ 2 ~ 4 3 ~ 1 ~]>')
        .scale('D4:dorian')
        .sound('kalimba')
        .hpf(320)
        .lpf(6500)
        .pan(0.66)
        .gain(0.38),
      0.009,
      0.14,
      0.41,
    ),
  )
    .delay(0.22)
    .delaysync(3 / 16)
    .delayfeedback(0.3)
    .room(0.26);

  const bass = feel(
    chord(changes)
      .rootNotes(2)
      .struct('<[x@3 x x@2 x@2] [x@3 x [x x] x@2]>')
      .sound('bass')
      .adsr(0.006, 0.14, 0.65, 0.08)
      .hpf(42)
      .lpf(920)
      .lpenv(1.6)
      .lpdecay(0.14)
      .gain(0.56),
    0.005,
    0.08,
    0.73,
  ).duck(0.28, 0.14);

  const timpani = hall(
    feel(
      note('<[d2 ~ d2 ~] [bb1 ~ bb1 ~] [c2 ~ c2 ~] [a1 ~ a1 e2]>')
        .sound('timpani')
        .hpf(40)
        .lpf(1800)
        .velocity('0.95 0.55 0.75 0.6')
        .gain(0.58),
      0.007,
      0.12,
      0.97,
    ),
  ).room(0.24);

  const marimba = hall(
    feel(
      degree('<[0 2 4 2 0 4 2 4] [0 3 5 3 0 5 3 5]>*2')
        .scale('D4:dorian')
        .sound('marimba')
        .hpf(280)
        .lpf(6400)
        .velocity('0.85 0.55 0.75 0.5')
        .pan(0.62)
        .gain(0.42),
      0.007,
      0.14,
      1.21,
    ),
  ).room(0.22);

  const percussion = feel(
    stack(
      sound('~ rimclick ~ [rimclick ~ ~ rim:1]')
        .hpf(420)
        .velocity('0.85 0.65')
        .pan(0.42)
        .gain(0.36),
      sound('[sh shaker]*4')
        .hpf(1800)
        .velocity('0.45 0.85 0.5 0.75')
        .pan(0.58)
        .gain(0.38),
    ),
    0.01,
    0.18,
    1.49,
  ).room(0.18);

  const kick = feel(
    stack(
      sound('<[bassDrum ~ bassDrum ~]!3 [bassDrum ~ bassDrum [bassDrum bassDrum]]>')
        .lpf(1400)
        .gain(0.55),
      sound('timpaniRoll').during('7-8 15-16').gain(0.42),
      sound('<cymbalSwell ~!7>').hpf(500).gain(0.22).during('7-8 15-16'),
    ),
    0.004,
    0.08,
    1.77,
  ).room(0.28);

  const brass = hall(
    feel(
      chord(changes)
        .voicing('drop2')
        .struct('<[x@3 x@3 x@2] [x@3 x x@2 x@2]>')
        .sound('brassChord')
        .adsr(0.02, 0.2, 0.75, 0.18)
        .hpf(220)
        .lpf(4200)
        .pan(0.45)
        .gain(0.28),
      0.005,
      0.1,
      2.03,
    ),
  )
    .duck(0.32, 0.14)
    .room(0.34);

  const hero = hall(
    feel(
      note(`<
        [d5@3 f5 e5@2 d5@2] [f5@3 g5 a5@2 f5@2]
        [g5@3 e5 c5@2 d5@2] [e5@4 ~ d5 c5 a4]
        [d5@3 a5 g5@2 f5@2] [g5@3 f5 d5@2 bb4@2]
        [f5@3 e5 d5@2 c5@2] [e5@3 f5 e5@4]
        [a5@3 g5 f5@2 d5@2] [bb5@3 a5 f5@2 d5@2]
        [g5@3 f5 e5@2 c5@2] [a5@4 ~ g5 f5 e5]
        [g5@3 f5 d5@2 c5@2] [f5@3 e5 d5@2 a4@2]
        [d5@3 f5 a5@2 g5@2] [a5@4 ~ g5 f5 e5]
      >`)
        .sound('brassLead')
        .adsr(0.025, 0.2, 0.8, 0.2)
        .gate(0.92)
        .hpf(280)
        .lpf(5600)
        .pan(0.52)
        .gain(0.26),
      0.006,
      0.08,
      2.31,
    ),
  )
    .delay(0.2)
    .delaysync(3 / 16)
    .delayfeedback(0.32)
    .room(0.36);

  return song(
    {
      title: 'Adaptive Dungeon & Bastion',
      each: hall,
      bpm: 108,
      bars: 16,
      seed: 11,
      master: {
        gain: 1.05,
        ceiling: -1,
        compressor: { threshold: -14, ratio: 2.1, attack: 0.018, release: 0.14 },
      },
    },
    {
      pad,
      harp,
      kalimba,
      0.35: { bass, timpani, marimba, percussion },
      0.7: { kick, brass, hero },
    },
  );
}
