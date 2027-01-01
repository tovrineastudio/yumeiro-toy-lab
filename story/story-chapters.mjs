import {areas} from '../data.mjs';
import {regionalResearch} from '../research.mjs';
import * as game from '../game.mjs';
import {POSTGAME_CHAPTERS, V33_POSTGAME_FINAL_EVENT_ID} from './v33-research-data.mjs';
import {isPostGameUnlocked, getCompletedResearchCount, isMajorResearchReadyForArc6} from './v33-research-engine.mjs';
import {getLang, pick, locArea, locAreaName, locChapter, locNodeName, locResearchRecord} from '../i18n/index.mjs';

/* ==========================================================================
   MAIN STORY 8-CHAPTER MANAGER & CELESTIA ARCHIVE INDEX (Ver.3.1)
   - Chapter unlock / completion / live objective ALWAYS derive from formal
     game progression (`g.stage`, `g.done`, `g.regions`, `g.story`), never
     contradicting the formal game state.
   ========================================================================== */

export const CHAPTERS = Object.freeze([
  {
    id: 'ch0',
    index: 0,
    act: 1,
    actTitle: '第一幕：出会いと発見',
    code: '序章',
    title: 'ちいさな鍵と眠る玩具',
    areaId: null,
    stageName: '星屑工房',
    theme: 'はじまり・出会い・生命の芽生え',
    summary: '祖母セレスティアの手紙とハートの魔法鍵を手に、ティティは星屑工房を訪れ、最初のトイメルを目覚めさせる。'
  },
  {
    id: 'ch1',
    index: 1,
    act: 1,
    actTitle: '第一幕：出会いと発見',
    code: '第1章',
    title: '砂糖花に灯る夢',
    areaId: 0,
    stageName: 'こんぺいとうの森',
    theme: '生命の誕生・環境との共生・最初の希望',
    summary: '夢の生成と成長を担うこんぺいとうの森で、野生トイメルとの出会いと砂糖花の泉の修復を通じて、生命と環境の関係を知る。'
  },
  {
    id: 'ch2',
    index: 2,
    act: 1,
    actTitle: '第一幕：出会いと発見',
    code: '第2章',
    title: '虹の向こうへ',
    areaId: 1,
    stageName: 'マシュマロ雲海',
    theme: '自由・旅立ち・異なる能力の価値',
    summary: '夢の運搬を担うマシュマロ雲海で、途切れた虹の紡ぎ台を修復し、星屑工房と世界機構に共通する技術を発見する。'
  },
  {
    id: 'ch3',
    index: 3,
    act: 2,
    actTitle: '第二幕：研究と真相',
    code: '第3章',
    title: '結晶に眠る記憶',
    areaId: 2,
    stageName: 'ジュエルクリスタル洞窟',
    theme: '夢の蓄積と放出・記憶の保存・研究上の疑問',
    summary: '夢の蓄積を担うジュエルクリスタル洞窟で、祖母の保存研究記録と出会い、保存と循環の違いに気付く。'
  },
  {
    id: 'ch4',
    index: 4,
    act: 2,
    actTitle: '第二幕：研究と真相',
    code: '第4章',
    title: 'ふたつの夢が響く湖',
    areaId: 3,
    stageName: '人魚のソーダ湖',
    theme: '共鳴・友情・協力・多様性',
    summary: '異なる夢の調和を担う人魚のソーダ湖で、複合能力の共鳴から「生命共生研究」が芽生え、過去の大規模調律の痕跡を知る。'
  },
  {
    id: 'ch5',
    index: 5,
    act: 2,
    actTitle: '第二幕：研究と真相',
    code: '第5章',
    title: '月時計と祖母の手紙',
    areaId: 4,
    stageName: '月うさぎの花園',
    theme: '記憶・継承・過去の理解・世界の真相',
    summary: '月夜の記憶が宿る月うさぎの花園で、祖母セレスティアの夢の残響と「大封夢」の真相を知り、自らの研究目標を定める。'
  },
  {
    id: 'ch6',
    index: 6,
    act: 3,
    actTitle: '第三幕：継承と再生',
    code: '最終章',
    title: '忘れられた夢の遊園地',
    areaId: 5,
    stageName: '忘れられた夢の遊園地',
    theme: '研究成果の統合・継承・選択・再生',
    summary: '五地域の研究成果を統合し、観覧車・記憶の時計塔・夢の大ぜんまいを修復して、世界全体の夢の循環を再生する。'
  },
  {
    id: 'ch7',
    index: 7,
    act: 3,
    actTitle: '第三幕：継承と再生',
    code: '終章',
    title: 'これから生まれる夢',
    areaId: 5,
    stageName: '再生された遊園地・星屑工房',
    theme: '未来・継承・新しい研究生活',
    summary: '夢の循環が戻った世界で仲間たちとの思い出を振り返り、ティティは星屑工房で新しい夢の研究を歩み始める。'
  }
]);

export const LIFE_STORY_CHAPTERS = Object.freeze([
  {
    id: 'life_species',
    index: 22,
    act: 4,
    actTitle: '夢と生命の物語',
    code: '種族物語',
    title: '32種のトイメル観察録',
    areaId: null,
    stageName: '星屑工房・ユメリア各地',
    theme: '種族の由来・能力・生態・個性',
    summary: '全32種のトイメルそれぞれが持つ光、音、風、花、結晶、夢の物語。'
  },
  {
    id: 'life_individual',
    index: 23,
    act: 4,
    actTitle: '夢と生命の物語',
    code: '個体物語',
    title: 'ひとりひとりの性格と歩み',
    areaId: null,
    stageName: '星屑工房',
    theme: '性格・好み・経験・成長の連続性',
    summary: '同じ種族でも異なる性格と記憶を持つ、その子だけの小さな人生。'
  },
  {
    id: 'life_friendship',
    index: 24,
    act: 4,
    actTitle: '夢と生命の物語',
    code: 'きずな',
    title: '友情とティティの親密度',
    areaId: null,
    stageName: '星屑工房・探索の道中',
    theme: 'トイメル同士の友情・ティティとの信頼',
    summary: '一緒に遊び、旅をし、寄り添う時間の中で育まれる関係性の物語。'
  },
  {
    id: 'life_daily',
    index: 25,
    act: 4,
    actTitle: '夢と生命の物語',
    code: '工房日常',
    title: '星屑工房の穏やかな日々',
    areaId: null,
    stageName: '星屑工房',
    theme: '暮らし・家具・時間帯・小さな発見',
    summary: '研究や探索の合間に見せる、トイメルたちの自然な暮らしのひとコマ。'
  },
  {
    id: 'life_ecology',
    index: 26,
    act: 4,
    actTitle: '夢と生命の物語',
    code: '生態系',
    title: '六地域の自然と野生トイメル',
    areaId: null,
    stageName: 'ユメリア六地域',
    theme: '環境との共生・野生観察・修復前後の変化',
    summary: '各地域の夢の循環と野生トイメルたちが織りなす生きた風景の記録。'
  },
  {
    id: 'life_emergent',
    index: 27,
    act: 4,
    actTitle: '夢と生命の物語',
    code: '創発記録',
    title: '出来事から生まれる物語',
    areaId: null,
    stageName: '星屑工房・ユメリア各地',
    theme: '実際の行動・共有記憶・魔法現象の連鎖',
    summary: '生命シミュレーションの実際の記録から紡がれる、そのセーブだけの物語。'
  }
]);

export {POSTGAME_CHAPTERS};

export const CHAPTER_MAP = Object.freeze(
  Object.fromEntries([...CHAPTERS, ...LIFE_STORY_CHAPTERS, ...POSTGAME_CHAPTERS].map(c => [c.id, c]))
);

export const CELESTIA_ARCHIVES = Object.freeze([
  {
    id: 'arc_letter_key',
    title: '祖母からの手紙とハートの魔法鍵',
    chapterId: 'ch0',
    unlockCondition: {anyOf: [{storyCompleted: 'ch0_01_grandmothers_letter'}, {stage: 'lab'}]},
    excerpt: '「もし古い玩具の修理を続けたいと思うなら、この鍵で工房を訪ねてみてください。そこには、まだ誰かに見つけてもらうのを待っている小さな夢があります。研究を続けるかどうかは、あなた自身が決めて構いません。」'
  },
  {
    id: 'arc_dream_core',
    title: '星屑工房の基礎記録：夢の核とユメル',
    chapterId: 'ch0',
    unlockCondition: {anyOf: [{storyCompleted: 'ch0_03_three_sleeping_toys'}, {stage: 'lab'}]},
    excerpt: '「大切にされた玩具には『夢の核』が宿る。夢のエネルギーであるユメルが穏やかに満ちるとき、核は新しい生命――トイメルとして目を覚ます。それは過去を複製する魔法ではなく、小さな未来へ扉を開く技術である。」'
  },
  {
    id: 'arc_crystal_storage',
    title: 'セレスティアの保存研究記録（洞窟調査）',
    chapterId: 'ch3',
    unlockCondition: {anyOf: [{storyCompleted: 'ch3_04_celestia_storage_notes'}, {areaDone: 2}]},
    excerpt: '「老朽化した循環機構からユメルの異常流出を確認。失われかけた夢を一時的に結晶柱へ蓄積し、消失を防ぐことに成功した。ただし、結晶へ留めたままでは周囲の環境へ還元されない。安全な放出経路の再設計が不可欠である。」'
  },
  {
    id: 'arc_lake_resonance',
    title: '湖畔の観測記録：大規模調律と共鳴低下',
    chapterId: 'ch4',
    unlockCondition: {anyOf: [{storyCompleted: 'ch4_05_tuning_trace'}, {areaDone: 3}]},
    excerpt: '「世界全体の夢の経路に対する大規模な遮断調律の直後、ソーダ湖の貝殻共鳴が著しく低下した。老朽化だけでは説明がつかない。異なる性質の夢が交差する流れを止めた代償は、想像以上に大きかった。」'
  },
  {
    id: 'arc_great_seal_truth',
    title: '月うさぎの花園の記録：大封夢の決断',
    chapterId: 'ch5',
    unlockCondition: {anyOf: [{storyCompleted: 'ch5_05_truth_of_great_seal'}, {areaDone: 4}]},
    excerpt: '「忘れられた玩具やトイメルの夢の核まで枯渇してしまう前に、わたしは各地域の夢の流れを閉じた――後世に『大封夢』と呼ばれるであろう緊急保全措置だ。守れた夢は確かにある。しかし閉じたままでは、新しい夢も生まれない。必ず、安全に開く方法を見つけなければ。」'
  },
  {
    id: 'arc_final_research_log',
    title: '記憶の時計塔：セレスティア最後の研究記録',
    chapterId: 'ch6',
    unlockCondition: {anyOf: [{storyCompleted: 'ch6_06_celestia_final_log'}, {areaDone: 5}]},
    excerpt: '「残された夢を守るため、わたしは流れを止めた。あのときは、それが必要だと考えた。けれど、夢を保つことと、夢が生まれ続けることは同じではなかった。循環を戻すには、装置を直すだけでなく、この世界に暮らす生命の力を理解しなければならない。次に研究を続ける人には、わたしの記録を答えではなく、出発点として使ってほしい。」'
  },
  {
    id: 'arc_titi_new_era',
    title: 'ティティの研究日誌：新夢時代の始まり',
    chapterId: 'ch7',
    unlockCondition: {anyOf: [{storyCompleted: 'ch7_04_workshop_journal'}, {areaDone: 5}]},
    excerpt: '「夢の循環の再生を確認。各地域の環境状態は、これからも観察を続ける必要がある。トイメルたちは同じ種族であっても異なる行動を選び、仲間との経験によって新しい関係を築いていく。わたしがまだ知らない夢が、この世界にはたくさんある。だから、研究はここで終わりじゃない。」'
  }
]);

export function getChapterStatus(g, chapterId) {
  if (!g) return 'locked';
  switch (chapterId) {
    case 'ch0':
      return g.stage === 'lab' ? 'completed' : 'active';
    case 'ch1':
      if (g.done.includes(0)) return 'completed';
      return g.stage === 'lab' ? 'active' : 'locked';
    case 'ch2':
      if (g.done.includes(1)) return 'completed';
      return game.openArea(g, 1) ? 'active' : 'locked';
    case 'ch3':
      if (g.done.includes(2)) return 'completed';
      return game.openArea(g, 2) ? 'active' : 'locked';
    case 'ch4':
      if (g.done.includes(3)) return 'completed';
      return game.openArea(g, 3) ? 'active' : 'locked';
    case 'ch5':
      if (g.done.includes(4)) return 'completed';
      return game.openArea(g, 4) ? 'active' : 'locked';
    case 'ch6':
      if (g.done.includes(5)) return 'completed';
      return game.openArea(g, 5) ? 'active' : 'locked';
    case 'ch7':
      if (g.done.includes(5)) {
        return g.story?.completed?.includes('ch7_05_new_dream_era') ? 'completed' : 'active';
      }
      return 'locked';
    case 'pg_arc1':
    case 'pg_arc2':
    case 'pg_arc3':
    case 'pg_arc4':
    case 'pg_arc5':
    case 'pg_arc6': {
      if (!isPostGameUnlocked(g)) return 'locked';
      const done = new Set(g.story?.completed || []);
      const arcEndMap = {
        pg_arc1: ['pg_01_01_new_morning', 'pg_01_02_blank_research_page', 'pg_01_03_small_question'],
        pg_arc2: ['pg_02_01_grandmothers_margin', 'pg_02_02_questions_not_answers', 'pg_02_03_my_observation_log'],
        pg_arc3: ['pg_03_01_sugar_flowers_again', 'pg_03_02_what_rainbow_carries', 'pg_03_03_crystals_holding_light', 'pg_03_04_overlapping_songs', 'pg_03_05_dreams_from_memory', 'pg_03_06_turning_mainspring'],
        pg_arc4: ['pg_04_01_nameless_individuality', 'pg_04_02_light_beyond_one', 'pg_04_03_living_together'],
        pg_arc5: ['pg_05_01_first_page', 'pg_05_02_changing_form_continuing_memory', 'pg_05_03_blank_pages_ahead'],
        pg_arc6: ['pg_06_01_little_symbiosis_monograph', 'pg_06_02_dreams_yet_to_be_born']
      };
      const ids = arcEndMap[chapterId] || [];
      if (ids.length && ids.every(id => done.has(id))) return 'completed';
      if (chapterId === 'pg_arc6' && !isMajorResearchReadyForArc6(g)) return 'locked';
      return 'active';
    }
    default:
      return 'locked';
  }
}

export function getCurrentChapter(g) {
  if (!g) return CHAPTERS[0];
  for (const ch of CHAPTERS) {
    if (getChapterStatus(g, ch.id) === 'active') return ch;
  }
  return CHAPTERS[CHAPTERS.length - 1];
}

export function getCurrentStoryObjective(g) {
  const lang = getLang();
  const isJa = lang === 'ja';
  const P = (ja, en, es, pt, zh, ko) => pick(ja, en, es, pt, zh, ko, lang);
  const wrap = (ch) => (isJa ? ch : locChapter(ch));
  if (!g) {
    return {
      chapter: wrap(CHAPTERS[0]),
      label: P('物語をはじめましょう', 'Begin the Story', 'Comienza la historia', 'Comece a história', '開始故事吧', '이야기를 시작해 보아요'),
      detail: ''
    };
  }
  const ch = getCurrentChapter(g);

  if (g.stage === 'opening') {
    return {
      chapter: wrap(ch),
      label: P(
        '星屑工房の扉を開く',
        'Open the Door to Stardust Workshop',
        'Abre la puerta del Taller Estelar',
        'Abra a porta da Oficina Estelar',
        '推開星屑工房的大門',
        '별가루 공방의 문을 열기'
      ),
      detail: P(
        '祖母から受け継いだ鍵で研究所へ向かいます。',
        'Visit the workshop with the Enchanted Heart Key from your grandmother.',
        'Visita el taller con la Llave Corazón Mágica que te dejó tu abuela.',
        'Visite a oficina com a Chave Coração Mágica deixada por sua avó.',
        '帶著從祖母那裡繼承的愛心魔法鑰匙前往工房。',
        '할머니께 물려받은 하트 마법 열쇠를 들고 공방으로 향합니다.'
      )
    };
  }
  if (g.stage === 'choose') {
    return {
      chapter: wrap(ch),
      label: P(
        '最初の眠った玩具を選ぶ',
        'Choose Your First Sleeping Toy',
        'Elige tu primer juguete dormido',
        'Escolha seu primeiro brinquedo adormecido',
        '選擇第一件沉睡的玩具',
        '첫 번째 잠든 완구 선택하기'
      ),
      detail: P(
        '三つの眠った玩具から、最初に修復する一つを選びましょう。',
        'Select one of the three sleeping toys to restore first.',
        'Elige cuál de los tres juguetes dormidos restaurar primero.',
        'Escolha qual dos três brinquedos adormecidos restaurar primeiro.',
        '從三件沉睡的玩具中，挑選第一件要修復的玩具吧。',
        '세 가지 잠든 완구 중 가장 먼저 수복할 하나를 골라 보세요.'
      )
    };
  }
  if (g.stage === 'tutorial') {
    const fixed = g.toys.some(t => t.fixed);
    return {
      chapter: wrap(ch),
      label: fixed
        ? P(
            '魔法の研究台で覚醒させる',
            'Awaken at the Magic Workbench',
            'Despierta en la mesa mágica',
            'Desperte na bancada mágica',
            '在魔法研究台上進行覺醒',
            '마법 연구대에서 각성시키기'
          )
        : P(
            '最初の玩具を修復する',
            'Restore Your First Toy',
            'Restaura tu primer juguete',
            'Restaure seu primeiro brinquedo',
            '修復第一件玩具',
            '첫 번째 완구 수복하기'
          ),
      detail: fixed
        ? P(
            '素材をスロットに置いて魔法鍵を回しましょう。',
            'Place materials in the slots and turn the Enchanted Heart Key.',
            'Coloca materiales en las ranuras y gira la Llave Corazón Mágica.',
            'Coloque materiais nos espaços e gire a Chave Coração Mágica.',
            '將素材放入槽位並轉動愛心魔法鑰匙吧。',
            '소재를 슬롯에 올리고 하트 마법 열쇠를 돌려 보세요.'
          )
        : P(
            '研究台にある素材で、選んだ玩具の傷を直します。',
            'Use the materials on the workbench to mend the toy you chose.',
            'Usa los materiales de la mesa para reparar el juguete que elegiste.',
            'Use os materiais da bancada para reparar o brinquedo escolhido.',
            '使用研究台上的素材，修補所選玩具的傷痕。',
            '연구대에 놓인 소재로 선택한 완구의 상처를 고칩니다.'
          )
    };
  }

  if (ch.id === 'ch7') {
    if (isPostGameUnlocked(g)) {
      const doneResearch = getCompletedResearchCount(g);
      const finalDone = Boolean(g.story?.completed?.includes(V33_POSTGAME_FINAL_EVENT_ID));
      if (finalDone) {
        return {
          chapter: wrap(POSTGAME_CHAPTERS[5]),
          label: P(
            `これから生まれる夢の研究（高度研究 ${doneResearch}/18）`,
            `Researching Dreams Yet to Be Born (${doneResearch}/18 Studies)`,
            `Estudio de sueños por nacer (${doneResearch}/18 estudios)`,
            `Pesquisando sonhos por nascer (${doneResearch}/18 estudos)`,
            `今後誕生的夢境研究（進階研究 ${doneResearch}/18）`,
            `앞으로 태어날 꿈의 연구 (고급 연구 ${doneResearch}/18)`
          ),
          detail: P(
            '自由観察・魔法現象図鑑・全32種収集・仲間との暮らしをマイペースに楽しめます。',
            'Enjoy free observation, the Phenomena Encyclopedia, all 32 Toymel species, and daily life at your own pace.',
            'Disfruta a tu ritmo de la observación libre, los fenómenos, las 32 especies y la vida diaria.',
            'Aproveite no seu ritmo a observação livre, o Guia de Fenômenos, as 32 espécies e o dia a dia.',
            '按照自己的步調享受自由觀察、魔法現象圖鑑、全 32 種收集與夥伴日常吧。',
            '자유 관찰, 마법 현상 도감, 32종 전체 수집, 동료들과의 일상을 내 속도로 즐길 수 있습니다.'
          )
        };
      }
      if (isMajorResearchReadyForArc6(g)) {
        return {
          chapter: wrap(POSTGAME_CHAPTERS[5]),
          label: P(
            '物語・日誌で「小さな生命共生研究書」を開く',
            'Open “A Little Treatise on Living Symbiosis” in the Journal',
            'Abre «Pequeño Tratado de Convivencia» en el diario',
            'Abra “Pequeno Tratado de Convivência” no diário',
            '在故事・日誌中開啟《小小的生命共生研究書》',
            '연구 일지에서 「작은 생명 공생 연구서」 열기'
          ),
          detail: P(
            '統合研究が揃いました。第六話群「わたしの夢の研究」を進められます。',
            'Your synthesis research is complete. Arc 6, “My Dream Research,” is ready to read.',
            'Tu investigación integrada está lista. Ya puedes leer el Arco 6, «Mi estudio de los sueños».',
            'Sua pesquisa integrada está pronta. Já é possível ler o Arco 6, “Minha pesquisa dos sonhos”.',
            '統合研究已齊備，現在可以推進第六話群「我的夢境研究」了。',
            '통합 연구가 모두 갖춰졌습니다. 제6화군 「나의 꿈 연구」를 진행할 수 있습니다.'
          )
        };
      }
      return {
        chapter: wrap(POSTGAME_CHAPTERS[0]),
        label: P(
          `クリア後の高度研究を進める（${doneResearch}/18課題）`,
          `Continue Post-Game Advanced Research (${doneResearch}/18)`,
          `Avanza en los estudios avanzados (${doneResearch}/18)`,
          `Avance nos estudos avançados (${doneResearch}/18)`,
          `推進通關後的進階研究（${doneResearch}/18 課題）`,
          `엔딩 후 고급 연구 진행하기 (${doneResearch}/18 과제)`
        ),
        detail: P(
          '六地域の再観察、仲間との暮らし、魔法現象図鑑を通じて自分の研究を広げましょう。',
          'Expand your own research through revisiting all six regions, living with Toymel, and observing magical phenomena.',
          'Amplía tu estudio revisando las seis regiones, conviviendo con los Toymel y observando fenómenos.',
          'Amplie sua pesquisa revisitando as seis regiões, convivendo com os Toymel e observando fenômenos.',
          '透過六大區域再觀察、與夥伴的日常相處及魔法現象圖鑑，拓展屬於自己的研究吧。',
          '여섯 지역 재관찰, 동료들과의 일상, 마법 현상 도감을 통해 나만의 연구를 넓혀 보세요.'
        )
      };
    }
    return {
      chapter: wrap(ch),
      label: P(
        '再生された世界と研究日誌を見届ける',
        'Witness the Renewed World and Journal',
        'Contempla el mundo renovado y el diario',
        'Contemple o mundo renovado e o diário',
        '見證重生的世界與研究日誌',
        '재생된 세계와 연구 일지 지켜보기'
      ),
      detail: P(
        '夢の循環が戻った世界で、ティティの新しい歩みが始まります。',
        'With the cycle of dreams restored, Titi’s new chapter begins.',
        'Con el Ciclo de Sueños restaurado, comienza la nueva etapa de Titi.',
        'Com o Ciclo dos Sonhos restaurado, começa a nova jornada de Titi.',
        '在恢復夢之循環的世界裡，蒂蒂即將邁出嶄新的步伐。',
        '꿈의 순환이 돌아온 세계에서 티티의 새로운 발걸음이 시작됩니다.'
      )
    };
  }

  const areaId = ch.areaId;
  if (Number.isInteger(areaId)) {
    const a = areas[areaId];
    const aLoc = isJa ? a : locArea(areaId);
    const records = game.worldResearch(g, areaId);
    const missing = records.filter(r => !r.saved);
    if (missing.length > 0) {
      const areaName = locAreaName(areaId);
      const doneN = records.length - missing.length;
      const missingStr = isJa
        ? missing.map(r => r.name).join('・')
        : lang === 'zh-TW'
          ? missing.map(r => locResearchRecord(r.id, r.name)).join('、')
          : missing.map(r => locResearchRecord(r.id, r.name)).join(', ');
      return {
        chapter: wrap(ch),
        label: P(
          `${a.name}で地域研究を進める（${doneN}/${records.length}）`,
          `Conduct Regional Research in ${areaName} (${doneN}/${records.length})`,
          `Realiza estudios regionales en ${areaName} (${doneN}/${records.length})`,
          `Realize estudos regionais em ${areaName} (${doneN}/${records.length})`,
          `在${areaName}推進區域研究（${doneN}/${records.length}）`,
          `${areaName}에서 지역 연구 진행하기 (${doneN}/${records.length})`
        ),
        detail: P(
          `未記録：${missingStr}`,
          `Remaining: ${missingStr}`,
          `Pendientes: ${missingStr}`,
          `Restantes: ${missingStr}`,
          `未紀錄：${missingStr}`,
          `미기록: ${missingStr}`
        )
      };
    }
    if (g.trip?.index === areaId && g.trip.goal) {
      const areaName = locAreaName(areaId);
      return {
        chapter: wrap(ch),
        label: P(
          `${a.name}から研究所へ帰還して修復を確定する`,
          `Return to the Workshop from ${areaName} to Confirm Restoration`,
          `Regresa al taller desde ${areaName} para confirmar la restauración`,
          `Retorne à oficina de ${areaName} para confirmar a restauração`,
          `從${areaName}返回工房以確認環境修復`,
          `${areaName}에서 공방으로 귀환해 수복 확정하기`
        ),
        detail: P(
          '通常帰還すると環境修復と章の完了が確定します。',
          'Returning safely confirms the environmental restoration and completes the chapter.',
          'Al volver a salvo se confirmará la restauración ambiental y se completará el capítulo.',
          'Voltar em segurança confirma a restauração ambiental e conclui o capítulo.',
          '正常歸還後，環境修復與本章進度便會正式確立。',
          '정상 귀환하면 환경 수복과 장 완료가 확정됩니다.'
        )
      };
    }
    const areaName = locAreaName(areaId);
    const goalNode = locNodeName(areaId, 'goal');
    return {
      chapter: wrap(ch),
      label: P(
        `${a.name}の「${a.nodes.goal.name}」を修復して帰還する`,
        `Restore “${goalNode}” in ${areaName} & Return`,
        `Restaura «${goalNode}» en ${areaName} y regresa`,
        `Restaure “${goalNode}” em ${areaName} e retorne`,
        `修復${areaName}的「${goalNode}」並歸還`,
        `${areaName}의 「${goalNode}」 수복 후 귀환하기`
      ),
      detail: a.nodes.goal.only === 2
        ? P(
            '夜の時間帯に出発し、必要な素材と能力で修復しましょう。',
            'Set out at Night with the needed materials and companion abilities.',
            'Sal de noche con los materiales y habilidades de compañeros necesarios.',
            'Saia à noite com os materiais e habilidades dos companheiros necessários.',
            '請於夜晚時段出發，備妥所需素材與夥伴能力進行修復。',
            '밤 시간대에 출발해 필요한 소재와 동료 능력으로 수복하세요.'
          )
        : P(
            `目標：${a.goal}`,
            `Goal: ${aLoc.goal}`,
            `Meta: ${aLoc.goal}`,
            `Meta: ${aLoc.goal}`,
            `目標：${aLoc.goal}`,
            `목표: ${aLoc.goal}`
          )
    };
  }

  const wCh = wrap(ch);
  return {chapter: wCh, label: wCh.title, detail: wCh.summary};
}
