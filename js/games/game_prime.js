/**
 * ミニゲーム1：素数（そすう）ふるい落とし＆素数さがし
 * エラトステネスのふるいをタップで楽しく体験します。
 */
(function (global) {
  'use strict';

  const MathApp = (global.MathApp = global.MathApp || {});
  MathApp.GAMES = MathApp.GAMES || {};

  const PRIMES_UP_TO_20 = [2, 3, 5, 7, 11, 13, 17, 19];

  MathApp.GAMES.prime = {
    mount: function (board, helpers) {
      const state = {
        phase: 'sieve2', // 'sieve2' -> 'sieve3' -> 'pick' -> 'done'
        sieved: new Set([1]),
        foundPrimes: new Set(),
      };

      board.innerHTML =
        '<div class="mg-header">' +
        '  <h3 class="mg-title">🌳 そすう ふるいおとし チャレンジ（1〜20）</h3>' +
        '  <div id="prime-status" class="mg-status-pill">みつけた そすう：0 / 8</div>' +
        '</div>' +
        '<div id="prime-controls" class="prime-controls">' +
        '  <button id="btn-sieve-2" class="mg-btn mg-btn-blue" type="button">① 2の ばいすうを ふるいおとす（4, 6, 8…）</button>' +
        '  <button id="btn-sieve-3" class="mg-btn mg-btn-orange" type="button" disabled>② 3の ばいすうを ふるいおとす（9, 15…）</button>' +
        '</div>' +
        '<div id="prime-grid" class="prime-grid"></div>' +
        '<div id="prime-feedback" class="mg-feedback">まずは ①の ボタンを おして、2で われる かずを けしてみよう！</div>' +
        '<div id="prime-clear-bar" class="mg-clear-bar is-hidden">' +
        '  <button id="btn-prime-finish" class="big-btn btn-primary" type="button">🌟 そすうマスター！ まとめへ ▶</button>' +
        '</div>';

      const grid = board.querySelector('#prime-grid');
      const statusEl = board.querySelector('#prime-status');
      const feedbackEl = board.querySelector('#prime-feedback');
      const btnSieve2 = board.querySelector('#btn-sieve-2');
      const btnSieve3 = board.querySelector('#btn-sieve-3');
      const clearBar = board.querySelector('#prime-clear-bar');
      const btnFinish = board.querySelector('#btn-prime-finish');

      const cards = {};

      function setFeedback(text, kind) {
        feedbackEl.textContent = text;
        feedbackEl.className = 'mg-feedback' + (kind ? ' is-' + kind : '');
      }

      function updateStatus() {
        statusEl.textContent = 'みつけた そすう：' + state.foundPrimes.size + ' / ' + PRIMES_UP_TO_20.length;
      }

      function createCards() {
        grid.innerHTML = '';
        for (let n = 1; n <= 20; n++) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'prime-card' + (n === 1 ? ' is-one' : '');
          btn.textContent = String(n);
          btn.dataset.num = String(n);

          btn.addEventListener('click', function () {
            handleCardTap(n, btn);
          });

          cards[n] = btn;
          grid.appendChild(btn);
        }
      }

      function animateSieve(nums, onDone) {
        let i = 0;
        const timer = setInterval(function () {
          if (i >= nums.length) {
            clearInterval(timer);
            if (onDone) onDone();
            return;
          }
          const n = nums[i];
          state.sieved.add(n);
          if (cards[n]) {
            cards[n].classList.add('is-sieved');
          }
          MathApp.Sound.pop(i % 5);
          i += 1;
        }, 90);
      }

      btnSieve2.addEventListener('click', function () {
        if (state.phase !== 'sieve2') return;
        btnSieve2.disabled = true;
        const targets = [4, 6, 8, 10, 12, 14, 16, 18, 20];
        setFeedback('2の ばいすうが ぽろぽろ ふるいおちていくよ！', 'good');
        animateSieve(targets, function () {
          state.phase = 'sieve3';
          btnSieve3.disabled = false;
          setFeedback('つぎは ②の ボタンで、3の ばいすうも ふるいおとしてみよう！', '');
          helpers.setGuide('すごい！ つぎは「3の ばいすう」も ふるいおとしてみよう！', 'explain', true);
        });
      });

      btnSieve3.addEventListener('click', function () {
        if (state.phase !== 'sieve3') return;
        btnSieve3.disabled = true;
        const targets = [9, 15];
        setFeedback('3の ばいすう（9 と 15）も ふるいおちたよ！', 'good');
        animateSieve(targets, function () {
          state.phase = 'pick';
          setFeedback('のこった 8まいの カードが そすうだよ！ ぜんぶ タップして あつめよう！', 'good');
          helpers.setGuide(
            'のこった カードは ぜんぶ ともだちを つくれない「そすう」じゃ！ 8まい ぜんぶ タップして ひからせよう！',
            'cheer',
            true
          );
        });
      });

      function handleCardTap(n, btn) {
        if (state.phase === 'sieve2' || state.phase === 'sieve3') {
          MathApp.Sound.tryAgain();
          setFeedback('さきに うえの ふるいおとし ボタンを おしてみよう！', 'try');
          return;
        }
        if (state.phase === 'done') return;

        if (n === 1) {
          MathApp.Sound.tryAgain();
          btn.classList.remove('is-shake');
          void btn.offsetWidth;
          btn.classList.add('is-shake');
          setFeedback('1は とくべつな ルールで「そすう」には いれないんだよ！', 'try');
          helpers.setGuide('1は そすうの なかまには いれない ルールなんじゃよ。2から さがしてみよう！', 'explain', true);
          return;
        }

        if (state.sieved.has(n)) {
          MathApp.Sound.tryAgain();
          btn.classList.remove('is-shake');
          void btn.offsetWidth;
          btn.classList.add('is-shake');
          const divisor = n % 2 === 0 ? 2 : 3;
          const other = n / divisor;
          setFeedback(n + ' は ' + divisor + '×' + other + ' に わけられるから そすうじゃないよ！', 'try');
          return;
        }

        if (state.foundPrimes.has(n)) {
          MathApp.Sound.tap();
          return;
        }

        if (PRIMES_UP_TO_20.includes(n)) {
          state.foundPrimes.add(n);
          btn.classList.add('is-prime-found');
          MathApp.Sound.correct();
          updateStatus();

          if (state.foundPrimes.size >= PRIMES_UP_TO_20.length) {
            state.phase = 'done';
            MathApp.Sound.idea();
            if (helpers.triggerGag) helpers.triggerGag('poop', 'ぷりっ！うれしすぎた！');
            setFeedback('やったー！！ そすうを ぜんぶ みつけたよ！ はかせも うれしすぎて ぷりっ💩！', 'good');
            helpers.setGuide('大せいかいじゃー！！ あっ、よろこびすぎて ちびうんちが ぷりっと もれちゃったぞい！ ガハハ！', 'smile', true);
            clearBar.classList.remove('is-hidden');
          } else {
            const left = PRIMES_UP_TO_20.length - state.foundPrimes.size;
            setFeedback('ピカーン！ ' + n + ' は そすうだよ！ あと ' + left + 'こ さがそう！', 'good');
          }
        }
      }

      btnFinish.addEventListener('click', function () {
        helpers.onClear();
      });

      helpers.setHintHandler(function () {
        if (state.phase === 'sieve2') {
          helpers.setGuide('ヒントじゃ！ うえの 青いボタン「① 2の ばいすうを ふるいおとす」を タップしてね！', 'idea', true);
        } else if (state.phase === 'sieve3') {
          helpers.setGuide('ヒントじゃ！ オレンジのボタン「② 3の ばいすうを ふるいおとす」を タップしてね！', 'idea', true);
        } else {
          const nextMissing = PRIMES_UP_TO_20.find(function (p) {
            return !state.foundPrimes.has(p);
          });
          if (nextMissing) {
            helpers.setGuide(
              'ヒントじゃ！ せんが ひかれていない 白いカード「' + nextMissing + '」を タップしてみよう！',
              'idea',
              true
            );
          }
        }
      });

      createCards();
      updateStatus();
      helpers.setGuide(
        'かずの もりで そすうさがしじゃ！ まずは ①の ボタンで 2の ばいすうを ふるいおとしてみよう！',
        'explain',
        true
      );
    },
  };
})(window);
