/* ==========================================================================
   YUMEIRO TOY LAB — OFFICIAL FIVE-LANGUAGE LOCALIZATION GLOSSARY (ja / en / es / pt-BR / zh-TW)
   - Single source of truth for canonical worldbuilding terms, characters,
     32 Toymel species, 6 regions, 44 map locations, 11 prototype toys,
     31 materials, 6 attributes, 8 abilities, 5 stats, 13 regional records,
     12 missions, 3 contests, 18 advanced research tasks, 12 magical phenomena,
     15 achievements & commemorative titles, and core UI terminology.
   - Tone: Cozy Fantasy × Antique Toys × Living Magic (US English, Neutral
     Spanish, Brazilian Portuguese, and Taiwanese Traditional Chinese).
   - Pluralization rule: "Toymel" is invariant in plural ("one Toymel", "three Toymel" /
     "un Toymel", "los Toymel" / "um Toymel", "os Toymel"), preserving dignity as living beings.
   ========================================================================== */

export const OFFICIAL_GLOSSARY = Object.freeze({
  meta: {
    version: '4.1',
    locales: ['ja', 'en-US', 'es', 'pt-BR', 'zh-TW'],
    titleJa: 'ゆめいろトイラボ',
    titleEn: 'YUMEIRO TOY LAB',
    titleEs: 'YUMEIRO TOY LAB',
    titlePtBr: 'YUMEIRO TOY LAB',
    titleZhTw: '夢色玩具工房',
    taglineEn: 'A cozy fantasy RPG about restoring forgotten toys, befriending magical creatures, and exploring a world woven from dreams.',
    taglineEs: 'Un RPG de fantasía acogedora sobre restaurar juguetes olvidados, hacer amistad con seres mágicos y explorar un mundo tejido de sueños.',
    taglinePtBr: 'Um RPG de fantasia aconchegante sobre restaurar brinquedos esquecidos, fazer amizade com seres mágicos e explorar um mundo tecido de sonhos.',
    taglineZhTw: '一款修復被遺忘的玩具、與魔法生命成為夥伴，並探索夢境編織而成的世界的溫馨奇幻RPG。',
    studio: 'Tovrinea Studio',
    url: 'https://tovrineastudio.github.io/yumeiro-toy-lab/',
    toymelPluralPolicy: 'Invariant plural: "Toymel" (EN/ES/PT-BR) / 「托伊梅爾」 (ZH-TW). Never "monsters", "pets", "怪物", or "寵物".'
  },

  worldTerms: {
    title: { ja: 'ゆめいろトイラボ', en: 'YUMEIRO TOY LAB', es: 'YUMEIRO TOY LAB', ptBr: 'YUMEIRO TOY LAB', zhTw: '夢色玩具工房' },
    world: { ja: 'ユメリア', en: 'Yumelia', es: 'Yumelia', ptBr: 'Yumelia', zhTw: '夢莉亞' },
    energy: { ja: 'ユメル', en: 'Yumel', es: 'Yumel', ptBr: 'Yumel', zhTw: '夢露' },
    creature: { ja: 'トイメル', en: 'Toymel', es: 'Toymel', ptBr: 'Toymel', zhTw: '托伊梅爾' },
    protagonist: { ja: 'ティティ・メルレット', en: 'Titi Merlette', es: 'Titi Merlette', ptBr: 'Titi Merlette', zhTw: '蒂蒂・梅蕾特' },
    protagonistShort: { ja: 'ティティ', en: 'Titi', es: 'Titi', ptBr: 'Titi', zhTw: '蒂蒂' },
    grandmother: { ja: 'セレスティア・メルレット', en: 'Celestia Merlette', es: 'Celestia Merlette', ptBr: 'Celestia Merlette', zhTw: '賽蕾絲緹亞・梅蕾特' },
    grandmotherShort: { ja: 'セレスティア', en: 'Celestia', es: 'Celestia', ptBr: 'Celestia', zhTw: '賽蕾絲緹亞' },
    workshop: { ja: '星屑工房', en: 'Stardust Workshop', es: 'Taller Estelar', ptBr: 'Oficina Estelar', zhTw: '星屑工房' },
    dreamCore: { ja: '夢の核', en: 'Dream Core', es: 'Núcleo de Sueño', ptBr: 'Núcleo de Sonho', zhTw: '夢之核' },
    heartKey: { ja: 'ハートの魔法鍵', en: 'Enchanted Heart Key', es: 'Llave Corazón Mágica', ptBr: 'Chave Coração Mágica', zhTw: '愛心魔法鑰匙' },
    greatSeal: { ja: '大封夢', en: 'The Great Dreamseal', es: 'El Gran Sello Onírico', ptBr: 'Grande Selo Onírico', zhTw: '大封夢' },
    dreamEcho: { ja: '夢の残響', en: 'Dream Echo', es: 'Eco de Sueño', ptBr: 'Eco de Sonho', zhTw: '夢之殘響' },
    livingHarmony: { ja: '生命共生研究', en: 'Studies in Living Harmony', es: 'Estudios de Convivencia', ptBr: 'Estudos de Convivência', zhTw: '生命共生研究' },
    dreamCycle: { ja: '夢の循環', en: 'Dream Cycle', es: 'Ciclo de Sueños', ptBr: 'Ciclo dos Sonhos', zhTw: '夢之循環' },
    grandMainspring: { ja: '夢の大ぜんまい', en: 'The Grand Dream Mainspring', es: 'Gran Resorte de los Sueños', ptBr: 'Grande Mola dos Sonhos', zhTw: '夢之大發條' },
    memoryAlbum: { ja: '思い出アルバム', en: 'Memory Album', es: 'Álbum de Recuerdos', ptBr: 'Álbum de Memórias', zhTw: '回憶相簿' },
    phenomenaCompendium: { ja: '魔法現象図鑑', en: 'Magical Phenomena Compendium', es: 'Guía de Fenómenos Mágicos', ptBr: 'Guia de Fenômenos Mágicos', zhTw: '魔法現象圖鑑' },
    monograph: { ja: '小さな生命共生研究書', en: 'A Little Book of Living Harmony', es: 'Pequeño Tratado de Convivencia', ptBr: 'Pequeno Tratado de Convivência', zhTw: '小小的生命共生研究書' },
    dreamFusion: { ja: '夢融合', en: 'Dream Fusion', es: 'Fusión Onírica', ptBr: 'Fusão Onírica', zhTw: '夢融合' },
    newDreamEra: { ja: '新夢時代', en: 'New Era of Dreams', es: 'Nueva Era de Sueños', ptBr: 'Nova Era dos Sonhos', zhTw: '新夢時代' },
    themeSentence: {
      ja: '大切にすることと、自由に生きられることは両立できる。',
      en: 'Cherishing a life and giving it the freedom to grow can go hand in hand.',
      es: 'Cuidar con cariño a un ser y dejarlo vivir con libertad pueden ir de la mano.',
      ptBr: 'Cuidar com carinho de uma vida e deixá-la viver em liberdade podem caminhar juntos.',
      zhTw: '用心珍惜與自在生活，本來就可以並存。'
    },
    endingKeyLine: {
      ja: '前任者が夢を閉じ込めたのは、忘れられた玩具を守るため。これからは夢がどこへでも帰れるよ。',
      en: 'She sealed the dreams away to protect the forgotten toys. But now, those dreams are free to find their way home, wherever that may be.',
      es: 'Ella selló los sueños para proteger a los juguetes olvidados. Desde ahora, los sueños podrán volver a casa, estén donde estén.',
      ptBr: 'Ela selou os sonhos para proteger os brinquedos esquecidos. Agora, os sonhos podem voltar para casa, onde quer que ela esteja.',
      zhTw: '前任之所以把夢封存起來，是為了守護被遺忘的玩具。從今以後，夢無論到哪裡都能自由歸去喔。'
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

  attributesEs: {
    '星': 'Estrella',
    '雲': 'Nube',
    '夢': 'Sueño',
    '水': 'Agua',
    '花': 'Flor',
    '結晶': 'Cristal'
  },

  attributesPtBr: {
    '星': 'Estrela',
    '雲': 'Nuvem',
    '夢': 'Sonho',
    '水': 'Água',
    '花': 'Flor',
    '結晶': 'Cristal'
  },

  attributesZhTw: {
    '星': '星',
    '雲': '雲',
    '夢': '夢',
    '水': '水',
    '花': '花',
    '結晶': '結晶'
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

  skillsEs: {
    '発光': 'Luz',
    '飛行': 'Vuelo',
    '水泳': 'Nado',
    '嗅覚': 'Olfato',
    '魔法操作': 'Arcano',
    '歌唱': 'Canto',
    '怪力': 'Fuerza',
    '夢占い': 'Oráculo'
  },

  skillsPtBr: {
    '発光': 'Luz',
    '飛行': 'Voo',
    '水泳': 'Nado',
    '嗅覚': 'Faro',
    '魔法操作': 'Arcano',
    '歌唱': 'Canto',
    '怪力': 'Força',
    '夢占い': 'Oráculo'
  },

  skillsZhTw: {
    '発光': '發光',
    '飛行': '飛行',
    '水泳': '游泳',
    '嗅覚': '嗅覺',
    '魔法操作': '魔法操作',
    '歌唱': '歌唱',
    '怪力': '怪力',
    '夢占い': '夢占'
  },

  stats: {
    '体力': 'Stamina',
    '力': 'Strength',
    '知性': 'Intellect',
    '魔力': 'Magic',
    '魅力': 'Charm'
  },

  statsEs: {
    '体力': 'Vitalidad',
    '力': 'Fuerza',
    '知性': 'Intelecto',
    '魔力': 'Magia',
    '魅力': 'Encanto'
  },

  statsPtBr: {
    '体力': 'Vigor',
    '力': 'Força',
    '知性': 'Intelecto',
    '魔力': 'Magia',
    '魅力': 'Charme'
  },

  statsZhTw: {
    '体力': '體力',
    '力': '力量',
    '知性': '知性',
    '魔力': '魔力',
    '魅力': '魅力'
  },

  growthTypes: {
    '魔力型': 'Magic-Focused',
    '知性型': 'Intellect-Focused',
    '体力型': 'Stamina-Focused',
    '魅力型': 'Charm-Focused',
    '力型': 'Strength-Focused',
    '均衡型': 'Balanced'
  },

  growthTypesEs: {
    '魔力型': 'Tipo Magia',
    '知性型': 'Tipo Intelecto',
    '体力型': 'Tipo Vitalidad',
    '魅力型': 'Tipo Encanto',
    '力型': 'Tipo Fuerza',
    '均衡型': 'Equilibrado'
  },

  growthTypesPtBr: {
    '魔力型': 'Tipo Magia',
    '知性型': 'Tipo Intelecto',
    '体力型': 'Tipo Vigor',
    '魅力型': 'Tipo Charme',
    '力型': 'Tipo Força',
    '均衡型': 'Equilibrado'
  },

  growthTypesZhTw: {
    '魔力型': '魔力型',
    '知性型': '知性型',
    '体力型': '體力型',
    '魅力型': '魅力型',
    '力型': '力量型',
    '均衡型': '均衡型'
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

  phasesEs: {
    0: 'Día',
    1: 'Tarde',
    2: 'Noche',
    '昼': 'Día',
    '夕方': 'Tarde',
    '夜': 'Noche',
    '朝': 'Mañana'
  },

  phasesPtBr: {
    0: 'Dia',
    1: 'Tarde',
    2: 'Noite',
    '昼': 'Dia',
    '夕方': 'Tarde',
    '夜': 'Noite',
    '朝': 'Manhã'
  },

  phasesZhTw: {
    0: '白天',
    1: '傍晚',
    2: '夜晚',
    '昼': '白天',
    '夕方': '傍晚',
    '夜': '夜晚',
    '朝': '清晨'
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

  nodeTypesEs: {
    '入口': 'Entrada',
    '採取': 'Colecta',
    '玩具': 'Juguete',
    '観察': 'Observar',
    '障害': 'Paso',
    '修復': 'Restaurar',
    '休息': 'Descanso'
  },

  nodeTypesPtBr: {
    '入口': 'Entrada',
    '採取': 'Coleta',
    '玩具': 'Brinquedo',
    '観察': 'Observar',
    '障害': 'Passagem',
    '修復': 'Restaurar',
    '休息': 'Descanso'
  },

  nodeTypesZhTw: {
    '入口': '入口',
    '採取': '採集',
    '玩具': '玩具',
    '観察': '觀察',
    '障害': '通行',
    '修復': '修復',
    '休息': '休息'
  },

  materialTypes: {
    '修復': 'Repair',
    '覚醒': 'Awakening',
    '育成': 'Care',
    '研究': 'Research',
    '触媒': 'Catalyst',
    '探索補助': 'Exploration Aid'
  },

  materialTypesEs: {
    '修復': 'Reparar',
    '覚醒': 'Despertar',
    '育成': 'Cuidado',
    '研究': 'Estudio',
    '触媒': 'Catalizador',
    '探索補助': 'Apoyo'
  },

  materialTypesPtBr: {
    '修復': 'Reparo',
    '覚醒': 'Despertar',
    '育成': 'Cuidado',
    '研究': 'Pesquisa',
    '触媒': 'Catalisador',
    '探索補助': 'Apoio'
  },

  materialTypesZhTw: {
    '修復': '修復',
    '覚醒': '覺醒',
    '育成': '培育',
    '研究': '研究',
    '触媒': '觸媒',
    '探索補助': '探索輔助'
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

  toyFamiliesEs: {
    'ぬいぐるみ': 'Peluche',
    'ゼンマイ玩具': 'Juguete de Cuerda',
    'オルゴール': 'Caja Musical',
    'ぜんまい人形': 'Figurita de Cuerda',
    '魔法のステッキ': 'Varita Mágica',
    '陶器人形': 'Muñeca de Porcelana',
    'スノードーム': 'Bola de Nieve',
    'アンティークミラー': 'Espejo Antiguo',
    '人形時計': 'Reloj de Figurita',
    '特別なぬいぐるみ': 'Peluche Especial'
  },

  toyFamiliesPtBr: {
    'ぬいぐるみ': 'Pelúcia',
    'ゼンマイ玩具': 'Brinquedo de Corda',
    'オルゴール': 'Caixinha de Música',
    'ぜんまい人形': 'Miniatura de Corda',
    '魔法のステッキ': 'Varinha Mágica',
    '陶器人形': 'Boneca de Porcelana',
    'スノードーム': 'Globo de Neve',
    'アンティークミラー': 'Espelho Antigo',
    '人形時計': 'Relógio de Estatueta',
    '特別なぬいぐるみ': 'Pelúcia Especial'
  },

  toyFamiliesZhTw: {
    'ぬいぐるみ': '絨毛玩偶',
    'ゼンマイ玩具': '發條玩具',
    'オルゴール': '音樂盒',
    'ぜんまい人形': '發條人偶',
    '魔法のステッキ': '魔法手杖',
    '陶器人形': '瓷偶',
    'スノードーム': '水晶球',
    'アンティークミラー': '古董鏡',
    '人形時計': '人偶時鐘',
    '特別なぬいぐるみ': '珍藏絨毛玩偶'
  },

  rarities: {
    1: 'Common (★1)',
    2: 'Uncommon (★2)',
    3: 'Rare (★3)',
    4: 'Very Rare (★4)',
    5: 'Illustrious (★5)',
    6: 'Fabled (★6)'
  },

  raritiesEs: {
    1: 'Común (★1)',
    2: 'Poco común (★2)',
    3: 'Raro (★3)',
    4: 'Muy raro (★4)',
    5: 'Ilustre (★5)',
    6: 'Legendario (★6)'
  },

  raritiesPtBr: {
    1: 'Comum (★1)',
    2: 'Incomum (★2)',
    3: 'Raro (★3)',
    4: 'Muito raro (★4)',
    5: 'Ilustre (★5)',
    6: 'Lendário (★6)'
  },

  raritiesZhTw: {
    1: '常見 (★1)',
    2: '少見 (★2)',
    3: '稀有 (★3)',
    4: '珍稀 (★4)',
    5: '璀璨 (★5)',
    6: '傳說 (★6)'
  },

  // All 32 Official Toymel Species
  species: {
    por:   { ja: 'ポルル', en: 'Poruru', es: 'Poruru', ptBr: 'Poruru', zhTw: '波露露' },
    pap:   { ja: 'パピュロン', en: 'Papillon', es: 'Papillon', ptBr: 'Papillon', zhTw: '帕比隆' },
    mel:   { ja: 'メロロ', en: 'Meloro', es: 'Meloro', ptBr: 'Meloro', zhTw: '梅洛洛' },
    cot:   { ja: 'コットンラビ', en: 'Cottonlabi', es: 'Cottonlabi', ptBr: 'Cottonlabi', zhTw: '棉花拉比' },
    ber:   { ja: 'ベリーチェ', en: 'Berriche', es: 'Berriche', ptBr: 'Berriche', zhTw: '莓麗切' },
    lun:   { ja: 'ルナリエ', en: 'Lunarie', es: 'Lunarie', ptBr: 'Lunarie', zhTw: '露娜莉耶' },
    pri:   { ja: 'プリズメル', en: 'Prismel', es: 'Prismel', ptBr: 'Prismel', zhTw: '稜鏡梅爾' },
    ete:   { ja: 'エテルナラビ', en: 'Eternalabi', es: 'Eternalabi', ptBr: 'Eternalabi', zhTw: '永恆拉比' },
    mia:   { ja: 'ミャロット', en: 'Myalotte', es: 'Myalotte', ptBr: 'Myalotte', zhTw: '喵洛特' },
    noa:   { ja: 'ノワリル', en: 'Noiril', es: 'Noiril', ptBr: 'Noiril', zhTw: '諾瓦莉露' },
    mim:   { ja: 'ミモレット', en: 'Mimolette', es: 'Mimolette', ptBr: 'Mimolette', zhTw: '米莫蕾特' },
    vel:   { ja: 'ベルパフ', en: 'Bell Puff', es: 'Bell Puff', ptBr: 'Bell Puff', zhTw: '鈴絨泡芙' },
    arc:   { ja: 'アルクィル', en: 'Arquill', es: 'Arquill', ptBr: 'Arquill', zhTw: '阿爾奎爾' },
    gem:   { ja: 'ジェミナ', en: 'Gemina', es: 'Gemina', ptBr: 'Gemina', zhTw: '潔米娜' },
    gran:  { ja: 'グラニット', en: 'Granitte', es: 'Granitte', ptBr: 'Granitte', zhTw: '格拉尼特' },
    mer:   { ja: 'メルシェル', en: 'Merchelle', es: 'Merchelle', ptBr: 'Merchelle', zhTw: '梅爾雪兒' },
    ros:   { ja: 'ロゼリカ', en: 'Roselica', es: 'Roselica', ptBr: 'Roselica', zhTw: '羅潔莉卡' },
    sod:   { ja: 'ソーダリウム', en: 'Sodarium', es: 'Sodarium', ptBr: 'Sodarium', zhTw: '蘇打莉姆' },
    opal:  { ja: 'オパリュン', en: 'Opalyun', es: 'Opalyun', ptBr: 'Opalyun', zhTw: '歐帕琉恩' },
    mira:  { ja: 'ミラネージュ', en: 'Miraneige', es: 'Miraneige', ptBr: 'Miraneige', zhTw: '米拉雪鏡' },
    cres:  { ja: 'セレネティア', en: 'Selenetia', es: 'Selenetia', ptBr: 'Selenetia', zhTw: '賽蓮妮緹亞' },
    tock:  { ja: 'トキベル', en: 'Tokibell', es: 'Tokibell', ptBr: 'Tokibell', zhTw: '時鐘鈴' },
    reine: { ja: 'レーヌメモリア', en: 'Reine Memoria', es: 'Reine Memoria', ptBr: 'Reine Memoria', zhTw: '蕾努梅莫莉亞' },
    coro:  { ja: 'コロパピ', en: 'Coropapi', es: 'Coropapi', ptBr: 'Coropapi', zhTw: '可洛帕比' },
    pors:  { ja: 'ポルラステラ', en: 'Porla Stella', es: 'Porla Stella', ptBr: 'Porla Stella', zhTw: '波露拉星辰' },
    pord:  { ja: 'ポルラノクタ', en: 'Porla Nocta', es: 'Porla Nocta', ptBr: 'Porla Nocta', zhTw: '波露拉夜曲' },
    pape:  { ja: 'パピュシエル', en: 'Papiciel', es: 'Papiciel', ptBr: 'Papiciel', zhTw: '帕比雪爾' },
    mele:  { ja: 'メロロカンタータ', en: 'Meloro Cantata', es: 'Meloro Cantata', ptBr: 'Meloro Cantata', zhTw: '梅洛洛清唱劇' },
    miae:  { ja: 'ミャロフルール', en: 'Myafleur', es: 'Myafleur', ptBr: 'Myafleur', zhTw: '喵洛花語' },
    geme:  { ja: 'ジェムオーロラ', en: 'Gem Aurora', es: 'Gem Aurora', ptBr: 'Gem Aurora', zhTw: '極光潔姆' },
    fusea: { ja: 'オーロラポルカ', en: 'Aurora Polka', es: 'Aurora Polka', ptBr: 'Aurora Polka', zhTw: '極光波卡' },
    fuseb: { ja: 'シレーヌルナ', en: 'Sirene Luna', es: 'Sirene Luna', ptBr: 'Sirene Luna', zhTw: '賽蓮露娜' }
  },

  // All 6 Exploration Regions & 44 Map Nodes
  areas: {
    0: {
      ja: 'こんぺいとうの森',
      en: 'Sugarstar Forest',
      es: 'Bosque Dulceestrella',
      ptBr: 'Floresta Estrela-Doce',
      zhTw: '金平糖森林',
      nodes: {
        start: 'Workshop Trailhead',
        gather: 'Sugarstar Meadow',
        toy: 'Ribboned Chest',
        dark: 'Dim Blossom Glade',
        bridge: 'Broken Footbridge',
        wild: 'Sheep-Shaded Grove',
        rest: 'Cloud-Cotton Bench',
        goal: 'Sugarflower Spring'
      },
      nodesEs: {
        start: 'Sendero del Taller',
        gather: 'Prado Dulceestrella',
        toy: 'Cofre con Lazo',
        dark: 'Claro en Penumbra',
        bridge: 'Puente Roto',
        wild: 'Arboleda Nuboveja',
        rest: 'Banco de Algodón',
        goal: 'Fuente Flor de Azúcar'
      },
      nodesPtBr: {
        start: 'Trilha da Oficina',
        gather: 'Campo Estrela-Doce',
        toy: 'Baú com Laço',
        dark: 'Clareira Sombria',
        bridge: 'Ponte Quebrada',
        wild: 'Bosque Ovelha-Nuvem',
        rest: 'Banco de Algodão',
        goal: 'Fonte Flor-de-Açúcar'
      },
      nodesZhTw: {
        start: '工房小徑入口',
        gather: '金平糖草地',
        toy: '緞帶寶箱',
        dark: '微暗花木林地',
        bridge: '斷裂的小橋',
        wild: '綿羊雲林蔭',
        rest: '雲棉長椅',
        goal: '砂糖花之泉'
      }
    },
    1: {
      ja: 'マシュマロ雲海',
      en: 'Marshmallow Cloudsea',
      es: 'Mar de Nubes Algodón',
      ptBr: 'Mar de Nuvens Algodão',
      zhTw: '棉花糖雲海',
      nodes: {
        start: 'Cloud Pier',
        gather: 'Fluffcloud Nest',
        bridge: 'Wind Rift',
        rest: 'Billowing Cloudbank',
        wild: 'Weathervane Ridge',
        toy: 'Fluttering Nestbox',
        goal: 'Rainbow Loom'
      },
      nodesEs: {
        start: 'Muelle de Nubes',
        gather: 'Nido de Espuma',
        bridge: 'Grieta de Viento',
        rest: 'Banco de Nube Mullida',
        wild: 'Colina Veleta',
        toy: 'Cajita Alada',
        goal: 'Telar del Arcoíris'
      },
      nodesPtBr: {
        start: 'Cais das Nuvens',
        gather: 'Ninho de Nuvem Fofa',
        bridge: 'Fenda do Vento',
        rest: 'Banco de Nuvem Macia',
        wild: 'Colina Cata-Vento',
        toy: 'Caixinha Alada',
        goal: 'Tear do Arco-Íris'
      },
      nodesZhTw: {
        start: '雲之碼頭',
        gather: '蓬鬆雲巢',
        bridge: '風之裂縫',
        rest: '軟綿雲丘',
        wild: '風向雞山丘',
        toy: '羽翼鳥屋',
        goal: '彩虹織布機'
      }
    },
    2: {
      ja: 'ジュエルクリスタル洞窟',
      en: 'Jewelglow Caverns',
      es: 'Gruta de Gemas',
      ptBr: 'Gruta das Gemas',
      zhTw: '寶石結晶洞窟',
      nodes: {
        start: 'Azure Mine Mouth',
        gather: 'Quartz Fissure',
        wild: 'Echoing Hollow',
        gate: 'Interlocking Crystal Gate',
        toy: 'Mirror-Pillar Vault',
        rest: 'Stillwater Chamber',
        goal: 'Silent Crystal Pillar'
      },
      nodesEs: {
        start: 'Boca de Mina Azul',
        gather: 'Grieta de Cuarzo',
        wild: 'Caverna del Eco',
        gate: 'Portón de Cristal',
        toy: 'Bóveda de Espejos',
        rest: 'Sala de Aguas Quietas',
        goal: 'Pilar de Cristal Mudo'
      },
      nodesPtBr: {
        start: 'Entrada da Mina Azul',
        gather: 'Fenda de Quartzo',
        wild: 'Gruta do Eco',
        gate: 'Portão de Cristal',
        toy: 'Câmara dos Espelhos',
        rest: 'Sala de Águas Calmas',
        goal: 'Pilar de Cristal Silencioso'
      },
      nodesZhTw: {
        start: '蒼藍礦坑口',
        gather: '石英裂隙',
        wild: '回音空洞',
        gate: '咬合結晶之門',
        toy: '鏡柱寶庫',
        rest: '靜水石室',
        goal: '沉寂結晶柱'
      }
    },
    3: {
      ja: '人魚のソーダ湖',
      en: "Mermaid's Soda Lake",
      es: 'Lago Soda de Sirenas',
      ptBr: 'Lago Soda das Sereias',
      zhTw: '人魚汽水湖',
      nodes: {
        start: 'Bubble Shore',
        gather: 'Soda Shallows',
        dive: 'Sunken Jewel Garden',
        wild: 'Mermaid Cloister',
        toy: 'Submerged Doll Shelf',
        rest: 'Lilypad Haven',
        goal: 'Seashell Stage'
      },
      nodesEs: {
        start: 'Orilla Burbujeante',
        gather: 'Aguas de Soda',
        dive: 'Jardín de Gemas Hundido',
        wild: 'Claustro de Sirenas',
        toy: 'Vitrina Sumergida',
        rest: 'Refugio de Nenúfares',
        goal: 'Escenario Caracola'
      },
      nodesPtBr: {
        start: 'Margem Borbulhante',
        gather: 'Águas Rasas de Soda',
        dive: 'Jardim de Gemas Submerso',
        wild: 'Claustro das Sereias',
        toy: 'Estante Submersa',
        rest: 'Refúgio das Vitórias-Régias',
        goal: 'Palco Concha'
      },
      nodesZhTw: {
        start: '氣泡湖岸',
        gather: '汽水淺灘',
        dive: '沉沒寶石庭園',
        wild: '人魚迴廊',
        toy: '水中人偶架',
        rest: '睡蓮休憩處',
        goal: '貝殼舞台'
      }
    },
    4: {
      ja: '月うさぎの花園',
      en: 'Moonhare Garden',
      es: 'Jardín Conejo Lunar',
      ptBr: 'Jardim Coelho Lunar',
      zhTw: '月兔花園',
      nodes: {
        start: 'Laurel Gate',
        gather: 'Slumbering Flowerbed',
        rest: 'Stargazer Bench',
        gate: 'Sleeping Hedgerow',
        toy: 'Silver Pond',
        wild: 'Moonhare Waltz Clearing',
        goal: 'Halted Moonclock'
      },
      nodesEs: {
        start: 'Puerta de Laurel',
        gather: 'Parterre Dormido',
        rest: 'Banco Bajo Estrellas',
        gate: 'Seto Adormecido',
        toy: 'Estanque de Plata',
        wild: 'Claro del Vals Lunar',
        goal: 'Reloj Lunar Detenido'
      },
      nodesPtBr: {
        start: 'Portão de Loureiro',
        gather: 'Canteiro Adormecido',
        rest: 'Banco sob as Estrelas',
        gate: 'Cerca-Viva Sonolenta',
        toy: 'Lago de Prata',
        wild: 'Clareira da Valsa Lunar',
        goal: 'Relógio Lunar Parado'
      },
      nodesZhTw: {
        start: '月桂之門',
        gather: '沉睡花圃',
        rest: '觀星長椅',
        gate: '微眠樹籬',
        toy: '銀色水池',
        wild: '月兔圓舞空地',
        goal: '停擺的月之時鐘'
      }
    },
    5: {
      ja: '忘れられた夢の遊園地',
      en: 'Amusement Park of Forgotten Dreams',
      es: 'Feria de Sueños Olvidados',
      ptBr: 'Parque dos Sonhos Esquecidos',
      zhTw: '被遺忘的夢境遊樂園',
      nodes: {
        start: 'Faded Main Gate',
        gather: 'Keepsake Stall',
        toy: 'Puppet Theater',
        stage1: 'Halted Ferris Wheel',
        wild: 'Carousel Gatehouse',
        stage2: 'Clocktower of Memories',
        rest: 'Quiet Carousel',
        goal: 'The Grand Dream Mainspring'
      },
      nodesEs: {
        start: 'Portal Descolorido',
        gather: 'Puesto de Recuerdos',
        toy: 'Teatro de Títeres',
        stage1: 'Noria Detenida',
        wild: 'Caseta del Carrusel',
        stage2: 'Torre del Reloj Vivo',
        rest: 'Carrusel Silencioso',
        goal: 'Gran Resorte de los Sueños'
      },
      nodesPtBr: {
        start: 'Portão Desbotado',
        gather: 'Barraca de Lembranças',
        toy: 'Teatro de Fantoches',
        stage1: 'Roda-Gigante Parada',
        wild: 'Guarita do Carrossel',
        stage2: 'Torre do Relógio das Memórias',
        rest: 'Carrossel Silencioso',
        goal: 'Grande Mola dos Sonhos'
      },
      nodesZhTw: {
        start: '褪色正門',
        gather: '紀念品小攤',
        toy: '木偶劇場',
        stage1: '停轉的摩天輪',
        wild: '旋轉木馬門房',
        stage2: '記憶鐘樓',
        rest: '靜謐旋轉木馬',
        goal: '夢之大發條'
      }
    }
  },

  // All 11 Prototype Toys
  toys: {
    rabbit: { ja: '星飾りのうさぎ', en: 'Star-Ribbon Rabbit', es: 'Conejo Lazo Estelar', ptBr: 'Coelho Laço Estelar', zhTw: '星飾小兔' },
    pup:    { ja: '蝶羽のゼンマイ犬', en: 'Butterfly-Wing Clockwork Pup', es: 'Perrito de Cuerda Alado', ptBr: 'Cachorrinho de Corda Alado', zhTw: '蝶翼發條犬' },
    bear:   { ja: 'ハートのくま', en: 'Heart-Key Bear', es: 'Osito Llave Corazón', ptBr: 'Ursinho Chave Coração', zhTw: '愛心小熊' },
    cat:    { ja: '忘れられた仔猫', en: 'Forgotten Kitten', es: 'Gatito Olvidado', ptBr: 'Gatinho Esquecido', zhTw: '被遺忘的小貓' },
    bird:   { ja: '羽飾りの小鳥', en: 'Plumed Songbird', es: 'Pajarito de Plumas', ptBr: 'Passarinho Emplumado', zhTw: '羽飾小鳥' },
    wand:   { ja: 'ひび割れた星杖', en: 'Cracked Star Wand', es: 'Varita Estelar Agrietada', ptBr: 'Varinha Estelar Rachada', zhTw: '裂痕星杖' },
    doll:   { ja: '泡色のビスクドール', en: 'Bubble-Tinted Bisque Doll', es: 'Muñeca de Porcelana Burbuja', ptBr: 'Boneca de Porcelana Bolha', zhTw: '泡泡色瓷偶' },
    globe:  { ja: '貝殻のスノードーム', en: 'Seashell Snow Globe', es: 'Bola de Nieve Caracola', ptBr: 'Globo de Neve Concha', zhTw: '貝殼水晶球' },
    mirror: { ja: '月影の手鏡', en: 'Moonshadow Hand Mirror', es: 'Espejo de Sombra Lunar', ptBr: 'Espelho de Sombra Lunar', zhTw: '月影手鏡' },
    clock:  { ja: '止まった人形時計', en: 'Halted Figurine Clock', es: 'Reloj de Figurita Parado', ptBr: 'Relógio de Estatueta Parado', zhTw: '停擺的人偶時鐘' },
    royal:  { ja: '記憶を抱くうさぎ', en: 'Memory-Keeping Rabbit', es: 'Conejo Guardamemorias', ptBr: 'Coelho Guardião de Memórias', zhTw: '懷抱記憶的小兔' }
  },

  // All 31 Materials
  materials: {
    cotton:      { ja: '夢の綿', en: 'Dream Cotton', es: 'Algodón de Sueño', ptBr: 'Algodão de Sonho', zhTw: '夢之棉' },
    thread:      { ja: '白い糸', en: 'White Thread', es: 'Hilo Blanco', ptBr: 'Linha Branca', zhTw: '白絲線' },
    silver:      { ja: '銀の糸', en: 'Silver Thread', es: 'Hilo de Plata', ptBr: 'Fio de Prata', zhTw: '銀絲線' },
    dust:        { ja: '星屑', en: 'Stardust', es: 'Polvo Estelar', ptBr: 'Poeira Estelar', zhTw: '星屑' },
    sugar:       { ja: '砂糖結晶', en: 'Sugar Crystal', es: 'Cristal de Azúcar', ptBr: 'Cristal de Açúcar', zhTw: '砂糖結晶' },
    berry:       { ja: '苺宝石', en: 'Berry Gem', es: 'Gema de Fresa', ptBr: 'Gema de Morango', zhTw: '草莓寶石' },
    gear:        { ja: '小さな歯車', en: 'Tiny Gear', es: 'Engranaje Pequeño', ptBr: 'Engrenagem Pequena', zhTw: '小齒輪' },
    fluff:       { ja: '雲の綿毛', en: 'Cloud Fluff', es: 'Vellón de Nube', ptBr: 'Pluma de Nuvem', zhTw: '雲之絨毛' },
    rain:        { ja: '虹のしずく', en: 'Rainbow Dewdrop', es: 'Gota de Arcoíris', ptBr: 'Gota de Arco-Íris', zhTw: '彩虹露珠' },
    feather:     { ja: '羽の結晶', en: 'Feather Crystal', es: 'Cristal de Pluma', ptBr: 'Cristal de Pena', zhTw: '羽毛結晶' },
    wind:        { ja: '風の歯車', en: 'Wind Gear', es: 'Engranaje de Viento', ptBr: 'Engrenagem do Vento', zhTw: '風之齒輪' },
    quartz:      { ja: '透明な宝石', en: 'Clear Quartz', es: 'Cuarzo Claro', ptBr: 'Quartzo Claro', zhTw: '透明寶石' },
    metal:       { ja: '魔法金属', en: 'Arcane Alloy', es: 'Metal Arcano', ptBr: 'Metal Arcano', zhTw: '魔法金屬' },
    glow:        { ja: '光の結晶', en: 'Luminous Crystal', es: 'Cristal Luminoso', ptBr: 'Cristal Luminoso', zhTw: '光之結晶' },
    chip:        { ja: '宝石の欠片', en: 'Gem Shard', es: 'Fragmento de Gema', ptBr: 'Estilhaço de Gema', zhTw: '寶石碎片' },
    pearl:       { ja: '真珠', en: 'Pearl', es: 'Perla', ptBr: 'Pérola', zhTw: '珍珠' },
    foam:        { ja: '泡の結晶', en: 'Bubble Crystal', es: 'Cristal de Burbuja', ptBr: 'Cristal de Bolha', zhTw: '氣泡結晶' },
    aqua:        { ja: '海色の宝石', en: 'Sea-Tint Gem', es: 'Gema Aguamarina', ptBr: 'Gema Água-Marinha', zhTw: '海色寶石' },
    shell:       { ja: '歌う貝殻', en: 'Singing Shell', es: 'Caracola Cantora', ptBr: 'Concha Cantora', zhTw: '歌唱貝殼' },
    moon:        { ja: '月光花', en: 'Moonflower', es: 'Flor de Luna', ptBr: 'Flor-da-Lua', zhTw: '月光花' },
    moonpearl:   { ja: '銀の真珠', en: 'Silver Pearl', es: 'Perla Plateada', ptBr: 'Pérola Prateada', zhTw: '銀珍珠' },
    dew:         { ja: '夜の雫', en: 'Night Dew', es: 'Rocío Nocturno', ptBr: 'Orvalho Noturno', zhTw: '夜之露水' },
    pollen:      { ja: '夢の花粉', en: 'Dream Pollen', es: 'Polen de Sueño', ptBr: 'Pólen de Sonho', zhTw: '夢之花粉' },
    phantom:     { ja: '幻の歯車', en: 'Phantom Gear', es: 'Engranaje Ilusorio', ptBr: 'Engrenagem Ilusória', zhTw: '幻之齒輪' },
    eternal:     { ja: '永遠の夢結晶', en: 'Eternal Dream Crystal', es: 'Cristal Onírico Eterno', ptBr: 'Cristal Onírico Eterno', zhTw: '永恆夢結晶' },
    heart:       { ja: '虹の心臓石', en: 'Prism Heartstone', es: 'Piedra Corazón Iris', ptBr: 'Pedra Coração Prisma', zhTw: '虹之心石' },
    angel:       { ja: '天使の羽', en: 'Angel Feather', es: 'Pluma Celestial', ptBr: 'Pena Celestial', zhTw: '天使之羽' },
    dreamthread: { ja: '七色の夢糸', en: 'Iridescent Dreamthread', es: 'Hilo Onírico Iris', ptBr: 'Fio Onírico Arco-Íris', zhTw: '七彩夢絲' },
    star:        { ja: '星の結晶', en: 'Star Crystal', es: 'Cristal Estelar', ptBr: 'Cristal Estelar', zhTw: '星之結晶' },
    prism:       { ja: 'プリズム結晶', en: 'Prism Crystal', es: 'Cristal Prisma', ptBr: 'Cristal Prisma', zhTw: '稜鏡結晶' },
    cloth:       { ja: '特殊な修復布', en: 'Fine Mending Cloth', es: 'Tela de Restauración', ptBr: 'Tecido de Restauração', zhTw: '特殊修復布' }
  },

  // All 13 Regional Research Records
  regionalRecords: {
    'forest-material':   { ja: '森の素材調査', en: 'Forest Material Survey', es: 'Estudio de Materiales del Bosque', ptBr: 'Estudo de Materiais da Floresta', zhTw: '森林素材調查' },
    'forest-ecology':    { ja: '森の生態調査', en: 'Forest Ecology Survey', es: 'Estudio Ecológico del Bosque', ptBr: 'Estudo Ecológico da Floresta', zhTw: '森林生態調查' },
    'cloud-wind':        { ja: '風の経路記録', en: 'Wind Current Log', es: 'Registro de Corrientes de Viento', ptBr: 'Registro de Correntes de Vento', zhTw: '風之路徑紀錄' },
    'cloud-rainbow':     { ja: '虹の機構解析', en: 'Rainbow Loom Analysis', es: 'Análisis del Telar Arcoíris', ptBr: 'Análise do Tear Arco-Íris', zhTw: '彩虹機構解析' },
    'crystal-structure': { ja: '結晶構造記録', en: 'Crystal Structure Log', es: 'Registro de Estructura Cristalina', ptBr: 'Registro de Estrutura Cristalina', zhTw: '結晶結構紀錄' },
    'crystal-flow':      { ja: '魔力経路記録', en: 'Yumel Conduit Log', es: 'Registro de Flujo de Yumel', ptBr: 'Registro de Fluxo de Yumel', zhTw: '魔力路徑紀錄' },
    'lake-depth':        { ja: '水中機構記録', en: 'Submerged Mechanism Log', es: 'Registro de Mecanismo Sumergido', ptBr: 'Registro de Mecanismo Submerso', zhTw: '水中機構紀錄' },
    'lake-song':         { ja: '貝殻共鳴記録', en: 'Shell Resonance Log', es: 'Registro de Resonancia Marina', ptBr: 'Registro de Ressonância das Conchas', zhTw: '貝殼共鳴紀錄' },
    'garden-clock':      { ja: '月時計構造記録', en: 'Moonclock Structure Log', es: 'Registro del Reloj Lunar', ptBr: 'Registro do Relógio Lunar', zhTw: '月之時鐘結構紀錄' },
    'garden-dream':      { ja: '月夜の夢記録', en: 'Moonlit Dream Log', es: 'Registro de Sueños Lunares', ptBr: 'Registro de Sonhos ao Luar', zhTw: '月夜夢境紀錄' },
    'park-large':        { ja: '大型機構記録', en: 'Grand Mechanism Log', es: 'Registro del Gran Mecanismo', ptBr: 'Registro do Grande Mecanismo', zhTw: '大型機構紀錄' },
    'park-memory':       { ja: '夢の記憶記録', en: 'Dream Memory Log', es: 'Registro de Memorias Oníricas', ptBr: 'Registro de Memórias Oníricas', zhTw: '夢之記憶紀錄' },
    'park-flow':         { ja: '循環機構記録', en: 'Circulation Mechanism Log', es: 'Registro del Ciclo de Sueños', ptBr: 'Registro do Ciclo dos Sonhos', zhTw: '循環機構紀錄' }
  },

  // All 12 Magical Phenomena (1:1 with PHENOMENON_DEFS)
  phenomena: {
    lab_starlight:     { ja: '工房の星粒めぐり', en: 'Workshop Starlight Drift', es: 'Brisa de Polvo Estelar', ptBr: 'Brisa Estelar da Oficina', zhTw: '工房星粒漫遊' },
    lab_harmony:       { ja: 'オルゴールの共鳴音', en: 'Music Box Resonance', es: 'Resonancia de Caja Musical', ptBr: 'Ressonância Musical', zhTw: '音樂盒的共鳴音' },
    lab_crystal_glow:  { ja: '宝石のやさしい光輪', en: 'Gentle Jewel Halo', es: 'Halo Suave de Gemas', ptBr: 'Halo Suave de Gemas', zhTw: '寶石的溫柔光環' },
    lab_dream_mist:    { ja: 'ゆめいろの微光', en: 'Dream-Tinted Shimmer', es: 'Resplandor de Ensueño', ptBr: 'Brilho Cor de Sonho', zhTw: '夢色微光' },
    pollen_glimmer:    { ja: '砂糖花の花粉きらめき', en: 'Sugarflower Pollen Glimmer', es: 'Destello de Polen Dulce', ptBr: 'Brilho do Pólen Doce', zhTw: '砂糖花的花粉微光' },
    starfall:          { ja: '星降りのきらめき', en: 'Starfall Shimmer', es: 'Lluvia de Destellos', ptBr: 'Chuva de Estrelinhas', zhTw: '星降微光' },
    cloud_rainbow:     { ja: 'マシュマロの虹', en: 'Marshmallow Rainbow', es: 'Arcoíris de Algodón', ptBr: 'Arco-Íris de Algodão', zhTw: '棉花糖彩虹' },
    crystal_resonance: { ja: '結晶柱の共鳴光', en: 'Crystal Pillar Resonance', es: 'Resonancia del Pilar Cristal', ptBr: 'Ressonância do Pilar Cristal', zhTw: '結晶柱的共鳴光' },
    singing_bubbles:   { ja: '歌うソーダの泡', en: 'Singing Soda Bubbles', es: 'Burbujas Cantoras', ptBr: 'Bolhas Cantoras de Soda', zhTw: '歌唱的汽水泡泡' },
    moonlight_bloom:   { ja: '月光花の開花光', en: 'Moonflower Bloomlight', es: 'Floración de Luz Lunar', ptBr: 'Floração à Luz Lunar', zhTw: '月光花的綻放光輝' },
    dream_carousel:    { ja: '遊園地の星屑めぐり', en: 'Carousel Stardust Waltz', es: 'Vals Estelar del Carrusel', ptBr: 'Valsa Estelar do Carrossel', zhTw: '遊樂園的星屑漫舞' },
    dream_halo:        { ja: '夢の光輪', en: 'Dream Halo', es: 'Halo de Sueños', ptBr: 'Halo dos Sonhos', zhTw: '夢之光環' }
  },

  // Contests & All Commemorative Titles
  contests: {
    0: { ja: 'リボンの舞踏会', en: 'Ribbon Ball', es: 'Baile de Lazos', ptBr: 'Baile dos Laços', zhTw: '緞帶舞會' },
    1: { ja: '宝石の研究発表', en: 'Gemstone Symposium', es: 'Simposio de Gemas', ptBr: 'Simpósio das Gemas', zhTw: '寶石研究發表會' },
    2: { ja: '月夜の音楽会', en: 'Moonlit Recital', es: 'Recital de Luna', ptBr: 'Recital ao Luar', zhTw: '月夜音樂會' }
  },

  titles: {
    '花冠のともだち': 'Flower-Crown Friend',
    '夢色の舞踏家': 'Dream-Tinted Dancer',
    'きらめき博士': 'Sparkling Scholar',
    '夢結晶の研究者': 'Dream-Crystal Researcher',
    '夜の小さな指揮者': 'Little Conductor of the Night',
    '星空の楽団長': 'Starlit Maestro',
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

  titlesEs: {
    '花冠のともだち': 'Amigo de Corona Floral',
    '夢色の舞踏家': 'Bailarín de Ensueño',
    'きらめき博士': 'Erudito Destellante',
    '夢結晶の研究者': 'Estudioso de Cristal Onírico',
    '夜の小さな指揮者': 'Pequeño Director Nocturno',
    '星空の楽団長': 'Maestro del Cielo Estrellado',
    '新しい研究者': 'Joven Investigador',
    '生命を見つめる者': 'Observador de la Vida',
    '小さな力の調律師': 'Afinador de Dones Suaves',
    '絆を見守る者': 'Guardián de los Lazos',
    '六つの夢を巡る者': 'Viajero de Seis Sueños',
    '記憶を紡ぐ者': 'Tejedor de Recuerdos',
    '夢の循環を知る者': 'Custodio del Ciclo Onírico',
    '最初の魔法観察': 'Primer Destello Mágico',
    '魔法の観察者': 'Observador de Magia Viva',
    '小さな比較研究者': 'Naturalista Comparativo',
    '六地域の観察記録': 'Cronista de Seis Regiones',
    '思い出の研究者': 'Estudioso de Recuerdos',
    '夢の博物誌': 'Naturalista de los Sueños',
    '生命共生研究者': 'Erudito de la Convivencia',
    '未来へ続く研究': 'Investigador del Mañana'
  },

  titlesPtBr: {
    '花冠のともだち': 'Amiga da Coroa de Flores',
    '夢色の舞踏家': 'Dançarina dos Sonhos',
    'きらめき博士': 'Estudiosa Cintilante',
    '夢結晶の研究者': 'Pesquisadora de Cristal Onírico',
    '夜の小さな指揮者': 'Pequena Maestrina da Noite',
    '星空の楽団長': 'Maestrina do Céu Estrelado',
    '新しい研究者': 'Jovem Pesquisadora',
    '生命を見つめる者': 'Observadora da Vida',
    '小さな力の調律師': 'Afinadora de Dons',
    '絆を見守る者': 'Guardiã dos Laços',
    '六つの夢を巡る者': 'Viajante dos Seis Sonhos',
    '記憶を紡ぐ者': 'Tecelã de Memórias',
    '夢の循環を知る者': 'Guardiã do Ciclo Onírico',
    '最初の魔法観察': 'Primeiro Lampejo Mágico',
    '魔法の観察者': 'Observadora da Magia Viva',
    '小さな比較研究者': 'Naturalista Comparativa',
    '六地域の観察記録': 'Cronista das Seis Regiões',
    '思い出の研究者': 'Estudiosa de Lembranças',
    '夢の博物誌': 'Naturalista dos Sonhos',
    '生命共生研究者': 'Estudiosa da Convivência',
    '未来へ続く研究': 'Pesquisadora do Amanhã'
  },

  titlesZhTw: {
    '花冠のともだち': '花冠的好朋友',
    '夢色の舞踏家': '夢色舞者',
    'きらめき博士': '閃耀小博士',
    '夢結晶の研究者': '夢結晶研究者',
    '夜の小さな指揮者': '夜晚的小小指揮家',
    '星空の楽団長': '星空樂團團長',
    '新しい研究者': '新進研究者',
    '生命を見つめる者': '凝望生命之人',
    '小さな力の調律師': '微小力量調律師',
    '絆を見守る者': '守護羈絆之人',
    '六つの夢を巡る者': '巡遊六夢之人',
    '記憶を紡ぐ者': '編織記憶之人',
    '夢の循環を知る者': '洞悉夢之循環者',
    '最初の魔法観察': '初次魔法觀察',
    '魔法の観察者': '魔法觀察者',
    '小さな比較研究者': '小小比較研究者',
    '六地域の観察記録': '六地觀察紀錄者',
    '思い出の研究者': '回憶研究者',
    '夢の博物誌': '夢境博物誌',
    '生命共生研究者': '生命共生研究者',
    '未来へ続く研究': '延續至未來的研究'
  },

  // 18 Advanced Research Task Titles
  researchTasks: {
    L01: { ja: '生命のさまざまな姿', en: 'The Many Forms of Life', es: 'Las mil formas de la vida', ptBr: 'As Muitas Formas da Vida', zhTw: '生命的萬千姿態' },
    L02: { ja: 'それぞれの個性', en: 'Every Companion Unique', es: 'Cada compañero es único', ptBr: 'Cada Companheiro é Único', zhTw: '各自獨特的個性' },
    L03: { ja: '経験が育てる個性', en: 'Individuality Shaped by Experience', es: 'Carácter forjado por la vivencia', ptBr: 'Jeito Moldado pela Vivência', zhTw: '經驗孕育出的個性' },
    A01: { ja: '能力と環境の関係', en: 'Abilities in Dialogue with Nature', es: 'Dones en diálogo con el entorno', ptBr: 'Dons em Diálogo com a Natureza', zhTw: '能力與環境的關係' },
    A02: { ja: '異なる力の組み合わせ', en: 'Complementary Strengths', es: 'Fuerzas que se complementan', ptBr: 'Forças que se Complementam', zhTw: '不同力量的結合' },
    A03: { ja: '共鳴の可能性', en: 'Horizons of Resonance', es: 'Horizontes de la resonancia', ptBr: 'Horizontes da Ressonância', zhTw: '共鳴的可能性' },
    S01: { ja: 'ともに過ごす時間', en: 'Time Shared Together', es: 'Tiempo compartido juntos', ptBr: 'Tempo Partilhado Juntos', zhTw: '共同度過的時光' },
    S02: { ja: '支え合う仲間たち', en: 'Companions Supporting Each Other', es: 'Compañeros que se apoyan', ptBr: 'Companheiros que se Apoiam', zhTw: '彼此扶持的夥伴們' },
    S03: { ja: '関係が育つ過程', en: 'How Bonds Deepen', es: 'Cómo maduran los lazos', ptBr: 'Como os Laços se Aprofundam', zhTw: '關係成長的過程' },
    E01: { ja: '再生した地域の観察', en: 'Observing a Restored Land', es: 'Observar una tierra renacida', ptBr: 'Observar uma Terra Restaurada', zhTw: '再生地域的觀察' },
    E02: { ja: '六地域の役割', en: 'Roles of the Six Regions', es: 'El papel de las seis regiones', ptBr: 'Papéis das Seis Regiões', zhTw: '六大地域的職責' },
    E03: { ja: '環境の変化と生命', en: 'Life Amid Shifting Hours', es: 'Vida entre horas cambiantes', ptBr: 'Vida entre Horas Cambiantes', zhTw: '環境變化與生命' },
    M01: { ja: '夢から生まれる生命', en: 'Life Awakened from Dreams', es: 'Vida nacida de los sueños', ptBr: 'Vida Desperta dos Sonhos', zhTw: '自夢中誕生的生命' },
    M02: { ja: '経験と記録の継続', en: 'Continuity of Experience and Memory', es: 'Continuidad de vivencia y memoria', ptBr: 'Continuidade da Vivência e da Memória', zhTw: '經驗與紀錄的延續' },
    M03: { ja: '生命の継承と新しい誕生', en: 'Inheritance and New Beginnings', es: 'Legado y nuevos comienzos', ptBr: 'Herança e Novos Começos', zhTw: '生命的傳承與全新誕生' },
    C01: { ja: '夢が巡る世界', en: 'A World Where Dreams Flow', es: 'Un mundo donde fluyen los sueños', ptBr: 'Um Mundo Onde os Sonhos Fluem', zhTw: '夢境流轉的世界' },
    C02: { ja: '生命と世界のつながり', en: 'Life and World Intertwined', es: 'Vida y mundo entrelazados', ptBr: 'Vida e Mundo Entrelaçados', zhTw: '生命與世界的連結' },
    C03: { ja: '新しい夢の循環', en: 'A New Dream Cycle', es: 'Un nuevo ciclo de sueños', ptBr: 'Um Novo Ciclo dos Sonhos', zhTw: '全新的夢之循環' }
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
  },

  uiTermsEs: {
    workshop: 'Taller',
    explore: 'Explorar',
    awaken: 'Despertar',
    restore: 'Reparar',
    care: 'Cuidar',
    evolve: 'Evolución',
    dreamFusion: 'Fusión',
    compendium: 'Grimorio',
    researchJournal: 'Diario',
    requests: 'Encargos',
    contests: 'Concurso',
    inventory: 'Bolsa',
    rest: 'Descanso',
    bond: 'Vínculo',
    fatigue: 'Fatiga',
    actionPoints: 'PA',
    titles: 'Títulos',
    achievements: 'Logros',
    settings: 'Ajustes',
    companions: 'Compañeros'
  },

  uiTermsPtBr: {
    workshop: 'Oficina',
    explore: 'Explorar',
    awaken: 'Despertar',
    restore: 'Reparar',
    care: 'Cuidar',
    evolve: 'Evolução',
    dreamFusion: 'Fusão',
    compendium: 'Grimório',
    researchJournal: 'Diário',
    requests: 'Pedidos',
    contests: 'Concurso',
    inventory: 'Bolsa',
    rest: 'Descanso',
    bond: 'Vínculo',
    fatigue: 'Fadiga',
    actionPoints: 'PA',
    titles: 'Títulos',
    achievements: 'Conquistas',
    settings: 'Ajustes',
    companions: 'Companheiros'
  },

  uiTermsZhTw: {
    workshop: '工房',
    explore: '探索',
    awaken: '覺醒',
    restore: '修復',
    care: '培育',
    evolve: '進化',
    dreamFusion: '夢融合',
    compendium: '圖鑑',
    researchJournal: '日誌',
    requests: '委託',
    contests: '發表',
    inventory: '行囊',
    rest: '休息',
    bond: '親密度',
    fatigue: '疲勞',
    actionPoints: '行動力',
    titles: '稱號',
    achievements: '功績',
    settings: '設定',
    companions: '夥伴'
  }
});
