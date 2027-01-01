import {areas, species} from '../data.mjs';
import {isEmergentSeen} from './story-save.mjs';
import {V32_EMERGENT_EVENTS} from './data/v32-emergent-stories.mjs';
import {displayPetName, locAreaName, locPhenomenon} from '../i18n/index.mjs';

/* ==========================================================================
   VER.3.2 — STAGE 27: DETERMINISTIC EMERGENT NARRATOR
   - Pure local template assembly from real Ver.3.0.2 persistent events,
     causal chains, personality profiles, and relationship records.
   - ZERO external AI / LLM / network calls.
   - ZERO fabrication: never invents phenomena, friendships, or missing history.
   - Archive-safe fallback: if a persistent event only exists in the lightweight
     archive (`status === 'archived'` or `isArchived`), cleanly selects an
     archive-safe template and phrasing without fabricating lost details.
   ========================================================================== */

const PHENOMENON_LABELS = Object.freeze({
  lab_starlight: '星屑の共鳴光',
  lab_harmony: '工房の小さな合唱',
  lab_crystal_glow: '結晶ランプのきらめき',
  lab_dream_mist: 'ゆめいろの微光',
  starfall: '星くずの降り注ぐ時間',
  pollen_glimmer: '砂糖花粉のきらめき',
  cloud_rainbow: '二重の虹の架け橋',
  crystal_resonance: '青晶の共鳴',
  singing_bubbles: '歌う泡の群れ',
  moonlight_bloom: '月光花の一斉開花',
  dream_carousel: '幻の回転木馬の光',
  dream_halo: '夢の光輪'
});

const TRAIT_LEAD_VARIANTS = Object.freeze({
  curiosity: [
    '目をきらきらさせて確かめていた{{actor}}のそばで、思いがけないひと幕が生まれた。',
    '何事にも興味津々な{{actor}}の視線の先で、柔らかな出来事が動き出した。'
  ],
  sociability: [
    'みんなの気配を嬉しそうに感じていた{{actor}}の周りから、温かな輪が広がった。',
    '仲間へ歩み寄る{{actor}}の軽やかな仕草が、場の空気をふわりと明るくした。'
  ],
  activity: [
    '元気いっぱいに工房を巡っていた{{actor}}の弾むリズムが、新しい流れを運んできた。',
    '生き生きと動く{{actor}}の足取りに合わせて、楽しい瞬間が訪れていた。'
  ],
  caution: [
    '周囲を丁寧に確かめていた{{actor}}が、静かで確かな変化にいち早く気づいた。',
    '慎重な歩幅を大切にする{{actor}}だからこそ見つけられた、穏やかな場面だった。'
  ],
  affection: [
    'ティティや仲間のぬくもりに寄り添っていた{{actor}}のそばで、優しい瞬間が芽生えた。',
    '安心した表情で寄り添う{{actor}}の気配が、工房に柔らかな余韻を広げた。'
  ],
  focus: [
    'ひとつのことへじっくり向き合っていた{{actor}}の静かな集中が、小さな実を結んだ。',
    'ぶれない眼差しで見つめ続けた{{actor}}の前に、美しい瞬間が姿を現した。'
  ],
  sensitivity: [
    '空気のわずかな揺らぎを聴き取った{{actor}}が、澄んだ反応を見せてくれた。',
    '細やかな変化を感じ取る{{actor}}の感性が、世界の優しい返事をすくい上げた。'
  ],
  independence: [
    '自分のペースで心地よく過ごしていた{{actor}}が、自由な歩みの中で素敵な場面を引き寄せた。',
    '誰にも急かされず過ごす{{actor}}の伸びやかさが、自然な出来事へと結びついた。'
  ],
  default: [
    '工房と世界をめぐる日々のなかで、{{actor}}のそばに確かな出来事が刻まれた。',
    '台本のない毎日のひとこまとして、{{actor}}と温かな瞬間を分かち合った。'
  ]
});

const TONE_VARIANTS = Object.freeze({
  curiosity: 'いつも新しい景色を面白がってくれるから、発見が尽きないね。',
  sociability: '誰かと響き合う喜びが、こんなふうに目に見える形になるんだね。',
  activity: '元気な一歩が、工房ぜんぶへ心地よい風を運んでくれるよ。',
  caution: '丁寧に周りを見守ってくれているからこそ、気づける優しさだね。',
  affection: '安心して寄り添い合える場所があるって、何より素敵だね。',
  focus: 'じっくり向き合う時間の美しさを、あらためて教えてもらったよ。',
  sensitivity: '小さな気配を受け取れる繊細さが、世界をもっと豊かにしてくれるね。',
  independence: '自分の歩幅でいられる自由さがあるから、こんな自然な瞬間が生まれるんだね。',
  default: '生きている毎日そのものが、一番の物語になっていくね。'
});

const TRAIT_LEAD_VARIANTS_EN = Object.freeze({
  curiosity: [
    'Beside {{actor}}, whose eyes sparkled as they explored every detail, an unexpected little scene unfolded.',
    'Following {{actor}}’s endlessly curious gaze, a gentle moment quietly stirred to life.'
  ],
  sociability: [
    'Around {{actor}}, who delighted in every companion’s presence, a warm circle naturally widened.',
    'The breezy warmth with which {{actor}} greeted everyone brightened the whole air around them.'
  ],
  activity: [
    'The lively rhythm of {{actor}} exploring the workshop carried a fresh current into the day.',
    'Matching {{actor}}’s spirited footsteps, a joyful little moment came skipping in.'
  ],
  caution: [
    'Checking their surroundings with quiet care, {{actor}} was the very first to notice a subtle shift.',
    'It was a calm, gentle scene only someone as mindful as {{actor}} would have spotted.'
  ],
  affection: [
    'Right beside {{actor}}, curled close in trust to Titi and their friends, a tender moment blossomed.',
    'The peaceful warmth of {{actor}} nestling close left a soft glow lingering through the workshop.'
  ],
  focus: [
    'The quiet concentration of {{actor}}, wholly absorbed in what lay before them, bore a small reward.',
    'Before {{actor}}’s steady, unwavering gaze, a lovely little scene revealed itself.'
  ],
  sensitivity: [
    'Sensing the faintest tremor in the air, {{actor}} answered with crystal-clear delicacy.',
    '{{actor}}’s keen perception caught a tender whisper from the world around them.'
  ],
  independence: [
    'Enjoying the day at their own unhurried pace, {{actor}} drew a charming moment into their orbit.',
    'Because {{actor}} moved with such relaxed freedom, a completely natural scene unfolded.'
  ],
  default: [
    'Through everyday days across the workshop and Yumelia, a true little memory took shape beside {{actor}}.',
    'As one unscripted page of daily life, a warm moment unfolded alongside {{actor}}.'
  ]
});

const TONE_VARIANTS_EN = Object.freeze({
  curiosity: 'Because you delight in every new sight, our discoveries never run dry.',
  sociability: 'The joy of harmonizing with someone else really does shine where we can see it.',
  activity: 'Every lively step you take sends a bright breeze right through the workshop.',
  caution: 'Noticing small kindnesses like that comes from watching the world so carefully.',
  affection: 'Having a safe place where we can rest close together is the best gift of all.',
  focus: 'You reminded me all over again how lovely it is to give one moment our full heart.',
  sensitivity: 'Being able to catch the tiniest whispers makes this whole world feel so much richer.',
  independence: 'Because you’re free to keep your own pace, moments this genuine can bloom.',
  default: 'Living each day together is what weaves our truest stories.'
});

const TRAIT_LEAD_VARIANTS_ES = Object.freeze({
  curiosity: [
    'Junto a {{actor}}, cuyos ojos brillaban al explorar cada detalle, se abrió una pequeña escena inesperada.',
    'Siguiendo la mirada curiosa de {{actor}}, un instante cálido cobró vida en silencio.'
  ],
  sociability: [
    'Alrededor de {{actor}}, feliz por la compañía de todos, se extendió un círculo acogedor.',
    'La alegría con la que {{actor}} saludaba a sus amigos iluminó todo el ambiente.'
  ],
  activity: [
    'El ritmo vivaz de {{actor}} al recorrer el taller trajo una brisa fresca a la jornada.',
    'Al compás de los pasos alegres de {{actor}}, llegó un momento lleno de encanto.'
  ],
  caution: [
    'Observando el entorno con calma, {{actor}} fue quien primero notó un cambio sutil.',
    'Fue una escena serena que solo alguien tan atento como {{actor}} podía descubrir.'
  ],
  affection: [
    'Al lado de {{actor}}, acurrucado con confianza junto a Titi y sus amigos, brotó un momento tierno.',
    'La paz con la que {{actor}} se recostó dejó un resplandor suave por todo el taller.'
  ],
  focus: [
    'La serena concentración de {{actor}}, entregado por entero a lo que observaba, dio su pequeño fruto.',
    'Ante la mirada firme y tranquila de {{actor}}, se reveló un instante precioso.'
  ],
  sensitivity: [
    'Al percibir el menor temblor del aire, {{actor}} respondió con delicadeza cristalina.',
    'La sensibilidad de {{actor}} recogió un susurro amable del mundo que lo rodeaba.'
  ],
  independence: [
    'Disfrutando el día a su propio ritmo, {{actor}} atrajo un instante lleno de naturalidad.',
    'Al moverse con tanta libertad y calma, {{actor}} dio paso a una escena espontánea.'
  ],
  default: [
    'Entre los días compartidos en el taller y Yumelia, quedó grabado un recuerdo junto a {{actor}}.',
    'Como una página espontánea de cada día, brotó un momento cálido junto a {{actor}}.'
  ]
});

const TONE_VARIANTS_ES = Object.freeze({
  curiosity: 'Como disfrutas cada paisaje nuevo, los descubrimientos nunca se agotan.',
  sociability: 'La alegría de resonar con alguien más brilla de verdad ante nuestros ojos.',
  activity: 'Cada paso vivaz tuyo trae una brisa alegre a todo el taller.',
  caution: 'Notar pequeños gestos así nace de mirar el mundo con tanto cuidado.',
  affection: 'Tener un lugar seguro donde descansar juntos es el mejor regalo de todos.',
  focus: 'Me recordaste lo hermoso que es dedicar todo el corazón a un solo instante.',
  sensitivity: 'Percibir los susurros más pequeños hace este mundo mucho más rico.',
  independence: 'Porque eres libre de seguir tu propio paso, florecen momentos tan genuinos.',
  default: 'Vivir cada día juntos es lo que teje nuestras historias más verdaderas.'
});

const TRAIT_LEAD_VARIANTS_PT_BR = Object.freeze({
  curiosity: [
    'Ao lado de {{actor}}, com olhos cintilando ao explorar cada detalhe, nasceu uma pequena cena inesperada.',
    'Seguindo o olhar curioso de {{actor}}, um instante gentil ganhou vida em silêncio.'
  ],
  sociability: [
    'Ao redor de {{actor}}, feliz com a presença dos amigos, abriu-se um círculo acolhedor.',
    'A leveza com que {{actor}} cumprimentava os companheiros iluminou todo o ambiente.'
  ],
  activity: [
    'O ritmo animado de {{actor}} percorrendo a oficina trouxe uma brisa fresca ao dia.',
    'Acompanhando os passos vivos de {{actor}}, surgiu um momento cheio de alegria.'
  ],
  caution: [
    'Observando ao redor com cuidado calmo, {{actor}} foi o primeiro a notar uma mudança sutil.',
    'Foi uma cena tranquila que só alguém tão atento quanto {{actor}} conseguiria perceber.'
  ],
  affection: [
    'Perto de {{actor}}, aconchegado com confiança junto a Titi e aos amigos, floresceu um momento terno.',
    'O sossego de {{actor}} descansando por perto espalhou um brilho macio pela oficina.'
  ],
  focus: [
    'A concentração calma de {{actor}}, totalmente entregue ao que observava, rendeu um pequeno fruto.',
    'Diante do olhar firme e sereno de {{actor}}, revelou-se uma cena encantadora.'
  ],
  sensitivity: [
    'Percebendo o menor tremor no ar, {{actor}} respondeu com delicadeza cristalina.',
    'A sensibilidade de {{actor}} colheu um sussurro gentil do mundo ao redor.'
  ],
  independence: [
    'Aproveitando o dia no próprio ritmo sem pressa, {{actor}} atraiu um instante encantador.',
    'Por caminhar com tanta liberdade serena, {{actor}} abriu caminho para uma cena natural.'
  ],
  default: [
    'Entre os dias vividos na oficina e em Yumelia, gravou-se uma lembrança ao lado de {{actor}}.',
    'Como uma página espontânea do dia a dia, nasceu um momento aquecido junto a {{actor}}.'
  ]
});

const TONE_VARIANTS_PT_BR = Object.freeze({
  curiosity: 'Porque você se encanta com cada nova paisagem, nossas descobertas nunca terminam.',
  sociability: 'A alegria de ressoar com alguém realmente brilha onde podemos ver.',
  activity: 'Cada passo animado seu traz uma brisa leve para toda a oficina.',
  caution: 'Perceber pequenas gentilezas assim vem de observar o mundo com tanto cuidado.',
  affection: 'Ter um lugar seguro onde descansar juntinhos é o melhor presente de todos.',
  focus: 'Você me lembrou outra vez como é bonito entregar o coração inteiro a um instante.',
  sensitivity: 'Conseguir ouvir os menores sussurros deixa este mundo inteiro muito mais rico.',
  independence: 'Porque você é livre para seguir seu próprio passo, florescem momentos tão sinceros.',
  default: 'Viver cada dia juntos é o que tece as nossas histórias mais verdadeiras.'
});

const TRAIT_LEAD_VARIANTS_ZH_TW = Object.freeze({
  curiosity: [
    '在雙眼閃閃發亮、四處細看確認的{{actor}}身旁，一段意想不到的片刻悄然展開。',
    '順著對萬物充滿好奇的{{actor}}望去的方向，溫柔的插曲靜靜動了起來。'
  ],
  sociability: [
    '在滿心歡喜感受著大家氣息的{{actor}}周圍，一圈溫暖的氛圍自然擴散開來。',
    '{{actor}}輕快地走向夥伴的身影，讓整個空間的空氣都柔和地明亮起來。'
  ],
  activity: [
    '精神滿滿地在工房裡穿梭的{{actor}}，以輕快的節奏為這一天帶來嶄新的氣息。',
    '配合著{{actor}}生氣勃勃的腳步，一段愉快的時光也悄悄到訪。'
  ],
  caution: [
    '總是細心觀察周遭的{{actor}}，最先察覺到那抹安靜卻確切的變化。',
    '那是唯獨珍惜穩重步調的{{actor}}，才得以發現的寧靜畫面。'
  ],
  affection: [
    '在安心依偎著蒂蒂與夥伴溫暖的{{actor}}身旁，一段溫柔的瞬間悄悄萌芽。',
    '神情放鬆地依偎在旁的{{actor}}，為星屑工房添上了柔和的餘韻。'
  ],
  focus: [
    '全神貫注面對眼前事物的{{actor}}，那份靜謐的專注結出了小小的果實。',
    '在{{actor}}沉穩堅定的凝視前方，一幅動人的光景緩緩浮現。'
  ],
  sensitivity: [
    '捕捉到空氣中細微脈動的{{actor}}，展露出清澈而敏銳的回應。',
    '能察覺細膩變化的{{actor}}，輕輕接住了世界傳來的溫柔回音。'
  ],
  independence: [
    '以自己的步調愜意度日的{{actor}}，在自在前行的路上遇見了迷人的風景。',
    '不被任何人催促、從容自若的{{actor}}，自然地牽引出這段美好的片刻。'
  ],
  default: [
    '在往返星屑工房與夢莉亞的日子裡，一段真切的記憶在{{actor}}身旁刻畫了下來。',
    '作為沒有劇本的日常一頁，我們與{{actor}}共享了這份溫暖的瞬間。'
  ]
});

const TONE_VARIANTS_ZH_TW = Object.freeze({
  curiosity: '因為你總是對嶄新的風景感到新奇，我們的發現才會源源不絕呢。',
  sociability: '原來與誰彼此共鳴的喜悅，真的會化作肉眼可見的溫暖光芒呢。',
  activity: '你那充滿活力的一步，為整座星屑工房帶來了舒爽的微風喔。',
  caution: '正因為你總是細心守望著周遭，才能察覺這份微小的溫柔呢。',
  affection: '能擁有一個安心彼此依偎的地方，比什麼都還要美好呢。',
  focus: '你又讓我重新體會到，全心全意面對當下的時光有多麼動人了。',
  sensitivity: '能接住微小氣息的這份敏銳，讓整個世界都變得更加豐富了呢。',
  independence: '正因為能按照自己的步調自由生活，才會誕生如此自然真摯的瞬間呢。',
  default: '共同活在每一天裡的點滴，本身就會化作最動人的物語呢。'
});

const TRAIT_LEAD_VARIANTS_KO_KR = Object.freeze({
  curiosity: [
    '눈을 반짝이며 주변을 찬찬히 살피던 {{actor}} 곁에서 뜻밖의 작은 장면이 피어났다.',
    '무엇이든 호기심 어린 눈으로 바라보는 {{actor}}의 시선 끝에서 부드러운 이야기가 움직이기 시작했다.'
  ],
  sociability: [
    '모두의 기운을 기쁘게 느끼던 {{actor}} 주위로 따뜻한 온기가 자연스레 번져 나갔다.',
    '동료들에게 경쾌하게 다가가는 {{actor}}의 몸짓이 그 자리의 공기를 환하게 밝혀 주었다.'
  ],
  activity: [
    '기운차게 공방을 누비던 {{actor}}의 경쾌한 발걸음이 하루에 산뜻한 바람을 실어 왔다.',
    '생기 넘치는 {{actor}}의 발맞춤을 따라 즐거운 한때가 살며시 찾아왔다.'
  ],
  caution: [
    '주변을 차분히 살피던 {{actor}}이(가) 고요하면서도 분명한 변화를 누구보다 먼저 알아챘다.',
    '신중한 발걸음을 소중히 여기는 {{actor}}이기에 발견할 수 있었던 평온한 순간이었다.'
  ],
  affection: [
    '티티와 동료들의 온기에 안심하고 기대어 있던 {{actor}} 곁에서 다정한 순간이 싹텄다.',
    '편안한 표정으로 곁에 기대는 {{actor}}의 온기가 공방에 부드러운 여운을 남겼다.'
  ],
  focus: [
    '한 가지에 차분히 마음을 쏟던 {{actor}}의 고요한 집중이 작은 결실을 맺었다.',
    '흔들림 없는 눈빛으로 지켜보던 {{actor}} 앞에 아름다운 장면이 모습을 드러냈다.'
  ],
  sensitivity: [
    '공기 속 미세한 떨림을 알아챈 {{actor}}이(가) 맑고 섬세한 반응을 보여 주었다.',
    '작은 변화도 놓치지 않는 {{actor}}의 섬세함이 세상의 다정한 대답을 건져 올렸다.'
  ],
  independence: [
    '자신만의 속도로 편안히 시간을 보내던 {{actor}}이(가) 자유로운 발걸음 속에 멋진 장면을 불러왔다.',
    '누구에게도 재촉받지 않고 느긋이 지내는 {{actor}}의 여유가 자연스러운 이야기로 이어졌다.'
  ],
  default: [
    '공방과 유메리아를 오가는 나날 속에서 {{actor}} 곁에 소중한 기억이 새겨졌다.',
    '정해진 각본 없는 일상의 한 페이지로 {{actor}}와(과) 따뜻한 순간을 나누었다.'
  ]
});

const TONE_VARIANTS_KO_KR = Object.freeze({
  curiosity: '늘 새로운 풍경을 즐거워해 주니까 발견이 마를 날이 없네.',
  sociability: '누군가와 서로 공명하는 기쁨이 이렇게 눈에 보이는 빛이 되는구나.',
  activity: '활기찬 발걸음 하나가 공방 전체에 상쾌한 바람을 불어넣어 주네.',
  caution: '주변을 정성껏 살펴 주니까 이런 작은 다정함도 알아챌 수 있나 봐.',
  affection: '마음 놓고 서로 기댈 수 있는 곳이 있다는 게 무엇보다 소중해.',
  focus: '한 순간에 온 마음을 다하는 시간이 얼마나 아름다운지 다시금 느꼈어.',
  sensitivity: '작은 기운도 받아들이는 섬세함 덕분에 이 세상이 한층 풍요롭게 느껴져.',
  independence: '자기만의 보폭으로 자유롭게 지낼 수 있으니까 이렇게 자연스러운 순간이 태어나나 봐.',
  default: '함께 살아가는 매일 그 자체가 가장 아름다운 이야기가 되어 가네.'
});

const EVENT_TYPE_PRIORITY = Object.freeze({
  'phenomenon:lab': 100,
  'phenomenon:region': 98,
  'pet:fused': 92,
  'pet:evolved': 90,
  'social:milestone': 86,
  'region:restored': 84,
  'region:skill_reaction': 78,
  'contest:won': 74,
  'social:first_meeting': 70,
  'expedition:wildlife_meet': 66,
  'expedition:toy_found': 64,
  'region:first_visit': 60,
  'pet:awakened': 56,
  'causal:action_origin': 50
});

export function stableHash(str) {
  let h = 2166136261;
  const s = String(str ?? '');
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function getDominantTrait(simStory, uid) {
  if (!simStory?.getPersonalityProfile || !Number.isInteger(uid)) return 'default';
  try {
    const prof = simStory.getPersonalityProfile(uid);
    const raw = prof?.raw;
    if (!raw || typeof raw !== 'object') return 'default';
    let bestKey = 'default';
    let bestVal = -1;
    for (const [k, v] of Object.entries(raw)) {
      if (typeof v === 'number' && v > bestVal && TRAIT_LEAD_VARIANTS[k]) {
        bestVal = v;
        bestKey = k;
      }
    }
    return bestVal >= 0.55 ? bestKey : 'default';
  } catch {
    return 'default';
  }
}

function extractParticipants(ev, g) {
  const out = [];
  if (!Array.isArray(ev?.participants)) return out;
  for (const pt of ev.participants) {
    if (!pt || typeof pt !== 'object') continue;
    const livePet = Number.isInteger(pt.uid) ? g?.pets?.find(p => p.uid === pt.uid) : null;
    const spId = pt.speciesId || livePet?.id || null;
    const sp = spId ? species[spId] : null;
    const name = (typeof pt.name === 'string' && pt.name.trim())
      ? pt.name.trim()
      : (livePet?.name || sp?.name || null);
    if (!name) continue;
    out.push({
      uid: Number.isInteger(pt.uid) ? pt.uid : (livePet?.uid ?? null),
      id: spId,
      name,
      speciesName: sp?.name || name,
      assetId: sp?.assetId || null,
      skill: sp?.skill || null
    });
  }
  return out;
}

function buildCauseLine(ev, simStory, isArchived) {
  if (isArchived) {
    return '詳しい前後の経緯はアーカイブへ簡潔に収められているが、確かな記録としてここに残っている。';
  }
  if (!simStory?.getEventCausalChain || !ev?.eventId) {
    return '日々の暮らしと探索の積み重ねが、静かにこの瞬間へと繋がっていた。';
  }
  try {
    const chain = simStory.getEventCausalChain(ev.eventId);
    const causes = Array.isArray(chain)
      ? chain.filter(c => c && c.eventId !== ev.eventId)
      : (Array.isArray(chain?.causes) ? chain.causes.filter(Boolean) : []);
    if (causes.length > 0) {
      const root = causes[0];
      const rootSummary = typeof root?.summary === 'string' && root.summary.trim()
        ? root.summary.trim().replace(/[。！？!?]+$/, '')
        : null;
      if (rootSummary) {
        return `振り返れば、「${rootSummary}」という出来事が小さなきっかけになっていた。`;
      }
    }
  } catch {}
  return '工房や旅先での自然なふるまいが重なり合い、この出来事へと繋がった。';
}

function cleanSummary(ev, placeName, phenomenonName, isArchived) {
  const raw = typeof ev?.summary === 'string' ? ev.summary.trim() : '';
  if (raw && !raw.startsWith('旧セーブの記憶記録から復元された出来事')) {
    return /[。！？!?]$/.test(raw) ? raw : `${raw}。`;
  }
  if (phenomenonName) {
    return `${placeName}で特別な魔法現象「${phenomenonName}」が観測された。`;
  }
  if (isArchived) {
    return `${placeName}での確かな出来事がアーカイブ記録として残されている。`;
  }
  return `${placeName}で忘れがたいひと幕が記録された。`;
}

function selectTemplateForEvent(ev, {isArchived, hasCausalChain, dominantTrait}) {
  const matching = V32_EMERGENT_EVENTS.filter(t =>
    Array.isArray(t.emergentEventTypes) && t.emergentEventTypes.includes(ev.type)
  );
  if (!matching.length) return null;

  if (isArchived) {
    const arch = matching.find(t => t.variantTag === 'archived' || t.variantTag === 'archive_fallback');
    if (arch) return arch;
  }
  if (hasCausalChain) {
    const causal = matching.find(t => t.variantTag === 'causal' || t.variantTag === 'chain');
    if (causal) return causal;
  }
  if (dominantTrait === 'caution') {
    const c = matching.find(t => t.variantTag === 'cautious' || t.variantTag === 'quiet');
    if (c) return c;
  }
  const nonArchive = matching.filter(t => t.variantTag !== 'archived' && t.variantTag !== 'archive_fallback');
  const pool = nonArchive.length ? nonArchive : matching;
  const idx = stableHash(`${ev.eventId}:${ev.type}`) % pool.length;
  return pool[idx];
}

export function composeEmergentStoryInstance(g, simStory, simEnabled, rawEvent) {
  if (!g || !simEnabled || !simStory || !rawEvent?.eventId) return null;
  let resolved = null;
  try {
    resolved = simStory.resolvePersistentEvent
      ? simStory.resolvePersistentEvent(rawEvent.eventId)
      : {found: true, status: rawEvent.isArchived ? 'archived' : 'active', event: rawEvent};
  } catch {
    return null;
  }
  if (!resolved?.found) return null;
  const ev = resolved.event || rawEvent;
  if (!ev?.type) return null;

  const isArchived = Boolean(resolved.status === 'archived' || resolved.isArchived || ev.isArchived);
  const areaId = Number.isInteger(ev.areaId) ? ev.areaId : null;
  const placeName = (areaId !== null && areas[areaId]) ? areas[areaId].name : '星屑工房';
  const phenomenonId = ev.phenomenonId || ev.outcome?.phenomenonId || null;
  const phenomenonName = ev.outcome?.phenomenonName
    || (phenomenonId ? PHENOMENON_LABELS[phenomenonId] : null)
    || '夢の共鳴';

  const participants = extractParticipants(ev, g);
  const primaryUid = participants[0]?.uid ?? null;
  const dominantTrait = getDominantTrait(simStory, primaryUid);
  const actorNames = participants.length
    ? participants.map(p => p.name).join('と')
    : '仲間たち';

  let hasCausalChain = false;
  if (!isArchived && simStory.getEventCausalChain) {
    try {
      const ch = simStory.getEventCausalChain(ev.eventId);
      const causes = Array.isArray(ch)
        ? ch.filter(c => c && c.eventId !== ev.eventId)
        : (Array.isArray(ch?.causes) ? ch.causes.filter(Boolean) : []);
      hasCausalChain = causes.length > 0;
    } catch {}
  }

  const template = selectTemplateForEvent(ev, {isArchived, hasCausalChain, dominantTrait});
  if (!template) return null;

  const leadPool = TRAIT_LEAD_VARIANTS[dominantTrait] || TRAIT_LEAD_VARIANTS.default;
  const leadRaw = leadPool[stableHash(`${ev.eventId}:lead`) % leadPool.length];
  const leadLine = leadRaw.replace(/\{\{actor\}\}/g, actorNames);
  const causeLine = buildCauseLine(ev, simStory, isArchived);
  const toneLine = TONE_VARIANTS[dominantTrait] || TONE_VARIANTS.default;
  const summary = cleanSummary(ev, placeName, phenomenonId ? phenomenonName : null, isArchived);

  // Build parallel EN / ES / PT-BR / ZH-TW / KO-KR projections so live 6-language toggling works cleanly mid-story
  const buildProjection = (lang) => {
    const place = areaId !== null
      ? locAreaName(areaId, lang)
      : (lang === 'ko-KR' ? '별가루 공방' : lang === 'zh-TW' ? '星屑工房' : lang === 'es' ? 'Taller Estelar' : lang === 'pt-BR' ? 'Oficina Estelar' : 'Stardust Workshop');
    const phen = phenomenonId
      ? (locPhenomenon({id: phenomenonId, name: phenomenonName}, lang)?.name || phenomenonName)
      : (lang === 'ko-KR' ? '꿈의 공명' : lang === 'zh-TW' ? '夢之共鳴' : lang === 'es' ? 'Resonancia de Sueño' : lang === 'pt-BR' ? 'Ressonância de Sonho' : 'Dream Resonance');
    const joinWord = lang === 'ko-KR' ? ', ' : lang === 'zh-TW' ? '與' : lang === 'es' ? ' y ' : lang === 'pt-BR' ? ' e ' : ' and ';
    const fallbackActors = lang === 'ko-KR' ? '동료들' : lang === 'zh-TW' ? '夥伴們' : lang === 'es' ? 'Compañeros' : lang === 'pt-BR' ? 'Companheiros' : 'Companions';
    const actors = participants.length
      ? participants.map(p => displayPetName({id: p.id, name: p.name}, lang)).join(joinWord)
      : fallbackActors;
    const leadMap = lang === 'ko-KR'
      ? TRAIT_LEAD_VARIANTS_KO_KR
      : lang === 'zh-TW'
        ? TRAIT_LEAD_VARIANTS_ZH_TW
        : lang === 'es'
          ? TRAIT_LEAD_VARIANTS_ES
          : lang === 'pt-BR'
            ? TRAIT_LEAD_VARIANTS_PT_BR
            : TRAIT_LEAD_VARIANTS_EN;
    const toneMap = lang === 'ko-KR'
      ? TONE_VARIANTS_KO_KR
      : lang === 'zh-TW'
        ? TONE_VARIANTS_ZH_TW
        : lang === 'es'
          ? TONE_VARIANTS_ES
          : lang === 'pt-BR'
            ? TONE_VARIANTS_PT_BR
            : TONE_VARIANTS_EN;
    const lPool = leadMap[dominantTrait] || leadMap.default;
    const lLine = lPool[stableHash(`${ev.eventId}:lead`) % lPool.length].replace(/\{\{actor\}\}/g, actors);
    const tLine = toneMap[dominantTrait] || toneMap.default;
    const cLine = lang === 'ko-KR'
      ? (isArchived
          ? '자세한 앞뒤 경위는 아카이브에 간결히 정리되어 있지만, 분명한 기록으로 이곳에 고스란히 남아 있다.'
          : hasCausalChain
            ? '돌이켜 보면 앞서 있었던 일상의 작은 계기가 조용히 이 순간으로 이어져 있었다.'
            : '공방과 여행길에서 나누었던 자연스러운 움직임이 겹쳐져 이 장면으로 이어졌다.')
      : lang === 'zh-TW'
        ? (isArchived
            ? '雖然詳細的前因後果已精簡收錄於檔案庫中，但這段真切的紀錄依然安穩地留存在這裡。'
            : hasCausalChain
              ? '回頭一看，先前日常生活中一個小小的契機，悄然牽起了這段連綿的緣分。'
              : '工房與旅途中自然的互動彼此交疊，溫柔地匯聚成了這一幕。')
        : lang === 'es'
          ? (isArchived
              ? 'Aunque los detalles reposan brevemente en el archivo, el registro fiel sigue a salvo aquí.'
              : hasCausalChain
                ? 'Mirando atrás, un pequeño gesto cotidiano anterior dio origen en calma a este momento.'
                : 'Instantes naturales del taller y de la ruta se entrelazaron suavemente en esta escena.')
          : lang === 'pt-BR'
            ? (isArchived
                ? 'Embora os detalhes repousem de forma breve no arquivo, o registro fiel continua a salvo aqui.'
                : hasCausalChain
                  ? 'Olhando para trás, um pequeno momento anterior do dia a dia iniciou em silêncio esta cena.'
                  : 'Instantes naturais da oficina e da trilha se entrelaçaram suavemente neste momento.')
            : (isArchived
                ? 'Though the finer details now rest concisely in the archive, the true record remains safely here.'
                : hasCausalChain
                  ? 'Looking back, an earlier everyday moment quietly set this chain of events in motion.'
                  : 'Natural moments in the workshop and along the trail wove gently together into this scene.');
    const sum = (() => {
      if (phenomenonId) {
        if (lang === 'ko-KR') return `${place}에서 특별한 마법 현상 「${phen}」이(가) 관측되었다.`;
        if (lang === 'zh-TW') return `在${place}觀測到了特別的魔法現象「${phen}」。`;
        if (lang === 'es') return `El fenómeno mágico «${phen}» fue observado en ${place}.`;
        if (lang === 'pt-BR') return `O fenômeno mágico “${phen}” foi observado em ${place}.`;
        return `The magical phenomenon “${phen}” was observed in ${place}.`;
      }
      if (lang === 'ko-KR') {
        if (ev.type === 'pet:awakened') return `${actors}이(가) ${place}에서 깨어났다.`;
        if (ev.type === 'pet:evolved') return `${actors}이(가) ${place}에서 새로운 모습으로 진화했다.`;
        if (ev.type === 'pet:fused') return `새로운 토이멜 ${actors}이(가) ${place}에서 꿈 융합으로 태어났다.`;
        if (ev.type === 'social:first_meeting') return `${actors}이(가) ${place}에서 처음 만났다.`;
        if (ev.type === 'social:milestone') return `${actors}이(가) ${place}에서 한층 깊은 유대를 맺었다.`;
        if (ev.type === 'region:first_visit') return `${actors}이(가) 처음으로 ${place}에 발을 디뎠다.`;
        if (ev.type === 'region:restored') return `${actors}와(과) 함께 ${place}의 꿈 흐름을 되살렸다.`;
        if (ev.type === 'region:skill_reaction') return `${place}의 자연이 ${actors}의 능력에 화답해 공명했다.`;
        if (ev.type === 'expedition:toy_found') return `${place}에서 잠들어 있던 오래된 완구를 발견했다.`;
        if (ev.type === 'expedition:wildlife_meet') return `${place}에서 야생 토이멜의 모습을 고요히 관찰했다.`;
        if (ev.type === 'contest:won') return `${actors}이(가) 무대 위에서 따뜻하게 빛났다.`;
        if (isArchived) return `${place}에서 남긴 소중한 기록이 아카이브에 안전히 보관되어 있다.`;
        return `${place}에서 잊지 못할 한때가 기록되었다.`;
      }
      if (lang === 'zh-TW') {
        if (ev.type === 'pet:awakened') return `${actors}在${place}甦醒了。`;
        if (ev.type === 'pet:evolved') return `${actors}在${place}進化成了嶄新的姿態。`;
        if (ev.type === 'pet:fused') return `嶄新的托伊梅爾「${actors}」在${place}透過夢融合誕生了。`;
        if (ev.type === 'social:first_meeting') return `${actors}在${place}初次相遇了。`;
        if (ev.type === 'social:milestone') return `${actors}在${place}加深了彼此的羈絆。`;
        if (ev.type === 'region:first_visit') return `${actors}初次踏足${place}。`;
        if (ev.type === 'region:restored') return `與${actors}一同讓${place}恢復了夢境的流動。`;
        if (ev.type === 'region:skill_reaction') return `${place}的自然環境與${actors}的能力產生了共鳴。`;
        if (ev.type === 'expedition:toy_found') return `在${place}發現了沉睡中的古老玩具。`;
        if (ev.type === 'expedition:wildlife_meet') return `在${place}安靜地觀察了野生托伊梅爾的身影。`;
        if (ev.type === 'contest:won') return `${actors}在舞台上綻放出溫暖動人的光彩。`;
        if (isArchived) return `在${place}留下的真切紀錄已安穩保存於檔案庫中。`;
        return `在${place}留下了一段令人難忘的片刻。`;
      }
      if (lang === 'es') {
        if (ev.type === 'pet:awakened') return `${actors} despertó en ${place}.`;
        if (ev.type === 'pet:evolved') return `${actors} evolucionó a una nueva forma en ${place}.`;
        if (ev.type === 'pet:fused') return `Un nuevo Toymel, ${actors}, nació mediante Fusión Onírica en ${place}.`;
        if (ev.type === 'social:first_meeting') return `${actors} se conocieron por primera vez en ${place}.`;
        if (ev.type === 'social:milestone') return `${actors} estrecharon su vínculo en ${place}.`;
        if (ev.type === 'region:first_visit') return `${actors} visitó ${place} por primera vez.`;
        if (ev.type === 'region:restored') return `El flujo de sueños volvió a ${place} junto a ${actors}.`;
        if (ev.type === 'region:skill_reaction') return `La naturaleza de ${place} resonó con el don de ${actors}.`;
        if (ev.type === 'expedition:toy_found') return `Se descubrió un juguete antiguo dormido en ${place}.`;
        if (ev.type === 'expedition:wildlife_meet') return `Se observaron Toymel silvestres en calma en ${place}.`;
        if (ev.type === 'contest:won') return `${actors} brilló con calidez en el escenario.`;
        if (isArchived) return `Un registro fiel de ${place} permanece a salvo en el archivo.`;
        return `Un momento inolvidable ocurrió en ${place}.`;
      }
      if (lang === 'pt-BR') {
        if (ev.type === 'pet:awakened') return `${actors} despertou em ${place}.`;
        if (ev.type === 'pet:evolved') return `${actors} evoluiu para uma nova forma em ${place}.`;
        if (ev.type === 'pet:fused') return `Um novo Toymel, ${actors}, nasceu pela Fusão Onírica em ${place}.`;
        if (ev.type === 'social:first_meeting') return `${actors} se encontraram pela primeira vez em ${place}.`;
        if (ev.type === 'social:milestone') return `${actors} aprofundaram seu laço em ${place}.`;
        if (ev.type === 'region:first_visit') return `${actors} pisou em ${place} pela primeira vez.`;
        if (ev.type === 'region:restored') return `O fluxo dos sonhos voltou a ${place} ao lado de ${actors}.`;
        if (ev.type === 'region:skill_reaction') return `A natureza de ${place} ressoou com o dom de ${actors}.`;
        if (ev.type === 'expedition:toy_found') return `Um brinquedo antigo adormecido foi descoberto em ${place}.`;
        if (ev.type === 'expedition:wildlife_meet') return `Toymel silvestres foram observados em paz em ${place}.`;
        if (ev.type === 'contest:won') return `${actors} brilhou com carinho no palco.`;
        if (isArchived) return `Um registro fiel de ${place} repousa seguro no arquivo.`;
        return `Um momento inesquecível aconteceu em ${place}.`;
      }
      const raw = typeof ev?.summary === 'string' ? ev.summary.trim() : '';
      if (raw && !/[\u3040-\u30ff\u4e00-\u9faf]/.test(raw)) {
        return /[.!?]$/.test(raw) ? raw : `${raw}.`;
      }
      if (ev.type === 'pet:awakened') return `${actors} awakened in ${place}.`;
      if (ev.type === 'pet:evolved') return `${actors} evolved into a new form in ${place}.`;
      if (ev.type === 'pet:fused') return `A brand-new Toymel, ${actors}, was born through Dream Fusion in ${place}.`;
      if (ev.type === 'social:first_meeting') return `${actors} met for the first time in ${place}.`;
      if (ev.type === 'social:milestone') return `${actors} deepened their bond in ${place}.`;
      if (ev.type === 'region:first_visit') return `${actors} set foot in ${place} for the first time.`;
      if (ev.type === 'region:restored') return `The flow of dreams was restored to ${place} alongside ${actors}.`;
      if (ev.type === 'region:skill_reaction') return `The nature of ${place} resonated with ${actors}’s ability.`;
      if (ev.type === 'expedition:toy_found') return `A sleeping antique toy was discovered in ${place}.`;
      if (ev.type === 'expedition:wildlife_meet') return `Wild Toymel were peacefully observed in ${place}.`;
      if (ev.type === 'contest:won') return `${actors} shone warmly on the showcase stage.`;
      if (isArchived) return `A true record from ${place} rests safely in the archive.`;
      return `An unforgettable moment unfolded in ${place}.`;
    })();
    return {
      placeName: place,
      phenomenonName: phen,
      actorNames: actors,
      leadLine: lLine,
      causeLine: cLine,
      toneLine: tLine,
      summary: sum
    };
  };

  return {
    template,
    eventId: template.id,
    sourceEventId: ev.eventId,
    sourceEventType: ev.type,
    isArchived,
    focusPetUid: primaryUid,
    areaId,
    triggerPayload: {
      focusPetUid: primaryUid,
      emergentEvent: {
        eventId: ev.eventId,
        type: ev.type,
        areaId,
        isArchived
      },
      emergentContext: {
        sourceEventId: ev.eventId,
        dedupeKey: ev.eventId,
        type: ev.type,
        areaId,
        isArchived,
        placeName,
        phenomenonId,
        phenomenonName,
        actorNames,
        participants,
        leadLine,
        causeLine,
        toneLine,
        summary,
        en: buildProjection('en'),
        es: buildProjection('es'),
        'pt-BR': buildProjection('pt-BR'),
        'zh-TW': buildProjection('zh-TW'),
        'ko-KR': buildProjection('ko-KR')
      }
    }
  };
}

export function findReadyEmergentStories(g, simStory, simEnabled, {includeArchived = true, limit = 6} = {}) {
  if (!g || !simEnabled || !simStory?.queryPersistentEvents) return [];
  try {
    const all = simStory.queryPersistentEvents({includeArchived});
    if (!Array.isArray(all) || !all.length) return [];

    // Filter unseen events and sort by significance + recency deterministically
    const candidates = all
      .filter(ev => ev?.eventId && ev?.type && !isEmergentSeen(g, ev.eventId))
      .sort((a, b) => {
        const pa = EVENT_TYPE_PRIORITY[a.type] ?? 40;
        const pb = EVENT_TYPE_PRIORITY[b.type] ?? 40;
        if (pb !== pa) return pb - pa;
        const ta = typeof a.simTime === 'number' ? a.simTime : 0;
        const tb = typeof b.simTime === 'number' ? b.simTime : 0;
        return tb - ta;
      });

    const out = [];
    for (const ev of candidates) {
      if (out.length >= limit) break;
      const composed = composeEmergentStoryInstance(g, simStory, simEnabled, ev);
      if (composed) out.push(composed);
    }
    return out;
  } catch {
    return [];
  }
}
