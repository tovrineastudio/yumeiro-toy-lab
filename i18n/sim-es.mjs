/* ==========================================================================
   YUMEIRO TOY LAB — LIFE SIMULATION SPANISH LOCALIZATION (es)
   - Personalities, emotions, workshop actions, social bond tiers,
     workshop objects, memory log descriptions, ecology descriptors,
     and wild Toymel interaction text.
   ========================================================================== */

export const SIM_ES = Object.freeze({
  personalityKeys: {
    curiosity: 'Curiosidad',
    sociability: 'Sociabilidad',
    activity: 'Vivacidad',
    caution: 'Prudencia',
    affection: 'Afecto',
    focus: 'Concentración',
    sensitivity: 'Sensibilidad',
    independence: 'Independencia'
  },

  personalityTags: {
    '好奇心旺盛': {
      label: 'Curioso',
      blurb: 'Se ilumina y se acerca al trote en cuanto aparece algo nuevo.',
      action: 'Explorando rincones llamativos'
    },
    '社交的': {
      label: 'Sociable',
      blurb: 'Nada le alegra más que pasar ratos animados junto a sus amigos.',
      action: 'Saludando y charlando con amigos'
    },
    '遊び好き': {
      label: 'Juguetón',
      blurb: 'Brinca con entusiasmo e invita a todos a jugar un rato.',
      action: 'Saltando y jugando con juguetes'
    },
    'おっとり': {
      label: 'Sereno',
      blurb: 'Avanza sin prisas, disfrutando de cada tarde con calma.',
      action: 'Descansando en un cojín suave'
    },
    '甘えん坊': {
      label: 'Cariñoso',
      blurb: 'Se relaja y sonríe con ternura siempre que Titi está cerca.',
      action: 'Acurrucándose junto a Titi'
    },
    '慎重': {
      label: 'Prudente',
      blurb: 'Prefiere observar con calma desde lejos antes de acercarse.',
      action: 'Observando el entorno en calma'
    },
    'マイペース': {
      label: 'A su ritmo',
      blurb: 'Atesora su propio compás sereno y su rincón tranquilo.',
      action: 'Disfrutando su rincón favorito'
    },
    '夢見がち': {
      label: 'Soñador',
      blurb: 'Queda fascinado ante luces suaves, melodías y magia viva.',
      action: 'Contemplando destellos y fenómenos'
    },
    '集中派': {
      label: 'Aplicado',
      blurb: 'Cuando algo le intriga, lo examina con paciencia y esmero.',
      action: 'Examinando frascos y juguetes'
    }
  },

  emotions: {
    calm: 'Sereno',
    happy: 'Alegre',
    excited: 'Entusiasmado',
    sleepy: 'Soñoliento',
    cozy: 'A gusto',
    surprised: 'Sorprendido',
    shy: 'Tímido',
    curious: 'Curioso',
    focused: 'Concentrado'
  },

  emotionByJa: {
    '穏やか': 'Sereno',
    '楽しい': 'Alegre',
    'わくわく': 'Entusiasmado',
    '眠たい': 'Soñoliento',
    '安心': 'A gusto',
    '驚き': 'Sorprendido',
    '照れ': 'Tímido',
    '好奇心': 'Curioso',
    '集中': 'Concentrado'
  },

  actions: {
    idle: 'Contempla el taller en paz',
    look_around: 'Mira alrededor con viva curiosidad',
    wander: 'Pasea a su aire por el taller',
    sit: 'Se sienta tranquilo a tomar aire',
    rest: 'Descansa sin ninguna prisa',
    sleep: 'Dormita entre sueños dulces',
    inspect_object: 'Examina un objeto curioso',
    explore_spot: 'Admira la luz y los reflejos',
    observe_dome: 'Se asoma a la campana de vidrio',
    play_toy: 'Juega feliz con juguetes antiguos',
    hop: 'Da saltitos lleno de alegría',
    approach_titi: 'Se acerca feliz junto a Titi',
    snuggle: 'Se acurruca con tranquila confianza',
    social_greet: 'Saluda a otro compañero',
    social_play: 'Juega alegremente con un amigo',
    co_rest: 'Descansa lado a lado con un amigo',
    observe_friend: 'Observa en silencio a un compañero',
    watch_phenomenon: 'Admira la magia viva que brilla',
    skill_glow: 'Enciende una luz suave y guía',
    skill_fly: 'Flota suavemente por el aire',
    skill_sing: 'Tararea una nana serena',
    skill_magic: 'Teje ondas suaves de Yumel',
    skill_sniff: 'Sigue un aroma dulce y sutil',
    skill_swim: 'Sueña con aguas cristalinas',
    skill_strength: 'Ordena piezas pesadas del taller',
    skill_divine: 'Lee en calma los sueños errantes'
  },

  actionByJa: {
    'のんびり周囲を眺めている': 'Contempla el taller en paz',
    'きょろきょろ見渡している': 'Mira alrededor con viva curiosidad',
    '工房を気ままに散歩中': 'Pasea a su aire por el taller',
    'ちょこんと座ってひと休み': 'Se sienta tranquilo a tomar aire',
    'ゆっくり体を休めている': 'Descansa sin ninguna prisa',
    'すやすや夢を見ている': 'Dormita entre sueños dulces',
    '気になる小物を調べている': 'Examina un objeto curioso',
    '光や景色を観察している': 'Admira la luz y los reflejos',
    'ガラスドームをのぞいている': 'Se asoma a la campana de vidrio',
    'おもちゃで楽しく遊んでいる': 'Juega feliz con juguetes antiguos',
    'うれしそうに跳ねている': 'Da saltitos lleno de alegría',
    'ティティのそばへ寄り添っている': 'Se acerca feliz junto a Titi',
    '安心した様子で寄り添っている': 'Se acurruca con tranquila confianza',
    '仲間に挨拶している': 'Saluda a otro compañero',
    '仲間と一緒に遊んでいる': 'Juega alegremente con un amigo',
    '仲間と並んで休んでいる': 'Descansa lado a lado con un amigo',
    '仲間の様子をそっと見ている': 'Observa en silencio a un compañero',
    '魔法のきらめきに見とれている': 'Admira la magia viva que brilla',
    'やさしい光を灯している': 'Enciende una luz suave y guía',
    'ふわっと宙を舞っている': 'Flota suavemente por el aire',
    '小さな子守歌を奏でている': 'Tararea una nana serena',
    'ふしぎな魔力を巡らせている': 'Teje ondas suaves de Yumel',
    '甘い香りをたどって調査中': 'Sigue un aroma dulce y sutil',
    '水辺の夢を思い浮かべている': 'Sueña con aguas cristalinas',
    '小物をよいしょと整えている': 'Ordena piezas pesadas del taller',
    '静かに夢占いをしている': 'Lee en calma los sueños errantes',
    '穏やかに過ごしている': 'Pasa un momento tranquilo',
    '気ままに過ごす': 'Pasea a su propio ritmo',
    'まだ探し中': 'Aún descubriendo favoritos',
    '周囲を見渡す': 'Observa el taller con calma'
  },

  socialLabels: {
    'まだこれから': 'Recién conocidos',
    '顔なじみ': 'Rostro familiar',
    '仲良くなりかけ': 'Tomando confianza',
    'よく一緒にいる仲間': 'Compañía habitual',
    '気の合う仲間': 'Alma afín',
    '遊び仲間': 'Amigo de juegos',
    '安心できる仲間': 'Presencia serena',
    '信頼できる探索仲間': 'Fiel de ruta',
    '大切な親友': 'Amigo del alma'
  },

  objects: {
    belljar: 'Campana de Vidrio',
    workbench: 'Mesa de Estudio',
    cushion: 'Cojín de Terciopelo',
    toyshelf: 'Estante de Juguetes',
    musicbox: 'Caja Musical Antigua',
    window_light: 'Rayo de Vitral',
    magic_apparatus: 'Alambique Arcano',
    crystal_dish: 'Platillo de Gemas',
    lantern: 'Farol Cálido',
    titi_spot: 'Junto a Titi'
  },

  objectByJa: {
    'ガラスドーム': 'Campana de Vidrio',
    '研究机': 'Mesa de Estudio',
    'ベルベットクッション': 'Cojín de Terciopelo',
    '玩具棚': 'Estante de Juguetes',
    'オルゴール小箱': 'Caja Musical Antigua',
    'ステンドグラスの光だまり': 'Rayo de Vitral',
    '魔法蒸留装置': 'Alambique Arcano',
    '宝石皿': 'Platillo de Gemas',
    'ランタンの灯り': 'Farol Cálido',
    'ティティのそば': 'Junto a Titi',
    'まだ探し中': 'Aún explorando'
  },

  wildActions: {
    roam: 'Deambula libremente por la región',
    rest: 'Hace una pausa tranquila para descansar',
    observe: 'Observa a Titi y a sus amigos con suave curiosidad',
    react_env: 'Disfruta feliz la luz onírica de la región',
    social: 'Se acerca a saludar a un compañero cercano'
  },

  ecologyStatus: {
    dreamHigh: 'Fluye con plenitud',
    dreamMid: 'Rebosa con suavidad',
    dreamLow: 'Despierta despacio',
    dreamRest: 'Dormita en calma',
    wildHigh: 'Reuniones animadas',
    wildMid: 'Paseando en libertad',
    wildLow: 'Descansando a la sombra',
    resHigh: 'Brillo abundante',
    resMid: 'Respira en calma',
    resLow: 'Reuniendo fuerzas'
  },

  careActionLabels: {
    'おやつ': 'Merienda',
    '遊ぶ': 'Jugar',
    '力の訓練': 'Práctica Fuerza',
    '魔力の訓練': 'Práctica Magia',
    '研究補助': 'Ayuda Estudio',
    'お手入れ': 'Cuidado Suave'
  }
});
