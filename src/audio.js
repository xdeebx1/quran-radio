import { useSyncExternalStore } from 'react';

export const audio = new class {
  intro = new Audio(`/audio/intro.mp3`);
  voice = new Audio();
  ctx = null;
  analyser = null;
  wired = new WeakSet();
  noiseGain = null;
  voiceGain = null;
  listeners = new Set();
  current = null;
  constructor() {
    this.intro.preload = `auto`, this.voice.preload = `metadata`;
    for (let e of [`play`, `pause`, `ended`, `timeupdate`, `loadedmetadata`]) this.voice.addEventListener(e, () => this.emit());
  }
  subscribe(e) {
    return this.listeners.add(e), () => void this.listeners.delete(e);
  }
  emit() {
    refreshSnapshot();
    this.listeners.forEach(e => e());
  }
  async unlock() {
    try {
      return this.ctx || (this.ctx = new AudioContext(), this.analyser = this.ctx.createAnalyser(), this.analyser.fftSize = 2048, this.analyser.smoothingTimeConstant = 0.6, this.analyser.connect(this.ctx.destination)), this.ctx.state !== `running` && (await Promise.race([this.ctx.resume(), new Promise(e => setTimeout(e, 250))])), this.ctx.state === `running` && (this.wire(this.intro), this.wire(this.voice), this.buildNoise(), !0);
    } catch {
      return !1;
    }
  }
  wire(e) {
    if (!this.ctx || !this.analyser || this.wired.has(e)) return;
    let t = this.ctx.createMediaElementSource(e);
    e === this.voice ? (this.voiceGain = this.ctx.createGain(), t.connect(this.voiceGain).connect(this.analyser)) : t.connect(this.analyser), this.wired.add(e);
  }
  buildNoise() {
    if (!this.ctx || this.noiseGain) return;
    let e = this.ctx,
      t = e.createBuffer(1, e.sampleRate * 2, e.sampleRate),
      n = t.getChannelData(0),
      r = 0;
    for (let e = 0; e < n.length; e++) {
      let t = Math.random() * 2 - 1;
      r = (r + 0.04 * t) / 1.04, n[e] = r * 3.2 + (Math.random() < 8e-4 ? (Math.random() - 0.5) * 0.9 : 0);
    }
    let i = e.createBufferSource();
    i.buffer = t, i.loop = !0;
    let a = e.createBiquadFilter();
    a.type = `bandpass`, a.frequency.value = 1800, a.Q.value = 0.6, this.noiseGain = e.createGain(), this.noiseGain.gain.value = 0, i.connect(a).connect(this.noiseGain).connect(this.analyser), i.start();
  }
  setStatic(e) {
    if (!this.ctx) return;
    let t = this.ctx.currentTime;
    this.noiseGain?.gain.setTargetAtTime(e * 0.22, t, 0.03), this.voiceGain?.gain.setTargetAtTime(1 - e * 0.92, t, 0.05);
  }
  async play(e) {
    this.current !== e && (this.current = e, this.voice.src = e, this.emit());
    try {
      return await this.voice.play(), !0;
    } catch {
      return this.emit(), !1;
    }
  }
  pause() {
    this.voice.pause();
  }
  toggle(e) {
    this.current === e && !this.voice.paused ? this.pause() : this.play(e);
  }
}();
export let snapshot = {
  src: null,
  playing: !1,
  time: 0,
  duration: 0
};
// The snapshot object is only replaced from emit() (media events), never while React reads it.
// Reading live currentTime inside getSnapshot made the value change between React's render and its
// consistency check on Safari, which caused an endless re-render ("Maximum update depth exceeded").
export function refreshSnapshot() {
  let e = audio.voice,
    t = {
      src: audio.current,
      playing: !e.paused,
      time: e.currentTime,
      duration: Number.isFinite(e.duration) ? e.duration : 0
    };
  if (t.src !== snapshot.src || t.playing !== snapshot.playing || t.time !== snapshot.time || t.duration !== snapshot.duration) snapshot = t;
}
export const getSnapshot = () => snapshot;
export const useAudioState = () => useSyncExternalStore(e => audio.subscribe(e), getSnapshot, getSnapshot);
