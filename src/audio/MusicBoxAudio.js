// Pure Web Audio API polyphonic crystal music-box / celesta engine
// Zero external MP3 dependencies — instant start on mobile WeChat & Safari

const NOTE_FREQ = {
  C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.0, A3: 220.0, Bb3: 233.08, B3: 246.94,
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, Bb4: 466.16, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0, Bb5: 932.33, B5: 987.77,
  C6: 1046.5, D6: 1174.66, E6: 1318.51, F6: 1396.91, G6: 1567.98, A6: 1760.0
};

// Dreamy holiday & friendship medley in F Major (beat-timed)
// Part A: "We Wish You a Merry Christmas" (gentle 3/4 waltz box)
// Part B: "Auld Lang Syne" (友谊地久天长, warm nostalgic 4/4 box)
const SCORE = [
  // --- Part A: We Wish You a Merry Christmas ---
  { beat: 0.0, m: 'C5', h: ['F3', 'C4'], dur: 1.0 },
  { beat: 1.0, m: 'F5', h: ['F3', 'A3', 'C4'], dur: 1.0 },
  { beat: 2.0, m: 'F5', dur: 0.5 },
  { beat: 2.5, m: 'G5', dur: 0.5 },
  { beat: 3.0, m: 'F5', dur: 0.5 },
  { beat: 3.5, m: 'E5', dur: 0.5 },
  { beat: 4.0, m: 'D5', h: ['Bb3', 'F4'], dur: 1.0 },
  { beat: 5.0, m: 'D5', h: ['Bb3', 'D4'], dur: 1.0 },
  { beat: 6.0, m: 'D5', dur: 1.0 },

  { beat: 7.0, m: 'G5', h: ['G3', 'D4', 'Bb4'], dur: 1.0 },
  { beat: 8.0, m: 'G5', dur: 0.5 },
  { beat: 8.5, m: 'A5', dur: 0.5 },
  { beat: 9.0, m: 'G5', dur: 0.5 },
  { beat: 9.5, m: 'F5', dur: 0.5 },
  { beat: 10.0, m: 'E5', h: ['C4', 'G4'], dur: 1.0 },
  { beat: 11.0, m: 'C5', h: ['C4', 'E4'], dur: 1.0 },
  { beat: 12.0, m: 'C5', dur: 1.0 },

  { beat: 13.0, m: 'A5', h: ['A3', 'E4', 'C5'], dur: 1.0 },
  { beat: 14.0, m: 'A5', dur: 0.5 },
  { beat: 14.5, m: 'Bb5', dur: 0.5 },
  { beat: 15.0, m: 'A5', dur: 0.5 },
  { beat: 15.5, m: 'G5', dur: 0.5 },
  { beat: 16.0, m: 'F5', h: ['D4', 'A4'], dur: 1.0 },
  { beat: 17.0, m: 'D5', h: ['Bb3', 'F4'], dur: 1.0 },
  { beat: 18.0, m: 'C5', dur: 0.5 },
  { beat: 18.5, m: 'C5', dur: 0.5 },

  { beat: 19.0, m: 'D5', h: ['G3', 'D4', 'Bb4'], dur: 1.0 },
  { beat: 20.0, m: 'G5', h: ['C4', 'G4'], dur: 1.0 },
  { beat: 21.0, m: 'E5', h: ['C4', 'Bb4'], dur: 1.0 },
  { beat: 22.0, m: 'F5', h: ['F3', 'C4', 'A4'], dur: 2.2 },

  // Sparkle bridge arpeggio
  { beat: 24.5, m: 'C6', dur: 0.5 },
  { beat: 25.0, m: 'A5', dur: 0.5 },
  { beat: 25.5, m: 'F5', dur: 0.5 },

  // --- Part B: Auld Lang Syne (友谊地久天长) ---
  { beat: 26.5, m: 'C5', dur: 1.0 },
  { beat: 27.5, m: 'F5', h: ['F3', 'C4', 'A4'], dur: 1.5 },
  { beat: 29.0, m: 'F5', dur: 0.5 },
  { beat: 29.5, m: 'F5', dur: 1.0 },
  { beat: 30.5, m: 'A5', h: ['F3', 'C4'], dur: 1.0 },

  { beat: 31.5, m: 'G5', h: ['C4', 'G4', 'Bb4'], dur: 1.5 },
  { beat: 33.0, m: 'F5', dur: 0.5 },
  { beat: 33.5, m: 'G5', dur: 1.0 },
  { beat: 34.5, m: 'A5', h: ['C4', 'E4'], dur: 1.0 },

  { beat: 35.5, m: 'F5', h: ['D4', 'A4'], dur: 1.5 },
  { beat: 37.0, m: 'F5', dur: 0.5 },
  { beat: 37.5, m: 'A5', h: ['F3', 'C4'], dur: 1.0 },
  { beat: 38.5, m: 'C6', dur: 1.0 },
  { beat: 39.5, m: 'D6', h: ['Bb3', 'F4', 'Bb4'], dur: 2.5 },

  { beat: 42.0, m: 'D6', dur: 1.0 },
  { beat: 43.0, m: 'C6', h: ['F3', 'C4', 'A4'], dur: 1.5 },
  { beat: 44.5, m: 'A5', dur: 0.5 },
  { beat: 45.0, m: 'A5', dur: 1.0 },
  { beat: 46.0, m: 'F5', h: ['D4', 'A4'], dur: 1.0 },

  { beat: 47.0, m: 'G5', h: ['G3', 'D4', 'Bb4'], dur: 1.5 },
  { beat: 48.5, m: 'F5', dur: 0.5 },
  { beat: 49.0, m: 'G5', h: ['C4', 'G4'], dur: 1.0 },
  { beat: 50.0, m: 'A5', dur: 0.5 },
  { beat: 50.5, m: 'G5', dur: 0.5 },

  { beat: 51.0, m: 'F5', h: ['Bb3', 'F4'], dur: 1.5 },
  { beat: 52.5, m: 'D5', dur: 0.5 },
  { beat: 53.0, m: 'D5', h: ['G3', 'D4'], dur: 1.0 },
  { beat: 54.0, m: 'C5', h: ['C4', 'G4'], dur: 1.0 },
  { beat: 55.0, m: 'F5', h: ['F3', 'C4', 'A4', 'C5'], dur: 3.0 }
];

const TOTAL_BEATS = 59.0;
const TEMPO_BPM = 94;
const SECONDS_PER_BEAT = 60 / TEMPO_BPM;

export class MusicBoxAudio {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.dryGain = null;
    this.wetGain = null;
    this.muted = false;
    this.started = false;
    this.timerId = null;
    this.nextLoopStart = 0;
    this.noteCursor = 0;

    this._onVisibilityChange = this._handleVisibilityChange.bind(this);
    document.addEventListener('visibilitychange', this._onVisibilityChange);
  }

  _initContext() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = this.muted ? 0 : 0.72;
    this.masterGain.connect(this.ctx.destination);

    this.dryGain = this.ctx.createGain();
    this.dryGain.gain.value = 0.68;
    this.dryGain.connect(this.masterGain);

    // Procedural dreamy stereo reverb impulse (2.2s soft shimmering tail)
    const convolver = this.ctx.createConvolver();
    convolver.buffer = this._createReverbImpulse(2.2, 2.8);

    const reverbFilter = this.ctx.createBiquadFilter();
    reverbFilter.type = 'lowpass';
    reverbFilter.frequency.value = 3400;

    this.wetGain = this.ctx.createGain();
    this.wetGain.gain.value = 0.42;

    this.wetGain.connect(convolver);
    convolver.connect(reverbFilter);
    reverbFilter.connect(this.masterGain);
  }

  _createReverbImpulse(durationSec, decay) {
    const sampleRate = this.ctx.sampleRate;
    const length = Math.floor(sampleRate * durationSec);
    const buffer = this.ctx.createBuffer(2, length, sampleRate);
    for (let ch = 0; ch < 2; ch += 1) {
      const data = buffer.getChannelData(ch);
      let prev = 0;
      for (let i = 0; i < length; i += 1) {
        const env = Math.pow(1 - i / length, decay);
        const white = Math.random() * 2 - 1;
        prev = prev * 0.45 + white * 0.55;
        data[i] = prev * env * 0.45;
      }
    }
    return buffer;
  }

  unlockAndPlay() {
    this._initContext();
    if (!this.ctx) return;

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    if (!this.started) {
      this.started = true;
      this.noteCursor = 0;
      this.nextLoopStart = this.ctx.currentTime + 0.55;
      this._startScheduler();
    }
  }

  _startScheduler() {
    if (this.timerId) clearInterval(this.timerId);
    const lookaheadSec = 0.25;

    this.timerId = setInterval(() => {
      if (!this.ctx || this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime;

      while (true) {
        const event = SCORE[this.noteCursor];
        const eventTime = this.nextLoopStart + event.beat * SECONDS_PER_BEAT;
        if (eventTime > now + lookaheadSec) break;

        if (eventTime >= now - 0.05) {
          this._playCelestaNote(NOTE_FREQ[event.m], eventTime, 0.22, event.dur * SECONDS_PER_BEAT + 1.4);
          if (event.h) {
            event.h.forEach((noteName, idx) => {
              const freq = NOTE_FREQ[noteName];
              if (freq) {
                this._playWarmHarp(freq, eventTime + idx * 0.032, 0.095, 2.3);
              }
            });
          }
        }

        this.noteCursor += 1;
        if (this.noteCursor >= SCORE.length) {
          this.noteCursor = 0;
          this.nextLoopStart += TOTAL_BEATS * SECONDS_PER_BEAT;
        }
      }
    }, 65);
  }

  _playCelestaNote(freq, startTime, velocity, releaseSec) {
    if (!this.ctx || !freq) return;
    const endTime = startTime + releaseSec;

    // Fundamental crystal sine
    const osc1 = this.ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, startTime);

    const g1 = this.ctx.createGain();
    g1.gain.setValueAtTime(0.0001, startTime);
    g1.gain.linearRampToValueAtTime(velocity, startTime + 0.006);
    g1.gain.exponentialRampToValueAtTime(0.0001, endTime);

    // 2nd harmonic soft bell shimmer
    const osc2 = this.ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, startTime);

    const g2 = this.ctx.createGain();
    g2.gain.setValueAtTime(0.0001, startTime);
    g2.gain.linearRampToValueAtTime(velocity * 0.18, startTime + 0.004);
    g2.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.min(0.65, releaseSec * 0.45));

    // Tiny music-box tine metallic ping
    const osc3 = this.ctx.createOscillator();
    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(freq * 5.04, startTime);

    const g3 = this.ctx.createGain();
    g3.gain.setValueAtTime(0.0001, startTime);
    g3.gain.linearRampToValueAtTime(velocity * 0.06, startTime + 0.002);
    g3.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.075);

    osc1.connect(g1);
    osc2.connect(g2);
    osc3.connect(g3);

    g1.connect(this.dryGain);
    g1.connect(this.wetGain);
    g2.connect(this.dryGain);
    g2.connect(this.wetGain);
    g3.connect(this.dryGain);

    osc1.start(startTime);
    osc2.start(startTime);
    osc3.start(startTime);
    osc1.stop(endTime + 0.02);
    osc2.stop(startTime + 0.72);
    osc3.stop(startTime + 0.1);
  }

  _playWarmHarp(freq, startTime, velocity, releaseSec) {
    if (!this.ctx || !freq) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(velocity, startTime + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + releaseSec);

    osc.connect(gain);
    gain.connect(this.dryGain);
    gain.connect(this.wetGain);

    osc.start(startTime);
    osc.stop(startTime + releaseSec + 0.02);
  }

  playIgniteGlissando() {
    this._initContext();
    if (!this.ctx || this.muted) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    const scale = ['F5', 'G5', 'A5', 'C6', 'D6', 'F6', 'A6'];
    const now = this.ctx.currentTime + 0.02;
    scale.forEach((n, idx) => {
      this._playCelestaNote(NOTE_FREQ[n], now + idx * 0.085, 0.16, 1.85);
    });
  }

  playFireworkChime() {
    if (!this.ctx || this.muted || this.ctx.state !== 'running') return;
    const pool = ['C6', 'D6', 'E6', 'F6', 'G6', 'A6'];
    const now = this.ctx.currentTime;
    const pickCount = 3;
    for (let i = 0; i < pickCount; i += 1) {
      const note = pool[Math.floor(Math.random() * pool.length)];
      this._playCelestaNote(NOTE_FREQ[note], now + i * 0.045, 0.095, 1.15);
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 0.72, now, 0.06);
      if (!this.muted && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    }
    return this.muted;
  }

  isMuted() {
    return this.muted;
  }

  _handleVisibilityChange() {
    if (!this.ctx || !this.started) return;
    if (document.hidden) {
      if (this.ctx.state === 'running') {
        this.ctx.suspend().catch(() => {});
      }
    } else if (!this.muted && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  dispose() {
    document.removeEventListener('visibilitychange', this._onVisibilityChange);
    if (this.timerId) clearInterval(this.timerId);
    if (this.ctx) {
      this.ctx.close().catch(() => {});
    }
  }
}
