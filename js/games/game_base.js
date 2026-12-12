/**
 * ミニゲーム3：進数（12進法たまごパック ＆ 2進法でんきゅうスイッチ）
 * 身近な12進法（たまごパック）とコンピュータの2進法（電球ON/OFF）の2ステップ構成です。
 */
(function (global) {
  'use strict';

  const MathApp = (global.MathApp = global.MathApp || {});
  MathApp.GAMES = MathApp.GAMES || {};

  const BINARY_MISSIONS = [
    { target: 5, hint: '「4」と「1」の でんきゅうを つけると 4＋1＝5 に なるよ！' },
    { target: 10, hint: '「8」と「2」の でんきゅうを つけると 8＋2＝10 に なるよ！' },
    { target: 13, hint: '「8」と「4」と「1」を つけると 8＋4＋1＝13 に なるよ！' },
  ];

  MathApp.GAMES.base = {
    mount: function (board, helpers) {
      let mode = 'base12'; // 'base12' -> 'base2' -> 'done'
      let eggCount = 0;
      let binMissionIdx = 0;
      let bits = [0, 0, 0, 0]; // 重み [8, 4, 2, 1]
      const weights = [8, 4, 2, 1];

      function renderBase12() {
        const packs = Math.floor(eggCount / 12);
        const rem = eggCount % 12;
        const base12Str = packs > 0 ? String(packs) + String(rem) : (rem === 10 ? 'A (10こ)' : rem === 11 ? 'B (11こ)' : String(rem));

        board.innerHTML =
          '<div class="mg-header">' +
          '  <h3 class="mg-title">🥚 パート1：12しんほう たまごパック</h3>' +
          '  <div class="mg-status-pill">もくひょう：たまごを 12こ いれて 1パックにしよう！</div>' +
          '</div>' +
          '<div class="base-stage">' +
          '  <div class="egg-tray" id="egg-tray"></div>' +
          '  <div class="base-counter-row">' +
          '    <div class="base-box"><div class="base-box-label">いつもの かぞえかた（10しんほう）</div><div class="base-box-val">' + eggCount + ' こ</div></div>' +
          '    <div class="base-box"><div class="base-box-label">12しんほうの かぞえかた</div><div class="base-box-val">' + (packs > 0 ? packs + '0' : base12Str) + ' <span style="font-size:0.9rem;">(' + packs + 'パックと ' + rem + 'こ)</span></div></div>' +
          '  </div>' +
          '  <div class="prime-controls">' +
          '    <button id="btn-add-egg" class="mg-btn mg-btn-orange" type="button">🥚 たまごを ＋1こ いれる</button>' +
          '    <button id="btn-add-egg3" class="mg-btn mg-btn-blue" type="button">🥚🥚🥚 ＋3こ いれる</button>' +
          '  </div>' +
          '  <div id="base12-fb" class="mg-feedback">たまごを いれて、12こで くりあがる しゅんかんを みてみよう！</div>' +
          '  <div id="base12-next-bar" class="mg-clear-bar ' + (eggCount >= 12 ? '' : 'is-hidden') + '">' +
          '    <button id="btn-to-base2" class="big-btn btn-secondary" type="button">💡 パート2：2しんほうへ すすむ ▶</button>' +
          '  </div>' +
          '</div>';

        const tray = board.querySelector('#egg-tray');
        const showInTray = eggCount >= 12 ? 12 : eggCount;
        for (let i = 0; i < 12; i++) {
          const slot = document.createElement('div');
          slot.className = 'egg-slot' + (i < showInTray ? ' is-filled' : '');
          slot.textContent = i < showInTray ? '🥚' : '';
          tray.appendChild(slot);
        }

        const fb = board.querySelector('#base12-fb');
        if (eggCount === 10) {
          fb.textContent = '10こ になったけど、たまごパックには まだ あきが 2つ あるね！';
        } else if (eggCount >= 12) {
          fb.className = 'mg-feedback is-good';
          fb.textContent = 'ピカーン！ 12こで 1パック＝「10」になったよ！ これが 12しんほうの くりあがり！';
        }

        const addEggs = function (delta) {
          if (eggCount >= 12) return;
          eggCount = Math.min(12, eggCount + delta);
          MathApp.Sound.pop(eggCount % 6);
          if (eggCount === 10) {
            if (helpers.triggerGag) helpers.triggerGag('fart', '💨 ぷぅ〜っ！たまごがゆれた！');
            helpers.setGuide('ぷぅ〜っ！ おっと おならで たまごが ゆれたぞい！ 10こ になったけど パックは まだ まんたんじゃないね！ あと2こ いれてみよう！', 'explain', true);
          } else if (eggCount === 12) {
            MathApp.Sound.correct();
            helpers.setGuide(
              'やったー！ 12こ そろって 1パックと 0こ、つまり 12しんほうの「10」になったぞい！ つぎは 2しんほうに ちょうせんじゃ！',
              'smile',
              true
            );
          }
          renderBase12();
        };

        board.querySelector('#btn-add-egg').addEventListener('click', function () {
          addEggs(1);
        });
        board.querySelector('#btn-add-egg3').addEventListener('click', function () {
          addEggs(3);
        });
        const btnTo2 = board.querySelector('#btn-to-base2');
        if (btnTo2) {
          btnTo2.addEventListener('click', function () {
            MathApp.Sound.tap();
            mode = 'base2';
            bits = [0, 0, 0, 0];
            binMissionIdx = 0;
            renderBase2();
            helpers.setGuide(
              'こんどは コンピュータの「2しんほう」！ でんきゅうを タップして、もくひょうの「' +
                BINARY_MISSIONS[0].target +
                '」を つくってみよう！',
              'explain',
              true
            );
          });
        }
      }

      function renderBase2() {
        const mission = BINARY_MISSIONS[binMissionIdx];
        const sum = bits.reduce(function (acc, b, idx) {
          return acc + b * weights[idx];
        }, 0);
        const binStr = bits.join('');
        const isMatched = mission && sum === mission.target;

        board.innerHTML =
          '<div class="mg-header">' +
          '  <h3 class="mg-title">💡 パート2：2しんほう でんきゅうスイッチ（' + (binMissionIdx + 1) + ' / ' + BINARY_MISSIONS.length + '）</h3>' +
          '  <div class="mg-status-pill">もくひょう：' + (mission ? mission.target : 'クリア！') + ' を つくろう！</div>' +
          '</div>' +
          '<div class="base-stage">' +
          '  <div class="binary-bulbs-row" id="bulbs-row"></div>' +
          '  <div class="base-counter-row">' +
          '    <div class="base-box"><div class="base-box-label">いまの ごうけい</div><div class="base-box-val">' + sum + '</div></div>' +
          '    <div class="base-box"><div class="base-box-label">2しんほう（オン=1 / オフ=0）</div><div class="base-box-val">' + binStr + '</div></div>' +
          '  </div>' +
          '  <div id="base2-fb" class="mg-feedback ' + (isMatched ? 'is-good' : '') + '">' +
          (isMatched
            ? '大せいかい！！ 「' + mission.target + '」は 2しんほうで「' + binStr + '」だよ！'
            : 'でんきゅうを タップして、たした かずを「' + mission.target + '」に しよう！') +
          '  </div>' +
          '  <div id="base2-action" class="mg-clear-bar ' + (isMatched ? '' : 'is-hidden') + '">' +
          '    <button id="btn-base2-next" class="big-btn btn-primary" type="button">' +
          (binMissionIdx + 1 < BINARY_MISSIONS.length ? 'つぎの もんだいへ ▶' : '🌟 しんすうマスター！ まとめへ ▶') +
          '    </button>' +
          '  </div>' +
          '</div>';

        const row = board.querySelector('#bulbs-row');
        weights.forEach(function (w, idx) {
          const on = bits[idx] === 1;
          const card = document.createElement('button');
          card.type = 'button';
          card.className = 'bulb-card' + (on ? ' is-on' : '');
          card.innerHTML =
            '<span class="bulb-emoji">' + (on ? '💡' : '🌑') + '</span>' +
            '<span class="bulb-bit">' + (on ? '1 (オン)' : '0 (オフ)') + '</span>' +
            '<span class="bulb-weight">かず：' + w + '</span>';

          card.addEventListener('click', function () {
            if (isMatched) return;
            bits[idx] = on ? 0 : 1;
            const newSum = bits.reduce(function (acc, b, i) {
              return acc + b * weights[i];
            }, 0);
            if (newSum === mission.target) {
              MathApp.Sound.correct();
              helpers.setGuide(
                'おみごとじゃ！ ' + mission.target + ' は 2しんほうで「' + bits.join('') + '」に なるんじゃよ！',
                'smile',
                true
              );
            } else {
              MathApp.Sound.pop(idx + 2);
            }
            renderBase2();
          });

          row.appendChild(card);
        });

        const nextBtn = board.querySelector('#btn-base2-next');
        if (nextBtn) {
          nextBtn.addEventListener('click', function () {
            MathApp.Sound.tap();
            if (binMissionIdx + 1 < BINARY_MISSIONS.length) {
              binMissionIdx += 1;
              bits = [0, 0, 0, 0];
              renderBase2();
              helpers.setGuide(
                'つぎの もんだいじゃ！ でんきゅうで「' + BINARY_MISSIONS[binMissionIdx].target + '」を つくってみよう！',
                'cheer',
                true
              );
            } else {
              mode = 'done';
              helpers.onClear();
            }
          });
        }
      }

      helpers.setHintHandler(function () {
        if (mode === 'base12') {
          helpers.setGuide('ヒントじゃ！ たまごボタンを ぽんぽん おして 12こ まんたんに してみよう！', 'idea', true);
        } else if (mode === 'base2') {
          const m = BINARY_MISSIONS[binMissionIdx];
          if (m) helpers.setGuide('ヒントじゃ！ ' + m.hint, 'idea', true);
        }
      });

      renderBase12();
      helpers.setGuide(
        'まずは 12しんほう たまごパック！ ボタンを おして たまごを 12こ いれてみよう！',
        'explain',
        true
      );
    },
  };
})(window);
