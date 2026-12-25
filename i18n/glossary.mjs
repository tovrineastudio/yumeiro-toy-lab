/* ==========================================================================
   YUMEIRO TOY LAB — OFFICIAL ENGLISH LOCALIZATION GLOSSARY (Ver.4.1)
   - Single source of truth for canonical worldbuilding terms, characters,
     32 Toymel species, 6 regions, 44 map locations, 11 prototype toys,
     31 materials, 6 attributes, 8 abilities, 5 stats, 13 regional records,
     12 missions, 3 contests, 18 advanced research tasks, 12 magical phenomena,
     15 achievements & commemorative titles, and core UI terminology.
   - Tone: Cozy Fantasy × Antique Toys × Living Magic (US English).
   - Pluralization rule: "Toymel" is invariant in plural ("one Toymel", "three Toymel"),
     matching creature-collecting fantasy conventions and preserving dignity as living beings.
   ========================================================================== */

export const OFFICIAL_GLOSSARY = Object.freeze({
  meta: {
    version: '4.1',
    locale: 'en-US',
    titleJa: 'ゆめいろトイラボ',
    titleEn: 'YUMEIRO TOY LAB',
    taglineEn: 'A cozy fantasy RPG about restoring forgotten toys, befriending magical creatures, and exploring a world woven from dreams.',
    studio: 'Tovrinea Studio',
    url: 'https://tovrineastudio.github.io/yumeiro-toy-lab/',
    toymelPluralPolicy: 'Invariant plural: "Toymel" (singular & plural). Never "monsters" or "pets".'
  },

  worldTerms: {
    title: { ja: 'ゆめいろトイラボ', en: 'YUMEIRO TOY LAB' },
    world: { ja: 'ユメリア', en: 'Yumelia' },
    energy: { ja: 'ユメル', en: 'Yumel' },
    creature: { ja: 'トイメル', en: 'Toymel' },
    protagonist: { ja: 'ティティ・メルレット', en: 'Titi Merlette' },
    protagonistShort: { ja: 'ティティ', en: 'Titi' },
    grandmother: { ja: 'セレスティア・メルレット', en: 'Celestia Merlette' },
    grandmotherShort: { ja: 'セレスティア', en: 'Celestia' },
    workshop: { ja: '星屑工房', en: 'Stardust Workshop' },
    dreamCore: { ja: '夢の核', en: 'Dream Core' },
    heartKey: { ja: 'ハートの魔法鍵', en: 'Enchanted Heart Key' },
    greatSeal: { ja: '大封夢', en: 'The Great Dreamseal' },
    dreamEcho: { ja: '夢の残響', en: 'Dream Echo' },
    livingHarmony: { ja: '生命共生研究', en: 'Studies in Living Harmony' },
    dreamCycle: { ja: '夢の循環', en: 'Dream Cycle' },
    grandMainspring: { ja: '夢の大ぜんまい', en: 'The Grand Dream Mainspring' },
    memoryAlbum: { ja: '思い出アルバム', en: 'Memory Album' },
    phenomenaCompendium: { ja: '魔法現象図鑑', en: 'Magical Phenomena Compendium' },
    monograph: { ja: '小さな生命共生研究書', en: 'A Little Book of Living Harmony' },
    dreamFusion: { ja: '夢融合', en: 'Dream Fusion' },
    newDreamEra: { ja: '新夢時代', en: 'New Era of Dreams' },
    themeSentence: {
      ja: '大切にすることと、自由に生きられることは両立できる。',
      en: 'Cherishing a life and giving it the freedom to grow can go hand in hand.'
    },
    endingKeyLine: {
      ja: '前任者が夢を閉じ込めたのは、忘れられた玩具を守るため。これからは夢がどこへでも帰れるよ。',
      en: 'She sealed the dreams away to protect the forgotten toys. But now, those dreams are free to find their way home, wherever that may be.'
    }
  },

  attributes: {
    '星': 'Star',
    '雲': 'Cloud',
    '夢': 'Dream',
    '水': 'Water',
    '花': 'Flower',
    '結晶': 'Crystal'
  },

  skills: {
    '発光': 'Glow',
    '飛行': 'Flight',
    '水泳': 'Swim',
    '嗅覚': 'Scent',
    '魔法操作': 'Arcane Craft',
    '歌唱': 'Song',
    '怪力': 'Might',
    '夢占い': 'Dream-Reading'
  },

  stats: {
    '体力': 'Stamina',
    '力': 'Strength',
    '知性': 'Intellect',
    '魔力': 'Magic',
    '魅力': 'Charm'
  },

  growthTypes: {
    '魔力型': 'Magic-Focused',
    '知性型': 'Intellect-Focused',
    '体力型': 'Stamina-Focused',
    '魅力型': 'Charm-Focused',
    '力型': 'Strength-Focused',
    '均衡型': 'Balanced'
  },

  phases: {
    0: 'Day',
    1: 'Dusk',
    2: 'Night',
    '昼': 'Day',
    '夕方': 'Dusk',
    '夜': 'Night',
    '朝': 'Morning'
  },

  nodeTypes: {
    '入口': 'Entrance',
    '採取': 'Gather',
    '玩具': 'Toy',
    '観察': 'Observe',
    '障害': 'Path',
    '修復': 'Restore',
    '休息': 'Rest'
  },

  materialTypes: {
    '修復': 'Repair',
    '覚醒': 'Awakening',
    '育成': 'Care',
    '研究': 'Research',
    '触媒': 'Catalyst',
    '探索補助': 'Exploration Aid'
  },

  toyFamilies: {
    'ぬいぐるみ': 'Plush Toy',
    'ゼンマイ玩具': 'Clockwork Toy',
    'オルゴール': 'Music Box',
    'ぜんまい人形': 'Wind-Up Figurine',
    '魔法のステッキ': 'Enchanted Wand',
    '陶器人形': 'Porcelain Doll',
    'スノードーム': 'Snow Globe',
    'アンティークミラー': 'Antique Mirror',
    '人形時計': 'Figurine Clock',
    '特別なぬいぐるみ': 'Keepsake Plush'
  },

  rarities: {
    1: 'Common (★1)',
    2: 'Uncommon (★2)',
    3: 'Rare (★3)',
    4: 'Very Rare (★4)',
    5: 'Illustrious (★5)',
    6: 'Fabled (★6)'
  },

  // All 32 Official Toymel Species (preserving formal-data.mjs canonical names;
  // cot & ete adjusted to Cottonlabi / Eternalabi per Section 04 & 06 to avoid unintended title collision)
  species: {
    por:   { ja: 'ポルル', en: 'Poruru' },
    pap:   { ja: 'パピュロン', en: 'Papillon' },
    mel:   { ja: 'メロロ', en: 'Meloro' },
    cot:   { ja: 'コットンラビ', en: 'Cottonlabi' },
    ber:   { ja: 'ベリーチェ', en: 'Berriche' },
    lun:   { ja: 'ルナリエ', en: 'Lunarie' },
    pri:   { ja: 'プリズメル', en: 'Prismel' },
    ete:   { ja: 'エテルナラビ', en: 'Eternalabi' },
    mia:   { ja: 'ミャロット', en: 'Myalotte' },
    noa:   { ja: 'ノワリル', en: 'Noiril' },
    mim:   { ja: 'ミモレット', en: 'Mimolette' },
    vel:   { ja: 'ベルパフ', en: 'Bell Puff' },
    arc:   { ja: 'アルクィル', en: 'Arquill' },
    gem:   { ja: 'ジェミナ', en: 'Gemina' },
    gran:  { ja: 'グラニット', en: 'Granitte' },
    mer:   { ja: 'メルシェル', en: 'Merchelle' },
    ros:   { ja: 'ロゼリカ', en: 'Roselica' },
    sod:   { ja: 'ソーダリウム', en: 'Sodarium' },
    opal:  { ja: 'オパリュン', en: 'Opalyun' },
    mira:  { ja: 'ミラネージュ', en: 'Miraneige' },
    cres:  { ja: 'セレネティア', en: 'Selenetia' },
    tock:  { ja: 'トキベル', en: 'Tokibell' },
    reine: { ja: 'レーヌメモリア', en: 'Reine Memoria' },
    coro:  { ja: 'コロパピ', en: 'Coropapi' },
    pors:  { ja: 'ポルラステラ', en: 'Porla Stella' },
    pord:  { ja: 'ポルラノクタ', en: 'Porla Nocta' },
    pape:  { ja: 'パピュシエル', en: 'Papiciel' },
    mele:  { ja: 'メロロカンタータ', en: 'Meloro Cantata' },
    miae:  { ja: 'ミャロフルール', en: 'Myafleur' },
    geme:  { ja: 'ジェムオーロラ', en: 'Gem Aurora' },
    fusea: { ja: 'オーロラポルカ', en: 'Aurora Polka' },
    fuseb: { ja: 'シレーヌルナ', en: 'Sirene Luna' }
  },

  // All 6 Exploration Regions & 44 Map Nodes
  areas: {
    0: {
      ja: 'こんぺいとうの森',
      en: 'Sugarstar Forest',
      nodes: {
        start: 'Workshop Trailhead',
        gather: 'Sugarstar Meadow',
        toy: 'Ribboned Chest',
        dark: 'Dim Blossom Glade',
        bridge: 'Broken Footbridge',
        wild: 'Sheep-Shaded Grove',
        rest: 'Cloud-Cotton Bench',
        goal: 'Sugarflower Spring'
      }
    },
    1: {
      ja: 'マシュマロ雲海',
      en: 'Marshmallow Cloudsea',
      nodes: {
        start: 'Cloud Pier',
        gather: 'Fluffcloud Nest',
        bridge: 'Wind Rift',
        rest: 'Billowing Cloudbank',
        wild: 'Weathervane Ridge',
        toy: 'Fluttering Nestbox',
        goal: 'Rainbow Loom'
      }
    },
    2: {
      ja: 'ジュエルクリスタル洞窟',
      en: 'Jewelglow Caverns',
      nodes: {
        start: 'Azure Mine Mouth',
        gather: 'Quartz Fissure',
        wild: 'Echoing Hollow',
        gate: 'Interlocking Crystal Gate',
        toy: 'Mirror-Pillar Vault',
        rest: 'Stillwater Chamber',
        goal: 'Silent Crystal Pillar'
      }
    },
    3: {
      ja: '人魚のソーダ湖',
      en: "Mermaid's Soda Lake",
      nodes: {
        start: 'Bubble Shore',
        gather: 'Soda Shallows',
        dive: 'Sunken Jewel Garden',
        wild: 'Mermaid Cloister',
        toy: 'Submerged Doll Shelf',
        rest: 'Lilypad Haven',
        goal: 'Seashell Stage'
      }
    },
    4: {
      ja: '月うさぎの花園',
      en: 'Moonhare Garden',
      nodes: {
        start: 'Laurel Gate',
        gather: 'Slumbering Flowerbed',
        rest: 'Stargazer Bench',
        gate: 'Sleeping Hedgerow',
        toy: 'Silver Pond',
        wild: 'Moonhare Waltz Clearing',
        goal: 'Halted Moonclock'
      }
    },
    5: {
      ja: '忘れられた夢の遊園地',
      en: 'Amusement Park of Forgotten Dreams',
      nodes: {
        start: 'Faded Main Gate',
        gather: 'Keepsake Stall',
        toy: 'Puppet Theater',
        stage1: 'Halted Ferris Wheel',
        wild: 'Carousel Gatehouse',
        stage2: 'Clocktower of Memories',
        rest: 'Quiet Carousel',
        goal: 'The Grand Dream Mainspring'
      }
    }
  },

  // All 11 Prototype Toys
  toys: {
    rabbit: { ja: '星飾りのうさぎ', en: 'Star-Ribbon Rabbit' },
    pup:    { ja: '蝶羽のゼンマイ犬', en: 'Butterfly-Wing Clockwork Pup' },
    bear:   { ja: 'ハートのくま', en: 'Heart-Key Bear' },
    cat:    { ja: '忘れられた仔猫', en: 'Forgotten Kitten' },
    bird:   { ja: '羽飾りの小鳥', en: 'Plumed Songbird' },
    wand:   { ja: 'ひび割れた星杖', en: 'Cracked Star Wand' },
    doll:   { ja: '泡色のビスクドール', en: 'Bubble-Tinted Bisque Doll' },
    globe:  { ja: '貝殻のスノードーム', en: 'Seashell Snow Globe' },
    mirror: { ja: '月影の手鏡', en: 'Moonshadow Hand Mirror' },
    clock:  { ja: '止まった人形時計', en: 'Halted Figurine Clock' },
    royal:  { ja: '記憶を抱くうさぎ', en: 'Memory-Keeping Rabbit' }
  },

  // All 31 Materials
  materials: {
    cotton:      { ja: '夢の綿', en: 'Dream Cotton' },
    thread:      { ja: '白い糸', en: 'White Thread' },
    silver:      { ja: '銀の糸', en: 'Silver Thread' },
    dust:        { ja: '星屑', en: 'Stardust' },
    sugar:       { ja: '砂糖結晶', en: 'Sugar Crystal' },
    berry:       { ja: '苺宝石', en: 'Berry Gem' },
    gear:        { ja: '小さな歯車', en: 'Tiny Gear' },
    fluff:       { ja: '雲の綿毛', en: 'Cloud Fluff' },
    rain:        { ja: '虹のしずく', en: 'Rainbow Dewdrop' },
    feather:     { ja: '羽の結晶', en: 'Feather Crystal' },
    wind:        { ja: '風の歯車', en: 'Wind Gear' },
    quartz:      { ja: '透明な宝石', en: 'Clear Quartz' },
    metal:       { ja: '魔法金属', en: 'Arcane Alloy' },
    glow:        { ja: '光の結晶', en: 'Luminous Crystal' },
    chip:        { ja: '宝石の欠片', en: 'Gem Shard' },
    pearl:       { ja: '真珠', en: 'Pearl' },
    foam:        { ja: '泡の結晶', en: 'Bubble Crystal' },
    aqua:        { ja: '海色の宝石', en: 'Sea-Tint Gem' },
    shell:       { ja: '歌う貝殻', en: 'Singing Shell' },
    moon:        { ja: '月光花', en: 'Moonflower' },
    moonpearl:   { ja: '銀の真珠', en: 'Silver Pearl' },
    dew:         { ja: '夜の雫', en: 'Night Dew' },
    pollen:      { ja: '夢の花粉', en: 'Dream Pollen' },
    phantom:     { ja: '幻の歯車', en: 'Phantom Gear' },
    eternal:     { ja: '永遠の夢結晶', en: 'Eternal Dream Crystal' },
    heart:       { ja: '虹の心臓石', en: 'Prism Heartstone' },
    angel:       { ja: '天使の羽', en: 'Angel Feather' },
    dreamthread: { ja: '七色の夢糸', en: 'Iridescent Dreamthread' },
    star:        { ja: '星の結晶', en: 'Star Crystal' },
    prism:       { ja: 'プリズム結晶', en: 'Prism Crystal' },
    cloth:       { ja: '特殊な修復布', en: 'Fine Mending Cloth' }
  },

  // All 13 Regional Research Records
  regionalRecords: {
    'forest-material':   { ja: '森の素材調査', en: 'Forest Material Survey' },
    'forest-ecology':    { ja: '森の生態調査', en: 'Forest Ecology Survey' },
    'cloud-wind':        { ja: '風の経路記録', en: 'Wind Current Log' },
    'cloud-rainbow':     { ja: '虹の機構解析', en: 'Rainbow Loom Analysis' },
    'crystal-structure': { ja: '結晶構造記録', en: 'Crystal Structure Log' },
    'crystal-flow':      { ja: '魔力経路記録', en: 'Yumel Conduit Log' },
    'lake-depth':        { ja: '水中機構記録', en: 'Submerged Mechanism Log' },
    'lake-song':         { ja: '貝殻共鳴記録', en: 'Shell Resonance Log' },
    'garden-clock':      { ja: '月時計構造記録', en: 'Moonclock Structure Log' },
    'garden-dream':      { ja: '月夜の夢記録', en: 'Moonlit Dream Log' },
    'park-large':        { ja: '大型機構記録', en: 'Grand Mechanism Log' },
    'park-memory':       { ja: '夢の記憶記録', en: 'Dream Memory Log' },
    'park-flow':         { ja: '循環機構記録', en: 'Circulation Mechanism Log' }
  },

  // All 12 Magical Phenomena (1:1 with PHENOMENON_DEFS)
  phenomena: {
    lab_starlight:     { ja: '工房の星粒めぐり', en: 'Workshop Starlight Drift' },
    lab_harmony:       { ja: 'オルゴールの共鳴音', en: 'Music Box Resonance' },
    lab_crystal_glow:  { ja: '宝石のやさしい光輪', en: 'Gentle Jewel Halo' },
    lab_dream_mist:    { ja: 'ゆめいろの微光', en: 'Dream-Tinted Shimmer' },
    pollen_glimmer:    { ja: '砂糖花の花粉きらめき', en: 'Sugarflower Pollen Glimmer' },
    starfall:          { ja: '星降りのきらめき', en: 'Starfall Shimmer' },
    cloud_rainbow:     { ja: 'マシュマロの虹', en: 'Marshmallow Rainbow' },
    crystal_resonance: { ja: '結晶柱の共鳴光', en: 'Crystal Pillar Resonance' },
    singing_bubbles:   { ja: '歌うソーダの泡', en: 'Singing Soda Bubbles' },
    moonlight_bloom:   { ja: '月光花の開花光', en: 'Moonflower Bloomlight' },
    dream_carousel:    { ja: '遊園地の星屑めぐり', en: 'Carousel Stardust Waltz' },
    dream_halo:        { ja: '夢の光輪', en: 'Dream Halo' }
  },

  // Contests & All Commemorative Titles (Contest + Ver.3.3 Research Achievements)
  contests: {
    0: { ja: 'リボンの舞踏会', en: 'Ribbon Ball' },
    1: { ja: '宝石の研究発表', en: 'Gemstone Symposium' },
    2: { ja: '月夜の音楽会', en: 'Moonlit Recital' }
  },

  titles: {
    // Contest titles
    '花冠のともだち': 'Flower-Crown Friend',
    '夢色の舞踏家': 'Dream-Tinted Dancer',
    'きらめき博士': 'Sparkling Scholar',
    '夢結晶の研究者': 'Dream-Crystal Researcher',
    '夜の小さな指揮者': 'Little Conductor of the Night',
    '星空の楽団長': 'Starlit Maestro',
    // 15 Ver.3.3 Research Achievement Titles
    '新しい研究者': 'Fledgling Researcher',
    '生命を見つめる者': 'Observer of Living Wonders',
    '小さな力の調律師': 'Tuner of Gentle Talents',
    '絆を見守る者': 'Keeper of Bonds',
    '六つの夢を巡る者': 'Wanderer of Six Dreams',
    '記憶を紡ぐ者': 'Weaver of Memories',
    '夢の循環を知る者': 'Steward of the Dream Cycle',
    '最初の魔法観察': 'First Glimpse of Wonder',
    '魔法の観察者': 'Observer of Living Magic',
    '小さな比較研究者': 'Comparative Naturalist',
    '六地域の観察記録': 'Chronicler of Six Regions',
    '思い出の研究者': 'Researcher of Keepsakes',
    '夢の博物誌': 'Dream Naturalist',
    '生命共生研究者': 'Scholar of Living Harmony',
    '未来へ続く研究': 'Researcher of Tomorrow'
  },

  // 18 Advanced Research Task Titles
  researchTasks: {
    L01: { ja: '生命のさまざまな姿', en: 'The Many Forms of Life' },
    L02: { ja: 'それぞれの個性', en: 'Every Companion Unique' },
    L03: { ja: '経験が育てる個性', en: 'Individuality Shaped by Experience' },
    A01: { ja: '能力と環境の関係', en: 'Abilities in Dialogue with Nature' },
    A02: { ja: '異なる力の組み合わせ', en: 'Complementary Strengths' },
    A03: { ja: '共鳴の可能性', en: 'Horizons of Resonance' },
    S01: { ja: 'ともに過ごす時間', en: 'Time Shared Together' },
    S02: { ja: '支え合う仲間たち', en: 'Companions Supporting Each Other' },
    S03: { ja: '関係が育つ過程', en: 'How Bonds Deepen' },
    E01: { ja: '再生した地域の観察', en: 'Observing a Restored Land' },
    E02: { ja: '六地域の役割', en: 'Roles of the Six Regions' },
    E03: { ja: '環境の変化と生命', en: 'Life Amid Shifting Hours' },
    M01: { ja: '夢から生まれる生命', en: 'Life Awakened from Dreams' },
    M02: { ja: '経験と記録の継続', en: 'Continuity of Experience and Memory' },
    M03: { ja: '生命の継承と新しい誕生', en: 'Inheritance and New Beginnings' },
    C01: { ja: '夢が巡る世界', en: 'A World Where Dreams Flow' },
    C02: { ja: '生命と世界のつながり', en: 'Life and World Intertwined' },
    C03: { ja: '新しい夢の循環', en: 'A New Dream Cycle' }
  },

  // Core UI Terminology
  uiTerms: {
    workshop: 'Workshop',
    explore: 'Explore',
    awaken: 'Awaken',
    restore: 'Restore',
    care: 'Care',
    evolve: 'Evolve',
    dreamFusion: 'Dream Fusion',
    compendium: 'Compendium',
    researchJournal: 'Research Journal',
    requests: 'Requests',
    contests: 'Contests',
    inventory: 'Inventory',
    rest: 'Rest',
    bond: 'Bond',
    fatigue: 'Fatigue',
    actionPoints: 'AP',
    titles: 'Titles',
    achievements: 'Achievements',
    settings: 'Settings',
    companions: 'Companions'
  }
});
