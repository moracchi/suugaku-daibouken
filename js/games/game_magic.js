/**
 * ミニゲーム6：数学マジック「うんち博士の かずあてマジックショー」
 * 1〜15から選んだ数を、4枚の魔法カード（2進法トリック）でピタリと当ててタネ明かしします！
 */
(function (global) {
  'use strict';

  const MathApp = (global.MathApp = global.MathApp || {});
  MathApp.GAMES = MathApp.GAMES || {};

  // 2進法の各ビット（1, 2, 4, 8）が立つ1〜15の数字カード
  const MAGIC_CARDS = [
    { name: 'カード A', bit: 1, nums: [1, 3, 5, 7, 9, 11, 13, 15] },
    { name: 'カード B', bit: 2, nums: [2, 3, 6, 7, 10, 11, 14, 15] },
    { name: 'カード C', bit: 4, nums: [4, 5, 6, 7, 12, 13, 14, 15] },
    { name: 'カード D', bit: 8, nums: [8, 9, 10, 11, 12, 13, 14, 15] },
  ];

  MathApp.GAMES.magic = {
    mount: function (board, helpers) {
      let step = 'intro'; // 'intro' | 'card' | 'reveal' | 'secret'
      let cardIdx = 0;
      let yesBits = [];

      function render() {
        if (step === 'intro') {
          let numsHtml = '';
          for (let i = 1; i <= 15; i++) {
            numsHtml += '<div class="magic-num-pill">' + i + '</div>';
          }
          board.innerHTML =
            '<div class="mg-header">' +
            '  <h3 class="mg-title">🎩 うんち博士の かずあてマジックショー</h3>' +
            '  <div class="mg-status-pill">ステップ：かずを きめよう！</div>' +
            '</div>' +
            '<div class="magic-stage-box">' +
            '  <div style="font-size:1.15rem;font-weight:900;">✨ 1〜15 の なかから、すきな かずを 1つ あたまの なかで きめてね！（タップしなくてOK！）</div>' +
            '  <div class="magic-card-display">' +
            '    <div class="magic-numbers-grid" style="grid-template-columns:repeat(5,1fr);">' + numsHtml + '</div>' +
            '  </div>' +
            '  <button id="btn-magic-start" class="big-btn btn-primary" type="button">✨ きめたよ！ マジック スタート ▶</button>' +
            '</div>';

          board.querySelector('#btn-magic-start').addEventListener('click', function () {
            MathApp.Sound.magic();
            step = 'card';
            cardIdx = 0;
            yesBits = [];
            render();
            helpers.setGuide(
              '1まいめの まほうカードじゃ！ きみの かんがえた かずは、この カードに あるかな？',
              'explain',
              true
            );
          });
          return;
        }

        if (step === 'card') {
          const card = MAGIC_CARDS[cardIdx];
          let gridHtml = '';
          card.nums.forEach(function (n) {
            gridHtml += '<div class="magic-num-pill">' + n + '</div>';
          });

          board.innerHTML =
            '<div class="mg-header">' +
            '  <h3 class="mg-title">🎩 まほうの カード（' + (cardIdx + 1) + ' / 4 まいめ）</h3>' +
            '  <div class="mg-status-pill">' + card.name + '</div>' +
            '</div>' +
            '<div class="magic-stage-box">' +
            '  <div style="font-size:1.18rem;font-weight:900;">きみの かんがえた かずは、この カードの なかに あるかな？</div>' +
            '  <div class="magic-card-display">' +
            '    <div style="font-weight:900;color:#7d3c98;">✨ ' + card.name + ' ✨</div>' +
            '    <div class="magic-numbers-grid">' + gridHtml + '</div>' +
            '  </div>' +
            '  <div class="prime-controls">' +
            '    <button id="btn-magic-yes" class="big-btn btn-accent" type="button">⭕ あるよ！</button>' +
            '    <button id="btn-magic-no" class="big-btn btn-secondary" type="button">❌ ないよ！</button>' +
            '  </div>' +
            '</div>';

          const answerCard = function (hasIt) {
            if (hasIt) {
              yesBits.push(card.bit);
              MathApp.Sound.pop(5);
            } else {
              MathApp.Sound.pop(2);
            }
            if (cardIdx + 1 < MAGIC_CARDS.length) {
              cardIdx += 1;
              render();
              helpers.setGuide(
                (cardIdx + 1) + 'まいめの カードじゃ！ この なかに きみの かずは あるかな？',
                'explain',
                true
              );
            } else {
              step = 'reveal';
              if (helpers.triggerGag) {
                helpers.triggerGag('fart', '💨 ちちんぷい…ぷぅ〜っ！');
              } else {
                MathApp.Sound.magic();
              }
              render();
            }
          };

          board.querySelector('#btn-magic-yes').addEventListener('click', function () {
            answerCard(true);
          });
          board.querySelector('#btn-magic-no').addEventListener('click', function () {
            answerCard(false);
          });
          return;
        }

        const total = yesBits.reduce(function (a, b) {
          return a + b;
        }, 0);

        if (step === 'reveal') {
          if (total === 0) {
            board.innerHTML =
              '<div class="magic-stage-box">' +
              '  <div style="font-size:1.3rem;font-weight:900;">おっと！ 4まい ぜんぶ「ないよ」だったね！</div>' +
              '  <div style="font-size:1.08rem;font-weight:700;">1〜15の なかから もういちど すきな かずを きめて やってみよう！</div>' +
              '  <button id="btn-magic-retry" class="big-btn btn-primary" type="button">🔁 もういちど チャレンジ！</button>' +
              '</div>';
            helpers.setGuide('おっ、ぜんぶ「ないよ」じゃったな！ 1〜15の なかから えらんで もういちど やってみよう！', 'smile', true);
            board.querySelector('#btn-magic-retry').addEventListener('click', function () {
              MathApp.Sound.tap();
              step = 'intro';
              render();
            });
            return;
          }

          board.innerHTML =
            '<div class="mg-header">' +
            '  <h3 class="mg-title">🎩 マジック だいせいこう！！</h3>' +
            '  <div class="mg-status-pill">ピタリと よみとったよ！</div>' +
            '</div>' +
            '<div class="magic-stage-box">' +
            '  <div style="font-size:1.25rem;font-weight:900;">✨ ジャジャーン！！ きみが あたまの なかで かんがえた かずは…… ✨</div>' +
            '  <div class="magic-reveal-num">★ ' + total + ' ★</div>' +
            '  <div style="font-size:1.15rem;font-weight:900;">あたっていたかな！？</div>' +
            '  <div class="prime-controls">' +
            '    <button id="btn-magic-secret" class="big-btn btn-primary" type="button">💡 すごい！ タネあかしを みる！</button>' +
            '    <button id="btn-magic-again" class="big-btn btn-secondary" type="button">🔁 べつの かずで もういちど</button>' +
            '  </div>' +
            '</div>';

          helpers.setGuide(
            'ジャジャーン！ きみの かんがえた かずは「' + total + '」じゃろ！？ あたっていたら タネあかしボタンを おしてみてね！',
            'smile',
            true
          );

          board.querySelector('#btn-magic-secret').addEventListener('click', function () {
            MathApp.Sound.idea();
            step = 'secret';
            render();
          });
          board.querySelector('#btn-magic-again').addEventListener('click', function () {
            MathApp.Sound.tap();
            step = 'intro';
            render();
          });
          return;
        }

        if (step === 'secret') {
          const formula = yesBits.join(' ＋ ') + ' ＝ ' + total;
          board.innerHTML =
            '<div class="mg-header">' +
            '  <h3 class="mg-title">💡 すうがくマジックの タネあかし！</h3>' +
            '  <div class="mg-status-pill">きみも マジシャン！</div>' +
            '</div>' +
            '<div class="magic-stage-box">' +
            '  <div style="font-size:1.15rem;font-weight:900;">じつは 4まいの カードの「いちばん ひだりうえの かず」は 1・2・4・8 だったんじゃ！</div>' +
            '  <div class="magic-card-display">' +
            '    <div style="font-size:1.05rem;font-weight:800;color:#6e5240;">きみが「⭕ あるよ！」と こたえた カードの ひだりうえを たすと…</div>' +
            '    <div style="font-size:2rem;font-weight:900;color:#7d3c98;margin:10px 0;">' + formula + '</div>' +
            '    <div style="font-size:1rem;font-weight:800;color:#3b8a49;">2しんほう（1・2・4・8）の パワーで、1〜15の どんな かずも ピタリと あてられるんだよ！</div>' +
            '  </div>' +
            '  <div class="prime-controls">' +
            '    <button id="btn-magic-finish" class="big-btn btn-primary" type="button">🎩 タネが わかった！ まとめへ ▶</button>' +
            '    <button id="btn-magic-replay2" class="big-btn btn-secondary" type="button">🔁 もういちど マジックする</button>' +
            '  </div>' +
            '</div>';

          helpers.setGuide(
            'なるほどじゃろ！ 「あるよ」と こたえた カードの ひだりうえの かずを たすだけで ピタリと あたるんじゃよ！',
            'idea',
            true
          );

          board.querySelector('#btn-magic-finish').addEventListener('click', function () {
            helpers.onClear();
          });
          board.querySelector('#btn-magic-replay2').addEventListener('click', function () {
            MathApp.Sound.tap();
            step = 'intro';
            render();
          });
        }
      }

      helpers.setHintHandler(function () {
        if (step === 'intro') {
          helpers.setGuide('ヒントじゃ！ たとえば「7」とか「11」みたいに、1〜15から すきな かずを 1つ きめて スタートボタンを おそう！', 'idea', true);
        } else if (step === 'card') {
          helpers.setGuide('ヒントじゃ！ じぶんが きめた かずが 白いカードに かいてあったら「あるよ」、なかったら「ないよ」を タップしてね！', 'idea', true);
        } else {
          helpers.setGuide('タネあかしを みたら、まとめへ すすんで ひらめきシールを もらおう！', 'smile', true);
        }
      });

      render();
      helpers.setGuide(
        'さあ マジックショーじゃ！ 1〜15の なかから すきな かずを 1つ こころに きめてね！',
        'cheer',
        true
      );
    },
  };
})(window);
