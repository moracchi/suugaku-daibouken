/**
 * テーマ4：フィボナッチ数列 会話シナリオ
 * 舞台：ひまわりの はなばたけ
 */
(function (global) {
  'use strict';

  const MathApp = (global.MathApp = global.MathApp || {});
  MathApp.SCENARIOS = MathApp.SCENARIOS || {};

  MathApp.SCENARIOS.fibonacci = {
    themeId: 'fibonacci',
    steps: [
      {
        speaker: 'narration',
        kenchan: 'normal',
        hakase: 'normal',
        text: 'ぽかぽか おひさまの あたる はなばたけに きたよ。<br />ひまわりや コスモス、あしもとには まつぼっくりも おちている！',
      },
      {
        speaker: 'hakase',
        kenchan: 'normal',
        hakase: 'explain',
        text: 'けんちゃん、ここに とっても ふしぎな かずの ならびが あるんじゃ。<br />「1、1、2、3、5、8…」どんな ルールか わかるかな？',
      },
      {
        speaker: 'kenchan',
        kenchan: 'think',
        hakase: 'normal',
        text: 'うーん… 1と1を たすと 2！ 1と2を たすと 3！ 2と3を たすと 5！',
      },
      {
        speaker: 'kenchan',
        kenchan: 'idea',
        hakase: 'smile',
        sfx: 'idea',
        text: 'あっ！ まえの 2つを たすと、つぎの かずに なってるよ！',
      },
      {
        speaker: 'hakase',
        kenchan: 'happy',
        hakase: 'smile',
        text: 'おみごとじゃ！ これを「フィボナッチすうれつ」って よぶんじゃよ！<br />じゃあ クイズ！ 3、5、8 の つぎは いくつに なるかな？',
        choices: [
          {
            label: '5 ＋ 8 で「13」！',
            isGood: true,
            reply: [
              {
                speaker: 'hakase',
                kenchan: 'happy',
                hakase: 'cheer',
                text: '大せいかい！ まえの 2つの「5」と「8」を たして「13」じゃ！ ばっちりじゃな！',
              },
            ],
          },
          {
            label: '8 の つぎだから「10」かな？',
            isGood: false,
            reply: [
              {
                speaker: 'hakase',
                kenchan: 'think',
                hakase: 'explain',
                text: 'おしい！ ルールを おもいだしてみよう！<br />「8」と、その ひとつ まえの「5」を たすと… 5＋8＝13 に なるんじゃよ！',
              },
              {
                speaker: 'kenchan',
                kenchan: 'idea',
                hakase: 'smile',
                text: 'そうか！ まえの 2つを たすから 5＋8＝13 なんだね！',
              },
            ],
          },
        ],
      },
      {
        speaker: 'hakase',
        kenchan: 'normal',
        hakase: 'idea',
        sfx: 'idea',
        text: 'じつはね、おはなの はなびらの かずは 3まい、5まい、8まい、13まい が とっても おおいんじゃ！',
      },
      {
        speaker: 'kenchan',
        kenchan: 'surprise',
        hakase: 'smile',
        text: 'ええっ！？ ひまわりの たねの うずまきや、まつぼっくりにも かくれているの！？ おはなの いい においも するね！',
      },
      {
        speaker: 'hakase',
        kenchan: 'surprise',
        hakase: 'smile',
        gag: 'fart',
        gagWord: '💨 ぷ・ぷ・ぷぷぅ〜！',
        text: 'ふーっ、きもちいいのう… ぷっ、ぷっ、ぷぷっ、ぷぷぷっ……！',
      },
      {
        speaker: 'kenchan',
        kenchan: 'happy',
        hakase: 'normal',
        text: 'きゃーっ！ おはなの においが はかせの おならの においに なっちゃったー！！',
      },
      {
        speaker: 'hakase',
        kenchan: 'happy',
        hakase: 'cheer',
        text: 'ごめんごめん！ 1ぷう、1ぷう、2ぷう、3ぷう の「フィボナッチおなら」じゃ！ さあ、つぎの かずを あてて はなばたけを まんかいに しよう！',
      },
    ],
  };
})(window);
