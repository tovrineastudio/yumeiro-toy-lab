/* ==========================================================================
   YUMEIRO TOY LAB — OFFICIAL FOUR-LANGUAGE LOCALIZATION GLOSSARY (ja / en / es / pt-BR)
   - Single source of truth for canonical worldbuilding terms, characters,
     32 Toymel species, 6 regions, 44 map locations, 11 prototype toys,
     31 materials, 6 attributes, 8 abilities, 5 stats, 13 regional records,
     12 missions, 3 contests, 18 advanced research tasks, 12 magical phenomena,
     15 achievements & commemorative titles, and core UI terminology.
   - Tone: Cozy Fantasy × Antique Toys × Living Magic (US English, Neutral
     Spanish, and Brazilian Portuguese).
   - Pluralization rule: "Toymel" is invariant in plural ("one Toymel", "three Toymel" /
     "un Toymel", "los Toymel" / "um Toymel", "os Toymel"), preserving dignity as living beings.
   ========================================================================== */

export const OFFICIAL_GLOSSARY = Object.freeze({
  meta: {
    version: '4.1',
    locales: ['ja', 'en-US', 'es', 'pt-BR'],
    titleJa: 'ゆめいろトイラボ',
    titleEn: 'YUMEIRO TOY LAB',
    titleEs: 'YUMEIRO TOY LAB',
    titlePtBr: 'YUMEIRO TOY LAB',
    taglineEn: 'A cozy fantasy RPG about restoring forgotten toys, befriending magical creatures, and exploring a world woven from dreams.',
    taglineEs: 'Un RPG de fantasía acogedora sobre restaurar juguetes olvidados, hacer amistad con seres mágicos y explorar un mundo tejido de sueños.',
    taglinePtBr: 'Um RPG de fantasia aconchegante sobre restaurar brinquedos esquecidos, fazer amizade com seres mágicos e explorar um mundo tecido de sonhos.',
    studio: 'Tovrinea Studio',
    url: 'https://tovrineastudio.github.io/yumeiro-toy-lab/',
    toymelPluralPolicy: 'Invariant plural: "Toymel" (EN/ES/PT-BR). Never "monsters", "pets", "monstruos", "mascotas", or "monstros".'
  },

  worldTerms: {
    title: { ja: 'ゆめいろトイラボ', en: 'YUMEIRO TOY LAB', es: 'YUMEIRO TOY LAB', ptBr: 'YUMEIRO TOY LAB' },
    world: { ja: 'ユメリア', en: 'Yumelia', es: 'Yumelia', ptBr: 'Yumelia' },
    energy: { ja: 'ユメル', en: 'Yumel', es: 'Yumel', ptBr: 'Yumel' },
    creature: { ja: 'トイメル', en: 'Toymel', es: 'Toymel', ptBr: 'Toymel' },
    protagonist: { ja: 'ティティ・メルレット', en: 'Titi Merlette', es: 'Titi Merlette', ptBr: 'Titi Merlette' },
    protagonistShort: { ja: 'ティティ', en: 'Titi', es: 'Titi', ptBr: 'Titi' },
    grandmother: { ja: 'セレスティア・メルレット', en: 'Celestia Merlette', es: 'Celestia Merlette', ptBr: 'Celestia Merlette' },
    grandmotherShort: { ja: 'セレスティア', en: 'Celestia', es: 'Celestia', ptBr: 'Celestia' },
    workshop: { ja: '星屑工房', en: 'Stardust Workshop', es: 'Taller Estelar', ptBr: 'Oficina Estelar' },
    dreamCore: { ja: '夢の核', en: 'Dream Core', es: 'Núcleo de Sueño', ptBr: 'Núcleo de Sonho' },
    heartKey: { ja: 'ハートの魔法鍵', en: 'Enchanted Heart Key', es: 'Llave Corazón Mágica', ptBr: 'Chave Coração Mágica' },
    greatSeal: { ja: '大封夢', en: 'The Great Dreamseal', es: 'El Gran Sello Onírico', ptBr: 'Grande Selo Onírico' },
    dreamEcho: { ja: '夢の残響', en: 'Dream Echo', es: 'Eco de Sueño', ptBr: 'Eco de Sonho' },
    livingHarmony: { ja: '生命共生研究', en: 'Studies in Living Harmony', es: 'Estudios de Convivencia', ptBr: 'Estudos de Convivência' },
    dreamCycle: { ja: '夢の循環', en: 'Dream Cycle', es: 'Ciclo de Sueños', ptBr: 'Ciclo dos Sonhos' },
    grandMainspring: { ja: '夢の大ぜんまい', en: 'The Grand Dream Mainspring', es: 'Gran Resorte de los Sueños', ptBr: 'Grande Mola dos Sonhos' },
    memoryAlbum: { ja: '思い出アルバム', en: 'Memory Album', es: 'Álbum de Recuerdos', ptBr: 'Álbum de Memórias' },
    phenomenaCompendium: { ja: '魔法現象図鑑', en: 'Magical Phenomena Compendium', es: 'Guía de Fenómenos Mágicos', ptBr: 'Guia de Fenômenos Mágicos' },
    monograph: { ja: '小さな生命共生研究書', en: 'A Little Book of Living Harmony', es: 'Pequeño Tratado de Convivencia', ptBr: 'Pequeno Tratado de Convivência' },
    dreamFusion: { ja: '夢融合', en: 'Dream Fusion', es: 'Fusión Onírica', ptBr: 'Fusão Onírica' },
    newDreamEra: { ja: '新夢時代', en: 'New Era of Dreams', es: 'Nueva Era de Sueños', ptBr: 'Nova Era dos Sonhos' },
    themeSentence: {
      ja: '大切にすることと、自由に生きられることは両立できる。',
      en: 'Cherishing a life and giving it the freedom to grow can go hand in hand.',
      es: 'Cuidar con cariño a un ser y dejarlo vivir con libertad pueden ir de la mano.',
      ptBr: 'Cuidar com carinho de uma vida e deixá-la viver em liberdade podem caminhar juntos.'
    },
    endingKeyLine: {
      ja: '前任者が夢を閉じ込めたのは、忘れられた玩具を守るため。これからは夢がどこへでも帰れるよ。',
      en: 'She sealed the dreams away to protect the forgotten toys. But now, those dreams are free to find their way home, wherever that may be.',
      es: 'Ella selló los sueños para proteger a los juguetes olvidados. Desde ahora, los sueños podrán volver a casa, estén donde estén.',
      ptBr: 'Ela selou os sonhos para proteger os brinquedos esquecidos. Agora, os sonhos podem voltar para casa, onde quer que ela esteja.'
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

  // All 32 Official Toymel Species (proper fantasy names preserved consistently across EN / ES / PT-BR)
  species: {
    por:   { ja: 'ポルル', en: 'Poruru', es: 'Poruru', ptBr: 'Poruru' },
    pap:   { ja: 'パピュロン', en: 'Papillon', es: 'Papillon', ptBr: 'Papillon' },
    mel:   { ja: 'メロロ', en: 'Meloro', es: 'Meloro', ptBr: 'Meloro' },
    cot:   { ja: 'コットンラビ', en: 'Cottonlabi', es: 'Cottonlabi', ptBr: 'Cottonlabi' },
    ber:   { ja: 'ベリーチェ', en: 'Berriche', es: 'Berriche', ptBr: 'Berriche' },
    lun:   { ja: 'ルナリエ', en: 'Lunarie', es: 'Lunarie', ptBr: 'Lunarie' },
    pri:   { ja: 'プリズメル', en: 'Prismel', es: 'Prismel', ptBr: 'Prismel' },
    ete:   { ja: 'エテルナラビ', en: 'Eternalabi', es: 'Eternalabi', ptBr: 'Eternalabi' },
    mia:   { ja: 'ミャロット', en: 'Myalotte', es: 'Myalotte', ptBr: 'Myalotte' },
    noa:   { ja: 'ノワリル', en: 'Noiril', es: 'Noiril', ptBr: 'Noiril' },
    mim:   { ja: 'ミモレット', en: 'Mimolette', es: 'Mimolette', ptBr: 'Mimolette' },
    vel:   { ja: 'ベルパフ', en: 'Bell Puff', es: 'Bell Puff', ptBr: 'Bell Puff' },
    arc:   { ja: 'アルクィル', en: 'Arquill', es: 'Arquill', ptBr: 'Arquill' },
    gem:   { ja: 'ジェミナ', en: 'Gemina', es: 'Gemina', ptBr: 'Gemina' },
    gran:  { ja: 'グラニット', en: 'Granitte', es: 'Granitte', ptBr: 'Granitte' },
    mer:   { ja: 'メルシェル', en: 'Merchelle', es: 'Merchelle', ptBr: 'Merchelle' },
    ros:   { ja: 'ロゼリカ', en: 'Roselica', es: 'Roselica', ptBr: 'Roselica' },
    sod:   { ja: 'ソーダリウム', en: 'Sodarium', es: 'Sodarium', ptBr: 'Sodarium' },
    opal:  { ja: 'オパリュン', en: 'Opalyun', es: 'Opalyun', ptBr: 'Opalyun' },
    mira:  { ja: 'ミラネージュ', en: 'Miraneige', es: 'Miraneige', ptBr: 'Miraneige' },
    cres:  { ja: 'セレネティア', en: 'Selenetia', es: 'Selenetia', ptBr: 'Selenetia' },
    tock:  { ja: 'トキベル', en: 'Tokibell', es: 'Tokibell', ptBr: 'Tokibell' },
    reine: { ja: 'レーヌメモリア', en: 'Reine Memoria', es: 'Reine Memoria', ptBr: 'Reine Memoria' },
    coro:  { ja: 'コロパピ', en: 'Coropapi', es: 'Coropapi', ptBr: 'Coropapi' },
    pors:  { ja: 'ポルラステラ', en: 'Porla Stella', es: 'Porla Stella', ptBr: 'Porla Stella' },
    pord:  { ja: 'ポルラノクタ', en: 'Porla Nocta', es: 'Porla Nocta', ptBr: 'Porla Nocta' },
    pape:  { ja: 'パピュシエル', en: 'Papiciel', es: 'Papiciel', ptBr: 'Papiciel' },
    mele:  { ja: 'メロロカンタータ', en: 'Meloro Cantata', es: 'Meloro Cantata', ptBr: 'Meloro Cantata' },
    miae:  { ja: 'ミャロフルール', en: 'Myafleur', es: 'Myafleur', ptBr: 'Myafleur' },
    geme:  { ja: 'ジェムオーロラ', en: 'Gem Aurora', es: 'Gem Aurora', ptBr: 'Gem Aurora' },
    fusea: { ja: 'オーロラポルカ', en: 'Aurora Polka', es: 'Aurora Polka', ptBr: 'Aurora Polka' },
    fuseb: { ja: 'シレーヌルナ', en: 'Sirene Luna', es: 'Sirene Luna', ptBr: 'Sirene Luna' }
  },

  // All 6 Exploration Regions & 44 Map Nodes
  areas: {
    0: {
      ja: 'こんぺいとうの森',
      en: 'Sugarstar Forest',
      es: 'Bosque Dulceestrella',
      ptBr: 'Floresta Estrela-Doce',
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
      }
    },
    1: {
      ja: 'マシュマロ雲海',
      en: 'Marshmallow Cloudsea',
      es: 'Mar de Nubes Algodón',
      ptBr: 'Mar de Nuvens Algodão',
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
      }
    },
    2: {
      ja: 'ジュエルクリスタル洞窟',
      en: 'Jewelglow Caverns',
      es: 'Gruta de Gemas',
      ptBr: 'Gruta das Gemas',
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
      }
    },
    3: {
      ja: '人魚のソーダ湖',
      en: "Mermaid's Soda Lake",
      es: 'Lago Soda de Sirenas',
      ptBr: 'Lago Soda das Sereias',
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
      }
    },
    4: {
      ja: '月うさぎの花園',
      en: 'Moonhare Garden',
      es: 'Jardín Conejo Lunar',
      ptBr: 'Jardim Coelho Lunar',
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
      }
    },
    5: {
      ja: '忘れられた夢の遊園地',
      en: 'Amusement Park of Forgotten Dreams',
      es: 'Feria de Sueños Olvidados',
      ptBr: 'Parque dos Sonhos Esquecidos',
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
      }
    }
  },

  // All 11 Prototype Toys
  toys: {
    rabbit: { ja: '星飾りのうさぎ', en: 'Star-Ribbon Rabbit', es: 'Conejo Lazo Estelar', ptBr: 'Coelho Laço Estelar' },
    pup:    { ja: '蝶羽のゼンマイ犬', en: 'Butterfly-Wing Clockwork Pup', es: 'Perrito de Cuerda Alado', ptBr: 'Cachorrinho de Corda Alado' },
    bear:   { ja: 'ハートのくま', en: 'Heart-Key Bear', es: 'Osito Llave Corazón', ptBr: 'Ursinho Chave Coração' },
    cat:    { ja: '忘れられた仔猫', en: 'Forgotten Kitten', es: 'Gatito Olvidado', ptBr: 'Gatinho Esquecido' },
    bird:   { ja: '羽飾りの小鳥', en: 'Plumed Songbird', es: 'Pajarito de Plumas', ptBr: 'Passarinho Emplumado' },
    wand:   { ja: 'ひび割れた星杖', en: 'Cracked Star Wand', es: 'Varita Estelar Agrietada', ptBr: 'Varinha Estelar Rachada' },
    doll:   { ja: '泡色のビスクドール', en: 'Bubble-Tinted Bisque Doll', es: 'Muñeca de Porcelana Burbuja', ptBr: 'Boneca de Porcelana Bolha' },
    globe:  { ja: '貝殻のスノードーム', en: 'Seashell Snow Globe', es: 'Bola de Nieve Caracola', ptBr: 'Globo de Neve Concha' },
    mirror: { ja: '月影の手鏡', en: 'Moonshadow Hand Mirror', es: 'Espejo de Sombra Lunar', ptBr: 'Espelho de Sombra Lunar' },
    clock:  { ja: '止まった人形時計', en: 'Halted Figurine Clock', es: 'Reloj de Figurita Parado', ptBr: 'Relógio de Estatueta Parado' },
    royal:  { ja: '記憶を抱くうさぎ', en: 'Memory-Keeping Rabbit', es: 'Conejo Guardamemorias', ptBr: 'Coelho Guardião de Memórias' }
  },

  // All 31 Materials
  materials: {
    cotton:      { ja: '夢の綿', en: 'Dream Cotton', es: 'Algodón de Sueño', ptBr: 'Algodão de Sonho' },
    thread:      { ja: '白い糸', en: 'White Thread', es: 'Hilo Blanco', ptBr: 'Linha Branca' },
    silver:      { ja: '銀の糸', en: 'Silver Thread', es: 'Hilo de Plata', ptBr: 'Fio de Prata' },
    dust:        { ja: '星屑', en: 'Stardust', es: 'Polvo Estelar', ptBr: 'Poeira Estelar' },
    sugar:       { ja: '砂糖結晶', en: 'Sugar Crystal', es: 'Cristal de Azúcar', ptBr: 'Cristal de Açúcar' },
    berry:       { ja: '苺宝石', en: 'Berry Gem', es: 'Gema de Fresa', ptBr: 'Gema de Morango' },
    gear:        { ja: '小さな歯車', en: 'Tiny Gear', es: 'Engranaje Pequeño', ptBr: 'Engrenagem Pequena' },
    fluff:       { ja: '雲の綿毛', en: 'Cloud Fluff', es: 'Vellón de Nube', ptBr: 'Pluma de Nuvem' },
    rain:        { ja: '虹のしずく', en: 'Rainbow Dewdrop', es: 'Gota de Arcoíris', ptBr: 'Gota de Arco-Íris' },
    feather:     { ja: '羽の結晶', en: 'Feather Crystal', es: 'Cristal de Pluma', ptBr: 'Cristal de Pena' },
    wind:        { ja: '風の歯車', en: 'Wind Gear', es: 'Engranaje de Viento', ptBr: 'Engrenagem do Vento' },
    quartz:      { ja: '透明な宝石', en: 'Clear Quartz', es: 'Cuarzo Claro', ptBr: 'Quartzo Claro' },
    metal:       { ja: '魔法金属', en: 'Arcane Alloy', es: 'Metal Arcano', ptBr: 'Metal Arcano' },
    glow:        { ja: '光の結晶', en: 'Luminous Crystal', es: 'Cristal Luminoso', ptBr: 'Cristal Luminoso' },
    chip:        { ja: '宝石の欠片', en: 'Gem Shard', es: 'Fragmento de Gema', ptBr: 'Estilhaço de Gema' },
    pearl:       { ja: '真珠', en: 'Pearl', es: 'Perla', ptBr: 'Pérola' },
    foam:        { ja: '泡の結晶', en: 'Bubble Crystal', es: 'Cristal de Burbuja', ptBr: 'Cristal de Bolha' },
    aqua:        { ja: '海色の宝石', en: 'Sea-Tint Gem', es: 'Gema Aguamarina', ptBr: 'Gema Água-Marinha' },
    shell:       { ja: '歌う貝殻', en: 'Singing Shell', es: 'Caracola Cantora', ptBr: 'Concha Cantora' },
    moon:        { ja: '月光花', en: 'Moonflower', es: 'Flor de Luna', ptBr: 'Flor-da-Lua' },
    moonpearl:   { ja: '銀の真珠', en: 'Silver Pearl', es: 'Perla Plateada', ptBr: 'Pérola Prateada' },
    dew:         { ja: '夜の雫', en: 'Night Dew', es: 'Rocío Nocturno', ptBr: 'Orvalho Noturno' },
    pollen:      { ja: '夢の花粉', en: 'Dream Pollen', es: 'Polen de Sueño', ptBr: 'Pólen de Sonho' },
    phantom:     { ja: '幻の歯車', en: 'Phantom Gear', es: 'Engranaje Ilusorio', ptBr: 'Engrenagem Ilusória' },
    eternal:     { ja: '永遠の夢結晶', en: 'Eternal Dream Crystal', es: 'Cristal Onírico Eterno', ptBr: 'Cristal Onírico Eterno' },
    heart:       { ja: '虹の心臓石', en: 'Prism Heartstone', es: 'Piedra Corazón Iris', ptBr: 'Pedra Coração Prisma' },
    angel:       { ja: '天使の羽', en: 'Angel Feather', es: 'Pluma Celestial', ptBr: 'Pena Celestial' },
    dreamthread: { ja: '七色の夢糸', en: 'Iridescent Dreamthread', es: 'Hilo Onírico Iris', ptBr: 'Fio Onírico Arco-Íris' },
    star:        { ja: '星の結晶', en: 'Star Crystal', es: 'Cristal Estelar', ptBr: 'Cristal Estelar' },
    prism:       { ja: 'プリズム結晶', en: 'Prism Crystal', es: 'Cristal Prisma', ptBr: 'Cristal Prisma' },
    cloth:       { ja: '特殊な修復布', en: 'Fine Mending Cloth', es: 'Tela de Restauración', ptBr: 'Tecido de Restauração' }
  },

  // All 13 Regional Research Records
  regionalRecords: {
    'forest-material':   { ja: '森の素材調査', en: 'Forest Material Survey', es: 'Estudio de Materiales del Bosque', ptBr: 'Estudo de Materiais da Floresta' },
    'forest-ecology':    { ja: '森の生態調査', en: 'Forest Ecology Survey', es: 'Estudio Ecológico del Bosque', ptBr: 'Estudo Ecológico da Floresta' },
    'cloud-wind':        { ja: '風の経路記録', en: 'Wind Current Log', es: 'Registro de Corrientes de Viento', ptBr: 'Registro de Correntes de Vento' },
    'cloud-rainbow':     { ja: '虹の機構解析', en: 'Rainbow Loom Analysis', es: 'Análisis del Telar Arcoíris', ptBr: 'Análise do Tear Arco-Íris' },
    'crystal-structure': { ja: '結晶構造記録', en: 'Crystal Structure Log', es: 'Registro de Estructura Cristalina', ptBr: 'Registro de Estrutura Cristalina' },
    'crystal-flow':      { ja: '魔力経路記録', en: 'Yumel Conduit Log', es: 'Registro de Flujo de Yumel', ptBr: 'Registro de Fluxo de Yumel' },
    'lake-depth':        { ja: '水中機構記録', en: 'Submerged Mechanism Log', es: 'Registro de Mecanismo Sumergido', ptBr: 'Registro de Mecanismo Submerso' },
    'lake-song':         { ja: '貝殻共鳴記録', en: 'Shell Resonance Log', es: 'Registro de Resonancia Marina', ptBr: 'Registro de Ressonância das Conchas' },
    'garden-clock':      { ja: '月時計構造記録', en: 'Moonclock Structure Log', es: 'Registro del Reloj Lunar', ptBr: 'Registro do Relógio Lunar' },
    'garden-dream':      { ja: '月夜の夢記録', en: 'Moonlit Dream Log', es: 'Registro de Sueños Lunares', ptBr: 'Registro de Sonhos ao Luar' },
    'park-large':        { ja: '大型機構記録', en: 'Grand Mechanism Log', es: 'Registro del Gran Mecanismo', ptBr: 'Registro do Grande Mecanismo' },
    'park-memory':       { ja: '夢の記憶記録', en: 'Dream Memory Log', es: 'Registro de Memorias Oníricas', ptBr: 'Registro de Memórias Oníricas' },
    'park-flow':         { ja: '循環機構記録', en: 'Circulation Mechanism Log', es: 'Registro del Ciclo de Sueños', ptBr: 'Registro do Ciclo dos Sonhos' }
  },

  // All 12 Magical Phenomena (1:1 with PHENOMENON_DEFS)
  phenomena: {
    lab_starlight:     { ja: '工房の星粒めぐり', en: 'Workshop Starlight Drift', es: 'Brisa de Polvo Estelar', ptBr: 'Brisa Estelar da Oficina' },
    lab_harmony:       { ja: 'オルゴールの共鳴音', en: 'Music Box Resonance', es: 'Resonancia de Caja Musical', ptBr: 'Ressonância Musical' },
    lab_crystal_glow:  { ja: '宝石のやさしい光輪', en: 'Gentle Jewel Halo', es: 'Halo Suave de Gemas', ptBr: 'Halo Suave de Gemas' },
    lab_dream_mist:    { ja: 'ゆめいろの微光', en: 'Dream-Tinted Shimmer', es: 'Resplandor de Ensueño', ptBr: 'Brilho Cor de Sonho' },
    pollen_glimmer:    { ja: '砂糖花の花粉きらめき', en: 'Sugarflower Pollen Glimmer', es: 'Destello de Polen Dulce', ptBr: 'Brilho do Pólen Doce' },
    starfall:          { ja: '星降りのきらめき', en: 'Starfall Shimmer', es: 'Lluvia de Destellos', ptBr: 'Chuva de Estrelinhas' },
    cloud_rainbow:     { ja: 'マシュマロの虹', en: 'Marshmallow Rainbow', es: 'Arcoíris de Algodón', ptBr: 'Arco-Íris de Algodão' },
    crystal_resonance: { ja: '結晶柱の共鳴光', en: 'Crystal Pillar Resonance', es: 'Resonancia del Pilar Cristal', ptBr: 'Ressonância do Pilar Cristal' },
    singing_bubbles:   { ja: '歌うソーダの泡', en: 'Singing Soda Bubbles', es: 'Burbujas Cantoras', ptBr: 'Bolhas Cantoras de Soda' },
    moonlight_bloom:   { ja: '月光花の開花光', en: 'Moonflower Bloomlight', es: 'Floración de Luz Lunar', ptBr: 'Floração à Luz Lunar' },
    dream_carousel:    { ja: '遊園地の星屑めぐり', en: 'Carousel Stardust Waltz', es: 'Vals Estelar del Carrusel', ptBr: 'Valsa Estelar do Carrossel' },
    dream_halo:        { ja: '夢の光輪', en: 'Dream Halo', es: 'Halo de Sueños', ptBr: 'Halo dos Sonhos' }
  },

  // Contests & All Commemorative Titles
  contests: {
    0: { ja: 'リボンの舞踏会', en: 'Ribbon Ball', es: 'Baile de Lazos', ptBr: 'Baile dos Laços' },
    1: { ja: '宝石の研究発表', en: 'Gemstone Symposium', es: 'Simposio de Gemas', ptBr: 'Simpósio das Gemas' },
    2: { ja: '月夜の音楽会', en: 'Moonlit Recital', es: 'Recital de Luna', ptBr: 'Recital ao Luar' }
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

  // 18 Advanced Research Task Titles
  researchTasks: {
    L01: { ja: '生命のさまざまな姿', en: 'The Many Forms of Life', es: 'Las mil formas de la vida', ptBr: 'As Muitas Formas da Vida' },
    L02: { ja: 'それぞれの個性', en: 'Every Companion Unique', es: 'Cada compañero es único', ptBr: 'Cada Companheiro é Único' },
    L03: { ja: '経験が育てる個性', en: 'Individuality Shaped by Experience', es: 'Carácter forjado por la vivencia', ptBr: 'Jeito Moldado pela Vivência' },
    A01: { ja: '能力と環境の関係', en: 'Abilities in Dialogue with Nature', es: 'Dones en diálogo con el entorno', ptBr: 'Dons em Diálogo com a Natureza' },
    A02: { ja: '異なる力の組み合わせ', en: 'Complementary Strengths', es: 'Fuerzas que se complementan', ptBr: 'Forças que se Complementam' },
    A03: { ja: '共鳴の可能性', en: 'Horizons of Resonance', es: 'Horizontes de la resonancia', ptBr: 'Horizontes da Ressonância' },
    S01: { ja: 'ともに過ごす時間', en: 'Time Shared Together', es: 'Tiempo compartido juntos', ptBr: 'Tempo Partilhado Juntos' },
    S02: { ja: '支え合う仲間たち', en: 'Companions Supporting Each Other', es: 'Compañeros que se apoyan', ptBr: 'Companheiros que se Apoiam' },
    S03: { ja: '関係が育つ過程', en: 'How Bonds Deepen', es: 'Cómo maduran los lazos', ptBr: 'Como os Laços se Aprofundam' },
    E01: { ja: '再生した地域の観察', en: 'Observing a Restored Land', es: 'Observar una tierra renacida', ptBr: 'Observar uma Terra Restaurada' },
    E02: { ja: '六地域の役割', en: 'Roles of the Six Regions', es: 'El papel de las seis regiones', ptBr: 'Papéis das Seis Regiões' },
    E03: { ja: '環境の変化と生命', en: 'Life Amid Shifting Hours', es: 'Vida entre horas cambiantes', ptBr: 'Vida entre Horas Cambiantes' },
    M01: { ja: '夢から生まれる生命', en: 'Life Awakened from Dreams', es: 'Vida nacida de los sueños', ptBr: 'Vida Desperta dos Sonhos' },
    M02: { ja: '経験と記録の継続', en: 'Continuity of Experience and Memory', es: 'Continuidad de vivencia y memoria', ptBr: 'Continuidade da Vivência e da Memória' },
    M03: { ja: '生命の継承と新しい誕生', en: 'Inheritance and New Beginnings', es: 'Legado y nuevos comienzos', ptBr: 'Herança e Novos Começos' },
    C01: { ja: '夢が巡る世界', en: 'A World Where Dreams Flow', es: 'Un mundo donde fluyen los sueños', ptBr: 'Um Mundo Onde os Sonhos Fluem' },
    C02: { ja: '生命と世界のつながり', en: 'Life and World Intertwined', es: 'Vida y mundo entrelazados', ptBr: 'Vida e Mundo Entrelaçados' },
    C03: { ja: '新しい夢の循環', en: 'A New Dream Cycle', es: 'Un nuevo ciclo de sueños', ptBr: 'Um Novo Ciclo dos Sonhos' }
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
  }
});
