/**
 * ローカル保存機能（localStorage）
 * クリア済みテーマ・ひらめきシール・つづきからデータ・音声設定を管理します。
 */
(function (global) {
  'use strict';

  const MathApp = (global.MathApp = global.MathApp || {});
  const STORAGE_KEY = 'suugaku_daibouken_save_v1';

  /** デフォルトのセーブデータ */
  function createDefaultData() {
    return {
      clearedThemes: [],
      stickers: [],
      lastThemeId: null,
      lastMode: null, // 'story' | 'game' | 'summary'
      lastStepIndex: 0,
      settings: {
        voiceEnabled: true,
        seEnabled: true,
        autoRead: true,
      },
      updatedAt: null,
    };
  }

  /** セーブデータを読み込む */
  function load() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultData();
      const parsed = JSON.parse(raw);
      const def = createDefaultData();
      return {
        clearedThemes: Array.isArray(parsed.clearedThemes) ? parsed.clearedThemes : [],
        stickers: Array.isArray(parsed.stickers) ? parsed.stickers : [],
        lastThemeId: parsed.lastThemeId || null,
        lastMode: parsed.lastMode || null,
        lastStepIndex: typeof parsed.lastStepIndex === 'number' ? parsed.lastStepIndex : 0,
        settings: Object.assign({}, def.settings, parsed.settings || {}),
        updatedAt: parsed.updatedAt || null,
      };
    } catch (e) {
      // プライベートブラウズ等でストレージが使えない場合も落ちないようにする
      return createDefaultData();
    }
  }

  /** セーブデータを書き込む */
  function save(data) {
    try {
      data.updatedAt = new Date().toISOString();
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch (e) {
      return false;
    }
  }

  let state = load();

  const Storage = {
    getData: function () {
      return state;
    },

    /** 最後に遊んだ進行位置を記録 */
    saveProgress: function (themeId, mode, stepIndex) {
      state.lastThemeId = themeId;
      state.lastMode = mode;
      state.lastStepIndex = typeof stepIndex === 'number' ? stepIndex : 0;
      save(state);
    },

    /** テーマクリアとひらめきシール獲得を記録（新規クリアなら true を返す） */
    markThemeCleared: function (themeId) {
      let isNew = false;
      if (!state.clearedThemes.includes(themeId)) {
        state.clearedThemes.push(themeId);
        isNew = true;
      }
      if (!state.stickers.includes(themeId)) {
        state.stickers.push(themeId);
      }
      state.lastThemeId = themeId;
      state.lastMode = 'summary';
      state.lastStepIndex = 0;
      save(state);
      return isNew;
    },

    /** 指定テーマがクリア済みか判定 */
    isCleared: function (themeId) {
      return state.clearedThemes.includes(themeId);
    },

    /** クリア数を取得 */
    getClearedCount: function () {
      return state.clearedThemes.length;
    },

    /** 現在の「はかせバッジ」ランク情報を取得 */
    getBadgeRank: function () {
      const count = state.clearedThemes.length;
      if (count >= 7) {
        return {
          level: 3,
          id: 'master',
          name: 'すうがく 大はかせバッジ',
          desc: '7つの テーマを ぜんぶ クリアした すごいはかせ！',
          color: '#f5b027',
          icon: '👑',
        };
      }
      if (count >= 4) {
        return {
          level: 2,
          id: 'explorer',
          name: 'すうがく たんけんかバッジ',
          desc: '4つ いじょうの ふしぎを といた たんけんか！',
          color: '#4ea8de',
          icon: '🧭',
        };
      }
      if (count >= 1) {
        return {
          level: 1,
          id: 'apprentice',
          name: 'みならい はかせバッジ',
          desc: 'さいしょの ふしぎを はっけんしたよ！',
          color: '#6ec47e',
          icon: '🌱',
        };
      }
      return {
        level: 0,
        id: 'beginner',
        name: 'ぼうけん スタート！',
        desc: 'テーマを クリアして バッジを あつめよう！',
        color: '#b8a99a',
        icon: '🎒',
      };
    },

    /** 設定を更新 */
    updateSettings: function (partial) {
      state.settings = Object.assign({}, state.settings, partial);
      save(state);
      return state.settings;
    },

    /** セーブデータがあるか判定（「つづきから」ボタン用） */
    hasContinueData: function () {
      return Boolean(state.lastThemeId);
    },

    /** セーブデータを初期化（デバッグや最初からやり直し用） */
    resetAll: function () {
      state = createDefaultData();
      save(state);
    },
  };

  MathApp.Storage = Storage;
})(window);
