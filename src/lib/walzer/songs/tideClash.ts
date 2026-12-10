// Adaptive High Seas & Abyss (F# Phrygian / F# minor, 142 BPM, 16 bars)
//   0.00+ (Voyage / Swell):  sonar glass/vibe pings, bubbly FM currents, dive-bent sub, pink ocean wash
//   0.35+ (Nautical Drive):  driving kick + 808 + timpani, snare/hats, ducked bass, marimba/pluck pulse
//   0.70+ (Leviathan Boss):  phaser-swept octave lead, frantic kalimba/pulse current, timpaniRoll & boil sweeps
import { chord, degree, note, rand, saw, song, sound, stack, type Part, type Program } from 'walzerjs';

const feel = (p: Part, t: number, v: number, o: number): Part =>
  p.nudge(rand.seed(o).range(0, t)).accent(rand.seed(o + 0.53).range(1 - v, 1));
const abyss = (p: Part): Part =>
  p.roomsize(3.1).roomlp(4600).roomdim(1250).roompredelay(0.024);

const changes = `<F#m Gmaj7 Em7 F#m F#m Gmaj7 C#7sus4 C#7
  F#m Gmaj7 Em7 F#m Dmaj7 Em7 Gmaj7 C#7>`;

export function tideClashSong(): Program {
  const subDrone = note('<f#2 g2 e2 f#2 f#2 g2 c#2 c#2>')
    .transpose(-12)
    .sound('sub')
    .penv(-5)
    .pdecay(0.28)
    .adsr(0.06, 0.28, 0.82, 0.36)
    .lpf(170)
    .gain(0.46)
    .duck(0.45, 0.12);

  const sonar = abyss(
    feel(
      stack(
        degree('<[0 ~ ~ 4 ~ ~ 7 ~] [1 ~ ~ 4 ~ ~ 5 ~] [0 ~ ~ 3 ~ ~ 7 ~] [4 ~ ~ 1 ~ ~ 0 ~]>')
          .scale('F#5:phrygian')
          .sound('glass')
          .hpf(720)
          .lpf(7200)
          .pan(rand.seed(0.31).range(0.28, 0.72))
          .gain(0.38),
        degree('<[0 ~ ~ ~ 4 ~ ~ ~] [1 ~ ~ ~ 5 ~ ~ ~]>')
          .scale('F#4:phrygian')
          .sound('vibraphone')
          .gate(1.4)
          .release(0.45)
          .hpf(360)
          .lpf(4200)
          .pan(0.62)
          .gain(0.26),
      ),
      0.004,
      0.14,
      0.19,
    ),
  )
    .delay(0.36)
    .delaysync(3 / 16)
    .delayfeedback(0.44)
    .room(0.46);

  const bubbles = abyss(
    feel(
      degree('<[0 2 ~ 4 3 ~ 5 7] [1 3 ~ 5 4 ~ 7 8]>')
        .scale('F#4:phrygian')
        .sound('sine')
        .fm(2.2, 3.5)
        .fmdecay(0.14)
        .phaser(0.6, 0.45, 900, 1400)
        .adsr(0.01, 0.12, 0.18, 0.14)
        .hpf(380)
        .lpf(4800)
        .pan(rand.seed(0.57).range(0.25, 0.75))
        .gain(0.22),
      0.006,
      0.18,
      0.43,
    ),
  )
    .delay(0.28)
    .delaysync(3 / 16)
    .delayfeedback(0.38)
    .room(0.4);

  const trench = abyss(
    stack(
      sound('pink/2')
        .adsr(0.7, 0.4, 0.8, 0.9)
        .bpf(saw.slow(8).range(280, 1050), 1.5)
        .gain(0.14),
      chord(changes)
        .arp('<[0 ~ 2 3 ~ 1 2 3] [0 2 ~ 3 1 ~ 3 2]>')
        .sound('harp')
        .gate(0.7)
        .chorus(0.38)
        .hpf(260)
        .lpf(4200)
        .pan(0.38)
        .gain(0.26),
    ),
  ).room(0.38);

  const kick = feel(
    stack(
      sound('<[kick!4]!3 [kick!3 [kick ~ kick kick]]>').lpf(4600).shape(0.25).transient(0.26).gain(0.38),
      sound('kick808*4').lpf(120).shape(0.18).gain(0.26),
      note('<[f#2 ~ ~ ~]*2 [g2 ~ ~ ~] [f#2 ~ ~ f#2]>').sound('timpani').lpf(900).gain(0.24),
    ),
    0.003,
    0.06,
    0.73,
  );

  const bass = feel(
    note('<[f#1 ~ f#1 f#2]*4 [g1 ~ g1 g2]*4 [e1 ~ e1 e2]*4 [f#1 ~ f#1 f#2]*4 [f#1 ~ f#1 f#2]*4 [g1 ~ g1 g2]*4 [c#1 ~ c#1 c#2]*4 [[c#1 ~ c#1 c#2]!3 [c#1 e1 g1 b1]]>')
      .sound('sawtooth')
      .ftype('ladder')
      .drive(1.32)
      .gate(0.84)
      .adsr(0.003, 0.11, 0.65, 0.04)
      .hpf(36)
      .lpf(430)
      .lpq(3.2)
      .lpenv(2.6)
      .lpdecay(0.09)
      .velocity('[1 0.72 0.9 1]*4')
      .gain(0.7),
    0.003,
    0.08,
    1.03,
  ).duck(0.55, 0.11);

  const drums = feel(
    stack(
      sound('~ [snareElectronic,cp] ~ [snareElectronic,cp?]').shape(0.22).transient(0.22).gain(0.33),
      sound('~ sd:1 ~ [sd:2?0.5 sd:1]').late(0.002).hpf(280).gain(0.2),
      sound('[hh hh:2 openhat hh:1]*4')
        .cut(1)
        .hpf(2200)
        .velocity('[0.65 0.35 1 0.45]*4')
        .pan(0.58)
        .gain(0.78),
    ),
    0.006,
    0.16,
    1.37,
  )
    .bus(2)
    .room(0.18);

  const reefPulse = abyss(
    feel(
      stack(
        chord(changes)
          .voicing('drop2')
          .struct('<[x@3 x@3 x@2] [x@3 x x@2 x@2]>')
          .sound('marimba')
          .hpf(220)
          .lpf(5400)
          .pan(0.36)
          .gain(0.34),
        chord(changes)
          .voicing('close')
          .struct('<[x ~ x ~ x x ~ x] [x ~ ~ x x ~ x ~]>')
          .sound('pluck')
          .chorus(0.35)
          .hpf(280)
          .lpf(saw.slow(8).range(1600, 4800))
          .pan(0.64)
          .gain(0.26),
      ),
      0.004,
      0.08,
      1.63,
    ),
  )
    .duck(0.45, 0.12)
    .room(0.28);

  const lead = abyss(
    feel(
      degree(`<
        [0@3 1 3@2 4@2] [5@3 4 1@2 0@2] [3@3 4 5@2 7@2] [4@4 ~ 3 1 0]
        [0@3 3 4@2 7@2] [8@3 7 5@2 4@2] [3@3 1 0@2 -1@2] [0@4 ~ 1 3 4]
        [7@3 5 4@2 1@2] [5@3 4 3@2 1@2] [4@3 3 1@2 0@2] [0@3 4 5@2 7@2]
        [8@3 7 5@2 4@2] [5@3 4 3@2 1@2] [7@3 5 4@2 1@2] [7@4 ~ 8 7 4]
      >`)
        .scale('F#4:phrygian')
        .superimpose((x) => x.transpose(12).gain(0.42))
        .sound('supersaw')
        .unison(5)
        .detune(0.18)
        .spread(0.86)
        .phaser(0.45, 0.4, 1200, 2200)
        .triode(0.2)
        .adsr(0.005, 0.16, 0.72, 0.14)
        .gate(0.92)
        .hpf(320)
        .lpf(6400)
        .pan(0.5)
        .gain(0.23),
      0.004,
      0.08,
      1.97,
    ),
  )
    .duck(0.35, 0.11)
    .delay(0.24)
    .delaysync(3 / 16)
    .delayfeedback(0.32)
    .room(0.34);

  const arp = abyss(
    stack(
      chord(changes)
        .arp('<[0 3 2 1 3 2 1 0] [3 1 2 0 3 2 0 1]>*2')
        .add(12)
        .sound('kalimba')
        .hpf(420)
        .lpf(6200)
        .pan(0.32)
        .gain(0.26),
      chord(changes)
        .arp('<[0 3 2 1 3 2 1 0] [3 1 2 0 3 2 0 1]>*2')
        .add(12)
        .sound('pulse')
        .pw(0.28)
        .adsr(0.002, 0.08, 0.12, 0.06)
        .hpf(540)
        .lpf(4400)
        .lpenv(2.1)
        .velocity('[1 0.55 0.85 0.5]*4')
        .pan(saw.range(0.3, 0.72))
        .gain(0.18),
    ),
  )
    .delay(0.26)
    .delaysync(3 / 16)
    .delayfeedback(0.36)
    .room(0.26);

  const surge = stack(
    sound('timpaniRoll').lpf(1800).gain(0.26).during('7-8 15-16'),
    sound('<snare*4 snare*4 snare*8 snare*16>')
      .hpf(saw.range(240, 960))
      .velocity(saw.range(0.35, 1))
      .gain(0.3)
      .during('7-8 15-16'),
    sound('white*16')
      .lpq(4)
      .hpf(saw.range(500, 4200))
      .lpf(saw.range(1600, 12000))
      .velocity(saw.range(0.15, 0.92))
      .gain(0.17)
      .during('7-8 15-16'),
    sound('<crash ~!7>').hpf(400).gain(0.28),
    sound('<gong ~!7>').hpf(110).lpf(3600).gain(0.26).during('8-9'),
  )
    .bus(2)
    .room(0.3);

  return song(
    {
      title: 'Adaptive High Seas & Abyss',
      each: abyss,
      bpm: 142,
      bars: 16,
      seed: 41,
      master: {
        gain: 1.08,
        ceiling: -1,
        compressor: { threshold: -11, ratio: 2.8, attack: 0.01, release: 0.09 },
      },
    },
    {
      subDrone,
      sonar,
      bubbles,
      trench,
      0.35: { kick, bass, drums, reefPulse },
      0.7: { lead, arp, surge },
    },
  );
}
