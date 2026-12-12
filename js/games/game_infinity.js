/**
 * ミニゲーム2：無限（むげん）うちゅうまで とばせ！もっと大きい数ロケット
 * BigIntを使ってどこまでも数を大きくし、「+1」すれば終わらない無限を体感します。
 */
(function (global) {
  'use strict';

  const MathApp = (global.MathApp = global.MathApp || {});
  MathApp.GAMES = MathApp.GAMES || {};

  /** 大きな数の日本語読みをやさしく作る */
  function formatJapaneseScale(bigVal) {
    const s = bigVal.toString();
    const len = s.length;
    if (len <= 4) return 'まだまだ 地球の ちかくだよ';
    if (len <= 8) return '「まん（万）」の せかい！ 月を こえたよ！';
    if (len <= 12) return '「おく（億）」の せかい！ どせいの わっかだ！';
    if (len <= 16) return '「ちょう（兆）」の せかい！ ぎんがの そとへ！';
    if (len <= 20) return '「けい（京）」の せかい！ うちゅうの はてへ！';
    if (len <= 24) return '「がい（垓）」の せかい！ すごすぎるー！！';
    return 'なまえも つけきれない ' + len + 'けたの むげん ゾーン！！';
  }

  function getZoneEmoji(bigVal) {
    const len = bigVal.toString().length;
    if (len <= 3) return '☁️ ちきゅうの そら';
    if (len <= 6) return '🌙 つきの せかい';
    if (len <= 9) return '🪐 どせいの わっか';
    if (len <= 13) return '🌌 ぎんがの うみ';
    return '✨ むげんの うちゅう ∞';
  }

  /** 3桁カンマ区切り */
  function formatCommas(bigVal) {
    return bigVal.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  MathApp.GAMES.infinity = {
    mount: function (board, helpers) {
      let current = BigInt(10);
      let stage = 1; // 1: 1,000を超える, 2: 1おくを超える, 3: そこからさらに+1を押す！
      let canClear = false;
      let tapCount = 0;

      board.innerHTML =
        '<div class="mg-header">' +
        '  <h3 class="mg-title">🚀 もっと おおきい かず ロケットマシン</h3>' +
        '  <div id="inf-mission" class="mg-status-pill">ミッション1：1,000を こえよう！</div>' +
        '</div>' +
        '<div class="inf-stage">' +
        '  <div class="inf-space-box">' +
        '    <div id="inf-zone" class="inf-zone-label">☁️ ちきゅうの そら</div>' +
        '    <div id="inf-rocket" class="inf-rocket">🚀</div>' +
        '    <div id="inf-num" class="inf-number-display">10</div>' +
        '    <div id="inf-reading" class="inf-reading">ボタンを おして かずを おおきくしよう！</div>' +
        '  </div>' +
        '  <div class="inf-btn-row">' +
        '    <button id="btn-inf-plus1" class="mg-btn mg-btn-green inf-add-btn" type="button">＋ 1</button>' +
        '    <button id="btn-inf-plus100" class="mg-btn mg-btn-blue inf-add-btn" type="button">＋ 100</button>' +
        '    <button id="btn-inf-mul10" class="mg-btn mg-btn-orange inf-add-btn" type="button">× 10（10ばい！）</button>' +
        '  </div>' +
        '  <div id="inf-feedback" class="mg-feedback">まずは 1,000 より おおきな かずを つくってみよう！</div>' +
        '  <div id="inf-clear-bar" class="mg-clear-bar is-hidden">' +
        '    <button id="btn-inf-finish" class="big-btn btn-primary" type="button">∞ むげんが わかった！ まとめへ ▶</button>' +
        '  </div>' +
        '</div>';

      const zoneEl = board.querySelector('#inf-zone');
      const rocketEl = board.querySelector('#inf-rocket');
      const numEl = board.querySelector('#inf-num');
      const readingEl = board.querySelector('#inf-reading');
      const missionEl = board.querySelector('#inf-mission');
      const feedbackEl = board.querySelector('#inf-feedback');
      const clearBar = board.querySelector('#inf-clear-bar');

      function updateView(actionType) {
        tapCount += 1;
        numEl.textContent = formatCommas(current);
        zoneEl.textContent = getZoneEmoji(current);
        readingEl.textContent = formatJapaneseScale(current);

        // ロケットが少し飛び上がるアニメ
        rocketEl.style.transform = 'translateY(-12px) scale(1.12)';
        setTimeout(function () {
          rocketEl.style.transform = 'translateY(0px) scale(1)';
        }, 180);

        if (stage === 1 && current >= BigInt(1000)) {
          stage = 2;
          MathApp.Sound.correct();
          missionEl.textContent = 'ミッション2：1おく（100,000,000）を こえよう！';
          feedbackEl.className = 'mg-feedback is-good';
          feedbackEl.textContent = 'やった！ 1,000を こえたよ！ つぎは「×10」で 1おく を めざそう！';
          helpers.setGuide('すごいぞい！ つぎは「×10」ボタンを なんかいも おして、1おくを こえてみよう！', 'cheer', true);
        } else if (stage === 2 && current >= BigInt(100000000)) {
          stage = 3;
          if (helpers.triggerGag) helpers.triggerGag('fartBig', '💨 おならジェット全開！！');
          rocketEl.textContent = '🚀💨';
          missionEl.textContent = 'さいごの ミッション：ここから「＋1」をおしてみよう！';
          feedbackEl.className = 'mg-feedback is-good';
          feedbackEl.textContent = 'ブボボボッ！！ おならジェットで 1おくを とっぱ！！ でも、まだ「＋1」おせるかな？';
          helpers.setGuide(
            'ブボボボッ！ わしの おならジェットで 1おくを こえたぞい！ じゃあ ためしに みどりの「＋1」ボタンを おしてみよう！',
            'idea',
            true
          );
        } else if (stage === 3 && actionType === 'plus1') {
          stage = 4;
          canClear = true;
          MathApp.Sound.correct();
          missionEl.textContent = '✨ むげん はっけん クリア！';
          feedbackEl.className = 'mg-feedback is-good';
          feedbackEl.textContent = 'まだ おおきく なった！！ どんな かずにも「＋1」できるから おわりがないんだね！';
          clearBar.classList.remove('is-hidden');
          helpers.setGuide(
            'やったー！ 1おくを こえても、まだまだ「＋1」で おおきく なるね！ もっと あそんでから まとめに すすんでも いいよ！',
            'smile',
            true
          );
        }
      }

      board.querySelector('#btn-inf-plus1').addEventListener('click', function () {
        current = current + BigInt(1);
        MathApp.Sound.pop(2);
        updateView('plus1');
      });

      board.querySelector('#btn-inf-plus100').addEventListener('click', function () {
        current = current + BigInt(100);
        MathApp.Sound.pop(4);
        updateView('plus100');
      });

      board.querySelector('#btn-inf-mul10').addEventListener('click', function () {
        // 画面からはみ出しすぎない安全上限（36桁まで自由に増やせる）
        if (current.toString().length < 36) {
          current = current * BigInt(10);
        } else {
          current = current + BigInt(1);
        }
        MathApp.Sound.pop(6);
        updateView('mul10');
      });

      board.querySelector('#btn-inf-finish').addEventListener('click', function () {
        helpers.onClear();
      });

      helpers.setHintHandler(function () {
        if (stage === 1 || stage === 2) {
          helpers.setGuide('ヒントじゃ！ オレンジの「×10（10ばい！）」ボタンを ポンポン おすと いっきに おおきく なるよ！', 'idea', true);
        } else if (stage === 3) {
          helpers.setGuide('ヒントじゃ！ みどりの「＋1」ボタンを 1かい おしてみよう！ かずが もっと ふえるよ！', 'idea', true);
        } else {
          helpers.setGuide('もう クリアじゃよ！ 下の「まとめへ」ボタンを おして ひらめきシールを もらおう！', 'smile', true);
        }
      });

      helpers.setGuide(
        'ロケットマシンで おおきな かずを つくろう！ まずは 1,000より おおきく できるかな？',
        'explain',
        true
      );
    },
  };
})(window);
