/* ==========================================================================
   YUMEIRO TOY LAB — LIFE SIMULATION BRAZILIAN PORTUGUESE LOCALIZATION (Ver.4.1)
   - Personalities, emotions, workshop actions, social bond tiers,
     workshop objects, ecology descriptors, wild Toymel actions, and care labels.
   ========================================================================== */

export const SIM_PT_BR = Object.freeze({
  personalityKeys: {
    curiosity: 'Curiosidade',
    sociability: 'Sociabilidade',
    activity: 'Vivacidade',
    caution: 'Cautela',
    affection: 'Carinho',
    focus: 'Foco',
    sensitivity: 'Sensibilidade',
    independence: 'Independência'
  },

  personalityTags: {
    '好奇心旺盛': {
      label: 'Curioso',
      blurb: 'Se anima e corre para espiar assim que surge algo novo.',
      action: 'Investigando cantinhos intrigantes'
    },
    '社交的': {
      label: 'Sociável',
      blurb: 'Nada deixa seu dia mais alegre do que estar perto dos amigos.',
      action: 'Cumprimentando e conversando com amigos'
    },
    '遊び好き': {
      label: 'Brincalhão',
      blurb: 'Saltita cheio de energia convidando todos para brincar.',
      action: 'Saltitando e brincando com brinquedos'
    },
    'おっとり': {
      label: 'Tranquilo',
      blurb: 'Aproveita cada tarde em um ritmo calmo e sem pressa.',
      action: 'Relaxando em uma almofada macia'
    },
    '甘えん坊': {
      label: 'Carinhoso',
      blurb: 'Relaxa e sorri na hora sempre que Titi está por perto.',
      action: 'Aconchegando-se perto de Titi'
    },
    '慎重': {
      label: 'Cuidadoso',
      blurb: 'Prefere observar em silêncio de longe antes de se aproximar.',
      action: 'Observando o ambiente com calma'
    },
    'マイペース': {
      label: 'Independente',
      blurb: 'Valoriza seu próprio ritmo suave e seu cantinho sossegado.',
      action: 'Curtindo seu lugar favorito a sós'
    },
    '夢見がち': {
      label: 'Sonhador',
      blurb: 'Encanta-se facilmente com luzes flutuantes, música e magia viva.',
      action: 'Admirando a luz estelar e fenômenos'
    },
    '集中派': {
      label: 'Estudioso',
      blurb: 'Quando algo chama sua atenção, observa tudo com calma e esmero.',
      action: 'Examinando instrumentos e brinquedos antigos'
    }
  },

  emotions: {
    calm: 'Sereno',
    happy: 'Alegre',
    excited: 'Empolgado',
    sleepy: 'Sonolento',
    cozy: 'Acolhido',
    surprised: 'Surpreso',
    shy: 'Tímido',
    curious: 'Curioso',
    focused: 'Concentrado'
  },

  emotionByJa: {
    '穏やか': 'Sereno',
    '楽しい': 'Alegre',
    'わくわく': 'Empolgado',
    '眠たい': 'Sonolento',
    '安心': 'Acolhido',
    '驚き': 'Surpreso',
    '照れ': 'Tímido',
    '好奇心': 'Curioso',
    '集中': 'Concentrado'
  },

  actions: {
    idle: 'Olhando a oficina com tranquilidade',
    look_around: 'Espiando ao redor com olhos curiosos',
    wander: 'Passeando livremente pela oficina',
    sit: 'Sentadinho descansando em paz',
    rest: 'Descansando sem pressa',
    sleep: 'Cochilando em sonhos doces',
    inspect_object: 'Examinando um objeto curioso',
    explore_spot: 'Admirando a luz e a paisagem',
    observe_dome: 'Espiando dentro da redoma de vidro',
    play_toy: 'Brincando alegremente com brinquedos antigos',
    hop: 'Saltitando cheio de animação',
    approach_titi: 'Chegando perto de Titi com carinho',
    snuggle: 'Aconchegando-se em paz',
    social_greet: 'Cumprimentando um companheiro',
    social_play: 'Brincando alegremente com um amigo',
    co_rest: 'Descansando lado a lado com um amigo',
    observe_friend: 'Observando um amigo com carinho',
    watch_phenomenon: 'Encantado com o brilho da magia viva',
    skill_glow: 'Espalhando uma luz suave de guia',
    skill_fly: 'Flutuando levemente pelo ar',
    skill_sing: 'Sussurrando uma canção de ninar',
    skill_magic: 'Tecendo ondas suaves de Yumel',
    skill_sniff: 'Seguindo um aroma doce bem sutil',
    skill_swim: 'Sonhando com águas cintilantes',
    skill_strength: 'Ajeitando peças pesadas da oficina',
    skill_divine: 'Lendo em silêncio sonhos que flutuam'
  },

  actionByJa: {
    'のんびり周囲を眺めている': 'Olhando a oficina com tranquilidade',
    'きょろきょろ見渡している': 'Espiando ao redor com olhos curiosos',
    '工房を気ままに散歩中': 'Passeando livremente pela oficina',
    'ちょこんと座ってひと休み': 'Sentadinho descansando em paz',
    'ゆっくり体を休めている': 'Descansando sem pressa',
    'すやすや夢を見ている': 'Cochilando em sonhos doces',
    '気になる小物を調べている': 'Examinando um objeto curioso',
    '光や景色を観察している': 'Admirando a luz e a paisagem',
    'ガラスドームをのぞいている': 'Espiando dentro da redoma de vidro',
    'おもちゃで楽しく遊んでいる': 'Brincando alegremente com brinquedos antigos',
    'うれしそうに跳ねている': 'Saltitando cheio de animação',
    'ティティのそばへ寄り添っている': 'Chegando perto de Titi com carinho',
    '安心した様子で寄り添っている': 'Aconchegando-se em paz',
    '仲間に挨拶している': 'Cumprimentando um companheiro',
    '仲間と一緒に遊んでいる': 'Brincando alegremente com um amigo',
    '仲間と並んで休んでいる': 'Descansando lado a lado com um amigo',
    '仲間の様子をそっと見ている': 'Observando um amigo com carinho',
    '魔法のきらめきに見とれている': 'Encantado com o brilho da magia viva',
    'やさしい光を灯している': 'Espalhando uma luz suave de guia',
    'ふわっと宙を舞っている': 'Flutuando levemente pelo ar',
    '小さな子守歌を奏でている': 'Sussurrando uma canção de ninar',
    'ふしぎな魔力を巡らせている': 'Tecendo ondas suaves de Yumel',
    '甘い香りをたどって調査中': 'Seguindo um aroma doce bem sutil',
    '水辺の夢を思い浮かべている': 'Sonhando com águas cintilantes',
    '小物をよいしょと整えている': 'Ajeitando peças pesadas da oficina',
    '静かに夢占いをしている': 'Lendo em silêncio sonhos que flutuam',
    '穏やかに過ごしている': 'Passando um instante tranquilo',
    '気ままに過ごす': 'Caminhando no próprio ritmo',
    'まだ探し中': 'Ainda descobrindo seu favorito',
    '周囲を見渡す': 'Observando a oficina ao redor'
  },

  socialLabels: {
    'まだこれから': 'Recém-conhecidos',
    '顔なじみ': 'Rosto familiar',
    '仲良くなりかけ': 'Se aproximando',
    'よく一緒にいる仲間': 'Sempre juntos',
    '気の合う仲間': 'Alma afinada',
    '遊び仲間': 'Parceiro de brincadeira',
    '安心できる仲間': 'Amigo acolhedor',
    '信頼できる探索仲間': 'Parceiro de trilha',
    '大切な親友': 'Melhor amigo'
  },

  objects: {
    belljar: 'Redoma de Vidro',
    workbench: 'Bancada de Pesquisa',
    cushion: 'Almofada de Veludo',
    toyshelf: 'Estante de Brinquedos',
    musicbox: 'Caixinha de Música',
    window_light: 'Luz do Vitral',
    magic_apparatus: 'Alambique Arcano',
    crystal_dish: 'Prato de Gemas',
    lantern: 'Lanterna Aconchegante',
    titi_spot: 'Perto da Titi'
  },

  objectByJa: {
    'ガラスドーム': 'Redoma de Vidro',
    '研究机': 'Bancada de Pesquisa',
    'ベルベットクッション': 'Almofada de Veludo',
    '玩具棚': 'Estante de Brinquedos',
    'オルゴール小箱': 'Caixinha de Música',
    'ステンドグラスの光だまり': 'Luz do Vitral',
    '魔法蒸留装置': 'Alambique Arcano',
    '宝石皿': 'Prato de Gemas',
    'ランタンの灯り': 'Lanterna Aconchegante',
    'ティティのそば': 'Perto da Titi',
    'まだ探し中': 'Ainda explorando'
  },

  wildActions: {
    roam: 'Passeando livremente pela região',
    rest: 'Descansando confortável em silêncio',
    observe: 'Observando Titi e seus amigos com curiosidade gentil',
    react_env: 'Apreciando alegremente a luz dos sonhos do lugar',
    social: 'Aproximando-se para cumprimentar um companheiro vizinho'
  },

  ecologyStatus: {
    dreamHigh: 'Fluindo em abundância',
    dreamMid: 'Transbordando suavemente',
    dreamLow: 'Despertando aos poucos',
    dreamRest: 'Adormecido de leve',
    wildHigh: 'Encontros animados',
    wildMid: 'Passeando em liberdade',
    wildLow: 'Descansando à sombra',
    resHigh: 'Cintilando em fartura',
    resMid: 'Respirando em calma',
    resLow: 'Reunindo forças em silêncio'
  },

  careActionLabels: {
    'おやつ': 'Petisco',
    '遊ぶ': 'Brincar',
    '力の訓練': 'Treino de Força',
    '魔力の訓練': 'Treino de Magia',
    '研究補助': 'Ajuda na Pesquisa',
    'お手入れ': 'Cuidado Suave'
  }
});
