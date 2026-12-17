// Web Audio API sound synthesizer — 100% offline, no MP3 files needed
window.SoundFX = (function () {
  let ctx = null;
  let enabled = localStorage.getItem("stm-sound") !== "off";

  function ensureCtx() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, duration, type = "sine", vol = 0.09, delay = 0) {
    if (!enabled) return;
    const ac = ensureCtx();
    if (!ac) return;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ac.currentTime + delay);
    gain.gain.setValueAtTime(vol, ac.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + delay + duration);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(ac.currentTime + delay);
    osc.stop(ac.currentTime + delay + duration);
  }

  return {
    isEnabled: () => enabled,
    toggle() {
      enabled = !enabled;
      localStorage.setItem("stm-sound", enabled ? "on" : "off");
      return enabled;
    },
    correct() {
      tone(523.25, 0.12, "triangle", 0.11, 0);
      tone(659.25, 0.12, "triangle", 0.11, 0.09);
      tone(783.99, 0.22, "triangle", 0.11, 0.18);
    },
    wrong() {
      tone(220, 0.18, "sawtooth", 0.08, 0);
      tone(165, 0.26, "sawtooth", 0.08, 0.12);
    },
    tick() {
      tone(880, 0.04, "sine", 0.03, 0);
    },
    click() {
      tone(440, 0.05, "sine", 0.04, 0);
    }
  };
})();
