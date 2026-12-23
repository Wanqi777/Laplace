// Native audio keeps the original recordings playable from a local file or a web server.
(() => {
  'use strict';
  const base = document.currentScript?.src || location.href;
  const music = new Audio(new URL('assets/bgm.mp3', base).href);
  const voice = new Audio(new URL('assets/welcome.mp3', base).href);
  music.loop = true;
  music.volume = 0.18;
  voice.volume = 0.68;
  music.preload = voice.preload = 'none';

  let enabled = true;
  let started = false;
  let context;
  const tones = new Set();
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  const audible = () => enabled && started && !document.hidden;

  // A blocked media request should never prevent a choice or break the story.
  function play(track) {
    if (track.paused) track.play()?.catch(() => {});
  }

  // Cancel pending echoes as well, so a muted or hidden scene stays silent on return.
  function silenceTones() {
    for (const { oscillator, envelope } of tones) {
      envelope.disconnect();
      oscillator.stop();
    }
    tones.clear();
  }

  function sync() {
    if (!audible()) {
      music.pause();
      voice.pause();
      music.volume = 0.18;
      silenceTones();
      if (context && context.state !== 'closed') context.suspend().catch(() => {});
      return;
    }
    play(music);
    const AudioEngine = window.AudioContext || window.webkitAudioContext;
    if (AudioEngine && !context) {
      try { context = new AudioEngine(); } catch { return; }
    }
    if (context?.state === 'suspended') context.resume().catch(() => {});
  }

  // Each signal is a single pitch sweep [from Hz, to Hz, seconds, peak level].
  const signals = {
    click:   [940,  530, 0.045, 0.042],
    scan:    [170, 1100, 0.460, 0.027],
    confirm: [440,  660, 0.190, 0.044],
    error:   [156,   73, 0.260, 0.063],
    reveal:  [880,  220, 0.420, 0.040],
    end:     [196,   49, 0.880, 0.073],
    undo:    [660,  440, 0.190, 0.044],
    auto:    [110,  111, 0.320, 0.060]
  };

  // Each row adds a delay in seconds before a pitch sweep. No timers or downloads.
  const chapters = [
    // A distant bell with an inharmonic partial.
    [[0, 293.7, 293, 1.90, .026], [0, 807, 801, .78, .009]],
    // The two contacts of the stairwell lock.
    [[0, 595, 160, .085, .021, 'triangle'], [.15, 305, 106, .14, .024, 'triangle']],
    // Grid frequency falling away.
    [[0, 147, 74, 1.52, .032], [.12, 294, 148, 1.16, .015]],
    // Three lights on the nursery monitor.
    [[0, 880, 879, .31, .015], [.28, 880, 879, .31, .013], [.56, 880, 830, .61, .011]],
    // The copy answers with the same interval, inverted.
    [[0, 294, 440, .63, .025], [.52, 440, 294, .92, .017]]
  ];
  const endings = {
    believer:  [[0, 294, 147, 1.85, .031], [.16, 220, 147, 1.62, .019]],
    dissenter: [[0, 294, 294, 1.52, .024], [.24, 440, 440, 1.45, .019], [.53, 587, 587, 1.32, .012]],
    unknown:   [[0, 293, 293, 1.74, .019], [.08, 297, 296, 1.96, .017]]
  };

  voice.onplaying = () => { music.volume = 0.055; };
  voice.onended = voice.onerror = () => { music.volume = 0.18; };

  function tone(now, from, to, duration, volume, type = 'sine') {
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(from, now);
    oscillator.frequency.exponentialRampToValueAtTime(to, now + duration);
    envelope.gain.setValueAtTime(0, now);
    envelope.gain.linearRampToValueAtTime(volume, now + 0.008);
    envelope.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    oscillator.connect(envelope).connect(context.destination);
    const note = { oscillator, envelope };
    tones.add(note);
    oscillator.onended = () => {
      tones.delete(note);
      oscillator.disconnect();
      envelope.disconnect();
    };
    oscillator.start(now);
    oscillator.stop(now + duration);
  }

  function motif(notes) {
    if (!notes || !audible() || !context || reduced?.matches) return;
    silenceTones();
    const now = context.currentTime;
    const level = voice.paused ? 1 : .2;
    for (const [delay, from, to, duration, peak, type] of notes) {
      tone(now + delay, from, to, duration, peak * level, type);
    }
  }

  function cue(name) {
    if (!audible()) return;
    if (name === 'welcome') {
      if (!voice.paused) return;
      silenceTones();
      voice.currentTime = 0;
      play(voice);
      return;
    }
    if (!context || !voice.paused || !Object.hasOwn(signals, name)) return;
    silenceTones();
    const type = name === 'error' || name === 'auto' ? 'triangle' : 'sine';
    tone(context.currentTime, ...signals[name], type);
  }

  function setEnabled(value) {
    enabled = Boolean(value);
    sync();
    return enabled;
  }
  document.addEventListener('visibilitychange', sync);
  reduced?.addEventListener?.('change', e => { if (e.matches) silenceTones(); });
  window.score = {
    start() { started = true; sync(); },
    toggle() { return setEnabled(!enabled); },
    scene(i) { if (Number.isInteger(i)) motif(chapters[i]); },
    ending(id) { if (Object.hasOwn(endings, id)) motif(endings[id]); },
    cue, setEnabled,
    get enabled() { return enabled; }
  };
})();
