/**
 * テーマ2：無限（むげん） 会話シナリオ
 * 舞台：きらきら うちゅう
 */
(function (global) {
  'use strict';

  const MathApp = (global.MathApp = global.MathApp || {});
  MathApp.SCENARIOS = MathApp.SCENARIOS || {};

  MathApp.SCENARIOS.infinity = {
    themeId: 'infinity',
    steps: [
      {
        speaker: 'narration',
        kenchan: 'normal',
        hakase: 'normal',
        text: 'きらきら ほしが かがやく うちゅうに やってきたよ！<br />けんちゃんが ほしを かぞえながら かんがえているみたい。',
      },
      {
        speaker: 'kenchan',
        kenchan: 'think',
        hakase: 'normal',
        text: 'はかせ、いちばん おおきい かずって あるの？',
      },
      {
        speaker: 'hakase',
        kenchan: 'normal',
        hakase: 'smile',
        text: 'いい しつもんじゃ！<br />けんちゃんは、いちばん おおきい かずは どれくらいだと おもう？',
        choices: [
          {
            label: '1おく とか 1ちょう かな？',
            isGood: false,
            reply: [
              {
                speaker: 'hakase',
                kenchan: 'normal',
                hakase: 'explain',
                text: 'おおっ、1おくや 1ちょうは すごく おおきいね！<br />でものう…もし「1ちょう」に 1を たしたら どうなるかな？',
              },
              {
                speaker: 'kenchan',
                kenchan: 'surprise',
                hakase: 'smile',
                text: 'あっ！「1ちょう 1」になって、もっと おおきく なっちゃった！',
              },
            ],
          },
          {
            label: 'もしかして、いちばん おおきい かずは ないの？',
            isGood: true,
            reply: [
              {
                speaker: 'hakase',
                kenchan: 'happy',
                hakase: 'idea',
                sfx: 'idea',
                text: 'おおーっ！ するどい ひらめきじゃ！<br />そのとおり！ どんな かずにも 1を たせば、もっと おおきく なるんじゃよ！',
              },
            ],
          },
        ],
      },
      {
        speaker: 'kenchan',
        kenchan: 'surprise',
        hakase: 'normal',
        text: 'えっ！？ じゃあ、1を たしつづけたら ずっと おわらないの？',
      },
      {
        speaker: 'hakase',
        kenchan: 'normal',
        hakase: 'explain',
        text: 'そう！ 1おくでも、1ちょうでも、うちゅうの ほしの かずより おおきくしても、まだまだ「＋1」できるんじゃ。',
      },
      {
        speaker: 'hakase',
        kenchan: 'idea',
        hakase: 'idea',
        sfx: 'idea',
        text: 'おわりが なくて どこまでも つづくこと…それが「<ruby>無限<rt>むげん</rt></ruby>（むげん）」の おもしろさ なんじゃよ！',
      },
      {
        speaker: 'kenchan',
        kenchan: 'happy',
        hakase: 'normal',
        text: 'わあー！ ぼく、すうじロケットで うちゅうの ずっと さきまで とんでみたい！',
      },
      {
        speaker: 'hakase',
        kenchan: 'surprise',
        hakase: 'cheer',
        gag: 'fartBig',
        gagWord: '💨 ブボボボボッ！！',
        text: 'まかせろい！ うちゅうロケットの ひみつの ねんりょうは…わしの むげんおならじゃー！ ブボボボボッ！！',
      },
      {
        speaker: 'kenchan',
        kenchan: 'happy',
        hakase: 'smile',
        text: 'ぎゃははは！！ おならジェットで うちゅうまで とぶの！？ さいこうすぎるよ はかせ！',
      },
      {
        speaker: 'hakase',
        kenchan: 'happy',
        hakase: 'cheer',
        text: 'よし！ もっと おおきい かずを つくる おならロケットマシンで、むげんの せかいへ しゅっぱつじゃ！',
      },
    ],
  };
})(window);
