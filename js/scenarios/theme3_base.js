/**
 * テーマ3：進数（12進法・2進法の導入） 会話シナリオ
 * 舞台：ふしぎな きょうしつ
 */
(function (global) {
  'use strict';

  const MathApp = (global.MathApp = global.MathApp || {});
  MathApp.SCENARIOS = MathApp.SCENARIOS || {};

  MathApp.SCENARIOS.base = {
    themeId: 'base',
    steps: [
      {
        speaker: 'narration',
        kenchan: 'normal',
        hakase: 'normal',
        text: 'あかるい きょうしつの かべに、まるい とけいが かかっているよ。<br />けんちゃんが じーっと とけいを みつめている。',
      },
      {
        speaker: 'kenchan',
        kenchan: 'think',
        hakase: 'normal',
        text: 'はかせ！ 12しんほうの「10」って、いつもの「10」と ちがうの？',
      },
      {
        speaker: 'hakase',
        kenchan: 'normal',
        hakase: 'explain',
        text: 'おおっ、すごいところに 目を つけたのう！<br />まず、ふだん みんなが 10まで かぞえると くりあがるのは なんでだと おもう？',
        choices: [
          {
            label: '手の ゆびが 10ぽん あるから！',
            isGood: true,
            reply: [
              {
                speaker: 'hakase',
                kenchan: 'happy',
                hakase: 'smile',
                text: '大せいかいじゃ！ みんなの 手の ゆびが 10ぽんだから、10こで くりあがる「10しんほう」を つかっているんじゃよ！',
              },
            ],
          },
          {
            label: '10が かっこいいから！',
            isGood: false,
            reply: [
              {
                speaker: 'hakase',
                kenchan: 'normal',
                hakase: 'smile',
                text: 'ははは、たしかに かっこいいのう！<br />じつは、みんなの 手の ゆびを かぞえてみると…そう、10ぽん あるから 10こで くりあがるんじゃよ！',
              },
            ],
          },
        ],
      },
      {
        speaker: 'hakase',
        kenchan: 'normal',
        hakase: 'explain',
        text: 'でもね、せかいには 12こで ひとまとまりの ものも たくさん あるんじゃ。<br />とけいの 12じかんや、スーパーの たまご 1パックも 12こだよ！',
      },
      {
        speaker: 'kenchan',
        kenchan: 'surprise',
        hakase: 'normal',
        text: 'えっ！ たまご 1パックが 12こだとしたら、12こ あつまって やっと「1パックと 0こ（10）」になるんだ！',
      },
      {
        speaker: 'hakase',
        kenchan: 'idea',
        hakase: 'idea',
        sfx: 'idea',
        text: 'そのとおりじゃ！ 12しんほうの「10」は、いつもの「12」の ことなんじゃよ！<br />ゆびが 12ほん ある うちゅうじんの せかいみたいじゃろ？',
      },
      {
        speaker: 'hakase',
        kenchan: 'surprise',
        hakase: 'normal',
        gag: 'poop',
        gagWord: 'ぷりっ！ぽとん♪',
        text: 'おっと、たまごの はなしを してたら おなかが ぎゅるる…… ぷりっ！ あわわ、ちびうんちが 1こ もれちゃった！',
      },
      {
        speaker: 'kenchan',
        kenchan: 'happy',
        hakase: 'smile',
        text: 'うわーっ！ たまごパックに うんちを いれちゃ ダメだよはかせー！ あははは！',
      },
      {
        speaker: 'hakase',
        kenchan: 'normal',
        hakase: 'explain',
        text: 'ははは、ちびうんちは しまっておくぞい！ しかも、コンピュータは スイッチの オン（1）と オフ（0）だけの「2しんほう」で かぞえているんじゃ！',
      },
      {
        speaker: 'kenchan',
        kenchan: 'happy',
        hakase: 'cheer',
        text: 'わくわくしてきた！ 12しんほうの たまごパックと、2しんほうの でんきゅうで あそんでみよう！',
      },
    ],
  };
})(window);
