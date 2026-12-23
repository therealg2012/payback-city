// Tiny procedural audio engine. No sample files: everything is synthesized in the browser.

function midiHz(note) { return 440 * Math.pow(2, (note - 69) / 12); }

export class GameAudio {
  constructor() { this.ctx = null; this.master = null; this.muted = false; this.volume = 0.7; }
  init() { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; try { this.ctx = new AC(); } catch (e) { this.ctx = null; } }
  shoot() {}
  explosion() {}
  uiClick() {}
  toggleMute() { this.muted = !this.muted; return this.muted; }
}
