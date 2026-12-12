/**
 * テーマ1：素数（そすう） 会話シナリオ
 * 舞台：かずの もり
 */
(function (global) {
  'use strict';

  const MathApp = (global.MathApp = global.MathApp || {});
  MathApp.SCENARIOS = MathApp.SCENARIOS || {};

  MathApp.SCENARIOS.prime = {
    themeId: 'prime',
    steps: [
      {
        speaker: 'narration',
        kenchan: 'normal',
        hakase: 'normal',
        text: 'きょうの ぼうけんは「かずの もり」！<br />木の こかげに すうじの カードが たくさん おちているよ。',
      },
      {
        speaker: 'kenchan',
        kenchan: 'think',
        hakase: 'normal',
        text: 'はかせ！ ともだちを つくれない とくべつな すうじって あるの？',
      },
      {
        speaker: 'hakase',
        kenchan: 'normal',
        hakase: 'explain',
        text: 'ほほう！ いいところに きづいたのう！<br />たとえば、6この ドーナツは おなじかずずつ わけられるかな？',
      },
      {
        speaker: 'kenchan',
        kenchan: 'idea',
        hakase: 'normal',
        sfx: 'idea',
        text: 'うん！ 2こずつ 3にんに わけられるし、3こずつ 2にんにも わけられるよ！',
      },
      {
        speaker: 'hakase',
        kenchan: 'normal',
        hakase: 'smile',
        text: 'そのとおり！ 6は「2×3」みたいに、べつの かずの かけざんチームを つくれるんじゃ。',
      },
      {
        speaker: 'hakase',
        kenchan: 'think',
        hakase: 'explain',
        text: 'じゃあ、けんちゃんに クイズじゃ！<br />「7こ」の ドーナツは、2にんや 3にんで ぴったり おなじかずずつ わけられるかな？',
        choices: [
          {
            label: 'ぴったり わけられないよ！',
            isGood: true,
            reply: [
              {
                speaker: 'hakase',
                kenchan: 'happy',
                hakase: 'smile',
                text: 'ピンポーン！ 大せいかいじゃ！<br />7は 2にんで わけると 1こ あまっちゃうし、3にんでも 1こ あまっちゃうんじゃよ！',
              },
              {
                speaker: 'kenchan',
                kenchan: 'surprise',
                hakase: 'smile',
                text: 'ほんとだ！ 1と 7でしか ぴったり われないんだね！',
              },
            ],
          },
          {
            label: 'なんだか わけられそう！',
            isGood: false,
            reply: [
              {
                speaker: 'hakase',
                kenchan: 'think',
                hakase: 'explain',
                text: 'おっ、いい チャレンジじゃ！ いっしょに たしかめてみよう！<br />7こを 2にんで わけると、3こと 3こで…あれ、1こ あまっちゃった！',
              },
              {
                speaker: 'kenchan',
                kenchan: 'surprise',
                hakase: 'smile',
                text: 'あーっ！ 3にんで わけても 2こずつで 1こ あまる！ ぴったり わけられないんだね！',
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
        text: 'そう！ 1と じぶんでしか われない とくべつな かずを「<ruby>素数<rt>そすう</rt></ruby>（そすう）」って よぶんじゃよ！',
      },
      {
        speaker: 'hakase',
        kenchan: 'surprise',
        hakase: 'cheer',
        gag: 'fart',
        gagWord: '💨 ぷっぷぅ〜っ！',
        text: 'んぐぐっ！ 7を わけようと ちからを いれすぎたら…… ぷっぷぅ〜っ！！',
      },
      {
        speaker: 'kenchan',
        kenchan: 'happy',
        hakase: 'smile',
        text: 'うわーっ！ はかせ、いま おなら したでしょー！！ くさっ！ あははは！',
      },
      {
        speaker: 'hakase',
        kenchan: 'happy',
        hakase: 'smile',
        text: 'おっと しつれい！ でものう、わしの おならも わけられないから「そすうおなら」じゃよ、ガハハ！',
      },
      {
        speaker: 'hakase',
        kenchan: 'happy',
        hakase: 'cheer',
        text: 'さあ！「かずの もり」で ばいすうを ふるいおとして、<ruby>素数<rt>そすう</rt></ruby>ヒーローを みつけだそう！',
      },
    ],
  };
})(window);
