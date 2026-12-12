/**
 * テーマ5：指数・倍増（しすう・ばいぞう） 会話シナリオ
 * 舞台：ばいぞう じっけんしつ
 */
(function (global) {
  'use strict';

  const MathApp = (global.MathApp = global.MathApp || {});
  MathApp.SCENARIOS = MathApp.SCENARIOS || {};

  MathApp.SCENARIOS.exponent = {
    themeId: 'exponent',
    steps: [
      {
        speaker: 'narration',
        kenchan: 'normal',
        hakase: 'normal',
        text: 'キラキラの コインと つみきが ならぶ じっけんしつに やってきたよ！',
      },
      {
        speaker: 'kenchan',
        kenchan: 'think',
        hakase: 'normal',
        text: 'はかせ！ 1こずつ じゃなくて、まいにち「2ばい」ずつ ふえたら どうなるの？',
      },
      {
        speaker: 'hakase',
        kenchan: 'normal',
        hakase: 'smile',
        text: 'ふっふっふ、おもしろい じっけんを しよう！<br />けんちゃん、おこづかいを もらうなら どっちが いいかな？',
        choices: [
          {
            label: 'まいにち 10まい ずつ もらう',
            isGood: false,
            reply: [
              {
                speaker: 'hakase',
                kenchan: 'normal',
                hakase: 'explain',
                text: 'おおっ、まいにち 10まいは さいしょから たくさんで いいよね！<br />10にちで ぜんぶで 100まい！ でも…「2ばい」の ほうも みてみると びっくりするぞい！',
              },
            ],
          },
          {
            label: '1まいから まいにち 2ばい ずつ ふえる！',
            isGood: true,
            reply: [
              {
                speaker: 'hakase',
                kenchan: 'idea',
                hakase: 'idea',
                sfx: 'idea',
                text: 'おおーっ！ 2ばいの パワーを しんじたな！<br />さいしょは たった1まい でも、あとから とんでもない ことに なるんじゃよ！',
              },
            ],
          },
        ],
      },
      {
        speaker: 'kenchan',
        kenchan: 'think',
        hakase: 'explain',
        text: '1にちめは 1まい、2にちめは 2まい、3にちめは 4まい…<br />はじめは まだまだ ちっちゃいね？',
      },
      {
        speaker: 'hakase',
        kenchan: 'normal',
        hakase: 'explain',
        text: 'ところがのう！ 4にちめ 8まい、5にちめ 16まい、6にちめ 32まい…<br />とちゅうから どーんと きゅうに ふえはじめるんじゃ！',
      },
      {
        speaker: 'kenchan',
        kenchan: 'surprise',
        hakase: 'smile',
        text: 'ええっ！？ じゃあ、もし はかせの おならが まいにち 2ばいずつ ふえたら どうなるの！？',
      },
      {
        speaker: 'hakase',
        kenchan: 'surprise',
        hakase: 'cheer',
        gag: 'fartBig',
        gagWord: '💨 512ぷう ブボボボッ！！',
        text: '1にちめ 1ぷう、2にちめ 2ぷう…10にちめには 512ぷう じゃぞ！ ためしに ブボボボボッ！！',
      },
      {
        speaker: 'kenchan',
        kenchan: 'happy',
        hakase: 'smile',
        text: 'ぎゃーっ！ 512かいも おならしたら じっけんしつが ばくはつしちゃうよー！ あははは！',
      },
      {
        speaker: 'hakase',
        kenchan: 'happy',
        hakase: 'cheer',
        text: 'よし、じっさいに じっけんして たしかめよう！ コインや ブロックや…なんと ちびうんちも 2ばい どっかん ふやせる じっけん スタートじゃ！',
      },
    ],
  };
})(window);
