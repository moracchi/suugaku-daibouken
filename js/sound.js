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
  };

  MathApp.Sound = Sound;
})(window);
