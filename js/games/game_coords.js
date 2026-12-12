/**
 * ミニゲーム7：座標（ざひょう）「ひみつの 宝さがし マップ」
 * マイクラ風の草原グリッド（横1〜6、縦1〜5）で、座標ヒントを見て宝箱を3つ掘り当てます！
 */
(function (global) {
  'use strict';

  const MathApp = (global.MathApp = global.MathApp || {});
  MathApp.GAMES = MathApp.GAMES || {};

  const TREASURES = [
    { x: 2, y: 3, icon: '💎', name: 'キラキラ ダイヤ' },
    { x: 5, y: 2, icon: '👑', name: 'おうごんの かんむり' },
    { x: 4, y: 5, icon: '🏆', name: 'でんせつの たからばこ' },
  ];

  MathApp.GAMES.coords = {
    mount: function (board, helpers) {
      let missionIdx = 0;
      const dugSet = new Set();
      const poopDugSet = new Set(); // ハズレマスで発見した博士のちびうんち
      const foundMap = {}; // "x,y" -> treasure
      let allDone = false;

      function render(feedbackText, feedbackKind) {
        const cur = TREASURES[missionIdx];

        let gridCellsHtml = '';
        // 縦軸は上から y=5 -> 1、横軸は x=1 -> 6（数学の座標と同じ左下原点スタイル）
        for (let y = 5; y >= 1; y--) {
          gridCellsHtml += '<div class="coord-axis">' + y + '</div>';
          for (let x = 1; x <= 6; x++) {
            const key = x + ',' + y;
            const found = foundMap[key];
            const dug = dugSet.has(key);
            let cls = 'coord-cell';
            let inner = '🌿';
            if (found) {
              cls += ' is-treasure';
              inner = found.icon;
            } else if (poopDugSet.has(key)) {
              cls += ' is-dug';
              inner = '💩';
            } else if (dug) {
              cls += ' is-dug';
              inner = '🕳️';
            }
            gridCellsHtml +=
              '<button type="button" class="' + cls + '" data-x="' + x + '" data-y="' + y + '" aria-label="よこ' + x + ' たて' + y + '">' +
              inner +
              '</button>';
          }
        }
        // 最下行：横軸ラベル
        gridCellsHtml += '<div class="coord-axis" style="font-size:0.8rem;">↑たて</div>';
        for (let x = 1; x <= 6; x++) {
          gridCellsHtml += '<div class="coord-axis">' + x + '</div>';
        }

        board.innerHTML =
          '<div class="mg-header">' +
          '  <h3 class="mg-title">🗺️ ひみつの ざひょう たからさがし</h3>' +
          '  <div class="mg-status-pill">みつけた たから：' + Object.keys(foundMap).length + ' / ' + TREASURES.length + '</div>' +
          '</div>' +
          '<div class="coords-wrap">' +
          '  <div>' +
          '    <div class="coords-grid-frame" id="coords-grid">' + gridCellsHtml + '</div>' +
          '    <div style="text-align:center;font-size:0.9rem;font-weight:900;color:#2f6b24;margin-top:4px;">→ よこ（みぎへ 1〜6）</div>' +
          '  </div>' +
          '  <div class="coords-mission-box">' +
          (allDone
            ? '<div style="font-size:1.2rem;font-weight:900;color:#2e7d32;text-align:center;">🎉 3つの たからを ぜんぶ はっけん！</div>' +
              '<div style="font-size:2rem;text-align:center;">💎 👑 🏆</div>' +
              '<button id="btn-coords-finish" class="big-btn btn-primary" type="button">🗺️ ざひょうマスター！ まとめへ ▶</button>'
            : '<div style="font-size:1rem;font-weight:900;color:#4a3528;">🔍 たから ' + (missionIdx + 1) + ' つめの ヒント</div>' +
              '<div class="coord-target-big">（ ' + cur.x + ' , ' + cur.y + ' ）</div>' +
              '<div style="font-size:1.05rem;font-weight:800;line-height:1.5;">' +
              '  ・よこ（みぎへ）：<strong>' + cur.x + '</strong><br />' +
              '  ・たて（うえへ）：<strong>' + cur.y + '</strong><br />' +
              '  の マスを タップして ほってみよう！' +
              '</div>') +
          '  </div>' +
          '</div>' +
          '<div id="coords-fb" class="mg-feedback ' + (feedbackKind ? 'is-' + feedbackKind : '') + '">' +
          (feedbackText || 'よこ ' + cur.x + '、たて ' + cur.y + ' の マスを さがして タップしよう！') +
          '</div>';

        board.querySelectorAll('.coord-cell').forEach(function (cell) {
          cell.addEventListener('click', function () {
            if (allDone) return;
            const x = Number(cell.dataset.x);
            const y = Number(cell.dataset.y);
            const key = x + ',' + y;
            if (foundMap[key]) return;

            if (x === cur.x && y === cur.y) {
              foundMap[key] = cur;
              MathApp.Sound.correct();
              if (missionIdx + 1 < TREASURES.length) {
                const discovered = cur;
                missionIdx += 1;
                const nextT = TREASURES[missionIdx];
                helpers.setGuide(
                  'やったー！ ' + discovered.name + 'を みつけたぞい！ つぎは よこ ' + nextT.x + '、たて ' + nextT.y + ' を ほってみよう！',
                  'smile',
                  true
                );
                render('✨ ' + discovered.icon + ' ' + discovered.name + 'を はっけん！ つぎは（' + nextT.x + ', ' + nextT.y + '）だ！', 'good');
              } else {
                allDone = true;
                MathApp.Sound.idea();
                helpers.setGuide(
                  'すごいぞい！！ ざひょうを つかって 3つの たからを ぜんぶ みつけたね！',
                  'cheer',
                  true
                );
                render('🎉 3つの たからを ぜんぶ ほりあてたよ！！ ざひょうの めいじんだね！', 'good');
              }
            } else {
              dugSet.add(key);
              const dirHints = [];
              if (x < cur.x) dirHints.push('もっと みぎ');
              else if (x > cur.x) dirHints.push('もっと ひだり');
              if (y < cur.y) dirHints.push('もっと うえ');
              else if (y > cur.y) dirHints.push('もっと した');

              // ハズレマスの一部から博士のもらした「ちびうんち」が出てくる爆笑ギミック
              if ((x + y) % 2 === 1) {
                poopDugSet.add(key);
                if (helpers.triggerGag) helpers.triggerGag('poop', 'ぷりっ！はかせの ちびうんち！');
                const poopMsg =
                  'うわっ！（' + x + ', ' + y + '）から はかせの ちびうんち💩が でてきた！ たからは「' + dirHints.join('、') + '」だよ！';
                helpers.setGuide('あちゃー！ わしが さっき もらした ちびうんちじゃ！ たからは ' + dirHints.join('、') + ' に あるぞい！', 'smile', true);
                render(poopMsg, 'try');
              } else {
                MathApp.Sound.tryAgain();
                const msg =
                  'そこは（' + x + ', ' + y + '）だよ！ たからは「' + dirHints.join('、') + '」に あるよ！';
                helpers.setGuide(msg, 'explain', true);
                render(msg, 'try');
              }
            }
          });
        });

        const btnFinish = board.querySelector('#btn-coords-finish');
        if (btnFinish) {
          btnFinish.addEventListener('click', function () {
            helpers.onClear();
          });
        }
      }

      helpers.setHintHandler(function () {
        if (allDone) {
          helpers.setGuide('ぜんぶ みつけたね！ 「まとめへ」ボタンを おそう！', 'smile', true);
          return;
        }
        const cur = TREASURES[missionIdx];
        helpers.setGuide(
          'ヒントじゃ！ したの すうじから「' + cur.x + '」を さがして、そこから まっすぐ うえに「' + cur.y + '」の ところまで いってみよう！',
          'idea',
          true
        );
      });

      render();
      helpers.setGuide(
        'ざひょうマップで たからさがしじゃ！ まずは よこ 2、たて 3 の マスを タップして ほってみよう！',
        'explain',
        true
      );
    },
  };
})(window);
