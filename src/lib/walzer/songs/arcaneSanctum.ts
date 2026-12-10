// Adaptive Arcane Sanctum (C# minor / C# Phrygian, 100 BPM, 16 bars)
//   0.00+ (Ethereal Sanctum): shimmering glass & vibraphone chimes, formant-choral warmPad, deep sub, harp arps
//   0.35+ (Ritual Pulse):     hypnotic ladder bass & timpani ostinato, arcane marimba/pluck polyrhythm, ritual percussion
//   0.70+ (Eldritch Climax):  thunderous bassDrum + timpaniRoll + gong, ominous brassChord stabs, soaring eldritch lead
import { chord, degree, note, rand, saw, song, sound, stack, type Part, type Program } from 'walzerjs';

const feel = (p: Part, t: number, v: number, o: number): Part =>
  p.nudge(rand.seed(o).range(0, t)).postgain(rand.seed(o + 0.53).range(1 - v, 1));
const sanctum = (p: Part): Part =>
  p.roomsize(3.2).roomlp(4800).roomdim(1150).roompredelay(0.026);

const changes = `<C#m9 Amaj7 F#m9 G#7sus4 C#m9 Dmaj7 Bm7 G#7
  C#m9 Amaj7 F#m9 C#m9 Dmaj7 F#m7 G#7sus4 G#7>`;

export function arcaneSanctumSong(): Program {
  // --- Base Layer (0.00+: Ethereal Glass, Choral Pad & Arcane Shimmer) ---
  const choirPad = sanctum(
    chord(changes)
      .voicing()
      .sound('warmPad')
      .vowel('<o a e u>')
      .adsr(0.35, 0.35, 0.85, 0.7)
      .hpf(180)
      .lpf(saw.slow(8).range(1000, 2600))
      .gain(0.34),
  ).room(0.48);

  const subDrone = note('<c#2 a1 f#1 g#1 c#2 d2 b1 g#1>')
    .transpose(-12)
    .sound('sub')
    .adsr(0.12, 0.3, 0.82, 0.45)
    .lpf(160)
    .gain(0.42)
    .duck(0.35, 0.14);

  const crystal = sanctum(
    feel(
      stack(
        degree('<[0 ~ ~ 4 ~ ~ 7 ~] [2 ~ ~ 5 ~ ~ 4 ~] [1 ~ ~ 4 ~ ~ 6 ~] [4 ~ ~ 2 ~ ~ 0 ~]>')
          .scale('C#5:phrygian')
          .sound('glass')
          .hpf(680)
          .lpf(7200)
          .pan(rand.seed(0.33).range(0.3, 0.7))
          .gain(0.36),
        chord(changes)
          .arp('<[0 ~ 2 3 ~ 1 ~ 2] [~ 0 2 ~ 3 1 ~ 2]>')
          .add(12)
          .sound('vibraphone')
          .gate(1.5)
          .release(0.5)
          .hpf(320)
          .lpf(5400)
          .pan(0.62)
          .gain(0.28),
      ),
      0.007,
      0.14,
      0.23,
    ),
  )
    .delay(0.32)
    .delaysync(3 / 16)
    .delayfeedback(0.4)
    .room(0.44);

  const harp = sanctum(
    feel(
      chord(changes)
        .arp('<[0 1 2 3 ~ 2 1 0] [0 2 1 3 ~ 1 2 0]>')
        .sound('harp')
        .gate(1.3)
        .release(0.4)
        .hpf(240)
        .lpf(6200)
        .pan(0.36)
        .gain(0.32),
      0.009,
      0.14,
      0.51,
    ),
  )
    .delay(0.2)
    .delaysync(3 / 8)
    .delayfeedback(0.3)
    .room(0.34);

  // --- Mid Layer (0.35+: Ritual Pulse & Arcane Drive) ---
  const bass = feel(
    chord(changes)
      .rootNotes(2)
      .struct('<[x@3 x x@2 x@2] [x@2 x x@3 x@2]>')
      .sound('sawtooth')
      .ftype('ladder')
      .drive(1.18)
      .adsr(0.006, 0.16, 0.65, 0.08)
      .hpf(38)
      .lpf(540)
      .lpq(2.6)
      .lpenv(2.1)
      .lpdecay(0.14)
      .gain(0.56),
    0.005,
    0.08,
    0.83,
  ).duck(0.34, 0.14);

  const timpani = sanctum(
    feel(
      note('<[c#2 ~ c#2 ~] [a1 ~ a1 ~] [f#1 ~ f#1 ~] [g#1 ~ g#1 c#2]>')
        .sound('timpani')
        .hpf(40)
        .lpf(1600)
        .velocity('0.95 0.55 0.78 0.62')
        .gain(0.56),
      0.006,
      0.12,
      1.09,
    ),
  ).room(0.28);

  const ritualPulse = sanctum(
    feel(
      stack(
        degree('<[0 2 4 3 0 4 3 2] [1 3 5 4 1 5 4 3]>*2')
          .scale('C#4:phrygian')
          .sound('marimba')
          .hpf(260)
          .lpf(5800)
          .velocity('0.85 0.52 0.75 0.48')
          .pan(0.38)
          .gain(0.38),
        chord(changes)
          .voicing('close')
          .struct('<[x ~ x ~ x x ~ x] [x ~ ~ x x ~ x ~]>')
          .sound('pluck')
          .chorus(0.35)
          .hpf(280)
          .lpf(saw.slow(8).range(1400, 4200))
          .pan(0.64)
          .gain(0.26),
      ),
      0.006,
      0.12,
      1.37,
    ),
  )
    .duck(0.28, 0.12)
    .room(0.3);

  const ritualPerc = feel(
    stack(
      sound('~ rimclick ~ [rimclick ~ ~ rim:1]').hpf(460).pan(0.42).gain(0.34),
      sound('[hh hh:1 hh:2 hh:1]*4').cut(1).hpf(2400).velocity('[0.68 0.36 0.84 0.42]*4').pan(0.58).gain(0.46),
    ),
    0.008,
    0.16,
    1.63,
  ).room(0.22);

  // --- High Layer (0.70+: Eldritch Boss Climax) ---
  const thunder = feel(
    stack(
      sound('<[bassDrum ~ bassDrum ~]!3 [bassDrum ~ bassDrum [bassDrum bassDrum]]>').lpf(1350).gain(0.58),
      sound('~ [snareElectronic,sd:1] ~ [snareElectronic,sd:2?0.5]').hpf(240).gain(0.32),
      sound('timpaniRoll').during('7-8 15-16').gain(0.44),
      sound('<cymbalSwell ~!7>').hpf(480).gain(0.24).during('7-8 15-16'),
      sound('<gong ~!7>').hpf(110).lpf(3400).gain(0.3).during('8-9'),
    ),
    0.004,
    0.08,
    1.91,
  ).room(0.34);

  const brassStabs = sanctum(
    feel(
      chord(changes)
        .voicing('drop2')
        .struct('<[x@3 x@3 x@2] [x@3 x x@2 x@2]>')
        .sound('brassChord')
        .adsr(0.02, 0.22, 0.78, 0.2)
        .hpf(220)
        .lpf(4200)
        .pan(0.44)
        .gain(0.3),
      0.005,
      0.1,
      2.19,
    ),
  )
    .duck(0.34, 0.14)
    .room(0.38);

  const eldritchLead = sanctum(
    feel(
      degree(`<
        [0@3 1 3@2 4@2] [5@3 4 3@2 1@2] [4@3 3 1@2 0@2] [4@4 ~ 3 1 0]
        [0@3 4 5@2 7@2] [8@3 7 5@2 4@2] [5@3 4 3@2 1@2] [4@4 ~ 5 4 3]
        [7@3 5 4@2 1@2] [5@3 4 3@2 1@2] [3@3 4 5@2 7@2] [8@4 ~ 7 5 4]
        [8@3 7 5@2 4@2] [7@3 5 4@2 3@2] [4@3 5 7@2 8@2] [7@4 ~ 5 4 1]
      >`)
        .scale('C#4:phrygian')
        .superimpose((x) => x.transpose(12).gain(0.38))
        .sound('supersaw')
        .unison(5)
        .detune(0.16)
        .spread(0.84)
        .phaser(0.35, 0.38, 900, 2000)
        .adsr(0.015, 0.2, 0.76, 0.22)
        .gate(0.92)
        .hpf(300)
        .lpf(5800)
        .pan(0.52)
        .gain(0.24),
      0.005,
      0.08,
      2.49,
    ),
  )
    .duck(0.3, 0.14)
    .delay(0.24)
    .delaysync(3 / 16)
    .delayfeedback(0.34)
    .room(0.4);

  return song(
    {
      title: 'Adaptive Arcane Sanctum',
      each: sanctum,
      bpm: 100,
      bars: 16,
      seed: 53,
      master: {
        gain: 1.06,
        ceiling: -1,
        compressor: { threshold: -13, ratio: 2.3, attack: 0.016, release: 0.14 },
      },
    },
    {
      choirPad,
      subDrone,
      crystal,
      harp,
      0.35: { bass, timpani, ritualPulse, ritualPerc },
      0.7: { thunder, brassStabs, eldritchLead },
    },
  );
}
