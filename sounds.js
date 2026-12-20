// sounds.js: interface sounds synthesised with the Web Audio API (no audio files).
// Sound design by GPT-6.3 Astra; wired into the page by showcase.js.
(function () {
  'use strict';

  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  const storageKey = 'blockscript-sound';
  let ctx, master;
  let muted = false;
  let interacted = false;

  try {
    muted = localStorage.getItem(storageKey) === 'off';
  } catch (_) {}

  function ensureContext() {
    if (!AudioCtx) return;
    try {
      if (!ctx) {
        ctx = new AudioCtx();
        master = ctx.createGain();
        master.gain.value = muted ? 0 : 0.28;
        master.connect(ctx.destination);
      }
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    } catch (_) {}
  }

  // Unlock audio only during a genuine user gesture.
  function unlock(event) {
    if (!event.isTrusted) return;
    interacted = true;
    if (!muted) ensureContext();
  }

  ['pointerdown', 'keydown', 'click'].forEach(event => {
    window.addEventListener(event, unlock, { capture: true, passive: true });
  });

  // A single enveloped oscillator, optionally with a pitch glide.
  function tone(time, wave, hz, endHz, duration, level, attack = 0.003) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const end = time + duration;

    osc.type = wave;
    osc.frequency.setValueAtTime(hz, time);
    osc.frequency.exponentialRampToValueAtTime(endHz, end);

    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(level, time + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, end);
    gain.gain.linearRampToValueAtTime(0, end + 0.002);

    osc.connect(gain);
    gain.connect(master);
    osc.start(time);
    osc.stop(end + 0.003);
  }

  const sounds = {
    snap(t) {
      // Hard plastic contact, hollow body, then a low seating thump.
      tone(t, 'triangle', 1750, 720, 0.026, 0.30, 0.001);
      tone(t + 0.006, 'triangle', 620, 310, 0.048, 0.24, 0.001);
      tone(t + 0.009, 'sine', 185, 82, 0.081, 0.38, 0.002);
    },
    type(t) {
      const hz = 1050 + Math.random() * 180;
      tone(t, 'triangle', hz, hz * 0.72, 0.025, 0.065, 0.001);
    },
    toggle(t) {
      tone(t, 'sine', 440, 430, 0.065, 0.24);
      tone(t + 0.048, 'sine', 587.33, 580, 0.072, 0.22);
    },
    copy(t) {
      tone(t, 'sine', 783.99, 880, 0.070, 0.23);
      tone(t + 0.048, 'sine', 1174.66, 1318.51, 0.102, 0.25);
      tone(t + 0.048, 'triangle', 2349, 2637, 0.055, 0.045);
    },
    download(t) {
      // D4, F#4, A4: a warm major triad with a soft upper partial.
      [293.66, 369.99, 440].forEach((hz, i) => {
        const start = t + i * 0.095;
        tone(start, 'sine', hz, hz, 0.16, 0.29, 0.006);
        tone(start, 'triangle', hz * 2, hz * 2, 0.105, 0.065, 0.005);
      });
    }
  };

  function blockSound(name, delay = 0) {
    if (muted || !interacted || !ctx || !master) return;
    if (!Object.prototype.hasOwnProperty.call(sounds, name)) return;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    if (ctx.state !== 'closed') sounds[name](ctx.currentTime + delay);
  }

  blockSound.setMuted = function (value) {
    muted = Boolean(value);
    try {
      localStorage.setItem(storageKey, muted ? 'off' : 'on');
    } catch (_) {}
    if (!muted && interacted) ensureContext();
    if (master) master.gain.setTargetAtTime(muted ? 0 : 0.28, ctx.currentTime, 0.005);
  };

  Object.defineProperty(blockSound, 'muted', { get: () => muted, set: blockSound.setMuted });

  window.blockSound = blockSound;
})();
