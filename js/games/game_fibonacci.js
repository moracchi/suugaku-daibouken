/**
 * ミニゲーム4：フィボナッチ数列「おはなの つぎのかず あてよう！」
 * 前の2つの数を足して次の数を当てるたびに、花畑にフィボナッチのお花が咲きます。
 */
(function (global) {
  'use strict';

  const MathApp = (global.MathApp = global.MathApp || {});
  MathApp.GAMES = MathApp.GAMES || {};

  const QUESTIONS = [
    {
      seq: [1, 1, 2],
      answer: 3,
      choices: [3, 4, 5],
      flower: '🌷',
      fact: '3まい はなびらの チューリップが さいたよ！',
    },
    {
      seq: [1, 1, 2, 3],
      answer: 5,
      choices: [4, 5, 6],
      flower: '🌸',
      fact: '5まい はなびらの さくらが さいたよ！',
    },
    {
      seq: [1, 2, 3, 5],
      answer: 8,
      choices: [7, 8, 9],
      flower: '🌼',
      fact: '8まい はなびらの コスモスが さいたよ！',
    },
    {
      seq: [2, 3, 5, 8],
      answer: 13,
      choices: [11, 13, 15],
      flower: '🌻',
      fact: '13の フィボナッチ！ ひまわりと まつぼっくりも まんかいだー！！',
    },
  ];

  MathApp.GAMES.fibonacci = {
    mount: function (board, helpers) {
      let qIdx = 0;
      let solvedFlowers = [];
      let answered = false;

      function renderQuestion() {
        const q = QUESTIONS[qIdx];
        const a = q.seq[q.seq.length - 2];
        const b = q.seq[q.seq.length - 1];

        let seqHtml = '';
        q.seq.forEach(function (num, i) {
          const isPair = i >= q.seq.length - 2;
          seqHtml += '<div class="fibo-card' + (isPair ? ' is-pair' : '') + '">' + num + '</div>';
          if (i === q.seq.length - 2) {
            seqHtml += '<span class="fibo-plus">＋</span>';
          }
        });
        seqHtml += '<span class="fibo-plus">＝</span>';
        seqHtml += '<div id="fibo-target" class="fibo-card is-target">' + (answered ? q.answer : '？') + '</div>';

        board.innerHTML =
          '<div class="mg-header">' +
          '  <h3 class="mg-title">🌻 フィボナッチ おはな クイズ（' + (qIdx + 1) + ' / ' + QUESTIONS.length + '）</h3>' +
          '  <div class="mg-status-pill">さいた おはな：' + solvedFlowers.length + ' / ' + QUESTIONS.length + '</div>' +
          '</div>' +
          '<div class="fibo-sequence">' + seqHtml + '</div>' +
          '<div id="fibo-choices" class="fibo-choices"></div>' +
          '<div class="fibo-garden" id="fibo-garden">' +
          (solvedFlowers.length ? solvedFlowers.join(' ') : '🌱 まだ つぼみだよ！') +
          '</div>' +
          '<div id="fibo-fb" class="mg-feedback">' +
          (answered
            ? '大せいかい！ ' + a + '＋' + b + '＝' + q.answer + '！ ' + q.fact
            : 'きいろの 2つの カード（' + a + ' と ' + b + '）を たすと、？ は いくつかな？') +
          '</div>' +
          '<div class="mg-clear-bar ' + (answered ? '' : 'is-hidden') + '">' +
          '  <button id="btn-fibo-next" class="big-btn btn-primary" type="button">' +
          (qIdx + 1 < QUESTIONS.length ? 'つぎの おはなへ ▶' : '🌻 はなばたけ まんかい！ まとめへ ▶') +
          '  </button>' +
          '</div>';

        const choicesEl = board.querySelector('#fibo-choices');
        q.choices.forEach(function (val) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'fibo-choice-btn';
          btn.textContent = String(val);
          if (answered) {
            btn.disabled = true;
            if (val === q.answer) {
              btn.style.background = '#ffe885';
              btn.style.borderColor = '#c98c00';
            }
          }

          btn.addEventListener('click', function () {
            if (answered) return;
            if (val === q.answer) {
              answered = true;
              solvedFlowers.push(q.flower + ' (' + q.answer + ')');
              if (qIdx === QUESTIONS.length - 1) {
                solvedFlowers.push('💩(えいよう)');
                if (helpers.triggerGag) helpers.triggerGag('poop', 'ぷりっ！おはなの えいよう♪');
                helpers.setGuide('ピンポーン！ ' + a + ' たす ' + b + ' は ' + q.answer + ' じゃ！ あっ、うれしくて おはなに ちびうんちの えいようを あげちゃったぞい！', 'smile', true);
              } else {
                MathApp.Sound.correct();
                helpers.setGuide('ピンポーン！ ' + a + ' たす ' + b + ' は ' + q.answer + ' じゃ！ ' + q.fact, 'smile', true);
              }
              renderQuestion();
            } else {
              MathApp.Sound.tryAgain();
              const fb = board.querySelector('#fibo-fb');
              fb.className = 'mg-feedback is-try';
              fb.textContent = 'おしい！ きいろの カード「' + a + '」と「' + b + '」を たしてみよう！';
              helpers.setGuide('おしいぞい！ ' + a + ' たす ' + b + ' を ゆびで かぞえてみよう！', 'cheer', true);
            }
          });
          choicesEl.appendChild(btn);
        });

        const nextBtn = board.querySelector('#btn-fibo-next');
        if (nextBtn) {
          nextBtn.addEventListener('click', function () {
            MathApp.Sound.tap();
            if (qIdx + 1 < QUESTIONS.length) {
              qIdx += 1;
              answered = false;
              renderQuestion();
              const nq = QUESTIONS[qIdx];
              const na = nq.seq[nq.seq.length - 2];
              const nb = nq.seq[nq.seq.length - 1];
              helpers.setGuide('つぎの もんだいじゃ！ ' + na + ' と ' + nb + ' を たすと つぎは いくつかな？', 'explain', true);
            } else {
              helpers.onClear();
            }
          });
        }
      }

      helpers.setHintHandler(function () {
        const q = QUESTIONS[qIdx];
        const a = q.seq[q.seq.length - 2];
        const b = q.seq[q.seq.length - 1];
        helpers.setGuide('ヒントじゃ！ まえの 2つの かず、' + a + ' たす ' + b + ' の こたえを えらぼう！', 'idea', true);
      });

      renderQuestion();
      helpers.setGuide('まえの 2つの かずを たして、つぎの フィボナッチのかずを あてよう！', 'explain', true);
    },
  };
})(window);
