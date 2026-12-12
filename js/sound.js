/**
 * Web Audio API を使ったやさしい効果音モジュール
 * 外部音声ファイル不要でオフラインでも確実に鳴ります。
 */
(function (global) {
  'use strict';

  const MathApp = (global.MathApp = global.MathApp || {});

  let audioCtx = null;

  /** AudioContext を初回ユーザー操作時に初期化・再開する */
  function ensureContext() {
    if (!audioCtx) {
      const Ctx = global.AudioContext || global.webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  /** 効果音設定が有効か確認 */
  function isEnabled() {
    if (MathApp.Storage) {
      return MathApp.Storage.getData().settings.seEnabled !== false;
    }
    return true;
  }

  /** 単一の音を鳴らすヘルパー */
  function playTone(freq, duration, type, volume, delay, endFreq) {
    if (!isEnabled()) return;
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + (delay || 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume || 0.14, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  const Sound = {
    /** ユーザー操作時に呼んでオーディオをアンロック */
    unlock: function () {
      ensureContext();
    },

    /** 軽いタップ音 */
    tap: function () {
      playTone(540, 0.08, 'sine', 0.11, 0, 680);
    },

    /** ページめくり・セリフ送り音 */
    next: function () {
      playTone(460, 0.07, 'triangle', 0.09, 0, 580);
    },

    /** 正解・ピンポン！ */
    correct: function () {
      playTone(659.25, 0.14, 'sine', 0.15, 0);      // ミ
      playTone(880.0, 0.28, 'sine', 0.16, 0.12);    // ラ
    },

    /** やさしい「おしい！」音（不快にさせない丸い音） */
    tryAgain: function () {
      playTone(360, 0.14, 'triangle', 0.11, 0, 310);
      playTone(310, 0.18, 'triangle', 0.09, 0.13, 280);
    },

    /** ひらめき・きらーん！ */
    idea: function () {
      playTone(783.99, 0.1, 'sine', 0.12, 0);
      playTone(1046.5, 0.12, 'sine', 0.13, 0.08);
      playTone(1318.5, 0.25, 'sine', 0.14, 0.16);
    },

    /** ぽこっ（ふるい落とし・ブロック配置・ロケット加算など） */
    pop: function (pitchOffset) {
      const base = 420 + (pitchOffset || 0) * 35;
      playTone(base, 0.1, 'sine', 0.13, 0, base * 1.35);
    },

    /** 魔法・マジック演出 */
    magic: function () {
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      notes.forEach(function (n, idx) {
        playTone(n, 0.2, 'triangle', 0.11, idx * 0.065);
      });
    },

    /** クリア・ファンファーレ！ */
    fanfare: function () {
      playTone(523.25, 0.13, 'triangle', 0.15, 0.0);   // ド
      playTone(659.25, 0.13, 'triangle', 0.15, 0.12);  // ミ
      playTone(783.99, 0.13, 'triangle', 0.15, 0.24);  // ソ
      playTone(1046.5, 0.45, 'triangle', 0.18, 0.36);  // 高いド
      playTone(783.99, 0.45, 'sine', 0.1, 0.36);
    },

    /** コミカルなおなら音「ぷぅ〜っ！」 */
    fart: function () {
      if (!isEnabled()) return;
      const ctx = ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(155, now);
      osc.frequency.exponentialRampToValueAtTime(92, now + 0.18);
      osc.frequency.exponentialRampToValueAtTime(64, now + 0.42);

      // ぶるぶる感のLFO
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(28, now);
      lfoGain.gain.setValueAtTime(26, now);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(420, now);
      filter.frequency.exponentialRampToValueAtTime(190, now + 0.42);
      filter.Q.setValueAtTime(4.5, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.24, now + 0.03);
      gain.gain.setValueAtTime(0.2, now + 0.26);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.46);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      lfo.start(now);
      osc.stop(now + 0.48);
      lfo.stop(now + 0.48);
    },

    /** 大爆発おなら音「ブボボボボッ！！」 */
    fartBig: function () {
      if (!isEnabled()) return;
      const ctx = ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;

      // 3連のぶるぶるおなら
      [0, 0.17, 0.34].forEach(function (offset, idx) {
        const osc = ctx.createOscillator();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        const startT = now + offset;
        const dur = idx === 2 ? 0.42 : 0.2;

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(135 - idx * 18, startT);
        osc.frequency.exponentialRampToValueAtTime(52, startT + dur);

        lfo.type = 'square';
        lfo.frequency.setValueAtTime(24 + idx * 5, startT);
        lfoGain.gain.setValueAtTime(32, startT);
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(480, startT);
        filter.frequency.exponentialRampToValueAtTime(160, startT + dur);
        filter.Q.setValueAtTime(5, startT);

        gain.gain.setValueAtTime(0.001, startT);
        gain.gain.linearRampToValueAtTime(0.26, startT + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.001, startT + dur);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc.start(startT);
        lfo.start(startT);
        osc.stop(startT + dur + 0.03);
        lfo.stop(startT + dur + 0.03);
      });
    },

    /** コミカルな「ぷりっ…ぽとん♪」うんち漏れ音 */
    poop: function () {
      if (!isEnabled()) return;
      // ぷりっ（短いおなら風＋ぽよん＋ぽとん）
      playTone(170, 0.12, 'sawtooth', 0.14, 0.0, 95);
      playTone(340, 0.11, 'sine', 0.15, 0.12, 620);
      playTone(260, 0.14, 'triangle', 0.16, 0.25, 160);
    },
  };

  MathApp.Sound = Sound;
})(window);
