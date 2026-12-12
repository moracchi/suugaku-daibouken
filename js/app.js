/**
 * 『けんちゃんとうんち博士の すうがく大冒険』メインコントローラー
 * 5画面の遷移・会話エンジン・選択肢分岐・ミニゲーム統括・まとめ演出を制御します。
 */
(function (global) {
  'use strict';

  const MathApp = (global.MathApp = global.MathApp || {});
  MathApp.SCENARIOS = MathApp.SCENARIOS || {};
  MathApp.GAMES = MathApp.GAMES || {};

  const $ = function (id) {
    return document.getElementById(id);
  };

  /** 画面状態 */
  const appState = {
    currentScreen: 'title',
    currentThemeId: null,
    storyQueue: [],      // 現在再生中のシナリオ配列（選択肢リアクション挿入にも対応）
    storyIndex: 0,
    inChoiceReply: false,
    choiceReplyQueue: [],
    choiceReplyIndex: 0,
    activeGameCleanup: null,
    currentHintHandler: null,
    currentGuideText: '',
  };

  /** 画面全体で使い回すギャグエフェクト用オーバーレイを取得 */
  function getGagLayer() {
    let layer = $('gag-fx-layer');
    if (!layer) {
      layer = document.createElement('div');
      layer.id = 'gag-fx-layer';
      layer.className = 'gag-fx-layer';
      layer.setAttribute('aria-hidden', 'true');
      document.body.appendChild(layer);
    }
    return layer;
  }

  /**
   * おなら・大おなら・ちびうんち漏れのコミカル演出を発動する
   * @param {'fart'|'fartBig'|'poop'} kind ギャグの種類
   * @param {string} [customWord] 吹き出しの文字（省略時はデフォルト）
   */
  function triggerGag(kind, customWord) {
    const layer = getGagLayer();
    const hakSlot = $('char-slot-hakase');
    const activeScreen = document.querySelector('.screen.is-active');

    if (hakSlot && appState.currentScreen === 'story') {
      ['anim-fart', 'anim-fart-big', 'anim-poop'].forEach(function (c) {
        hakSlot.classList.remove(c);
      });
      void hakSlot.offsetWidth;
      if (kind === 'fart') hakSlot.classList.add('anim-fart');
      else if (kind === 'fartBig') hakSlot.classList.add('anim-fart-big');
      else if (kind === 'poop') hakSlot.classList.add('anim-poop');
    }

    if (kind === 'fart' || kind === 'fartBig') {
      if (kind === 'fartBig') {
        MathApp.Sound.fartBig();
        if (activeScreen) {
          activeScreen.classList.remove('is-screen-shake');
          void activeScreen.offsetWidth;
          activeScreen.classList.add('is-screen-shake');
          setTimeout(function () {
            activeScreen.classList.remove('is-screen-shake');
          }, 500);
        }
      } else {
        MathApp.Sound.fart();
      }

      const cloud = document.createElement('div');
      cloud.className = 'gag-fart-cloud' + (kind === 'fartBig' ? ' is-big' : '');
      const word = customWord || (kind === 'fartBig' ? '💨 ブボボボッ！！' : '💨 ぷぅ〜っ！');
      cloud.textContent = word;
      cloud.style.right = '14%';
      cloud.style.bottom = appState.currentScreen === 'story' ? '34%' : '26%';
      layer.appendChild(cloud);

      if (kind === 'fartBig') {
        // 追加のもくもく雲
        const cloud2 = document.createElement('div');
        cloud2.className = 'gag-fart-cloud';
        cloud2.textContent = '💨 ぷっぷぅ〜！';
        cloud2.style.right = '24%';
        cloud2.style.bottom = '42%';
        cloud2.style.animationDelay = '0.18s';
        layer.appendChild(cloud2);
        setTimeout(function () {
          if (cloud2.parentNode) cloud2.parentNode.removeChild(cloud2);
        }, 2300);
      }

      setTimeout(function () {
        if (cloud.parentNode) cloud.parentNode.removeChild(cloud);
      }, 2300);
    } else if (kind === 'poop') {
      MathApp.Sound.poop();
      const drop = document.createElement('div');
      drop.className = 'gag-poop-drop';
      drop.style.right = '18%';
      drop.style.bottom = appState.currentScreen === 'story' ? '26%' : '18%';
      drop.innerHTML =
        '<span class="gag-poop-emoji">💩</span>' +
        '<span class="gag-poop-word">' + (customWord || 'ぷりっ♪') + '</span>';
      layer.appendChild(drop);
      setTimeout(function () {
        if (drop.parentNode) drop.parentNode.removeChild(drop);
      }, 2200);
    }
  }

  MathApp.triggerGag = triggerGag;

  /* ==================== 画面切り替え ==================== */
  function showScreen(name) {
    MathApp.Speech.stop();
    if (appState.activeGameCleanup) {
      try {
        appState.activeGameCleanup();
      } catch (e) {}
      appState.activeGameCleanup = null;
    }

    const screens = ['title', 'map', 'story', 'game', 'summary'];
    screens.forEach(function (s) {
      const el = $('screen-' + s);
      if (el) {
        el.classList.toggle('is-active', s === name);
      }
    });
    appState.currentScreen = name;
  }

  /* ==================== 音声・効果音トグル同期 ==================== */
  function syncAudioButtons() {
    const settings = MathApp.Storage.getData().settings;
    const vOn = settings.voiceEnabled !== false;
    const seOn = settings.seEnabled !== false;

    const titleVoice = $('btn-title-voice');
    if (titleVoice) {
      titleVoice.textContent = vOn ? '🔊 おんせい：ON' : '🔇 おんせい：OFF';
    }
    const titleSe = $('btn-title-se');
    if (titleSe) {
      titleSe.textContent = seOn ? '🎵 おと：ON' : '🔕 おと：OFF';
    }

    ['btn-voice-toggle', 'btn-game-voice-toggle'].forEach(function (id) {
      const el = $(id);
      if (!el) return;
      el.textContent = vOn ? '🔊 おんせい' : '🔇 おんせいOFF';
      el.classList.toggle('is-off', !vOn);
    });
  }

  function toggleVoice() {
    MathApp.Sound.unlock();
    MathApp.Speech.unlock();
    const cur = MathApp.Storage.getData().settings.voiceEnabled !== false;
    MathApp.Storage.updateSettings({ voiceEnabled: !cur });
    if (cur) {
      MathApp.Speech.stop();
    } else {
      MathApp.Sound.tap();
      MathApp.Speech.replay();
    }
    syncAudioButtons();
  }

  function toggleSe() {
    MathApp.Sound.unlock();
    const cur = MathApp.Storage.getData().settings.seEnabled !== false;
    MathApp.Storage.updateSettings({ seEnabled: !cur });
    if (!cur) {
      MathApp.Sound.tap();
    }
    syncAudioButtons();
  }

  /* ==================== 1. タイトル画面 ==================== */
  function refreshTitleScreen() {
    const data = MathApp.Storage.getData();
    const cleared = data.clearedThemes.length;
    $('title-progress-pill').textContent = '🌟 ひらめきシール：' + cleared + ' / ' + MathApp.THEMES.length;

    const btnContinue = $('btn-continue');
    const subtext = $('continue-subtext');
    if (MathApp.Storage.hasContinueData()) {
      const theme = MathApp.getThemeById(data.lastThemeId);
      if (theme) {
        btnContinue.disabled = false;
        subtext.textContent = theme.order + '. ' + theme.title + ' の つづき';
      } else {
        btnContinue.disabled = true;
        subtext.textContent = 'まだ きろくがないよ';
      }
    } else {
      btnContinue.disabled = true;
      subtext.textContent = 'まだ きろくがないよ';
    }
    syncAudioButtons();
  }

  /* ==================== 2. テーマ選択マップ ==================== */
  function openMapScreen() {
    showScreen('map');
    const data = MathApp.Storage.getData();
    const badge = MathApp.Storage.getBadgeRank();

    $('map-badge-chip').textContent = badge.icon + ' ' + badge.name;
    $('map-sticker-count').textContent = String(data.stickers.length);

    if (data.clearedThemes.length >= MathApp.THEMES.length) {
      $('map-guide-text').textContent =
        'すごいぞい！ 7つの テーマを ぜんぶ クリアしたね！ すきな テーマを なんどでも あそべるよ！';
    } else if (data.clearedThemes.length > 0) {
      $('map-guide-text').textContent =
        'いま ' + data.clearedThemes.length + 'つ クリアしてるよ！ つぎは どの ふしぎを ぼうけんする？';
    } else {
      $('map-guide-text').textContent =
        'あそびたい テーマを タップしてね！ 1ばんの「そすう」から はじめるのが おすすめじゃよ！';
    }

    const grid = $('theme-grid');
    grid.innerHTML = '';

    MathApp.THEMES.forEach(function (theme) {
      const cleared = MathApp.Storage.isCleared(theme.id);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'theme-card' + (cleared ? ' is-cleared' : '');
      card.setAttribute('role', 'listitem');

      card.innerHTML =
        '<div class="theme-card-thumb" style="background-image:url(\'' + theme.bg + '\')">' +
        '  <span class="theme-num-badge" style="background:' + theme.accentColor + '">' + theme.order + '</span>' +
        (cleared ? '<span class="theme-clear-ribbon">★ クリア！ ' + theme.stickerEmoji + '</span>' : '') +
        '</div>' +
        '<div class="theme-card-info">' +
        '  <span class="theme-card-place">📍 ' + theme.placeName + '</span>' +
        '  <h3 class="theme-card-title">' + theme.rubyTitle + '</h3>' +
        '  <p class="theme-card-sub">' + theme.subtitle + '</p>' +
        '</div>';

      card.addEventListener('click', function () {
        MathApp.Sound.unlock();
        MathApp.Speech.unlock();
        MathApp.Sound.tap();
        startThemeStory(theme.id, 0);
      });

      grid.appendChild(card);
    });
  }

  /* ==================== 3. 会話画面エンジン ==================== */
  function startThemeStory(themeId, startIndex) {
    const theme = MathApp.getThemeById(themeId);
    const scenario = MathApp.SCENARIOS[themeId];
    if (!theme || !scenario) return;

    appState.currentThemeId = themeId;
    appState.storyQueue = scenario.steps || [];
    appState.storyIndex = Math.max(0, Math.min(startIndex || 0, appState.storyQueue.length - 1));
    appState.inChoiceReply = false;
    appState.choiceReplyQueue = [];
    appState.choiceReplyIndex = 0;

    showScreen('story');
    $('story-bg').style.backgroundImage = "url('" + theme.bg + "')";
    $('story-theme-badge').innerHTML = theme.order + '. ' + theme.rubyTitle;

    renderStoryDots();
    renderCurrentStoryStep();
  }

  function renderStoryDots() {
    const wrap = $('story-progress');
    wrap.innerHTML = '';
    const total = appState.storyQueue.length;
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('span');
      dot.className = 'progress-dot';
      if (i < appState.storyIndex) dot.classList.add('is-done');
      if (i === appState.storyIndex) dot.classList.add('is-current');
      wrap.appendChild(dot);
    }
  }

  /** キャラクター立ち絵と表情アニメーションを更新 */
  function updateCharacterVisuals(step) {
    const kenSlot = $('char-slot-kenchan');
    const hakSlot = $('char-slot-hakase');
    const kenImg = $('img-kenchan');
    const hakImg = $('img-hakase');
    const kenEmo = $('emo-kenchan');
    const hakEmo = $('emo-hakase');

    const kenExpr = step.kenchan || 'normal';
    const hakExpr = step.hakase || 'normal';

    kenImg.src = MathApp.CHARACTERS.kenchan.expressions[kenExpr] || MathApp.CHARACTERS.kenchan.expressions.normal;
    hakImg.src = MathApp.CHARACTERS.hakase.expressions[hakExpr] || MathApp.CHARACTERS.hakase.expressions.normal;

    kenSlot.classList.toggle('is-hidden-char', step.hideKenchan === true);
    hakSlot.classList.toggle('is-hidden-char', step.hideHakase === true);

    const spk = step.speaker || 'narration';
    kenSlot.classList.toggle('is-speaking', spk === 'kenchan');
    hakSlot.classList.toggle('is-speaking', spk === 'hakase');

    // アニメーションクラス付け直し
    ['anim-bounce', 'anim-jump', 'anim-tilt'].forEach(function (cls) {
      kenSlot.classList.remove(cls);
      hakSlot.classList.remove(cls);
    });
    void kenSlot.offsetWidth; // reflowで確実に再発火

    if (spk === 'kenchan') {
      if (kenExpr === 'happy' || kenExpr === 'surprise') kenSlot.classList.add('anim-jump');
      else if (kenExpr === 'think') kenSlot.classList.add('anim-tilt');
      else kenSlot.classList.add('anim-bounce');
    } else if (spk === 'hakase') {
      if (hakExpr === 'cheer' || hakExpr === 'smile') hakSlot.classList.add('anim-jump');
      else hakSlot.classList.add('anim-bounce');
    }

    // 感情アイコンバッジ
    const emoMap = {
      surprise: '⁉️',
      idea: '💡',
      happy: '✨',
      think: '❓',
      cheer: '📣',
      smile: '🌟',
    };
    const showKenEmo = spk === 'kenchan' && (step.emo || emoMap[kenExpr]);
    const showHakEmo = spk === 'hakase' && (step.emo || emoMap[hakExpr]);

    kenEmo.textContent = showKenEmo || '';
    kenEmo.classList.toggle('is-visible', Boolean(showKenEmo));

    hakEmo.textContent = showHakEmo || '';
    hakEmo.classList.toggle('is-visible', Boolean(showHakEmo));
  }

  function renderStepContent(step) {
    updateCharacterVisuals(step);

    const spk = step.speaker || 'narration';
    const badge = $('speaker-badge');
    badge.className = 'speaker-badge speaker-' + spk;
    if (spk === 'kenchan') {
      badge.textContent = 'けんちゃん';
    } else if (spk === 'hakase') {
      badge.innerHTML = MathApp.CHARACTERS.hakase.rubyName;
    } else {
      badge.textContent = 'ナレーション';
    }

    $('dialog-text').innerHTML = step.text;

    // 効果音（ひらめき・びっくり）およびギャグ演出（おなら・ぷりっ）
    if (step.gag) {
      triggerGag(step.gag, step.gagWord);
    } else if (step.sfx && MathApp.Sound[step.sfx]) {
      MathApp.Sound[step.sfx]();
    }

    // 選択肢の表示制御
    const choicesBox = $('story-choices');
    const btnNext = $('btn-story-next');
    const btnPrev = $('btn-story-prev');

    if (step.choices && step.choices.length > 0) {
      choicesBox.innerHTML = '';
      choicesBox.classList.remove('is-hidden');
      btnNext.classList.add('is-hidden');

      const letters = ['A', 'B', 'C'];
      step.choices.forEach(function (choice, idx) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-btn';
        btn.innerHTML =
          '<span class="choice-letter">' + (letters[idx] || (idx + 1)) + '</span>' +
          '<span>' + choice.label + '</span>';

        btn.addEventListener('click', function () {
          MathApp.Sound.unlock();
          MathApp.Speech.unlock();
          if (choice.isGood) {
            MathApp.Sound.correct();
          } else {
            MathApp.Sound.idea();
          }
          appState.inChoiceReply = true;
          appState.choiceReplyQueue = choice.reply || [];
          appState.choiceReplyIndex = 0;
          if (appState.choiceReplyQueue.length > 0) {
            renderStepContent(appState.choiceReplyQueue[0]);
          } else {
            advanceStory();
          }
        });

        choicesBox.appendChild(btn);
      });
    } else {
      choicesBox.classList.add('is-hidden');
      choicesBox.innerHTML = '';
      btnNext.classList.remove('is-hidden');

      const isVeryLast = !appState.inChoiceReply && appState.storyIndex >= appState.storyQueue.length - 1;
      btnNext.textContent = isVeryLast ? '🎮 ミニゲームへ！ ▶' : 'つぎへ ▶';
    }

    btnPrev.disabled = !appState.inChoiceReply && appState.storyIndex <= 0;

    // セーブ位置更新
    MathApp.Storage.saveProgress(appState.currentThemeId, 'story', appState.storyIndex);

    // 音声読み上げ
    MathApp.Speech.speak(step.text, spk, { speechText: step.speechText });
  }

  function renderCurrentStoryStep() {
    renderStoryDots();
    const step = appState.storyQueue[appState.storyIndex];
    if (!step) {
      startThemeGame(appState.currentThemeId);
      return;
    }
    renderStepContent(step);
  }

  function advanceStory() {
    MathApp.Sound.next();
    if (appState.inChoiceReply) {
      appState.choiceReplyIndex += 1;
      if (appState.choiceReplyIndex < appState.choiceReplyQueue.length) {
        renderStepContent(appState.choiceReplyQueue[appState.choiceReplyIndex]);
        return;
      }
      // 選択肢リアクション終了 → 本編の次へ
      appState.inChoiceReply = false;
      appState.choiceReplyQueue = [];
      appState.choiceReplyIndex = 0;
    }

    appState.storyIndex += 1;
    if (appState.storyIndex >= appState.storyQueue.length) {
      startThemeGame(appState.currentThemeId);
    } else {
      renderCurrentStoryStep();
    }
  }

  function stepBackStory() {
    MathApp.Sound.tap();
    if (appState.inChoiceReply) {
      appState.inChoiceReply = false;
      appState.choiceReplyQueue = [];
      appState.choiceReplyIndex = 0;
      renderCurrentStoryStep();
      return;
    }
    if (appState.storyIndex > 0) {
      appState.storyIndex -= 1;
      renderCurrentStoryStep();
    }
  }

  /* ==================== 4. ミニゲーム画面統括 ==================== */
  function startThemeGame(themeId) {
    const theme = MathApp.getThemeById(themeId);
    const gameModule = MathApp.GAMES[themeId];
    if (!theme || !gameModule) return;

    appState.currentThemeId = themeId;
    appState.currentHintHandler = null;
    MathApp.Storage.saveProgress(themeId, 'game', 0);

    showScreen('game');
    $('game-bg').style.backgroundImage = "url('" + theme.bg + "')";
    $('game-theme-badge').innerHTML = '🎮 ' + theme.order + '. ' + theme.rubyTitle;

    const board = $('game-board');
    board.innerHTML = '';

    const helpers = {
      /** 博士のガイドメッセージと表情を更新（必要なら音声読み上げ） */
      setGuide: function (htmlText, hakaseExpr, shouldSpeak, customSpeech) {
        appState.currentGuideText = customSpeech || htmlText;
        $('game-guide-text').innerHTML = htmlText;
        const expr = hakaseExpr || 'explain';
        $('game-hakase-img').src =
          MathApp.CHARACTERS.hakase.expressions[expr] || MathApp.CHARACTERS.hakase.expressions.explain;
        if (shouldSpeak !== false) {
          MathApp.Speech.speak(htmlText, 'hakase', { speechText: customSpeech });
        }
      },
      /** ヒントボタン押下時のコールバックを設定 */
      setHintHandler: function (fn) {
        appState.currentHintHandler = fn;
      },
      /** おなら・ぷりっなどのコミカルギャグ演出を発動 */
      triggerGag: function (kind, word) {
        triggerGag(kind, word);
      },
      /** ミニゲームクリア時に呼び出す */
      onClear: function () {
        MathApp.Sound.fanfare();
        openSummaryScreen(themeId);
      },
    };

    const cleanup = gameModule.mount(board, helpers);
    if (typeof cleanup === 'function') {
      appState.activeGameCleanup = cleanup;
    }
  }

  /* ==================== 5. まとめ画面 ==================== */
  function launchConfetti() {
    const layer = $('confetti-layer');
    layer.innerHTML = '';
    const colors = ['#ffbe4f', '#6dc0f5', '#7cd189', '#ef798a', '#c39bd3', '#ffe066'];
    for (let i = 0; i < 42; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left = Math.random() * 100 + '%';
      piece.style.backgroundColor = colors[i % colors.length];
      piece.style.width = 10 + Math.random() * 10 + 'px';
      piece.style.height = 10 + Math.random() * 10 + 'px';
      piece.style.animationDuration = 2.2 + Math.random() * 2.2 + 's';
      piece.style.animationDelay = Math.random() * 0.9 + 's';
      layer.appendChild(piece);
    }
  }

  function openSummaryScreen(themeId) {
    const theme = MathApp.getThemeById(themeId);
    if (!theme) return;

    appState.currentThemeId = themeId;
    const prevRank = MathApp.Storage.getBadgeRank().level;
    MathApp.Storage.markThemeCleared(themeId);
    const newRank = MathApp.Storage.getBadgeRank();

    showScreen('summary');
    $('summary-bg').style.backgroundImage = "url('" + theme.bg + "')";
    $('summary-title').innerHTML = theme.summaryTitle;
    $('summary-sticker-box').innerHTML = theme.stickerSvg;
    $('summary-sticker-name').textContent = theme.stickerName;

    const badgeNote = $('summary-badge-note');
    if (newRank.level > prevRank) {
      badgeNote.textContent = '🏅 ランクアップ！「' + newRank.icon + ' ' + newRank.name + '」を もらったよ！';
    } else {
      badgeNote.textContent = 'いまのランク：' + newRank.icon + ' ' + newRank.name + '（' + MathApp.Storage.getClearedCount() + '/7）';
    }

    const list = $('summary-points-list');
    list.innerHTML = '';
    theme.summaryPoints.forEach(function (pt) {
      const li = document.createElement('li');
      li.innerHTML = pt;
      list.appendChild(li);
    });

    const nextTheme = MathApp.getNextTheme(themeId);
    const btnNext = $('btn-summary-next');
    if (nextTheme) {
      btnNext.classList.remove('is-hidden');
      btnNext.textContent = 'つぎへ：' + nextTheme.order + '. ' + nextTheme.title + ' ▶';
      btnNext.onclick = function () {
        MathApp.Sound.tap();
        startThemeStory(nextTheme.id, 0);
      };
    } else {
      btnNext.classList.add('is-hidden');
    }

    launchConfetti();
    MathApp.Speech.speak(theme.summarySpeech, 'hakase', { speechText: theme.summarySpeech });
  }

  /* ==================== シールちょうモーダル ==================== */
  function openStickerModal() {
    MathApp.Sound.tap();
    const data = MathApp.Storage.getData();
    const badge = MathApp.Storage.getBadgeRank();

    $('modal-badge-banner').innerHTML =
      '<strong>' + badge.icon + ' ' + badge.name + '</strong><br />' +
      '<span>' + badge.desc + '（ひらめきシール ' + data.stickers.length + ' / ' + MathApp.THEMES.length + ' まい）</span>';

    const grid = $('modal-sticker-grid');
    grid.innerHTML = '';
    MathApp.THEMES.forEach(function (theme) {
      const owned = data.stickers.includes(theme.id);
      const slot = document.createElement('div');
      slot.className = 'sticker-slot' + (owned ? ' is-owned' : '');
      slot.innerHTML =
        '<div class="sticker-slot-art">' +
        (owned ? theme.stickerSvg : '<div class="sticker-slot-locked">？</div>') +
        '</div>' +
        '<div class="sticker-slot-label">' +
        theme.order + '. ' + (owned ? theme.stickerName : theme.title) +
        '</div>';
      grid.appendChild(slot);
    });

    $('modal-stickers').classList.remove('is-hidden');
  }

  function closeStickerModal() {
    MathApp.Sound.tap();
    $('modal-stickers').classList.add('is-hidden');
  }

  /* ==================== イベント初期化 ==================== */
  function initEvents() {
    // 音声再生インジケーター
    MathApp.Speech.onStateChange(function (isSpeaking) {
      const ind = $('speaking-indicator');
      if (ind) {
        ind.classList.toggle('is-hidden', !isSpeaking);
      }
    });

    // タイトル画面ボタン
    $('btn-title-voice').addEventListener('click', toggleVoice);
    $('btn-title-se').addEventListener('click', toggleSe);

    $('btn-start-new').addEventListener('click', function () {
      MathApp.Sound.unlock();
      MathApp.Speech.unlock();
      MathApp.Sound.tap();
      // 未クリアの最初のテーマ、全クリアなら1番から開始
      const nextUnfinished = MathApp.THEMES.find(function (t) {
        return !MathApp.Storage.isCleared(t.id);
      });
      const firstId = nextUnfinished ? nextUnfinished.id : MathApp.THEMES[0].id;
      startThemeStory(firstId, 0);
    });

    $('btn-continue').addEventListener('click', function () {
      MathApp.Sound.unlock();
      MathApp.Speech.unlock();
      MathApp.Sound.tap();
      const data = MathApp.Storage.getData();
      if (!data.lastThemeId) return;
      if (data.lastMode === 'game') {
        startThemeGame(data.lastThemeId);
      } else {
        startThemeStory(data.lastThemeId, data.lastStepIndex || 0);
      }
    });

    $('btn-open-map').addEventListener('click', function () {
      MathApp.Sound.unlock();
      MathApp.Speech.unlock();
      MathApp.Sound.tap();
      openMapScreen();
    });

    // マップ画面ボタン
    $('btn-map-to-title').addEventListener('click', function () {
      MathApp.Sound.tap();
      showScreen('title');
      refreshTitleScreen();
    });
    $('btn-open-stickers').addEventListener('click', openStickerModal);
    $('btn-close-stickers').addEventListener('click', closeStickerModal);
    $('btn-close-stickers-bottom').addEventListener('click', closeStickerModal);
    document.querySelector('#modal-stickers .modal-backdrop').addEventListener('click', closeStickerModal);

    $('btn-reset-save').addEventListener('click', function () {
      const ok = global.confirm('あつめた シールや きろくを さいしょからにしますか？');
      if (!ok) return;
      MathApp.Storage.resetAll();
      closeStickerModal();
      refreshTitleScreen();
      if (appState.currentScreen === 'map') {
        openMapScreen();
      }
    });

    // 会話画面ボタン
    $('btn-story-to-map').addEventListener('click', function () {
      MathApp.Sound.tap();
      openMapScreen();
    });
    $('btn-voice-toggle').addEventListener('click', toggleVoice);
    $('btn-voice-replay').addEventListener('click', function () {
      MathApp.Sound.unlock();
      MathApp.Speech.unlock();
      MathApp.Sound.tap();
      MathApp.Speech.replay();
    });
    $('btn-voice-stop').addEventListener('click', function () {
      MathApp.Sound.tap();
      MathApp.Speech.stop();
    });

    $('btn-story-next').addEventListener('click', function () {
      MathApp.Sound.unlock();
      MathApp.Speech.unlock();
      advanceStory();
    });
    $('btn-story-prev').addEventListener('click', stepBackStory);
    $('btn-story-skip-game').addEventListener('click', function () {
      MathApp.Sound.unlock();
      MathApp.Speech.unlock();
      MathApp.Sound.tap();
      startThemeGame(appState.currentThemeId);
    });

    // ミニゲーム画面ボタン
    $('btn-game-to-map').addEventListener('click', function () {
      MathApp.Sound.tap();
      openMapScreen();
    });
    $('btn-game-to-story').addEventListener('click', function () {
      MathApp.Sound.tap();
      startThemeStory(appState.currentThemeId, 0);
    });
    $('btn-game-voice-toggle').addEventListener('click', toggleVoice);
    $('btn-game-replay').addEventListener('click', function () {
      MathApp.Sound.unlock();
      MathApp.Speech.unlock();
      MathApp.Sound.tap();
      if (appState.currentGuideText) {
        MathApp.Speech.speak(appState.currentGuideText, 'hakase', { force: true });
      } else {
        MathApp.Speech.replay();
      }
    });
    $('btn-game-hint').addEventListener('click', function () {
      MathApp.Sound.unlock();
      MathApp.Speech.unlock();
      MathApp.Sound.idea();
      if (typeof appState.currentHintHandler === 'function') {
        appState.currentHintHandler();
      }
    });

    // まとめ画面ボタン
    $('btn-summary-replay-game').addEventListener('click', function () {
      MathApp.Sound.tap();
      startThemeGame(appState.currentThemeId);
    });
    $('btn-summary-map').addEventListener('click', function () {
      MathApp.Sound.tap();
      openMapScreen();
    });

    // お楽しみイースターエッグ：うんち博士をタップすると「ぷぅ〜っ！」「ぷりっ！」と反応！
    let hakaseTapCount = 0;
    const handleHakasePoke = function () {
      MathApp.Sound.unlock();
      MathApp.Speech.unlock();
      hakaseTapCount += 1;
      if (hakaseTapCount % 3 === 0) {
        triggerGag('poop', 'ぷりっ！もれちゃった！');
      } else if (hakaseTapCount % 5 === 0) {
        triggerGag('fartBig', '💨 ブボボボッ！！');
      } else {
        triggerGag('fart', '💨 ぷぅ〜っ！くすぐったいぞい！');
      }
    };
    const titleHakase = document.querySelector('.title-char-right');
    if (titleHakase) titleHakase.addEventListener('click', handleHakasePoke);
    const storyHakase = $('char-slot-hakase');
    if (storyHakase) storyHakase.addEventListener('click', handleHakasePoke);
  }

  document.addEventListener('DOMContentLoaded', function () {
    initEvents();
    refreshTitleScreen();
  });
})(window);
