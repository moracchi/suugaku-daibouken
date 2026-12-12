/**
 * Web Speech API（speechSynthesis）音声読み上げモジュール
 * iPad Safari / PC Chrome の両方で安定動作し、
 * 話者（けんちゃん・うんち博士・ナレーション）ごとに声とパラメータを使い分けます。
 */
(function (global) {
  'use strict';

  const MathApp = (global.MathApp = global.MathApp || {});

  const synth = 'speechSynthesis' in global ? global.speechSynthesis : null;
  let jaVoices = [];
  let unlocked = false;
  let lastSpoken = { text: '', speaker: 'narration' };
  let speakTimer = null;
  let speakingCallbacks = [];

  /** 話者ごとの音声パラメータ仕様 */
  const SPEAKER_PROFILES = {
    kenchan: {
      pitch: 1.42, // 少し高め・元気
      rate: 1.06,  // やや速め
      preferredNames: ['Kyoko', 'Haruka', 'Nanami', 'O-ren', 'Ayumi', 'Google 日本語', 'Japanese', 'Japan'],
    },
    hakase: {
      pitch: 0.86, // 少し低め・落ち着き
      rate: 0.9,   // ゆっくり
      preferredNames: ['Otoya', 'Hattori', 'Keita', 'Ichiro', 'Takumi', 'Google 日本語', 'Kyoko', 'Japanese', 'Japan'],
    },
    narration: {
      pitch: 1.0,  // 標準
      rate: 0.98,  // 聞き取りやすく淡々と
      preferredNames: ['Google 日本語', 'Kyoko', 'Nanami', 'Sayaka', 'O-ren', 'Japanese', 'Japan'],
    },
  };

  /** 利用可能な日本語音声（ja / ja-JP）を収集する */
  function refreshVoices() {
    if (!synth) return;
    const all = synth.getVoices() || [];
    if (!all.length) return;

    // ja-JP / ja を優先抽出
    jaVoices = all.filter(function (v) {
      const lang = (v.lang || '').toLowerCase();
      const name = (v.name || '').toLowerCase();
      return lang.startsWith('ja') || name.includes('japanese') || name.includes('japan') || name.includes('日本');
    });

    // 優先キーワード（Kyoko, Otoya, Japanese, Japan 等）が含まれるものを前に並べる
    jaVoices.sort(function (a, b) {
      const score = function (v) {
        const n = (v.name || '').toLowerCase();
        let s = 0;
        if ((v.lang || '').toLowerCase() === 'ja-jp') s += 10;
        if (n.includes('kyoko') || n.includes('otoya') || n.includes('hattori') || n.includes('o-ren')) s += 8;
        if (n.includes('google') || n.includes('nanami') || n.includes('keita')) s += 6;
        if (n.includes('japanese') || n.includes('japan') || n.includes('日本')) s += 4;
        if (v.localService) s += 2;
        return s;
      };
      return score(b) - score(a);
    });
  }

  /** 話者別に最適な音声を選択する */
  function pickVoiceForSpeaker(speaker) {
    if (!jaVoices.length) refreshVoices();
    if (!jaVoices.length) return null;

    const profile = SPEAKER_PROFILES[speaker] || SPEAKER_PROFILES.narration;

    // 話者の優先名リストから一致する音声を探す
    for (let i = 0; i < profile.preferredNames.length; i++) {
      const keyword = profile.preferredNames[i].toLowerCase();
      const found = jaVoices.find(function (v) {
        return (v.name || '').toLowerCase().includes(keyword);
      });
      if (found) return found;
    }

    // 複数日本語ボイスがある場合はインデックスで差をつける
    if (jaVoices.length >= 2) {
      if (speaker === 'hakase') return jaVoices[1];
      if (speaker === 'narration' && jaVoices.length >= 3) return jaVoices[2];
    }
    return jaVoices[0];
  }

  /**
   * HTML文字列から音声読み上げ用の自然な日本語テキストを生成する
   * 例: "<ruby>素数<rt>そすう</rt></ruby>" -> "そすう"（漢字とルビの二重読みを防止）
   */
  function htmlToSpeechText(htmlOrText) {
    if (!htmlOrText) return '';
    // ruby要素をルビ（rtの中身）に置き換える
    let cleaned = String(htmlOrText).replace(
      /<ruby>[\s\S]*?<rt>([\s\S]*?)<\/rt>[\s\S]*?<\/ruby>/gi,
      '$1'
    );
    // 改行タグは少し間を空ける句点・読点代わり
    cleaned = cleaned.replace(/<br\s*\/?>/gi, '、');
    // 残りのHTMLタグを除去
    cleaned = cleaned.replace(/<[^>]+>/g, '');
    // 絵文字・装飾記号など読み上げに不要な記号を整理
    cleaned = cleaned.replace(/[✨🌟⭐💡🎉🎊🚀🗺️🎒👑🧭🌱🔢∞🕰️🌻💰🎩💎🔍▶◀🔊🔇🔁⏹️💨💩🥚🧱🕳️🌿🌷🌸🌼🏆]/g, '');
    // 記号の読み上げ調整
    cleaned = cleaned.replace(/×/g, 'かける');
    cleaned = cleaned.replace(/÷/g, 'わる');
    cleaned = cleaned.replace(/\+/g, 'たす');
    cleaned = cleaned.replace(/＝|=/g, 'は');
    cleaned = cleaned.replace(/\s+/g, ' ').trim();
    return cleaned;
  }

  /** 再生状態変化をリスナーへ通知 */
  function notifyState(isSpeaking) {
    speakingCallbacks.forEach(function (fn) {
      try {
        fn(isSpeaking);
      } catch (e) {}
    });
  }

  if (synth) {
    refreshVoices();
    if (typeof synth.onvoiceschanged !== 'undefined') {
      synth.onvoiceschanged = refreshVoices;
    }
  }

  const Speech = {
    isSupported: function () {
      return Boolean(synth && 'SpeechSynthesisUtterance' in global);
    },

    /** 最初のユーザー操作時に呼んで iPad Safari / Chrome の自動再生制限を解除する */
    unlock: function () {
      if (!this.isSupported()) return;
      refreshVoices();
      if (unlocked) return;
      unlocked = true;
      try {
        const silent = new SpeechSynthesisUtterance('');
        silent.lang = 'ja-JP';
        silent.volume = 0;
        synth.speak(silent);
      } catch (e) {}
    },

    /** 現在の読み上げを停止する */
    stop: function () {
      if (speakTimer) {
        clearTimeout(speakTimer);
        speakTimer = null;
      }
      if (!this.isSupported()) return;
      try {
        synth.cancel();
      } catch (e) {}
      notifyState(false);
    },

    /**
     * セリフを読み上げる
     * @param {string} textOrHtml 表示用テキストまたはHTML（ruby対応）
     * @param {'kenchan'|'hakase'|'narration'} speaker 話者ID
     * @param {object} options { force?: boolean, speechText?: string }
     */
    speak: function (textOrHtml, speaker, options) {
      const opts = options || {};
      const spk = speaker || 'narration';
      const plainText = opts.speechText || htmlToSpeechText(textOrHtml);

      lastSpoken = { text: plainText, speaker: spk };

      if (!this.isSupported()) return;

      const enabled = MathApp.Storage
        ? MathApp.Storage.getData().settings.voiceEnabled !== false
        : true;
      if (!enabled && !opts.force) {
        return;
      }
      if (!plainText) return;

      this.stop();

      // Safari対策：cancel()直後のspeak()が無視されないよう少し遅延させる
      speakTimer = setTimeout(function () {
        speakTimer = null;
        try {
          const utter = new SpeechSynthesisUtterance(plainText);
          utter.lang = 'ja-JP';

          const profile = SPEAKER_PROFILES[spk] || SPEAKER_PROFILES.narration;
          const voice = pickVoiceForSpeaker(spk);
          if (voice) {
            utter.voice = voice;
          }
          utter.pitch = profile.pitch;
          utter.rate = profile.rate;
          utter.volume = 1.0;

          utter.onstart = function () {
            notifyState(true);
          };
          utter.onend = function () {
            notifyState(false);
          };
          utter.onerror = function () {
            notifyState(false);
          };

          synth.speak(utter);
        } catch (e) {
          notifyState(false);
        }
      }, 45);
    },

    /** 直前のセリフをもう一度聞く */
    replay: function () {
      if (!lastSpoken.text) return;
      this.speak(lastSpoken.text, lastSpoken.speaker, {
        force: true,
        speechText: lastSpoken.text,
      });
    },

    /** 読み上げ状態の購読 */
    onStateChange: function (callback) {
      if (typeof callback === 'function') {
        speakingCallbacks.push(callback);
      }
    },

    /** テスト・デバッグ用：取得済み日本語音声リストを返す */
    getAvailableVoices: function () {
      refreshVoices();
      return jaVoices.slice();
    },
  };

  MathApp.Speech = Speech;
})(window);
