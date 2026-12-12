/**
 * テーマ6：数学マジック 会話シナリオ
 * 舞台：すうがく けんきゅうじょ
 */
(function (global) {
  'use strict';

  const MathApp = (global.MathApp = global.MathApp || {});
  MathApp.SCENARIOS = MathApp.SCENARIOS || {};

  MathApp.SCENARIOS.magic = {
    themeId: 'magic',
    steps: [
      {
        speaker: 'narration',
        kenchan: 'normal',
        hakase: 'normal',
        text: 'すうがく けんきゅうじょが きょうは マジックショーの ステージに なったよ！',
      },
      {
        speaker: 'hakase',
        kenchan: 'normal',
        hakase: 'smile',
        sfx: 'magic',
        text: 'ジャジャーン！ きょうは うんち<ruby>博士<rt>はかせ</rt></ruby>の すうがくマジックショーじゃ！<br />きみの こころの なかで かんがえた かずを、ピタリと あてちゃうよ！',
      },
      {
        speaker: 'kenchan',
        kenchan: 'surprise',
        hakase: 'smile',
        text: 'えっ！？ ぼくが いわないのに、あたまの なかの かずが わかっちゃうの！？',
      },
      {
        speaker: 'hakase',
        kenchan: 'think',
        hakase: 'explain',
        text: 'ふっふっふ、ちょうのうりょくでは ないんじゃよ。<br />じつは「すうがくの ひみつの ルール」を つかうんじゃ！ どんな ヒミツだと おもう？',
        choices: [
          {
            label: 'かずの カードに ヒミツが ある！',
            isGood: true,
            reply: [
              {
                speaker: 'hakase',
                kenchan: 'idea',
                hakase: 'idea',
                sfx: 'idea',
                text: 'するどいぞい！ まほうの カードには、さっき まなんだ「2ばい」の かずの ヒミツが かくれているんじゃ！',
              },
            ],
          },
          {
            label: '博士が こっそり みてるとか…？',
            isGood: false,
            reply: [
              {
                speaker: 'hakase',
                kenchan: 'happy',
                hakase: 'smile',
                text: 'ははは！ のぞきみは しないぞい！<br />ちゃんと すうがくの けいさんだけで、だれでも できちゃう 本物の マジックなんじゃ！',
              },
            ],
          },
        ],
      },
      {
        speaker: 'kenchan',
        kenchan: 'happy',
        hakase: 'normal',
        text: 'すごい！ ぼくも タネを おぼえて、おうちの人や ともだちに みせてあげたいな！',
      },
      {
        speaker: 'hakase',
        kenchan: 'surprise',
        hakase: 'cheer',
        gag: 'poop',
        gagWord: 'ぷりっ！！（あわわ）',
        text: 'よ〜し、まほうを かけるぞい！ せーの、ちちんぷいぷい…… ぷりっ！！ あわわわ、うんちが もれちゃった！！',
      },
      {
        speaker: 'kenchan',
        kenchan: 'happy',
        hakase: 'smile',
        text: 'あはははは！！ はかせ、マジックの まえに ステージの うえで もらさないでよー！！',
      },
      {
        speaker: 'hakase',
        kenchan: 'happy',
        hakase: 'cheer',
        text: 'し、しつれい！ これも まほうの えんしゅつじゃ！（あせ） さあ、1〜15から すきな かずを 1つ きめて マジックショー スタートじゃ！',
      },
    ],
  };
})(window);
