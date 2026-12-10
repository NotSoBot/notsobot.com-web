// Adaptive Velvet Conspiracy (F minor / Ab major, 92 BPM, 16 bars)
//   0.00+ (Intrigue):  grand piano voicings, vibraphone shimmer, light brush shaker
//   0.35+ (Tension):   walking/syncopated bass, soft kick, rimclick & brushed hats
//   0.70+ (Showdown):  expressive keys solo motif, snareSoft ghost groove, warm pad lift
import { chord, degree, rand, saw, song, sound, stack, type Part, type Program } from 'walzerjs';

const swingFeel = (p: Part, t: number, v: number, o: number): Part =>
  p.swing(0.16, 4).nudge(rand.seed(o).range(0, t)).postgain(rand.seed(o + 0.53).range(1 - v, 1));
const room = (p: Part): Part =>
  p.roomsize(1.6).roomlp(4600).roomdim(1100).roompredelay(0.015);

const changes = `<Fm9 Bb13 Ebmaj7 Abmaj7 Dm7b5 G7b9 Cm9 C7b9
  Fm9 Bb13 Ebmaj7 Abmaj7 Db9 C7b9 Fm9 [Gm7b5 C7]>`;

export function velvetLoungeSong(): Program {
  const piano = room(
    swingFeel(
      chord(changes)
        .voicing('rootless')
        .struct('<[x ~ ~ x ~ x ~ ~] [~ x ~ ~ x ~ x ~]>')
        .sound('grand')
        .gate(1.35)
        .release(0.32)
        .hpf(160)
        .lpf(5600)
        .velocity('0.88 0.65 0.8 0.7')
        .pan(0.42)
        .gain(0.56),
      0.01,
      0.14,
      0.19,
    ),
  ).room(0.28);

  const vibes = room(
    swingFeel(
      chord(changes)
        .arp('<[0 2 3 ~ 1 3 2 ~] [~ 1 2 3 ~ 2 1 0]>')
        .add(12)
        .sound('vibraphone')
        .gate(1.6)
        .release(0.45)
        .hpf(320)
        .lpf(6800)
        .velocity('0.75 0.55 0.7 0.5')
        .pan(0.62)
        .gain(0.42),
      0.011,
      0.16,
      0.47,
    ),
  )
    .delay(0.16)
    .delaysync(3 / 16)
    .delayfeedback(0.24)
    .room(0.32);

  const shaker = swingFeel(
    sound('[sh ~ sh shaker]*2')
      .hpf(2400)
      .lpf(7200)
      .velocity('0.35 0.7 0.4 0.65')
      .pan(0.64)
      .gain(0.24),
    0.012,
    0.2,
    0.71,
  ).room(0.14);

  const bass = swingFeel(
    chord(changes)
      .rootNotes(2)
      .struct('<[x ~ x ~ x ~ x x] [x ~ ~ x x ~ x ~]>')
      .sound('bass')
      .adsr(0.008, 0.22, 0.55, 0.1)
      .hpf(38)
      .lpf(760)
      .lpenv(1.2)
      .lpdecay(0.14)
      .gain(0.58),
    0.007,
    0.1,
    1.03,
  ).duck(0.22, 0.14);

  const kick = swingFeel(
    sound('kickSoft ~ [~ kickSoft?0.45] ~')
      .lpf(1200)
      .velocity('0.92 0.48')
      .gain(0.38),
    0.006,
    0.1,
    1.31,
  );

  const brush = swingFeel(
    stack(
      sound('[hh hh:1 hh:2 hh:1]*2')
        .cut(1)
        .hpf(2600)
        .lpf(7800)
        .velocity('0.75 0.38 0.85 0.42')
        .pan(0.56)
        .gain(0.42),
      sound('~ rimclick ~ [rimclick?0.6 ~]')
        .hpf(460)
        .lpf(5500)
        .pan(0.38)
        .gain(0.34),
    ),
    0.01,
    0.18,
    1.57,
  ).room(0.16);

  const snare = swingFeel(
    sound('~ snareSoft ~ [snareSoft?0.55 snareSoft]')
      .hpf(260)
      .lpf(5200)
      .velocity('0.7 0.38 0.65')
      .pan(0.45)
      .gain(0.28),
    0.009,
    0.2,
    1.83,
  ).room(0.22);

  const pad = room(
    chord(changes)
      .voicing()
      .sound('warmPad')
      .adsr(0.3, 0.3, 0.8, 0.5)
      .hpf(220)
      .lpf(saw.slow(8).range(900, 2200))
      .gain(0.2),
  )
    .duck(0.25, 0.16)
    .room(0.38);

  const solo = room(
    swingFeel(
      degree(`<
        [~ 4 5 7 6 4 2 ~] [~ 3 4 6 5 3 1 ~] [~ 2 4 5 7 5 4 2] [0 ~ 2 4 ~ 5 4 2]
        [~ 5 6 8 7 5 3 ~] [~ 4 5 7 6 4 2 ~] [~ 3 5 6 4 2 0 ~] [~ 4 2 1 0 ~ ~ ~]
        [~ 4 5 7 8 7 5 4] [~ 3 4 6 7 6 4 3] [~ 2 4 5 6 5 4 2] [0 2 4 5 7 ~ 5 4]
        [~ 6 5 4 3 2 1 0] [~ 4 3 2 1 ~ 0 2] [4 ~ 5 7 8 ~ 7 5] [4 ~ 2 0 ~ ~ ~ ~]
      >`)
        .scale('F4:dorian')
        .sound('keys')
        .adsr(0.01, 0.24, 0.45, 0.18)
        .gate(0.9)
        .hpf(280)
        .lpf(4800)
        .pan(0.48)
        .gain(0.22),
      0.01,
      0.14,
      2.11,
    ),
  )
    .delay(0.2)
    .delaysync(3 / 16)
    .delayfeedback(0.28)
    .room(0.32);

  return song(
    {
      title: 'Adaptive Velvet Conspiracy',
      each: room,
      bpm: 92,
      bars: 16,
      seed: 23,
      master: {
        gain: 1.15,
        ceiling: -1,
        compressor: { threshold: -15, ratio: 1.9, attack: 0.02, release: 0.16 },
      },
    },
    {
      piano,
      vibes,
      shaker,
      0.35: { bass, kick, brush },
      0.7: { snare, pad, solo },
    },
  );
}
