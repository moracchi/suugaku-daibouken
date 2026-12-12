/**
 * 7テーマのメタ情報・背景・キャラクター画像パス・ひらめきシール定義
 */
(function (global) {
  'use strict';

  const MathApp = (global.MathApp = global.MathApp || {});

  /** キャラクター立ち絵パス（表情差分5種類×2キャラ） */
  MathApp.CHARACTERS = {
    kenchan: {
      name: 'けんちゃん',
      color: '#4a90d9',
      expressions: {
        normal: 'assets/images/characters/kenchan_normal.png',
        surprise: 'assets/images/characters/kenchan_surprise.png',
        happy: 'assets/images/characters/kenchan_happy.png',
        think: 'assets/images/characters/kenchan_think.png',
        idea: 'assets/images/characters/kenchan_idea.png',
      },
    },
    hakase: {
      name: 'うんち博士',
      rubyName: 'うんち<ruby>博士<rt>はかせ</rt></ruby>',
      color: '#d48232',
      expressions: {
        normal: 'assets/images/characters/hakase_normal.png',
        explain: 'assets/images/characters/hakase_explain.png',
        smile: 'assets/images/characters/hakase_smile.png',
        idea: 'assets/images/characters/hakase_idea.png',
        cheer: 'assets/images/characters/hakase_cheer.png',
      },
    },
  };

  /** 7つの数学冒険テーマ一覧（★5トピック） */
  MathApp.THEMES = [
    {
      id: 'prime',
      order: 1,
      title: 'そすう',
      rubyTitle: '<ruby>素数<rt>そすう</rt></ruby>の もり',
      subtitle: 'ともだちを つくれない とくべつな かず',
      placeName: 'かずの もり',
      bg: 'assets/images/backgrounds/bg_forest.jpg',
      accentColor: '#5aa665',
      stickerName: 'そすうの ひらめきシール',
      stickerEmoji: '🌳',
      stickerSvg:
        '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="54" fill="#e9f7df" stroke="#5aa665" stroke-width="5" stroke-dasharray="8 4"/><circle cx="60" cy="60" r="46" fill="#fffdf5" stroke="#7bc27e" stroke-width="3"/><text x="60" y="54" text-anchor="middle" font-size="30" font-weight="900" fill="#3a7d44" font-family="sans-serif">2 3 5 7</text><text x="60" y="84" text-anchor="middle" font-size="16" font-weight="800" fill="#d97a2b" font-family="sans-serif">そすうマスター</text></svg>',
      summaryTitle: 'きょうの はっけん：そすう',
      summaryPoints: [
        '1と じぶんでしか ぴったり われない かずを 「<ruby>素数<rt>そすう</rt></ruby>（そすう）」と いうよ！',
        '2・3・5・7・11・13… は わかれられない とくべつな ヒーローの かず！',
        'おおきな かずも、じつは そすうの かけざんで できているんだよ。',
      ],
      summarySpeech:
        'きょうのはっけん、そすう！ 1とじぶんでしかぴったりわれない、とくべつなかずが そすうだよ！',
    },
    {
      id: 'infinity',
      order: 2,
      title: 'むげん',
      rubyTitle: '<ruby>無限<rt>むげん</rt></ruby>の うちゅう',
      subtitle: 'いちばん おおきい かずって あるの？',
      placeName: 'きらきら うちゅう',
      bg: 'assets/images/backgrounds/bg_space.jpg',
      accentColor: '#5c6bc0',
      stickerName: 'むげんの ひらめきシール',
      stickerEmoji: '🚀',
      stickerSvg:
        '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="54" fill="#e8ecff" stroke="#5c6bc0" stroke-width="5" stroke-dasharray="8 4"/><circle cx="60" cy="60" r="46" fill="#2c3568" stroke="#9fa8da" stroke-width="3"/><text x="60" y="64" text-anchor="middle" font-size="48" font-weight="900" fill="#ffe066" font-family="sans-serif">∞</text><text x="60" y="92" text-anchor="middle" font-size="14" font-weight="800" fill="#ffffff" font-family="sans-serif">ずっと つづくよ</text></svg>',
      summaryTitle: 'きょうの はっけん：むげん',
      summaryPoints: [
        'どんなに おおきい かずでも、「＋1」すれば もっと おおきく なる！',
        'だから「いちばん おおきい かず」は なくて、かずは どこまでも つづくよ！',
        'おわりが ないことを「<ruby>無限<rt>むげん</rt></ruby>（∞）」って よぶんだよ！',
      ],
      summarySpeech:
        'きょうのはっけん、むげん！ どんなかずにも 1をたせるから、かずは うちゅうのさきまで ずっとつづくんだよ！',
    },
    {
      id: 'base',
      order: 3,
      title: 'しんすう',
      rubyTitle: '<ruby>進数<rt>しんすう</rt></ruby>の きょうしつ',
      subtitle: '12しんほう・2しんほうの ふしぎな せかい',
      placeName: 'ふしぎな きょうしつ',
      bg: 'assets/images/backgrounds/bg_classroom.jpg',
      accentColor: '#e08b36',
      stickerName: 'しんすうの ひらめきシール',
      stickerEmoji: '🕰️',
      stickerSvg:
        '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="54" fill="#fff3e0" stroke="#e08b36" stroke-width="5" stroke-dasharray="8 4"/><circle cx="60" cy="60" r="46" fill="#fffdf5" stroke="#f5b971" stroke-width="3"/><text x="60" y="52" text-anchor="middle" font-size="24" font-weight="900" fill="#d46b08" font-family="sans-serif">0101 / 12</text><text x="60" y="82" text-anchor="middle" font-size="15" font-weight="800" fill="#5c4033" font-family="sans-serif">かぞえかた名人</text></svg>',
      summaryTitle: 'きょうの はっけん：しんすう',
      summaryPoints: [
        'いつもの かずは 10こで くりあがる「10しんほう」（ゆびが 10ぼんだから！）。',
        'とけいや たまごパックは 12こで ひとまとまりの「12しんほう」の なかまだよ！',
        'コンピュータは 0と1だけの「2しんほう」で どんな かずも つくれちゃう！',
      ],
      summarySpeech:
        'きょうのはっけん、しんすう！ かぞえかたのルールをかえると、とけいの12しんほうや、コンピュータの2しんほうのせかいが みえてくるよ！',
    },
    {
      id: 'fibonacci',
      order: 4,
      title: 'フィボナッチ',
      rubyTitle: 'フィボナッチの <ruby>花畑<rt>はなばたけ</rt></ruby>',
      subtitle: 'まえの 2つを たすと つぎに なる かず！',
      placeName: 'ひまわりの はなばたけ',
      bg: 'assets/images/backgrounds/bg_flowers.jpg',
      accentColor: '#e5a922',
      stickerName: 'フィボナッチの ひらめきシール',
      stickerEmoji: '🌻',
      stickerSvg:
        '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="54" fill="#fff9db" stroke="#e5a922" stroke-width="5" stroke-dasharray="8 4"/><circle cx="60" cy="60" r="46" fill="#fffdf5" stroke="#f5cc53" stroke-width="3"/><text x="60" y="52" text-anchor="middle" font-size="22" font-weight="900" fill="#b86b00" font-family="sans-serif">1,1,2,3,5,8</text><text x="60" y="84" text-anchor="middle" font-size="16" font-weight="800" fill="#4f8a42" font-family="sans-serif">おはなのヒミツ</text></svg>',
      summaryTitle: 'きょうの はっけん：フィボナッチすうれつ',
      summaryPoints: [
        '「1, 1, 2, 3, 5, 8, 13…」のように、まえの 2つを たして つぎを つくるよ！',
        'おはなの はなびらの かずや、ひまわり・まつぼっくりの うずまきにも かくれている！',
        'しぜんの なかには すうがくの ルールが いっぱい あるんだね！',
      ],
      summarySpeech:
        'きょうのはっけん、フィボナッチすうれつ！ まえの2つをたしてつぎをつくる ふしぎなかずは、おはなや まつぼっくりにも かくれているんだよ！',
    },
    {
      id: 'exponent',
      order: 5,
      title: 'しすう・ばいぞう',
      rubyTitle: '2ばい どっかん！<ruby>実験室<rt>じっけんしつ</rt></ruby>',
      subtitle: 'まいにち 2ばいに ふえたら どうなる？',
      placeName: 'ばいぞう じっけんしつ',
      bg: 'assets/images/backgrounds/bg_exp_lab.jpg',
      accentColor: '#d96b43',
      stickerName: '2ばいパワーの ひらめきシール',
      stickerEmoji: '💰',
      stickerSvg:
        '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="54" fill="#ffece5" stroke="#d96b43" stroke-width="5" stroke-dasharray="8 4"/><circle cx="60" cy="60" r="46" fill="#fffdf5" stroke="#f29d7e" stroke-width="3"/><text x="60" y="54" text-anchor="middle" font-size="30" font-weight="900" fill="#c94a24" font-family="sans-serif">×2 ×2!</text><text x="60" y="84" text-anchor="middle" font-size="15" font-weight="800" fill="#9c6b12" font-family="sans-serif">ばいぞうパワー</text></svg>',
      summaryTitle: 'きょうの はっけん：しすう・ばいぞう',
      summaryPoints: [
        'さいしょは 1まいでも、2ばいを つづけると 1→2→4→8→16… と きゅうに ふえる！',
        'たった 10にちで 512まい、20にちで 50まんまい いじょうに なっちゃう！',
        'おなじ かずを なんかいも かける すごいパワーを「<ruby>指数<rt>しすう</rt></ruby>」って いうよ！',
      ],
      summarySpeech:
        'きょうのはっけん、しすうと ばいぞう！ まいにち2ばいずつふえると、びっくりするスピードで どーんと おおきくなるんだよ！',
    },
    {
      id: 'magic',
      order: 6,
      title: 'すうがくマジック',
      rubyTitle: 'はかせの <ruby>数学<rt>すうがく</rt></ruby>マジック',
      subtitle: 'きみの かんがえた かずを あてちゃうよ！',
      placeName: 'すうがく けんきゅうじょ',
      bg: 'assets/images/backgrounds/bg_lab.jpg',
      accentColor: '#9b59b6',
      stickerName: 'マジックの ひらめきシール',
      stickerEmoji: '🎩',
      stickerSvg:
        '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="54" fill="#f4e6fb" stroke="#9b59b6" stroke-width="5" stroke-dasharray="8 4"/><circle cx="60" cy="60" r="46" fill="#fffdf5" stroke="#c39bd3" stroke-width="3"/><text x="60" y="54" text-anchor="middle" font-size="34" font-weight="900" fill="#7d3c98" font-family="sans-serif">★ 3 ★</text><text x="60" y="84" text-anchor="middle" font-size="15" font-weight="800" fill="#6c3483" font-family="sans-serif">すうがくマジシャン</text></svg>',
      summaryTitle: 'きょうの はっけん：すうがくマジック',
      summaryPoints: [
        'まほうみたいに みえても、じつは「かずの ルール」が タネに なっているよ！',
        'さいしょの かずを ひくことで、どんな かずを えらんでも こたえが わかるんだ！',
        'おうちの人や ともだちにも すうがくマジックを みせてあげよう！',
      ],
      summarySpeech:
        'きょうのはっけん、すうがくマジック！ けいさんのルールをつかうと、まほうみたいに かずをあてられちゃうんだよ！',
    },
    {
      id: 'coords',
      order: 7,
      title: 'ざひょう',
      rubyTitle: 'ひみつの <ruby>座標<rt>ざひょう</rt></ruby>マップ',
      subtitle: 'すうじだけで たからの ばしょが わかる！',
      placeName: 'たからじま マップ',
      bg: 'assets/images/backgrounds/bg_map.jpg',
      accentColor: '#3a9ad9',
      stickerName: 'ざひょうの ひらめきシール',
      stickerEmoji: '💎',
      stickerSvg:
        '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="54" fill="#e1f3fc" stroke="#3a9ad9" stroke-width="5" stroke-dasharray="8 4"/><circle cx="60" cy="60" r="46" fill="#fffdf5" stroke="#7bc3ed" stroke-width="3"/><text x="60" y="54" text-anchor="middle" font-size="28" font-weight="900" fill="#1f6fa8" font-family="sans-serif">(3, 4)</text><text x="60" y="84" text-anchor="middle" font-size="15" font-weight="800" fill="#2e7d32" font-family="sans-serif">たからさがし名人</text></svg>',
      summaryTitle: 'きょうの はっけん：ざひょう',
      summaryPoints: [
        '「よこ（みぎへ いくつ）」と「たて（うえへ いくつ）」の 2つの すうじで ばしょが きまる！',
        '（3, 4）のように かく ルールを「<ruby>座標<rt>ざひょう</rt></ruby>（ざひょう）」って いうよ！',
        'ちずや マイクラ、ゲームの せかいも ぜんぶ ざひょうで うごいているんだね！',
      ],
      summarySpeech:
        'きょうのはっけん、ざひょう！ よこと たての 2つのすうじをつかうと、どこでも ピタリと ばしょを つたえられるんだよ！',
    },
  ];

  /** IDからテーマ情報を取得 */
  MathApp.getThemeById = function (id) {
    return MathApp.THEMES.find(function (t) {
      return t.id === id;
    }) || null;
  };

  /** 次のテーマを取得 */
  MathApp.getNextTheme = function (currentId) {
    const idx = MathApp.THEMES.findIndex(function (t) {
      return t.id === currentId;
    });
    if (idx === -1 || idx + 1 >= MathApp.THEMES.length) return null;
    return MathApp.THEMES[idx + 1];
  };
})(window);
