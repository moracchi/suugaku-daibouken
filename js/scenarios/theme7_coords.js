/**
 * テーマ7：座標（ざひょう） 会話シナリオ
 * 舞台：たからじま マップ
 */
(function (global) {
  'use strict';

  const MathApp = (global.MathApp = global.MathApp || {});
  MathApp.SCENARIOS = MathApp.SCENARIOS || {};

  MathApp.SCENARIOS.coords = {
    themeId: 'coords',
    steps: [
      {
        speaker: 'narration',
        kenchan: 'normal',
        hakase: 'normal',
        text: 'ブロックの 木や 川が ひろがる「ひみつの たからじま」に ついたよ！<br />どこかに たからばこが かくされているらしい！',
      },
      {
        speaker: 'kenchan',
        kenchan: 'think',
        hakase: 'normal',
        text: 'はかせ！ ゆびを ささずに、すうじだけで「ばしょ」を つたえることって できるの？',
      },
      {
        speaker: 'hakase',
        kenchan: 'normal',
        hakase: 'explain',
        text: 'いい しつもんじゃ！<br />ひろい そうげんで「あそこだよ！」と いっても、どこだか まよっちゃうよね。',
      },
      {
        speaker: 'hakase',
        kenchan: 'think',
        hakase: 'explain',
        text: 'マス目に ばんごうを つけたら どうかな？<br />ばしょを 1つに きめるには、いくつの すうじが ひつようだと おもう？',
        choices: [
          {
            label: '「よこ」と「たて」の 2つの すうじ！',
            isGood: true,
            reply: [
              {
                speaker: 'hakase',
                kenchan: 'happy',
                hakase: 'idea',
                sfx: 'idea',
                text: '大せいかいじゃ！ 「みぎへ いくつ（よこ）」と「うえへ いくつ（たて）」の 2つが わかれば、ピタリと 1つの ばしょが きまるんじゃ！',
              },
            ],
          },
          {
            label: 'すうじは 1つだけで わかるかな？',
            isGood: false,
            reply: [
              {
                speaker: 'hakase',
                kenchan: 'think',
                hakase: 'explain',
                text: 'いい かんがえじゃ！ でも「よこ 3」だけだと、たての どこかが わからないんじゃ。<br />そこに「たて 4」も たして 2つに すると…ピタリと 1かしょに きまるよ！',
              },
              {
                speaker: 'kenchan',
                kenchan: 'idea',
                hakase: 'smile',
                text: 'あっ！ 「よこ 3、たて 4」みたいに 2つ そろえば ぜったい まちがえないね！',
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
        text: 'この ルールを「<ruby>座標<rt>ざひょう</rt></ruby>（ざひょう）」って いうんじゃ！<br />マイクラの せかいや、ちずアプリも ぜんぶ ざひょうで ばしょを あらわしているよ！',
      },
      {
        speaker: 'hakase',
        kenchan: 'surprise',
        hakase: 'normal',
        gag: 'poop',
        gagWord: 'ぷりっ！マップにぽとん',
        text: 'さあ たからじまの ちずを ひろげて…… うんしょ、ぷりっ！ あちゃー、たからじまに ちびうんちを おとしちゃった！',
      },
      {
        speaker: 'kenchan',
        kenchan: 'happy',
        hakase: 'smile',
        text: 'うわーっ！ はかせの ちびうんちが じめんに うまっちゃったよ！ ほりたくないけど ちょっと おもしろい！ あはは！',
      },
      {
        speaker: 'hakase',
        kenchan: 'happy',
        hakase: 'cheer',
        text: 'ほんものの たからは ピカピカの ばしょに あるから あんしんせい！ よし、ざひょうを つかって たからばこを さがしだそう！',
      },
    ],
  };
})(window);
