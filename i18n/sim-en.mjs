/* ==========================================================================
   YUMEIRO TOY LAB — LIFE SIMULATION ENGLISH LOCALIZATION (Ver.4.1)
   - Personalities, emotions, workshop actions, social bond tiers,
     workshop objects, memory log descriptions, ecology descriptors,
     and wild Toymel interaction text.
   ========================================================================== */

export const SIM_EN = Object.freeze({
  personalityKeys: {
    curiosity: 'Curiosity',
    sociability: 'Sociability',
    activity: 'Liveliness',
    caution: 'Caution',
    affection: 'Affection',
    focus: 'Focus',
    sensitivity: 'Sensitivity',
    independence: 'Independence'
  },

  personalityTags: {
    '好奇心旺盛': {
      label: 'Inquisitive',
      blurb: 'Brightens up and trots closer the moment something unfamiliar appears.',
      action: 'Investigating intriguing corners'
    },
    '社交的': {
      label: 'Sociable',
      blurb: 'Loves nothing more than spending lively moments beside fellow companions.',
      action: 'Greeting and chatting with friends'
    },
    '遊び好き': {
      label: 'Playful',
      blurb: 'Bounces around energetically, inviting everyone into a game.',
      action: 'Hopping about and playing with toys'
    },
    'おっとり': {
      label: 'Easygoing',
      blurb: 'Moves at an unhurried, peaceful pace through every afternoon.',
      action: 'Lounging on a soft cushion'
    },
    '甘えん坊': {
      label: 'Affectionate',
      blurb: 'Visibly relaxes and smiles whenever Titi is close by.',
      action: 'Nestling close beside Titi'
    },
    '慎重': {
      label: 'Careful',
      blurb: 'Prefers watching quietly from a safe distance before stepping closer.',
      action: 'Observing its surroundings calmly'
    },
    'マイペース': {
      label: 'Independent',
      blurb: 'Treasures its own gentle rhythm and quiet personal nook.',
      action: 'Enjoying a favorite spot alone'
    },
    '夢見がち': {
      label: 'Dreamy',
      blurb: 'Easily enchanted by drifting light, music, and living magic.',
      action: 'Gazing at starlight and phenomena'
    },
    '集中派': {
      label: 'Studious',
      blurb: 'Once fascinated by something, studies it with unhurried care.',
      action: 'Examining instruments and antique toys'
    }
  },

  emotions: {
    calm: 'Calm',
    happy: 'Cheerful',
    excited: 'Excited',
    sleepy: 'Sleepy',
    cozy: 'Cozy',
    surprised: 'Surprised',
    shy: 'Shy',
    curious: 'Curious',
    focused: 'Focused'
  },

  emotionByJa: {
    '穏やか': 'Calm',
    '楽しい': 'Cheerful',
    'わくわく': 'Excited',
    '眠たい': 'Sleepy',
    '安心': 'Cozy',
    '驚き': 'Surprised',
    '照れ': 'Shy',
    '好奇心': 'Curious',
    '集中': 'Focused'
  },

  actions: {
    idle: 'Gazing peacefully around the room',
    look_around: 'Looking around with bright curiosity',
    wander: 'Strolling freely through the workshop',
    sit: 'Perched neatly for a quiet breather',
    rest: 'Resting unhurriedly',
    sleep: 'Dozing softly in sweet dreams',
    inspect_object: 'Examining an intriguing trinket',
    explore_spot: 'Admiring the shifting light and scenery',
    observe_dome: 'Peeking into the glass bell jar',
    play_toy: 'Playing happily with antique toys',
    hop: 'Hopping lightly in high spirits',
    approach_titi: 'Nestling happily near Titi',
    snuggle: 'Cuddling close in quiet comfort',
    social_greet: 'Greeting a fellow companion',
    social_play: 'Playing joyfully with a companion',
    co_rest: 'Resting side by side with a friend',
    observe_friend: 'Quietly watching a companion nearby',
    watch_phenomenon: 'Enchanted by shimmering living magic',
    skill_glow: 'Casting a gentle guiding light',
    skill_fly: 'Drifting lightly through the air',
    skill_sing: 'Humming a quiet lullaby',
    skill_magic: 'Weaving soft ripples of Yumel',
    skill_sniff: 'Following a faint, sweet fragrance',
    skill_swim: 'Daydreaming of sparkling waters',
    skill_strength: 'Tidying up heavy workshop pieces',
    skill_divine: 'Quietly reading drifting dreams'
  },

  actionByJa: {
    'のんびり周囲を眺めている': 'Gazing peacefully around the room',
    'きょろきょろ見渡している': 'Looking around with bright curiosity',
    '工房を気ままに散歩中': 'Strolling freely through the workshop',
    'ちょこんと座ってひと休み': 'Perched neatly for a quiet breather',
    'ゆっくり体を休めている': 'Resting unhurriedly',
    'すやすや夢を見ている': 'Dozing softly in sweet dreams',
    '気になる小物を調べている': 'Examining an intriguing trinket',
    '光や景色を観察している': 'Admiring the shifting light and scenery',
    'ガラスドームをのぞいている': 'Peeking into the glass bell jar',
    'おもちゃで楽しく遊んでいる': 'Playing happily with antique toys',
    'うれしそうに跳ねている': 'Hopping lightly in high spirits',
    'ティティのそばへ寄り添っている': 'Nestling happily near Titi',
    '安心した様子で寄り添っている': 'Cuddling close in quiet comfort',
    '仲間に挨拶している': 'Greeting a fellow companion',
    '仲間と一緒に遊んでいる': 'Playing joyfully with a companion',
    '仲間と並んで休んでいる': 'Resting side by side with a friend',
    '仲間の様子をそっと見ている': 'Quietly watching a companion nearby',
    '魔法のきらめきに見とれている': 'Enchanted by shimmering living magic',
    'やさしい光を灯している': 'Casting a gentle guiding light',
    'ふわっと宙を舞っている': 'Drifting lightly through the air',
    '小さな子守歌を奏でている': 'Humming a quiet lullaby',
    'ふしぎな魔力を巡らせている': 'Weaving soft ripples of Yumel',
    '甘い香りをたどって調査中': 'Following a faint, sweet fragrance',
    '水辺の夢を思い浮かべている': 'Daydreaming of sparkling waters',
    '小物をよいしょと整えている': 'Tidying up heavy workshop pieces',
    '静かに夢占いをしている': 'Quietly reading drifting dreams',
    '穏やかに過ごしている': 'Spending a peaceful moment',
    '気ままに過ごす': 'Wandering at its own pace',
    'まだ探し中': 'Still discovering a favorite',
    '周囲を見渡す': 'Looking around the workshop'
  },

  socialLabels: {
    'まだこれから': 'Just Met',
    '顔なじみ': 'Familiar Face',
    '仲良くなりかけ': 'Warming Up',
    'よく一緒にいる仲間': 'Frequent Companion',
    '気の合う仲間': 'Kindred Spirit',
    '遊び仲間': 'Playmate',
    '安心できる仲間': 'Comforting Friend',
    '信頼できる探索仲間': 'Trusted Trail Partner',
    '大切な親友': 'Dearest Friend'
  },

  objects: {
    belljar: 'Glass Bell Jar',
    workbench: 'Research Desk',
    cushion: 'Velvet Cushion',
    toyshelf: 'Toy Shelf',
    musicbox: 'Antique Music Box',
    window_light: 'Stained-Glass Sunbeam',
    magic_apparatus: 'Arcane Still',
    crystal_dish: 'Gemstone Dish',
    lantern: 'Warm Lantern',
    titi_spot: 'Beside Titi'
  },

  objectByJa: {
    'ガラスドーム': 'Glass Bell Jar',
    '研究机': 'Research Desk',
    'ベルベットクッション': 'Velvet Cushion',
    '玩具棚': 'Toy Shelf',
    'オルゴール小箱': 'Antique Music Box',
    'ステンドグラスの光だまり': 'Stained-Glass Sunbeam',
    '魔法蒸留装置': 'Arcane Still',
    '宝石皿': 'Gemstone Dish',
    'ランタンの灯り': 'Warm Lantern',
    'ティティのそば': 'Beside Titi',
    'まだ探し中': 'Still exploring'
  },

  wildActions: {
    roam: 'Wandering freely through the area',
    rest: 'Pausing comfortably for a quiet rest',
    observe: 'Watching Titi and friends with gentle curiosity',
    react_env: 'Basking happily in the region’s dreamlight',
    social: 'Nestling close to greet a nearby companion'
  },

  ecologyStatus: {
    dreamHigh: 'Flowing Abundantly',
    dreamMid: 'Gently Brimming',
    dreamLow: 'Softly Stirring',
    dreamRest: 'Faintly Slumbering',
    wildHigh: 'Lively Gatherings',
    wildMid: 'Wandering Freely',
    wildLow: 'Resting Quietly in Shade',
    resHigh: 'Richly Sparkling',
    resMid: 'Breathing Calmly',
    resLow: 'Quietly Gathering Strength'
  },

  careActionLabels: {
    'おやつ': 'Treat',
    '遊ぶ': 'Play',
    '力の訓練': 'Strength Practice',
    '魔力の訓練': 'Magic Practice',
    '研究補助': 'Research Helper',
    'お手入れ': 'Gentle Care'
  }
});
