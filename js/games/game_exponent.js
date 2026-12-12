/**
 * ミニゲーム5：指数・倍増（2ばい どっかん！コイン・ブロックじっけん）
 * 毎日2倍に増える様子をコイン・棒グラフ・途中クイズで体感します。
 */
(function (global) {
  'use strict';

  const MathApp = (global.MathApp = global.MathApp || {});
  MathApp.GAMES = MathApp.GAMES || {};

  MathApp.GAMES.exponent = {
    mount: function (board, helpers) {
      let day = 1;
      const MODES = [
        { emoji: '🪙', unit: 'まい', name: 'コイン', nextBtn: '🧱 ブロックに かえる' },
        { emoji: '🧱', unit: 'こ', name: 'ブロック', nextBtn: '💩 ちびうんちに かえる！' },
        { emoji: '💩', unit: 'こ', name: 'ちびうんち', nextBtn: '🪙 コインに かえる' },
      ];
      let modeIdx = 0;
      let waitingQuiz = false;
      let quizSolved = false;
      const history = [1]; // index 0 = 1日目(1枚)

      function getCountForDay(d) {
        return Math.pow(2, d - 1);
      }

      function render() {
        const curMode = MODES[modeIdx];
        const itemEmoji = curMode.emoji;
        const itemUnit = curMode.unit;
        const count = getCountForDay(day);
        const flatTotal = day * 10; // 比較用：毎日10枚ずつもらった場合の合計

        // 視覚用コイン（最大64個まで描画し、それ以上は「どっさり！」表記を添える）
        const visualLimit = Math.min(count, 64);
        let coinsHtml = '';
        for (let i = 0; i < visualLimit; i++) {
          coinsHtml += '<span class="coin-dot">' + itemEmoji + '</span>';
        }
        if (count > 64) {
          coinsHtml +=
            '<span style="font-size:1rem;font-weight:900;color:#c94a24;margin-left:6px;">…ほか ' +
            (count - 64) +
            itemUnit +
            ' どっさり！！</span>';
        }

        // 棒グラフ（最大10日分）
        const maxVal = Math.max(count, 16);
        let barsHtml = '';
        for (let d = 1; d <= 10; d++) {
          const v = d <= history.length ? history[d - 1] : 0;
          const pct = v > 0 ? Math.max(5, Math.round((v / maxVal) * 100)) : 0;
          barsHtml +=
            '<div class="exp-bar-col">' +
            '  <div class="exp-bar-fill" style="height:' + pct + '%;' + (v === 0 ? 'opacity:0.15;' : '') + '"></div>' +
            '  <div class="exp-bar-label">' + d + '日</div>' +
            '</div>';
        }

        let actionHtml = '';
        if (waitingQuiz) {
          actionHtml =
            '<div class="mg-feedback is-good">💡 ここで クイズ！ 4にちめ（8' + itemUnit + '）の 2ばい、5にちめは いくつに なるかな？</div>' +
            '<div class="fibo-choices">' +
            '  <button class="mg-btn mg-btn-blue exp-quiz-btn" data-val="10" type="button">10' + itemUnit + '</button>' +
            '  <button class="mg-btn mg-btn-orange exp-quiz-btn" data-val="16" type="button">16' + itemUnit + '</button>' +
            '  <button class="mg-btn mg-btn-green exp-quiz-btn" data-val="12" type="button">12' + itemUnit + '</button>' +
            '</div>';
        } else if (day < 10) {
          actionHtml =
            '<div class="prime-controls">' +
            '  <button id="btn-exp-double" class="big-btn btn-primary" type="button">✨ つぎの日へ！（×2 ばい！）</button>' +
            '  <button id="btn-exp-switch" class="mg-btn" type="button">' + curMode.nextBtn + '</button>' +
            '</div>';
        } else {
          actionHtml =
            '<div class="mg-feedback is-good">どっかーん！！ 10にちめで ' + curMode.name + ' が 512' + itemUnit + '！！ まいにち10' + itemUnit + 'コース（100' + itemUnit + '）を ぶっちぎりで ぬいたよ！</div>' +
            '<div class="mg-clear-bar">' +
            '  <button id="btn-exp-finish" class="big-btn btn-primary" type="button">💰 2ばいパワー はっけん！ まとめへ ▶</button>' +
            '</div>';
        }

        board.innerHTML =
          '<div class="mg-header">' +
          '  <h3 class="mg-title">💰 2ばい どっかん！ じっけんラボ</h3>' +
          '  <div class="mg-status-pill">いま ' + day + ' にちめ / 10 にちめ</div>' +
          '</div>' +
          '<div class="exp-layout">' +
          '  <div class="exp-panel">' +
          '    <div>' +
          '      <div class="exp-day-big">📅 ' + day + ' にちめの 2ばいコース</div>' +
          '      <div class="exp-coin-count">' + count + ' ' + itemUnit + '！</div>' +
          '      <div style="font-size:0.92rem;font-weight:800;color:#6e5240;">（くらべてみよう：まいにち10' + itemUnit + 'ずつなら ' + flatTotal + itemUnit + '）</div>' +
          '    </div>' +
          '    <div class="exp-bars">' + barsHtml + '</div>' +
          '  </div>' +
          '  <div class="exp-panel">' +
          '    <div style="font-size:0.98rem;font-weight:900;color:#6e5240;">テーブルの うえの ' + curMode.name + '：</div>' +
          '    <div class="exp-coins-visual">' + coinsHtml + '</div>' +
          '  </div>' +
          '</div>' +
          actionHtml;

        const btnDouble = board.querySelector('#btn-exp-double');
        if (btnDouble) {
          btnDouble.addEventListener('click', function () {
            if (day === 4 && !quizSolved) {
              waitingQuiz = true;
              MathApp.Sound.idea();
              helpers.setGuide('ちょっと ストップ！ 4にちめは 8こだよ。つぎの 5にちめは 2ばいで いくつに なるかな？', 'idea', true);
              render();
              return;
            }
            advanceDay();
          });
        }

        const btnSwitch = board.querySelector('#btn-exp-switch');
        if (btnSwitch) {
          btnSwitch.addEventListener('click', function () {
            modeIdx = (modeIdx + 1) % MODES.length;
            if (MODES[modeIdx].emoji === '💩') {
              if (helpers.triggerGag) helpers.triggerGag('poop', 'ぷりっ！ちびうんちモード！');
              helpers.setGuide('ぷりっ！ ちびうんちが 2ばいずつ ふえるモードに なったぞい！ もらしすぎに ちゅういじゃ！', 'smile', true);
            } else {
              MathApp.Sound.tap();
            }
            render();
          });
        }

        board.querySelectorAll('.exp-quiz-btn').forEach(function (btn) {
          btn.addEventListener('click', function () {
            const val = Number(btn.dataset.val);
            if (val === 16) {
              quizSolved = true;
              waitingQuiz = false;
              MathApp.Sound.correct();
              advanceDay(true);
            } else {
              MathApp.Sound.tryAgain();
              helpers.setGuide('おしい！ 8の 2ばいだから、8＋8 を かんがえてみよう！', 'cheer', true);
            }
          });
        });

        const btnFinish = board.querySelector('#btn-exp-finish');
        if (btnFinish) {
          btnFinish.addEventListener('click', function () {
            helpers.onClear();
          });
        }
      }

      function advanceDay(fromQuiz) {
        day += 1;
        const c = getCountForDay(day);
        history.push(c);
        MathApp.Sound.pop(day);

        if (fromQuiz) {
          helpers.setGuide('大せいかい！ 8の 2ばいで 16になったね！ そのまま 10にちめまで すすめてみよう！', 'smile', true);
        } else if (day === 7) {
          helpers.setGuide('うわっ！ 7にちめで 64！ もうすぐ 100を こえそうじゃよ！', 'explain', true);
        } else if (day === 8) {
          MathApp.Sound.idea();
          helpers.setGuide('おおーっ！ 8にちめで 128！ まいにち10コースを いっきに ぬいたぞい！', 'idea', true);
        } else if (day === 10) {
          if (helpers.triggerGag) helpers.triggerGag('fartBig', '💨 512ばい ブボボボッ！！');
          helpers.setGuide('ブボボボッ！！ 10にちめで 512！！ おどろきすぎて だいばくはつ おならが でちゃったぞい！ これが 2ばいの すごさじゃ！', 'smile', true);
        }
        render();
      }

      helpers.setHintHandler(function () {
        if (waitingQuiz) {
          helpers.setGuide('ヒントじゃ！ 8＋8 は 16 に なるよ！「16」の ボタンを おしてみよう！', 'idea', true);
        } else if (day < 10) {
          helpers.setGuide('ヒントじゃ！ オレンジの「つぎの日へ！（×2ばい！）」ボタンを おして 10にちめまで みてみよう！', 'idea', true);
        } else {
          helpers.setGuide('じっけん せいこうじゃ！ 下の「まとめへ」ボタンを おしてね！', 'smile', true);
        }
      });

      render();
      helpers.setGuide(
        '1にちめは たった1まい！ 「つぎの日へ」ボタンを おして、まいにち 2ばいずつ ふえるようすを みてみよう！',
        'explain',
        true
      );
    },
  };
})(window);
