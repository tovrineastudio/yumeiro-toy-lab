/* ==========================================================================
   YUMEIRO TOY LAB Ver.3.4 — Additional Full-Length Fantasy BGM (4 Tracks)
   & Tailored Phenomenon / Story Sound Effects (5 SEs)
   Pure Web Audio procedural synthesis using boutique acoustic voices:
   Music Box, Celesta, Fairy Harp, Chamber Strings, Wooden Flute,
   Glockenspiel, Crystal Bell, Wooden Marimba, Pizzicato & Brass Resonance.
   ========================================================================== */

const _ = null;

function unpack(seq) {
  const out = [];
  for (const item of seq) {
    if (item === null || item === undefined) {
      out.push(null);
    } else if (Array.isArray(item)) {
      out.push({ m: item[0], d: item[1] });
      for (let i = 1; i < item[1]; i++) out.push(null);
    } else {
      out.push({ m: item, d: 1 });
    }
  }
  return out;
}

export const V34_BGM_METADATA = Object.freeze({
  'story-emotional': {
    id: 'story-emotional',
    title: '受け継がれた夢の記憶',
    bpm: 84,
    bars: 40,
    stepsPerBar: 6,
    durationSec: 85.7,
  },
  'story-hope': {
    id: 'story-hope',
    title: 'これから生まれる夢',
    bpm: 96,
    bars: 40,
    stepsPerBar: 8,
    durationSec: 100.0,
  },
  'lab-night': {
    id: 'lab-night',
    title: '星明かりの研究所',
    bpm: 82,
    bars: 36,
    stepsPerBar: 6,
    durationSec: 79.0,
  },
  'area-mystic': {
    id: 'area-mystic',
    title: '夢の奥深くへ',
    bpm: 90,
    bars: 42,
    stepsPerBar: 6,
    durationSec: 84.0,
  },
});

export const V34_SE_METADATA = Object.freeze({
  'se-phenom-shimmer': { id: 'se-phenom-shimmer', durationSec: 2.0, phenomenon: true },
  'se-phenom-crystal': { id: 'se-phenom-crystal', durationSec: 2.1, phenomenon: true },
  'se-phenom-melody': { id: 'se-phenom-melody', durationSec: 2.0, phenomenon: true },
  'se-story-key': { id: 'se-story-key', durationSec: 1.7, phenomenon: false },
  'se-echo-chime': { id: 'se-echo-chime', durationSec: 2.3, phenomenon: false },
});

/**
 * Build the 4 new Ver.3.4 BGM track definitions wired to audio.mjs voices.
 */
export function createV34Tracks(voices) {
  const {
    playCelesta,
    playMusicBox,
    playHarp,
    playFlute,
    playPizz,
    playMarimba,
    playPadChord,
    playStrings,
    playGlockenspiel,
    playCrystalBell,
    playPerc,
  } = voices;

  /* ========================================================================
     1) story-emotional — 「受け継がれた夢の記憶」
     Key: D Minor / F Major relative warmth | 3/4 Waltz | 84 BPM | 40 bars (~85.7s)
     Form: A1 (0-7) -> A2 (8-15) -> B Warm Memory (16-23) -> C Core Truth (24-31) -> A' Resolve (32-39)
     ======================================================================== */
  const storyEmotionalTrack = {
    id: 'story-emotional',
    title: '受け継がれた夢の記憶',
    bpm: 84,
    stepsPerBar: 6,
    bars: 40,
    swing: 0.015,
    chords: [
      // A1 (bars 0-7): intimate letter opening
      [50, 57, 60, 65], // Dm7
      [46, 53, 57, 62], // Bbmaj7
      [48, 55, 60, 64], // C6
      [41, 53, 57, 60], // Fmaj7
      [43, 50, 55, 58], // Gm7
      [50, 57, 60, 64], // Dm9
      [40, 50, 55, 58], // Em7b5
      [45, 52, 57, 62], // A7sus4
      // A2 (bars 8-15): warm strings enter beneath music box
      [50, 57, 60, 65], // Dm7
      [46, 53, 58, 62], // Bbmaj7
      [48, 55, 58, 64], // C9
      [45, 52, 57, 60], // Am7
      [46, 53, 57, 62], // Bbmaj7
      [43, 50, 55, 58], // Gm7
      [48, 55, 58, 62], // C9sus4
      [45, 52, 57, 61], // A7(b9less warm)
      // B (bars 16-23): Grandmother's gentle smile in F Major
      [53, 60, 64, 69], // Fmaj7
      [48, 55, 60, 64], // C/E
      [50, 57, 60, 65], // Dm7
      [45, 52, 57, 60], // Am7
      [46, 53, 58, 62], // Bbmaj7
      [53, 57, 60, 65], // F/A
      [43, 50, 55, 58], // Gm7
      [48, 55, 58, 62], // C9sus4
      // C (bars 24-31): Truth of the Great Seal — bittersweet tenderness
      [43, 50, 55, 60], // Gm11
      [48, 55, 58, 64], // C9
      [53, 60, 64, 69], // Fmaj7
      [46, 53, 57, 62], // Bbmaj7
      [43, 50, 55, 58], // Gm7
      [45, 52, 57, 62], // A7sus4
      [50, 57, 60, 64], // Dm9
      [48, 55, 60, 62], // Csus2
      // A' (bars 32-39): Inherited memory & quiet determination
      [50, 57, 60, 65], // Dm7
      [46, 53, 57, 62], // Bbmaj7
      [48, 55, 60, 64], // C6
      [53, 60, 64, 69], // Fmaj7
      [43, 50, 55, 58], // Gm7
      [45, 52, 57, 60], // Am7
      [46, 53, 57, 62], // Bbmaj7
      [45, 52, 57, 62], // A9sus4 -> loops seamlessly to Dm7
    ],
    melody: unpack([
      // A1 (8 bars x 6 = 48)
      [74,3],[76,1],[77,2],  [76,3],[74,1],[72,2],
      [72,2],[74,2],[76,2],  [77,4],[72,2],
      [74,3],[72,1],[70,2],  [69,3],[72,1],[74,2],
      [70,2],[72,2],[74,2],  [76,5],_,
      // A2 (8 bars x 6 = 48)
      [74,3],[77,1],[81,2],  [79,3],[77,1],[74,2],
      [76,2],[79,2],[77,2],  [76,4],[72,2],
      [74,2],[77,2],[76,2],  [74,3],[72,1],[70,2],
      [72,3],[74,1],[76,2],  [76,5],_,
      // B (8 bars x 6 = 48): Warm F major glow
      [81,3],[79,1],[77,2],  [76,3],[74,1],[72,2],
      [74,2],[77,2],[81,2],  [79,4],[76,2],
      [77,3],[76,1],[74,2],  [72,3],[74,1],[77,2],
      [74,2],[72,2],[70,2],  [72,4],[74,2],
      // C (8 bars x 6 = 48): Heartfelt core
      [79,3],[77,1],[74,2],  [76,3],[79,1],[81,2],
      [81,2],[84,2],[81,2],  [79,4],[77,2],
      [74,2],[77,2],[79,2],  [76,3],[74,1],[72,2],
      [74,4],[76,2],         [79,4],[76,2],
      // A' (8 bars x 6 = 48): Tender reprise & soft cadence
      [74,3],[76,1],[77,2],  [76,3],[74,1],[72,2],
      [72,2],[74,2],[77,2],  [81,4],[77,2],
      [79,2],[77,2],[74,2],  [76,2],[74,2],[72,2],
      [74,3],[72,1],[69,2],  [72,4],[_,2],
    ]),
    counter: unpack([
      // A1: silent so music box breathes alone
      [_,6],[_,6],[_,6],[_,6], [_,6],[_,6],[_,6],[_,6],
      // A2: soft flute sigh enters on bars 12-15
      [_,6],[_,6],[_,6],[_,6], [69,4],[70,2], [67,4],[70,2], [70,4],[72,2], [69,5],_,
      // B: warm wooden flute counter-melody
      [72,4],[76,2], [72,4],[69,2], [69,4],[74,2], [72,4],[_,2],
      [70,4],[74,2], [69,4],[72,2], [70,4],[67,2], [67,4],[70,2],
      // C: poignant dialogue with melody
      [70,4],[74,2], [72,4],[76,2], [76,4],[77,2], [74,4],[72,2],
      [70,4],[74,2], [72,4],[69,2], [69,4],[72,2], [72,4],[_,2],
      // A': gentle parting echo
      [69,4],[72,2], [70,4],[69,2], [67,4],[72,2], [72,4],[69,2],
      [70,4],[67,2], [69,4],[72,2], [69,4],[65,2], [69,4],[_,2],
    ]),
    step(dest, s, bar, sub, time, stepDur) {
      const chord = this.chords[bar];
      const m = this.melody[s];
      const c = this.counter[s];

      // Warm bowed strings enter from A2 onwards (softest in A1/A' ending)
      if (sub === 0) {
        if (bar >= 8 && bar < 38) {
          const strVel = bar >= 16 && bar < 32 ? 0.068 : 0.052;
          playStrings(dest, chord, time, stepDur * 6.3, strVel, -0.06, 0.48);
        } else {
          playPadChord(dest, chord, time, stepDur * 6.3, 0.038, 0, 0.48);
        }
      }

      // Gentle 3/4 harp cradle arpeggio
      if (sub === 0) playHarp(dest, chord[0], time, stepDur * 4.2, 0.135, -0.32, 0.42);
      if (sub === 2) playHarp(dest, chord[1], time, stepDur * 3.0, 0.095, -0.14, 0.42);
      if (sub === 3 && bar >= 8) playHarp(dest, chord[2], time, stepDur * 2.8, 0.082, 0.04, 0.44);
      if (sub === 4) playHarp(dest, chord[3], time, stepDur * 2.6, 0.088, 0.22, 0.44);

      // Main melody timbre arc
      if (m) {
        const dur = stepDur * Math.max(2.1, m.d * 1.18);
        if (bar < 16) {
          // Antique music box solo -> music box + soft celesta warmth
          playMusicBox(dest, m.m, time, dur, 0.185, 0.14, 0.48);
          if (bar >= 8 && sub === 0) {
            playCelesta(dest, m.m - 12, time + 0.014, stepDur * 2.6, 0.075, -0.18, 0.44);
          }
        } else if (bar < 24) {
          // Warm Celesta lead in B
          playCelesta(dest, m.m, time, dur, 0.175, 0.12, 0.46);
          if (sub === 0) playMusicBox(dest, m.m, time + 0.012, stepDur * 2.4, 0.065, 0.3, 0.52);
        } else if (bar < 32) {
          // Emotional C: intertwined Music Box + Celesta halo
          playMusicBox(dest, m.m, time, dur, 0.175, 0.18, 0.5);
          if (m.d >= 2) playCelesta(dest, m.m, time + 0.015, dur * 0.95, 0.11, -0.16, 0.48);
        } else {
          // A': nostalgic music box return
          playMusicBox(dest, m.m, time, dur, 0.17, 0.1, 0.5);
          if (bar < 38 && sub === 0) playCelesta(dest, m.m, time + 0.018, stepDur * 2.6, 0.07, -0.22, 0.48);
        }
      }

      // Soft wooden flute counter-melody
      if (c && c.m) {
        playFlute(dest, c.m, time, stepDur * c.d * 0.96, 0.092, -0.16, 0.42);
      }

      // Delicate starlight bell accent at phrase hinges
      if ((bar === 16 || bar === 24 || bar === 32) && sub === 0) {
        playCrystalBell(dest, chord[3] + 12, time + 0.02, stepDur * 4.5, 0.055, 0.36, 0.56);
      }
    },
  };

  /* ========================================================================
     2) story-hope — 「これから生まれる夢」
     Key: A Major | 4/4 Graceful Dawn | 96 BPM | 40 bars (100.0s)
     Form: A1 Dawn (0-7) -> A2 Singing Morning (8-15) -> B Circulation (16-23)
           -> C Quiet Promise (24-31) -> A3 Warm Future (32-39)
     ======================================================================== */
  const storyHopeTrack = {
    id: 'story-hope',
    title: 'これから生まれる夢',
    bpm: 96,
    stepsPerBar: 8,
    bars: 40,
    swing: 0.018,
    chords: [
      // A1 (bars 0-7): Soft morning light over the workshop
      [45, 52, 56, 61], // Amaj7
      [44, 52, 56, 59], // E/G#
      [42, 49, 52, 57], // F#m7
      [49, 56, 59, 64], // C#m7
      [50, 57, 61, 66], // Dmaj7
      [49, 57, 61, 64], // A/C#
      [47, 54, 57, 62], // Bm7
      [40, 52, 57, 59], // E9sus4
      // A2 (bars 8-15): Flute enters, bright but tender
      [45, 52, 56, 61], // Amaj7
      [44, 52, 56, 59], // E/G#
      [42, 49, 52, 57], // F#m9
      [49, 56, 59, 64], // C#m7
      [50, 57, 61, 66], // Dmaj7
      [47, 54, 57, 62], // Bm7
      [44, 52, 56, 59], // E6
      [45, 52, 56, 61], // Amaj7
      // B (bars 16-23): Six regions' dreams blooming together
      [50, 57, 61, 66], // Dmaj7
      [52, 56, 59, 64], // E6
      [49, 56, 59, 64], // C#m7
      [42, 49, 52, 57], // F#m7
      [47, 54, 57, 62], // Bm7
      [49, 56, 59, 64], // C#m7
      [50, 57, 61, 66], // Dmaj7
      [52, 57, 59, 64], // E9sus4
      // C (bars 24-31): Intimate reflection on everyday life ahead
      [42, 49, 52, 57], // F#m9
      [50, 57, 61, 66], // Dmaj7
      [45, 52, 56, 61], // Amaj7
      [44, 52, 56, 59], // E/G#
      [47, 54, 57, 62], // Bm7
      [52, 56, 59, 62], // E7
      [45, 52, 56, 61], // Amaj7
      [52, 57, 59, 64], // E9sus4
      // A3 (bars 32-39): Radiant, happy continuation (never bombastic)
      [45, 52, 56, 61], // Amaj7
      [44, 52, 56, 59], // E/G#
      [42, 49, 52, 57], // F#m7
      [49, 56, 59, 64], // C#m7
      [50, 57, 61, 66], // Dmaj7
      [49, 57, 61, 64], // A/C#
      [47, 54, 57, 62], // Bm7
      [52, 57, 59, 64], // E9sus4 -> loops seamlessly to Amaj7
    ],
    melody: unpack([
      // A1 (8 bars x 8 = 64)
      [73,2],76,[80,3],78,76,   [76,3],73,[71,3],_,
      [73,2],76,[78,2],76,73,71,[73,5],[_,2],71,
      [73,2],74,[78,3],76,74,   [73,3],71,[69,3],_,
      [71,2],73,[74,2],76,78,76,[76,5],[_,3],
      // A2 (8 bars x 8 = 64)
      [73,2],76,[81,3],80,76,   [78,3],76,[73,3],_,
      [76,2],78,[80,2],78,76,73,[76,5],[_,2],73,
      [74,2],76,[78,3],76,74,   [73,2],74,[76,2],74,73,71,
      [73,3],76,[78,3],76,      [73,5],[_,3],
      // B (8 bars x 8 = 64): Uplifting circulation melody
      [78,2],80,[81,3],80,78,   [76,3],78,[80,3],_,
      [80,2],81,[83,2],81,80,76,[78,5],[_,2],76,
      [74,2],76,[78,2],80,78,76,[76,2],78,[80,3],78,76,
      [78,2],80,[81,2],80,78,76,[80,5],[_,3],
      // C (8 bars x 8 = 64): Intimate music box & flute breath
      [76,3],73,[71,3],73,      [74,3],76,[78,3],_,
      [81,3],80,[76,3],73,      [71,5],[_,2],73,
      [74,2],76,[78,2],76,74,71,[76,3],74,[71,3],_,
      [73,4],[76,2],78,76,      [76,5],[_,3],
      // A3 (8 bars x 8 = 64): Joyful serene reprise
      [73,2],76,[81,3],80,76,   [78,3],76,[73,3],_,
      [76,2],78,[81,2],80,78,76,[80,5],[_,2],76,
      [78,2],80,[81,3],80,78,   [76,3],73,[69,3],_,
      [71,2],73,[74,2],76,78,80,[76,5],[_,3],
    ]),
    counter: unpack([
      // A1: gentle inner sparkle
      [_,8],[_,8],[_,8],[_,8], [_,8],[_,8],[_,8],[_,8],
      // A2: celesta warm echo
      [69,4],[73,4], [71,4],[76,4], [69,4],[73,4], [71,4],[_,4],
      [74,4],[78,4], [71,4],[74,4], [71,4],[76,4], [73,4],[_,4],
      // B: flowing woodwind & string harmony
      [74,4],[78,4], [76,4],[71,4], [76,4],[80,4], [73,4],[76,4],
      [71,4],[74,4], [73,4],[76,4], [74,4],[78,4], [76,4],[_,4],
      // C: tender low harmony
      [69,4],[73,4], [74,4],[73,4], [73,4],[76,4], [71,4],[_,4],
      [71,4],[74,4], [71,4],[76,4], [69,4],[73,4], [71,4],[_,4],
      // A3: radiant duet harmony
      [73,4],[76,4], [71,4],[76,4], [73,4],[76,4], [71,4],[76,4],
      [74,4],[78,4], [73,4],[76,4], [71,4],[74,4], [71,4],[_,4],
    ]),
    step(dest, s, bar, sub, time, stepDur) {
      const chord = this.chords[bar];
      const m = this.melody[s];
      const c = this.counter[s];

      // Lush chamber strings (softer in A1 and C, fuller in B and A3)
      if (sub === 0) {
        const strVel = bar >= 16 && bar < 24 ? 0.068 : bar >= 32 ? 0.066 : bar >= 24 ? 0.044 : 0.05;
        playStrings(dest, chord, time, stepDur * 8.2, strVel, 0, 0.44);
      }

      // Gentle pizzicato bass in A2, B, A3
      if ((bar >= 8 && bar < 24) || bar >= 32) {
        if (sub === 0) playPizz(dest, chord[0], time, stepDur * 2.2, 0.175, -0.08, 0.14);
        if (sub === 4) playPizz(dest, chord[1], time, stepDur * 2.0, 0.135, -0.04, 0.14);
      }

      // Flowing fairy harp accompaniment
      const harpIdx = [0, 1, 2, 3, 2, 1, 3, 2][sub];
      if (bar < 8 || (bar >= 24 && bar < 32)) {
        // Delicate sparser arpeggio in quiet sections
        if (sub === 0 || sub === 2 || sub === 4 || sub === 6) {
          playHarp(dest, chord[harpIdx], time, stepDur * 2.8, sub === 0 ? 0.125 : 0.09, -0.26 + sub * 0.08, 0.38);
        }
      } else {
        // Sparkling flowing harp on offbeats & rolling chords
        if (sub === 0 || sub === 2 || sub === 3 || sub === 5 || sub === 6) {
          playHarp(dest, chord[harpIdx], time, stepDur * 2.5, sub === 0 ? 0.12 : 0.088, -0.28 + sub * 0.09, 0.38);
        }
      }

      // Main melody orchestration arc
      if (m) {
        const dur = stepDur * Math.max(1.4, m.d * 1.02);
        if (bar < 8) {
          // Dawning Celesta solo
          playCelesta(dest, m.m, time, dur * 1.12, 0.175, 0.1, 0.44);
        } else if (bar < 16) {
          // Morning Flute lead + delicate Celesta highlight
          playFlute(dest, m.m, time, dur, 0.135, 0.05, 0.36);
          if (sub === 0 || sub === 4) playCelesta(dest, m.m, time + 0.01, stepDur * 2.2, 0.08, 0.24, 0.42);
        } else if (bar < 24) {
          // B: Flute + Celesta radiant unison/shimmer
          playFlute(dest, m.m, time, dur, 0.14, -0.04, 0.38);
          playCelesta(dest, m.m, time, dur * 1.05, 0.125, 0.18, 0.42);
        } else if (bar < 32) {
          // C: Intimate Music Box reflection
          playMusicBox(dest, m.m, time, dur * 1.18, 0.17, 0.14, 0.48);
          if (m.d >= 3) playFlute(dest, m.m - 12, time + 0.015, dur * 0.94, 0.075, -0.14, 0.4);
        } else {
          // A3: Warm hopeful full ensemble
          playCelesta(dest, m.m, time, dur * 1.08, 0.155, 0.14, 0.42);
          playFlute(dest, m.m, time, dur, 0.13, -0.06, 0.36);
          if (sub === 0 && bar % 2 === 0) {
            playGlockenspiel(dest, m.m + 12, time + 0.018, stepDur * 2.2, 0.052, 0.34, 0.48);
          }
        }
      }

      // Soft harmony counter-line
      if (c && c.m) {
        if (bar >= 16 && bar < 24) {
          playCelesta(dest, c.m, time, stepDur * 3.2, 0.078, -0.24, 0.42);
        } else if (bar >= 32) {
          playHarp(dest, c.m, time, stepDur * 3.0, 0.085, 0.28, 0.4);
        } else {
          playFlute(dest, c.m, time, stepDur * c.d * 0.92, 0.068, -0.2, 0.38);
        }
      }

      // Subtle fairy brush & chime accents (never march-heavy)
      if ((bar >= 16 && bar < 24) || bar >= 32) {
        if (sub === 2 || sub === 6) playPerc(dest, 'brush', time, 0.02, 0.28);
      }
      if ((bar === 0 || bar === 16 || bar === 32) && sub === 0) {
        playPerc(dest, 'chime', time + 0.02, 0.032, 0.38);
      }
    },
  };

  /* ========================================================================
     3) lab-night — 「星明かりの研究所」
     Key: G Major (Nocturnal Lullaby Waltz variation of labTrack!)
     3/4 Lullaby Waltz | 82 BPM | 36 bars (~79.0s)
     Form: A1 Theme Var (0-7) -> A2 Flute Cradle (8-15) -> B Starry Window (16-23)
           -> C Sleepy Glow (24-31) -> Tag Turnaround (32-35)
     ======================================================================== */
  const labNightTrack = {
    id: 'lab-night',
    title: '星明かりの研究所',
    bpm: 82,
    stepsPerBar: 6,
    bars: 36,
    swing: 0.012,
    chords: [
      // A1 (bars 0-7): Same workshop chord family, softened into night voicings
      [55, 59, 62, 66], // Gmaj7
      [54, 57, 62, 66], // D/F#
      [52, 55, 59, 62], // Em7
      [47, 54, 57, 62], // Bm7
      [48, 55, 59, 64], // Cmaj7
      [47, 55, 59, 62], // G/B
      [45, 52, 55, 60], // Am7
      [50, 57, 60, 64], // D9sus4
      // A2 (bars 8-15)
      [55, 59, 62, 66], // Gmaj7
      [54, 57, 62, 66], // D/F#
      [52, 55, 59, 64], // Em9
      [47, 54, 57, 62], // Bm7
      [48, 55, 59, 64], // Cmaj7
      [45, 52, 55, 60], // Am7
      [50, 57, 60, 64], // D9sus4
      [55, 59, 62, 66], // Gmaj7
      // B (bars 16-23): Looking out the starlit stained glass
      [48, 55, 59, 64], // Cmaj7
      [47, 54, 57, 62], // Bm7
      [45, 52, 55, 60], // Am9
      [55, 59, 62, 66], // Gmaj7
      [52, 55, 59, 64], // Em9
      [47, 54, 57, 62], // Bm7
      [45, 52, 55, 60], // Am7
      [50, 57, 60, 64], // D9sus4
      // C (bars 24-31): Cozy drowsy lantern warmth
      [52, 55, 59, 62], // Em7
      [48, 55, 59, 64], // Cmaj7
      [55, 59, 62, 66], // Gmaj7
      [54, 57, 62, 66], // D/F#
      [45, 52, 55, 60], // Am7
      [47, 54, 57, 62], // Bm7
      [48, 55, 59, 64], // Cmaj7
      [50, 57, 60, 64], // D13sus4
      // Tag (bars 32-35): Gentle cradle cadence back to bar 0
      [55, 59, 62, 66], // Gmaj7
      [52, 55, 59, 64], // Em9
      [45, 52, 55, 60], // Am9
      [50, 57, 60, 64], // D9sus4
    ],
    melody: unpack([
      // A1 (8 bars x 6 = 48): Workshop theme (B-D-G-F#-E-D / D-B-A) in lullaby 3/4!
      [71,2],[74,2],[79,2],  [78,3],[76,1],[74,2],
      [74,3],[71,1],[69,2],  [71,5],_,
      [76,2],[79,2],[78,2],  [74,3],[71,1],[67,2],
      [71,2],[72,2],[74,2],  [74,5],_,
      // A2 (8 bars x 6 = 48): Singing wooden flute lullaby variation
      [71,2],[74,2],[79,2],  [81,3],[78,1],[74,2],
      [76,2],[74,2],[71,2],  [74,4],[71,2],
      [72,2],[74,2],[76,2],  [74,2],[72,2],[69,2],
      [71,3],[74,1],[72,2],  [71,5],_,
      // B (8 bars x 6 = 48): Twinkling music-box starlight bridge
      [76,3],[74,1],[72,2],  [74,3],[71,1],[67,2],
      [72,2],[74,2],[76,2],  [74,5],_,
      [79,3],[78,1],[74,2],  [76,3],[74,1],[71,2],
      [72,2],[71,2],[69,2],  [74,5],_,
      // C (8 bars x 6 = 48): Warm sleepy interlude
      [74,3],[71,1],[67,2],  [72,3],[74,1],[76,2],
      [79,3],[76,1],[74,2],  [74,4],[71,2],
      [72,2],[74,2],[76,2],  [74,3],[71,1],[69,2],
      [72,2],[74,2],[76,2],  [74,5],_,
      // Tag (4 bars x 6 = 24): Rocking lullaby dissolve
      [71,3],[74,1],[79,2],  [76,3],[74,1],[71,2],
      [72,3],[71,1],[69,2],  [74,4],[_,2],
    ]),
    counter: unpack([
      // A1: quiet
      [_,6],[_,6],[_,6],[_,6], [_,6],[_,6],[_,6],[_,6],
      // A2: soft celesta counter echoes
      [67,4],[71,2], [69,4],[74,2], [71,4],[67,2], [66,4],[_,2],
      [67,4],[72,2], [69,4],[67,2], [69,4],[72,2], [67,4],[_,2],
      // B: gentle flute lullaby hum
      [72,4],[67,2], [71,4],[66,2], [69,4],[72,2], [71,4],[_,2],
      [71,4],[74,2], [71,4],[66,2], [69,4],[72,2], [69,4],[_,2],
      // C: soft breathing woodwind
      [67,4],[71,2], [67,4],[72,2], [71,4],[67,2], [66,4],[_,2],
      [69,4],[72,2], [71,4],[66,2], [67,4],[72,2], [69,4],[_,2],
      // Tag: warm closing harmony
      [67,4],[71,2], [67,4],[71,2], [69,4],[67,2], [69,4],[_,2],
    ]),
    step(dest, s, bar, sub, time, stepDur) {
      const chord = this.chords[bar];
      const m = this.melody[s];
      const c = this.counter[s];

      // Velvet cradle pad / whisper strings
      if (sub === 0) {
        if (bar >= 16 && bar < 32) {
          playStrings(dest, chord, time, stepDur * 6.3, 0.048, 0, 0.5);
        } else {
          playPadChord(dest, chord, time, stepDur * 6.4, 0.044, 0, 0.5);
        }
      }

      // Soft rolling lullaby harp (waltz 1-2-3)
      if (sub === 0) playHarp(dest, chord[0], time, stepDur * 3.8, 0.12, -0.3, 0.42);
      if (sub === 2) playHarp(dest, chord[1], time, stepDur * 2.8, 0.085, -0.1, 0.42);
      if (sub === 4) playHarp(dest, chord[2], time, stepDur * 2.6, 0.08, 0.16, 0.44);

      // Main melody: Celesta -> Wooden Flute -> Music Box -> Celesta+Flute lullaby
      if (m) {
        const dur = stepDur * Math.max(2.1, m.d * 1.18);
        if (bar < 8) {
          playCelesta(dest, m.m, time, dur, 0.16, 0.1, 0.48);
          if (sub === 0) playMusicBox(dest, m.m, time + 0.014, stepDur * 2.5, 0.06, 0.28, 0.52);
        } else if (bar < 16) {
          playFlute(dest, m.m, time, stepDur * m.d * 0.96, 0.125, -0.05, 0.42);
        } else if (bar < 24) {
          playMusicBox(dest, m.m, time, dur, 0.175, 0.16, 0.52);
        } else if (bar < 32) {
          playCelesta(dest, m.m, time, dur, 0.145, 0.12, 0.48);
          if (m.d >= 3) playFlute(dest, m.m - 12, time + 0.02, stepDur * m.d * 0.92, 0.078, -0.16, 0.44);
        } else {
          playMusicBox(dest, m.m, time, dur, 0.155, 0.08, 0.52);
          if (sub === 0) playCelesta(dest, m.m, time + 0.016, stepDur * 3.0, 0.075, -0.18, 0.5);
        }
      }

      // Soft counter voice
      if (c && c.m) {
        if (bar >= 8 && bar < 16) {
          playCelesta(dest, c.m, time, stepDur * 3.4, 0.078, 0.22, 0.48);
        } else {
          playFlute(dest, c.m, time, stepDur * c.d * 0.95, 0.072, -0.2, 0.44);
        }
      }

      // Very gentle antique workshop clockwork pulse on select beats (quiet!)
      if ((bar < 16 || bar >= 32) && sub === 3 && bar % 2 === 0) {
        playPerc(dest, 'tick', time, 0.018, 0.34);
      }
      if ((bar === 16 || bar === 24) && sub === 0) {
        playCrystalBell(dest, chord[3] + 12, time + 0.02, stepDur * 4.0, 0.042, -0.34, 0.58);
      }
    },
  };

  /* ========================================================================
     4) area-mystic — 「夢の奥深くへ」
     Key: E Dorian / G Major Modal Mystery | 6/8 Flowing | 90 BPM | 42 bars (84.0s)
     Form: A1 Entrance (0-7) -> A2 Shimmering Depth (8-15) -> B Luminous Wonder (16-23)
           -> C Deep Resonance (24-31) -> A' Reprise (32-39) -> Turnaround (40-41)
     ======================================================================== */
  const areaMysticTrack = {
    id: 'area-mystic',
    title: '夢の奥深くへ',
    bpm: 90,
    stepsPerBar: 6,
    bars: 42,
    swing: 0,
    chords: [
      // A1 (bars 0-7): E Dorian crystalline entrance
      [40, 47, 50, 54, 59], // Em9
      [48, 55, 59, 62, 66], // Cmaj7#11
      [50, 57, 61, 64, 66], // Dmaj9
      [47, 54, 57, 61, 64], // Bm11
      [45, 52, 55, 59, 64], // Am9
      [40, 47, 50, 55, 59], // Em7
      [48, 55, 59, 62, 64], // Cmaj9
      [47, 54, 57, 61, 64], // B7sus4
      // A2 (bars 8-15)
      [40, 47, 50, 54, 59], // Em9
      [48, 55, 59, 62, 66], // Cmaj7#11
      [43, 50, 54, 57, 59], // Gmaj9
      [42, 49, 52, 57, 61], // F#m7
      [45, 52, 55, 59, 64], // Am9
      [47, 54, 57, 62, 66], // Bm7
      [48, 55, 59, 62, 66], // Cmaj7#11
      [47, 54, 57, 61, 64], // B7sus4
      // B (bars 16-23): Luminous wonder in G/C Lydian
      [48, 55, 59, 62, 66], // Cmaj7#11
      [50, 57, 61, 64, 66], // D6/9
      [47, 54, 57, 62, 66], // Bm7
      [40, 47, 50, 54, 59], // Em9
      [45, 52, 55, 59, 64], // Am9
      [47, 54, 57, 62, 66], // Bm7
      [48, 55, 59, 62, 64], // Cmaj9
      [50, 57, 60, 64, 67], // D9sus4
      // C (bars 24-31): Deep dream resonance
      [45, 52, 55, 59, 64], // Am9
      [42, 48, 52, 57, 60], // F#m7b5
      [47, 54, 57, 61, 64], // Bm9
      [40, 47, 50, 54, 59], // Em9
      [48, 55, 59, 62, 64], // Cmaj9
      [45, 52, 55, 59, 62], // Am11
      [42, 48, 52, 57, 60], // F#m7b5
      [47, 54, 57, 61, 64], // B7sus4
      // A' (bars 32-39): Intertwined mystic reprise
      [40, 47, 50, 54, 59], // Em9
      [48, 55, 59, 62, 66], // Cmaj7#11
      [50, 57, 61, 64, 66], // Dmaj9
      [47, 54, 57, 61, 64], // Bm11
      [45, 52, 55, 59, 64], // Am9
      [47, 54, 57, 62, 66], // Bm7
      [48, 55, 59, 62, 64], // Cmaj9
      [40, 47, 50, 54, 59], // Em9
      // Turnaround (bars 40-41): Crystalline mist dissolve back to Em9
      [48, 55, 59, 62, 66], // Cmaj7#11
      [47, 54, 57, 61, 64], // B9sus4
    ],
    melody: unpack([
      // A1 (8 bars x 6 = 48)
      [76,3],[78,1],[79,2],  [78,3],[74,1],[71,2],
      [73,3],[74,1],[78,2],  [76,5],_,
      [79,3],[78,1],[76,2],  [74,3],[71,1],[67,2],
      [71,2],[74,2],[76,2],  [78,5],_,
      // A2 (8 bars x 6 = 48)
      [76,3],[79,1],[83,2],  [81,3],[78,1],[76,2],
      [79,2],[78,2],[74,2],  [73,4],[71,2],
      [76,3],[74,1],[71,2],  [74,3],[76,1],[78,2],
      [79,2],[78,2],[74,2],  [76,5],_,
      // B (8 bars x 6 = 48): Soaring curiosity
      [83,3],[81,1],[79,2],  [78,3],[76,1],[74,2],
      [78,2],[79,2],[83,2],  [81,4],[76,2],
      [79,3],[76,1],[74,2],  [76,3],[78,1],[79,2],
      [83,2],[81,2],[79,2],  [78,5],_,
      // C (8 bars x 6 = 48): Spacious bell contemplation
      [76,4],[79,2],         [78,4],[76,2],
      [74,3],[76,1],[78,2],  [76,5],_,
      [79,4],[76,2],         [74,4],[72,2],
      [71,3],[72,1],[74,2],  [76,5],_,
      // A' (8 bars x 6 = 48): Full mystic reprise
      [76,3],[78,1],[79,2],  [83,3],[81,1],[78,2],
      [76,2],[78,2],[81,2],  [78,4],[74,2],
      [76,3],[74,1],[71,2],  [74,3],[76,1],[78,2],
      [79,3],[78,1],[74,2],  [76,5],_,
      // Turnaround (2 bars x 6 = 12)
      [79,3],[78,1],[74,2],  [73,4],[_,2],
    ]),
    counter: unpack([
      // A1: sparse bell echo
      [_,6],[_,6],[_,6],[_,6], [_,6],[_,6],[_,6],[_,6],
      // A2: soft wooden flute drift
      [71,4],[74,2], [71,4],[74,2], [71,4],[67,2], [69,4],[_,2],
      [72,4],[76,2], [71,4],[74,2], [71,4],[76,2], [71,4],[_,2],
      // B: flute counter-soar
      [76,4],[79,2], [74,4],[78,2], [74,4],[71,2], [71,4],[74,2],
      [72,4],[76,2], [74,4],[78,2], [76,4],[79,2], [74,4],[_,2],
      // C: deep luminous wooden flute
      [72,4],[76,2], [72,4],[69,2], [71,4],[74,2], [71,4],[_,2],
      [71,4],[76,2], [72,4],[69,2], [69,4],[72,2], [71,4],[_,2],
      // A' + Turnaround
      [71,4],[74,2], [71,4],[76,2], [74,4],[78,2], [71,4],[_,2],
      [72,4],[76,2], [71,4],[74,2], [71,4],[76,2], [71,4],[_,2],
      [71,4],[74,2], [71,4],[_,2],
    ]),
    step(dest, s, bar, sub, time, stepDur) {
      const chord = this.chords[bar];
      const m = this.melody[s];
      const c = this.counter[s];

      // Airy mystic pad + bowed strings depth
      if (sub === 0) {
        playPadChord(dest, chord.slice(0, 4), time, stepDur * 6.5, bar >= 24 && bar < 32 ? 0.062 : 0.05, 0, 0.52);
        if (bar >= 16 && bar < 40) {
          playStrings(dest, chord.slice(1, 5), time, stepDur * 6.4, 0.042, 0.08, 0.5);
        }
      }

      // Flowing 6/8 fairy harp ripple (continuous depth)
      const arpIdx = [0, 1, 2, 4, 3, 2][sub];
      const pan = -0.36 + sub * 0.14;
      playHarp(dest, chord[arpIdx], time, stepDur * 3.2, sub === 0 ? 0.13 : 0.088, pan, 0.46);

      // Crystalline melody: Glockenspiel & Crystal Bell with Flute warmth
      if (m) {
        const dur = stepDur * Math.max(2.1, m.d * 1.2);
        if (bar < 8) {
          playGlockenspiel(dest, m.m, time, dur, 0.145, 0.18, 0.5);
          if (sub === 0) playCrystalBell(dest, m.m, time + 0.015, dur * 1.15, 0.07, -0.22, 0.56);
        } else if (bar < 16) {
          playGlockenspiel(dest, m.m, time, dur, 0.135, 0.22, 0.5);
          playCelesta(dest, m.m, time + 0.01, dur, 0.1, -0.14, 0.48);
        } else if (bar < 24) {
          // Luminous wonder B
          playCelesta(dest, m.m, time, dur, 0.15, 0.14, 0.48);
          playGlockenspiel(dest, m.m, time + 0.012, stepDur * 2.2, 0.085, 0.32, 0.52);
        } else if (bar < 32) {
          // Spacious C: Crystal Bell solo resonance
          playCrystalBell(dest, m.m, time, dur * 1.3, 0.14, 0.16, 0.58);
          if (m.d >= 3) playMusicBox(dest, m.m + 12, time + 0.04, stepDur * 2.4, 0.042, -0.32, 0.58);
        } else {
          // A' & Turnaround
          playGlockenspiel(dest, m.m, time, dur, 0.135, 0.2, 0.5);
          if (bar < 40) playCelesta(dest, m.m, time + 0.012, dur, 0.105, -0.14, 0.48);
        }
      }

      // Soft mystical flute counter-line
      if (c && c.m) {
        playFlute(dest, c.m, time, stepDur * c.d * 0.96, 0.095, -0.18, 0.46);
      }

      // Subtle crystalline high-bell dust on select bars
      if (sub === 3 && bar % 4 === 1) {
        playCrystalBell(dest, chord[4] + 12, time, stepDur * 3.4, 0.048, 0.38, 0.6);
      }
      if (sub === 0 && (bar === 0 || bar === 16 || bar === 24 || bar === 32)) {
        playPerc(dest, 'chime', time + 0.02, 0.03, -0.38);
      }
    },
  };

  return {
    'story-emotional': storyEmotionalTrack,
    'story-hope': storyHopeTrack,
    'lab-night': labNightTrack,
    'area-mystic': areaMysticTrack,
  };
}

/**
 * Render one of the 5 Ver.3.4 sound effects onto `dest`.
 * Returns true if handled, false otherwise.
 */
export function playV34SoundEffect(type, dest, t, voices, scale = 1.0) {
  const {
    playCelesta,
    playMusicBox,
    playHarp,
    playMarimba,
    playPadChord,
    playStrings,
    playGlockenspiel,
    playCrystalBell,
    playBrassResonance,
    playPerc,
  } = voices;

  const v = (val) => val * scale;

  switch (type) {
    case 'se-phenom-shimmer': {
      // 1.5~2.5s (~2.0s): Star / light / flower phenomenon — delicate harp flutter & glockenspiel sparkle
      const harpNotes = [78, 81, 83, 86, 88, 90];
      harpNotes.forEach((m, i) => {
        playHarp(dest, m, t + i * 0.075, 0.85, v(0.145 - i * 0.008), -0.34 + i * 0.14, 0.48);
      });
      [86, 90, 93].forEach((m, i) => {
        playGlockenspiel(dest, m, t + 0.24 + i * 0.14, 1.15, v(0.115 - i * 0.012), 0.28 - i * 0.22, 0.56);
      });
      playPadChord(dest, [66, 73, 78], t + 0.06, 1.55, v(0.045), 0, 0.54);
      playPerc(dest, 'chime', t + 0.46, v(0.048), 0.3);
      return true;
    }

    case 'se-phenom-crystal': {
      // 1.5~2.5s (~2.1s): Crystal / rainbow / cloud phenomenon — transparent crystal bell resonance
      const bellChord = [76, 83, 88, 90, 95];
      bellChord.forEach((m, i) => {
        const dt = i * 0.11;
        playCrystalBell(dest, m, t + dt, 1.45 - i * 0.06, v(0.135 - i * 0.01), -0.35 + i * 0.18, 0.6);
      });
      playGlockenspiel(dest, 92, t + 0.52, 1.25, v(0.088), 0.26, 0.58);
      playPadChord(dest, [64, 71, 76, 80], t + 0.08, 1.65, v(0.048), 0, 0.56);
      return true;
    }

    case 'se-phenom-melody': {
      // 1.5~2.5s (~2.0s): Song / bubble / carousel phenomenon — warm music box & wooden marimba phrase
      const phrase = [
        [79, 0.0, 0.55],
        [83, 0.12, 0.55],
        [86, 0.24, 0.6],
        [88, 0.37, 0.65],
        [86, 0.51, 0.55],
        [91, 0.66, 1.2],
      ];
      phrase.forEach(([m, dt, dur], i) => {
        playMusicBox(dest, m, t + dt, dur, v(0.165), -0.26 + i * 0.11, 0.5);
        if (i % 2 === 0) {
          playMarimba(dest, m - 12, t + dt + 0.015, 0.34, v(0.13), 0.22 - i * 0.08, 0.28);
        }
      });
      playHarp(dest, 67, t + 0.24, 1.15, v(0.115), -0.2, 0.42);
      playHarp(dest, 74, t + 0.66, 1.15, v(0.11), 0.2, 0.44);
      return true;
    }

    case 'se-story-key': {
      // 1.2~2.0s (~1.7s): Letter open / Heart Magic Key / Research confirm / Monograph complete
      // Warm brass key resonance blooming into affectionate golden Celesta & Harp major-9th chord
      playBrassResonance(dest, 62, t, 1.15, v(0.17), -0.12, 0.42);
      playBrassResonance(dest, 69, t + 0.08, 1.1, v(0.145), 0.12, 0.44);
      const chord = [74, 78, 81, 86, 88];
      chord.forEach((m, i) => {
        playHarp(dest, m - 12, t + 0.18 + i * 0.055, 0.95, v(0.135), -0.28 + i * 0.14, 0.44);
        playCelesta(dest, m, t + 0.22 + i * 0.065, 1.15, v(0.165 - i * 0.01), -0.2 + i * 0.1, 0.5);
      });
      playStrings(dest, [62, 66, 69, 73], t + 0.14, 1.35, v(0.065), 0, 0.52);
      playPerc(dest, 'chime', t + 0.54, v(0.055), 0.24);
      return true;
    }

    case 'se-echo-chime': {
      // 1.8~2.5s (~2.3s): Celestia's dream echo — distant silver bell toll & misty luminous tail
      playStrings(dest, [64, 69, 73, 76], t + 0.04, 1.95, v(0.058), 0, 0.62);
      playCrystalBell(dest, 81, t, 2.0, v(0.145), -0.22, 0.66);
      playCrystalBell(dest, 88, t + 0.16, 1.95, v(0.125), 0.24, 0.68);
      playCrystalBell(dest, 93, t + 0.36, 1.8, v(0.095), -0.1, 0.7);
      playMusicBox(dest, 88, t + 0.52, 1.5, v(0.085), 0.32, 0.64);
      playHarp(dest, 69, t + 0.12, 1.6, v(0.095), -0.32, 0.56);
      return true;
    }

    default:
      return false;
  }
}
