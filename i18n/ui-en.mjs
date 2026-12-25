/* ==========================================================================
   YUMEIRO TOY LAB — COMPLETE UI & SYSTEM STRING DICTIONARY (ja / en)
   - Used via `t(key, vars)` in `/i18n/index.mjs`.
   - American English, Cozy Fantasy × Antique Toys × Living Magic tone.
   - Safe fallback to Japanese if any key were ever missing.
   ========================================================================== */

export const UI_STRINGS = Object.freeze({
  // --- App / Meta / Rotate / Global ---
  'app.title': { ja: 'ゆめいろトイラボ', en: 'YUMEIRO TOY LAB' },
  'app.htmlTitle': { ja: 'ゆめいろトイラボ | YUMEIRO TOY LAB', en: 'YUMEIRO TOY LAB | Cozy Fantasy Toy Workshop RPG' },
  'app.metaDesc': {
    ja: 'ティティと魔法玩具の育成・研究・探索RPG',
    en: 'A cozy fantasy RPG about restoring forgotten toys, befriending magical creatures, and exploring a world woven from dreams.'
  },
  'rotate.eyebrow': { ja: 'LANDSCAPE MODE', en: 'LANDSCAPE MODE' },
  'rotate.title': { ja: 'ゆめいろトイラボ', en: 'YUMEIRO TOY LAB' },
  'rotate.body': {
    ja: 'このゲームは横画面専用レイアウトでプレイできます。<br><strong>端末を横向きにしてください。</strong>',
    en: 'This game is designed for landscape orientation.<br><strong>Please rotate your device sideways.</strong>'
  },

  // --- Common Buttons & Labels ---
  'common.close': { ja: '閉じる', en: 'Close' },
  'common.cancel': { ja: 'キャンセル', en: 'Cancel' },
  'common.confirm': { ja: '決定', en: 'Confirm' },
  'common.back': { ja: '戻る', en: 'Back' },
  'common.open': { ja: '開く', en: 'Open' },
  'common.none': { ja: 'なし', en: 'None' },
  'common.dayN': { ja: '{n}日目', en: 'Day {n}' },
  'common.rankN': { ja: '研究ランク {n}', en: 'Research Rank {n}' },
  'common.rankShort': { ja: 'ランク{n}', en: 'Rank {n}' },
  'common.lvN': { ja: 'Lv.{n}', en: 'Lv. {n}' },
  'common.bondN': { ja: '親密度 {n}', en: 'Bond {n}' },
  'common.fatigueN': { ja: '疲労 {n}/8', en: 'Fatigue {n}/8' },
  'common.apN': { ja: '行動力 {n}', en: 'AP {n}' },
  'common.rpN': { ja: '研究ポイント {n}', en: 'RP {n}' },
  'common.countItems': { ja: '{n}個', en: '{n}' },
  'common.countTimes': { ja: '{n}回', en: '{n}×' },
  'common.countSpecies': { ja: '{n}種', en: '{n} species' },
  'common.countCompanions': { ja: '{n}体', en: '{n}' },
  'common.companion': { ja: '仲間', en: 'Companion' },
  'common.toymel': { ja: 'トイメル', en: 'Toymel' },
  'common.workshop': { ja: '星屑工房', en: 'Stardust Workshop' },
  'common.saveFailed': {
    ja: 'ブラウザーに保存できません。設定からセーブを書き出せます。',
    en: 'Unable to save to browser storage. You can export a backup from Settings.'
  },
  'common.saveLoadError': {
    ja: 'セーブを読み込めませんでした。設定からバックアップを読み込めます。',
    en: 'Could not load your save data. You can restore a backup from Settings.'
  },
  'common.tabSwitched': {
    ja: '別のタブのセーブに切り替えました。',
    en: 'Synced with save data from another tab.'
  },

  // --- Title Screen ---
  'title.eyebrow': {
    ja: 'Antique Dream Workshop RPG',
    en: 'Cozy Fantasy × Antique Toys × Living Magic'
  },
  'title.tagline': {
    ja: '忘れられた玩具を修復し、魔法の生命「トイメル」と出会い、夢が巡る世界を旅する研究RPG',
    en: 'A cozy fantasy RPG about restoring forgotten toys, befriending magical creatures, and exploring a world woven from dreams.'
  },
  'title.continue': { ja: 'つづきから', en: 'Continue' },
  'title.start': { ja: 'はじめから', en: 'New Journey' },
  'title.newGame': { ja: '最初から始める', en: 'Start Fresh' },
  'title.settings': { ja: '設定', en: 'Settings' },
  'title.installApp': { ja: 'アプリをインストール', en: 'Install App' },
  'title.addHome': { ja: 'ホーム画面に追加', en: 'Add to Home Screen' },
  'title.credit': { ja: 'Ver.4.1 · © 2026 Tovrinea Studio', en: 'Ver.4.1 · © 2026 Tovrinea Studio' },
  'title.saveSummary': {
    ja: '{day}日目 ／ 仲間 {pets}体 ／ 修復 {done}/6地域',
    en: 'Day {day} · {pets} Toymel · {done}/6 Regions Restored'
  },
  'title.newGameTitle': { ja: '最初から始めますか？', en: 'Begin a New Journey?' },
  'title.newGameBody': {
    ja: '現在のセーブデータを初期化して、序章からやり直します。必要なら先に設定からセーブを書き出しておけます。',
    en: 'This will reset your current save data and start from the prologue. You can export a backup from Settings first if you wish to keep it.'
  },
  'title.newGameConfirm': { ja: '新しく始める', en: 'Start New Journey' },

  // --- Opening & Starter Choice ---
  'opening.eyebrow': { ja: 'PROLOGUE · STARDUST WORKSHOP', en: 'PROLOGUE · STARDUST WORKSHOP' },
  'opening.title': { ja: '星屑工房への招待状', en: 'An Invitation to Stardust Workshop' },
  'opening.p1': {
    ja: '古い玩具を直すのが好きな少女ティティのもとに、今は亡き祖母セレスティアから一通の手紙と「ハートの魔法鍵」が届いた。',
    en: 'To Titi—a young researcher fond of mending old toys—arrives a wax-sealed letter from her late grandmother Celestia, along with the Enchanted Heart Key.'
  },
  'opening.p2': {
    ja: '扉を開けた先の「星屑工房」には、大切にされていた記憶を宿した眠る玩具たちが、もう一度目を覚ます日を待っている。',
    en: 'Behind the workshop door, sleeping toys carrying cherished memories wait quietly for gentle hands to awaken them once more.'
  },
  'opening.enter': { ja: '星屑工房へ入る', en: 'Enter Stardust Workshop' },
  'starter.eyebrow': { ja: 'FIRST ENCOUNTER', en: 'FIRST ENCOUNTER' },
  'starter.title': { ja: '最初に修復する玩具を選んでください', en: 'Choose Your First Sleeping Toy' },
  'starter.lead': {
    ja: 'どの玩具を選んでも、あとから探索で他の玩具とも出会えます。気になった子から迎えてみましょう。',
    en: 'Whichever toy calls to you first, you will be able to find the others on future expeditions. Begin with the companion who catches your heart.'
  },
  'starter.choose': { ja: 'この玩具を選ぶ', en: 'Choose This Toy' },
  'starter.confirm': { ja: '「{name}」を最初の玩具に選びました。', en: 'You chose {name} as your first sleeping toy.' },

  // --- Left Rail / Navigation ---
  'nav.lab': { ja: '工房', en: 'Workshop' },
  'nav.map': { ja: '探索', en: 'Explore' },
  'nav.pets': { ja: '仲間', en: 'Companions' },
  'nav.awaken': { ja: '覚醒', en: 'Awaken' },
  'nav.repair': { ja: '修復', en: 'Restore' },
  'nav.craft': { ja: '加工', en: 'Craft' },
  'nav.evolve': { ja: '進化', en: 'Evolve' },
  'nav.fusion': { ja: '夢融合', en: 'Fusion' },
  'nav.book': { ja: '図鑑', en: 'Compendium' },
  'nav.story': { ja: '日誌', en: 'Journal' },
  'nav.quest': { ja: '依頼', en: 'Requests' },
  'nav.contest': { ja: '発表', en: 'Contests' },
  'nav.bag': { ja: '持ち物', en: 'Bag' },
  'nav.settings': { ja: '設定', en: 'Settings' },
  'nav.rest': { ja: '休息', en: 'Rest' },
  'nav.tripLocked': { ja: '研究所の設備は帰還後に使えます。', en: 'Workshop facilities are available once you return from your expedition.' },

  // --- Workshop (Lab) ---
  'lab.title': { ja: '星屑工房', en: 'Stardust Workshop' },
  'lab.restAction': { ja: '休息して時間を進める', en: 'Rest & Advance Time' },
  'lab.restToast': { ja: '{phase}になりました。仲間たちの疲労がやわらぎました。', en: 'It is now {phase}. Your companions feel rested and refreshed.' },
  'lab.swapResidents': { ja: '工房の仲間を交代', en: 'Rotate Visitors' },
  'lab.observeWorkshop': { ja: '工房を観察', en: 'Observe Workshop' },
  'lab.petGreet': { ja: 'タップして挨拶する', en: 'Tap to greet' },
  'lab.noReserveSwap': { ja: 'いま交代できる控えのトイメルがいません。', en: 'No resting companions are waiting to rotate in right now.' },
  'lab.swappedIn': { ja: '{name}が工房へ遊びに来ました。', en: '{name} came by to spend time in the workshop.' },
  'lab.swappedGeneric': { ja: '工房の仲間を交代しました。', en: 'Rotated the companions visiting the workshop.' },
  'lab.pinOn': { ja: '{name}を工房の観察枠に呼びました。', en: 'Invited {name} to stay in the workshop spotlight.' },
  'lab.pinOff': { ja: '{name}の観察枠固定を解除しました。', en: 'Let {name} roam freely on the usual workshop rotation.' },
  'lab.pinUpdated': { ja: '工房の観察設定を更新しました。', en: 'Updated workshop visitor preferences.' },
  'lab.nextGoal': { ja: '現在の目標', en: 'Current Objective' },
  'lab.phenomenonLive': { ja: '発生中：{name} — {desc}', en: 'Active: {name} — {desc}' },
  'lab.phenomenonRecordBtn': { ja: '図鑑に記録', en: 'Log Phenomenon' },
  'lab.lifeStoryHint': { ja: '任意の小さな物語を見る', en: 'View an optional companion story' },
  'lab.lifeMore': { ja: '+{n}', en: '+{n}' },

  // --- Repair / Awaken / Craft / Evolve / Fusion ---
  'repair.title': { ja: '玩具の修復', en: 'Toy Restoration' },
  'repair.lead': {
    ja: '探索で見つけた傷んだ玩具を丁寧に直すと、魔法の研究台で覚醒できるようになります。',
    en: 'Carefully mend weathered toys found on expeditions so their Dream Cores can awaken at the research table.'
  },
  'repair.btn': { ja: '修復する', en: 'Restore Toy' },
  'repair.fixedBadge': { ja: '修復済み', en: 'Restored' },
  'repair.brokenBadge': { ja: '要修復', en: 'Needs Mending' },
  'repair.empty': { ja: 'いま修復待ちの玩具はありません。探索で新しい玩具を探しましょう。', en: 'No toys are waiting for repair right now. Explore Yumelia to discover more sleeping toys.' },
  'repair.doneToast': { ja: '「{name}」を丁寧に修復しました！', en: 'Carefully restored {name}!' },
  'repair.tutorialLead': {
    ja: '最初の玩具を修復しましょう。必要な素材は工房の棚にそろっています。',
    en: 'Let us restore your first toy. All the mending supplies you need are right here on the workbench.'
  },

  'awaken.title': { ja: '魔法の研究台・覚醒', en: 'Arcane Workbench · Awakening' },
  'awaken.lead': {
    ja: '修復した玩具と素材を並べ、ハートの魔法鍵で新しい生命を目覚めさせます。',
    en: 'Arrange a restored toy and materials on the workbench, then turn the Enchanted Heart Key to awaken a new Toymel.'
  },
  'awaken.btn': { ja: '魔法鍵で覚醒させる', en: 'Awaken with Heart Key' },
  'awaken.selectToy': { ja: '修復済みの玩具を選ぶ', en: 'Select a Restored Toy' },
  'awaken.selectRecipe': { ja: '覚醒するトイメルを選ぶ', en: 'Choose Awakening Resonance' },
  'awaken.emptyToys': { ja: '修復済みの玩具がありません。先に「修復」で直しましょう。', en: 'You have no restored toys ready. Mend one under Restore first.' },
  'awaken.tutorialLead': {
    ja: '修復した玩具に素材を添えて、ハートの魔法鍵を回しましょう。',
    en: 'Place the materials beside your restored toy and turn the Enchanted Heart Key.'
  },
  'awaken.cinematicKicker': { ja: 'DREAM CORE AWAKENING', en: 'DREAM CORE AWAKENING' },
  'awaken.cinematicTitle': { ja: '{name} が目を覚ました！', en: '{name} Has Awakened!' },
  'awaken.cinematicSub': { ja: '星屑工房に、新しい小さな命が加わりました。', en: 'A brand-new living Toymel has joined Stardust Workshop.' },
  'awaken.cinematicContinue': { ja: '工房へ迎える', en: 'Welcome to the Workshop' },

  'craft.title': { ja: '素材の加工', en: 'Material Crafting' },
  'craft.lead': {
    ja: '集めた素材を組み合わせて、覚醒や探索に役立つ結晶や修復布を作ります。',
    en: 'Combine gathered materials into specialized crystals and fine cloth for awakening and exploration.'
  },
  'craft.btn': { ja: '加工する', en: 'Craft' },
  'craft.doneToast': { ja: '{name}を加工しました。', en: 'Crafted {name}.' },

  'evolve.title': { ja: 'トイメルの進化', en: 'Toymel Evolution' },
  'evolve.lead': {
    ja: '経験と親密度を重ねた仲間は、記憶と個性をそのままに新しい姿へ成長します。',
    en: 'A companion who has grown through journeys and trust can blossom into a new form while keeping every memory and trait.'
  },
  'evolve.btn': { ja: '進化させる', en: 'Evolve Companion' },
  'evolve.empty': { ja: 'いま進化できる仲間はいません。探索や育成で成長を見守りましょう。', en: 'No companions have an evolution path ready yet. Keep exploring and caring together.' },
  'evolve.doneTitle': { ja: '進化しました！', en: 'Evolution Complete!' },
  'evolve.doneBody': { ja: '{name}は「{species}」の姿へ成長しました！', en: '{name} has grown into a {species}!' },

  'fusion.title': { ja: '夢融合', en: 'Dream Fusion' },
  'fusion.lead': {
    ja: 'ふたりの仲間の夢を響き合わせ、修復済みの玩具へ新しい独立した生命を迎えます。元の仲間はいなくなりません。',
    en: 'Harmonize two companions’ dreams with a restored toy to awaken a brand-new, independent Toymel. Neither partner is ever lost.'
  },
  'fusion.btn': { ja: '夢を響き合わせる', en: 'Begin Dream Fusion' },
  'fusion.donorA': { ja: '響き合う仲間 A', en: 'Resonating Companion A' },
  'fusion.donorB': { ja: '響き合う仲間 B', en: 'Resonating Companion B' },
  'fusion.toyLabel': { ja: '受け皿となる修復済み玩具', en: 'Restored Toy Vessel' },
  'fusion.doneTitle': { ja: '新しい生命の誕生！', en: 'A New Life Awakens!' },
  'fusion.doneBody': {
    ja: 'ふたつの夢が重なり、「{name}」が新しい独立した仲間として目覚めました！',
    en: 'Where two dreams met, {name} awakened as a brand-new, independent companion!'
  },

  // --- Companions (Pets) & Care ---
  'pets.title': { ja: '研究所の仲間たち', en: 'Workshop Companions' },
  'pets.partyLabel': { ja: '探索パーティー（最大3体）', en: 'Expedition Party (Up to 3)' },
  'pets.rosterLabel': { ja: 'すべての仲間', en: 'All Companions' },
  'pets.inParty': { ja: '探索メンバー', en: 'In Party' },
  'pets.addParty': { ja: 'パーティーに加える', en: 'Add to Party' },
  'pets.removeParty': { ja: 'パーティーから外す', en: 'Remove from Party' },
  'pets.careBtn': { ja: '育成・お世話', en: 'Care' },
  'pets.renameBtn': { ja: '名前を変える', en: 'Rename' },
  'pets.pinBtn': { ja: '工房に呼ぶ', en: 'Spotlight in Workshop' },
  'pets.unpinBtn': { ja: '固定を解除', en: 'Release Spotlight' },
  'pets.albumBtn': { ja: 'この子の思い出', en: 'Memory Timeline' },
  'pets.renameTitle': { ja: '名前をつける', en: 'Give a Name' },
  'pets.renamePrompt': { ja: '新しい名前を入力してください（最大14文字）。', en: 'Enter a custom name (up to 16 characters).' },
  'pets.renameSave': { ja: '保存する', en: 'Save Name' },
  'pets.careTitle': { ja: '{name} のお世話・育成', en: 'Care for {name}' },
  'pets.careSelectMat': { ja: '使う素材を選ぶ', en: 'Choose a Material' },
  'pets.careDone': { ja: '{name}を{food}で育成しました。', en: 'Cared for {name} with {food}.' },
  'pets.personalityTitle': { ja: '個性と暮らし', en: 'Character & Workshop Life' },
  'pets.favSpot': { ja: 'お気に入りの場所', en: 'Favorite Spot' },
  'pets.favAction': { ja: 'よくすること', en: 'Favorite Pastime' },
  'pets.friendsTitle': { ja: '仲良しの仲間', en: 'Close Friends' },
  'pets.memoriesTitle': { ja: '最近の記憶', en: 'Recent Memories' },
  'pets.noFriends': { ja: 'これから仲間たちと少しずつ距離が縮まっていきます。', en: 'Still getting to know the other companions at its own pace.' },
  'pets.noMemories': { ja: 'まだ記録はありません。工房や探索で思い出を重ねましょう。', en: 'No memories logged yet. Spend time together in the workshop or on the trail.' },

  // --- Map & Exploration ---
  'map.title': { ja: 'ユメリア探索地図', en: 'Atlas of Yumelia' },
  'map.lead': {
    ja: '探索パーティーを選んで各地域へ向かい、素材採取・野生観察・地域研究・環境修復を行います。',
    en: 'Choose a destination with your expedition party to gather materials, observe wild Toymel, conduct regional research, and restore living landmarks.'
  },
  'map.depart': { ja: 'この地域へ出発する', en: 'Set Out to Region' },
  'map.locked': { ja: '未解放', en: 'Locked' },
  'map.needParty': { ja: '探索にはパーティーに1体以上の仲間が必要です。', en: 'Add at least 1 companion to your expedition party first.' },
  'map.departCheckFail': { ja: '出発条件を確認してください。', en: 'Please check your party and departure requirements.' },
  'map.returnBtn': { ja: '研究所へ帰還する', en: 'Return to Workshop' },
  'map.emergencyReturn': { ja: '緊急帰還', en: 'Early Return' },
  'map.observeRegionBtn': { ja: '地域を観察', en: 'Observe Region' },
  'map.currentLocation': { ja: '現在地', en: 'Current Node' },
  'map.actionsTitle': { ja: 'ここでできること', en: 'Available Actions' },
  'map.connectedNodes': { ja: '移動できる地点', en: 'Connected Paths' },
  'map.noActions': { ja: 'この地点での調査は完了しています。隣の地点へ移動しましょう。', en: 'Everything here has been checked. Move along a connected path.' },
  'map.toyFoundToast': { ja: '眠った玩具「{name}」を見つけました。', en: 'Found a sleeping toy: {name}!' },
  'map.goalReservedToast': { ja: '環境修復を予約しました（通常帰還で確定します）。', en: 'Restoration prepared! Return safely to the workshop to complete it.' },
  'map.wildObservedToast': { ja: '野生の{name}を観察しました。', en: 'Quietly observed a wild {name}!' },
  'map.restToast': { ja: '行動力を６回復し、疲労がやわらぎました。', en: 'Restored 6 AP and eased your companions’ fatigue.' },
  'map.surveyDoneToast': { ja: '調査を終えました。', en: 'Survey complete.' },
  'map.returnTitle': { ja: '探索から帰還しました', en: 'Returned from Expedition' },
  'map.returnEmergencyTitle': { ja: '安全に帰還しました', en: 'Returned Safely' },
  'map.ecologyTitle': { ja: '地域の生態系', en: 'Regional Ecology' },
  'map.dreamFlow': { ja: '夢の流れ', en: 'Dream Flow' },
  'map.wildActivity': { ja: '野生トイメル', en: 'Wild Toymel' },
  'map.resourceGlow': { ja: '素材の輝き', en: 'Material Glow' },

  // --- Compendium (Book) ---
  'book.title': { ja: 'トイメルの研究図鑑', en: 'Toymel Research Compendium' },
  'book.kicker': { ja: 'RESEARCH GRIMOIRE', en: 'RESEARCH GRIMOIRE' },
  'book.totalRate': { ja: '総達成率 {pct}%', en: 'Completion {pct}%' },
  'book.goalLabel': { ja: '収集目標：', en: 'Goal: ' },
  'book.goalNone': { ja: 'なし', en: 'None' },
  'book.tab.species': { ja: 'トイメル', en: 'Toymel' },
  'book.tab.toys': { ja: '原型玩具', en: 'Toys' },
  'book.tab.materials': { ja: '素材', en: 'Materials' },
  'book.tab.recipes': { ja: '覚醒レシピ', en: 'Awakening' },
  'book.tab.evolution': { ja: '進化', en: 'Evolution' },
  'book.tab.fusion': { ja: '夢融合', en: 'Fusion' },
  'book.tab.areas': { ja: '探索エリア', en: 'Regions' },
  'book.tab.wild': { ja: '野生観察', en: 'Wild Life' },
  'book.ownedHistory': { ja: '所有履歴あり', en: 'Befriended' },
  'book.observedOnly': { ja: '観察記録あり', en: 'Observed' },
  'book.undiscovered': { ja: '未発見', en: 'Undiscovered' },
  'book.appearance': { ja: '外見', en: 'Appearance' },
  'book.personality': { ja: '性格傾向', en: 'Temperament' },
  'book.ecology': { ja: '生態', en: 'Ecology' },
  'book.favorite': { ja: '好物', en: 'Favorite' },
  'book.tendencies': { ja: '行動傾向', en: 'Habits' },
  'book.sources': { ja: '主な入手先', en: 'Where to Find' },
  'book.uses': { ja: '主な用途', en: 'Uses' },
  'book.requiredMats': { ja: '必要素材', en: 'Required Materials' },

  // --- Requests (Quests), Bag, Contests ---
  'quest.title': { ja: '研究課題・依頼', en: 'Research Requests' },
  'quest.lead': { ja: '達成した課題を受け取ると、研究ポイントや素材が手に入ります。', en: 'Claim completed requests to earn Research Points and workshop materials.' },
  'quest.claim': { ja: '報酬を受け取る', en: 'Claim Reward' },
  'quest.claimed': { ja: '達成済み', en: 'Completed' },
  'quest.inProgress': { ja: '進行中', en: 'In Progress' },
  'quest.rankUpTitle': { ja: '研究ランク {rank} に到達！', en: 'Reached Research Rank {rank}!' },
  'quest.rankUpBody': { ja: '新しい覚醒レシピや研究の可能性が広がりました。', en: 'New awakening recipes and research paths are now open.' },

  'bag.title': { ja: '持ち物・標本棚', en: 'Inventory & Specimens' },
  'bag.materials': { ja: '素材', en: 'Materials' },
  'bag.toys': { ja: '原型玩具', en: 'Prototype Toys' },
  'bag.emptyMats': { ja: 'まだ素材を持っていません。探索で集めてみましょう。', en: 'No materials gathered yet. Head out on an expedition to collect supplies.' },
  'bag.emptyToys': { ja: 'まだ原型玩具を持っていません。', en: 'No prototype toys held right now.' },

  'contest.title': { ja: 'コンテスト・研究発表', en: 'Contests & Showcases' },
  'contest.lead': { ja: '育てた仲間と一緒に発表会へ参加し、記念称号や素材を受け取れます。', en: 'Join peaceful showcases with your companions to earn commemorative titles and materials.' },
  'contest.enter': { ja: '参加する', en: 'Enter Showcase' },
  'contest.advanced': { ja: '上級目標', en: 'Honors Tier' },
  'contest.basic': { ja: '通常目標', en: 'Standard Tier' },

  // --- Research Journal & Story Overlay ---
  'journal.title': { ja: '研究日誌・物語の回想', en: 'Research Journal & Story Archive' },
  'journal.subtitle': {
    ja: '全8章のメインストーリー、クリア後の高度研究・魔法現象図鑑、仲間の物語、思い出アルバム、研究功績を一覧できます。',
    en: 'Browse all 8 Main Story chapters, post-game Advanced Research, the Magical Phenomena Compendium, companion tales, your Memory Album, and achievements.'
  },
  'journal.mainChip': { ja: '本編 <b>{read}</b> / {total}（回想 {unlocked}）', en: 'Main <b>{read}</b> / {total} (Replays {unlocked})' },
  'journal.objHeading': { ja: '現在の物語目標：{label}', en: 'Current Story Goal: {label}' },
  'journal.tab.chapters': { ja: '章・回想', en: 'Chapters' },
  'journal.tab.research': { ja: '高度研究', en: 'Research' },
  'journal.tab.phenomena': { ja: '魔法現象', en: 'Phenomena' },
  'journal.tab.life': { ja: '仲間の物語', en: 'Tales' },
  'journal.tab.album': { ja: '思い出アルバム', en: 'Album' },
  'journal.tab.archives': { ja: '記録・功績', en: 'Records' },

  'story.skip': { ja: 'スキップ', en: 'Skip' },
  'story.auto': { ja: 'オート', en: 'Auto' },
  'story.autoOn': { ja: 'オート中', en: 'Auto ON' },
  'story.fast': { ja: '早送り', en: 'Fast' },
  'story.fastOn': { ja: '早送り中', en: 'Fast ON' },
  'story.log': { ja: 'ログ', en: 'Log' },
  'story.next': { ja: '次へ ▸', en: 'Next ▸' },
  'story.replayBadge': { ja: '回想再生', en: 'REPLAY' },
  'story.logTitle': { ja: '会話ログ', en: 'Dialogue Log' },
  'story.logEmpty': { ja: 'まだ会話履歴はありません。', en: 'No dialogue lines recorded yet.' },
  'story.replayFail': { ja: 'この物語はまだ回想できません。', en: 'This story is not yet available for replay.' },
  'story.openFail': { ja: 'いまはこの物語を開けませんでした。', en: 'Could not open this story right now.' },
  'story.obsOpenFail': { ja: 'いまはこの観察記録を開けませんでした。', en: 'Could not open this observation tale right now.' },
  'story.notFound': { ja: '物語が見つかりませんでした。', en: 'Story event not found.' },
  'story.locked': { ja: 'まだ解放条件を満たしていません。前提の物語や主要研究を進めましょう。', en: 'Unlock conditions are not yet met. Continue prerequisite stories and core research.' },
  'story.albumReplayFail': { ja: 'この思い出は回想再生できません。', en: 'This memory entry cannot be replayed.' },

  // --- Ver.3.3 Research / Phenomena / Archives / Album ---
  'v33.lockedTitle': { ja: '高度生命共生研究（クリア後に解放）', en: 'Advanced Studies in Living Harmony (Post-Game)' },
  'v33.lockedBody': {
    ja: 'ユメリア六地域の夢の循環を再生し終章を迎えると、ティティ自身の疑問から始まる「6分野・18課題の高度研究」と「自由観察」がここに開かれます。',
    en: 'Once you restore the Dream Cycle across all six regions and complete the epilogue, 6 fields (18 tasks) of self-guided research and Free Observation open here.'
  },
  'v33.lockedFoot': {
    ja: 'いまの冒険や探索、仲間たちとの思い出も、そのまま未来の研究の土台になります。',
    en: 'Every expedition and memory you gather now will become the foundation of your future studies.'
  },
  'v33.reqStoryTag': { ja: '研究書の主要課題', en: 'Core Monograph Study' },
  'v33.optStudyTag': { ja: '発展的な統合研究', en: 'Extended Synthesis' },
  'v33.prereqNote': { ja: '解放条件：先に {names} を完了してください。', en: 'Requires completing: {names}.' },
  'v33.confirmTaskBtn': { ja: '研究成果をまとめる', en: 'Compile Findings' },
  'v33.unselectTaskBtn': { ja: '観察対象から外す', en: 'Clear Focus' },
  'v33.selectTaskBtn': { ja: '観察対象に設定する', en: 'Set as Focus' },
  'v33.doneSeal': { ja: '✦ {day}日目に研究完了', en: '✦ Completed on Day {day}' },
  'v33.essayTitle': { ja: 'ティティの研究エッセイ', en: 'Titi’s Research Essay' },
  'v33.essayFact': { ja: '観察した事実', en: 'Observed Facts' },
  'v33.essayComp': { ja: '比べて見えたこと', en: 'Comparative Insights' },
  'v33.essayUnknown': { ja: 'まだ分からないこと', en: 'What Remains Unknown' },
  'v33.essayNext': { ja: '次の疑問', en: 'Next Question' },
  'v33.methodTitle': { ja: '観察の進め方', en: 'Observation Method' },
  'v33.relatedStories': { ja: '関連する物語：', en: 'Related Stories:' },
  'v33.relReplay': { ja: '回想：{title}', en: 'Replay: {title}' },
  'v33.relStart': { ja: '物語を開く：{title}', en: 'Read: {title}' },
  'v33.relLocked': { ja: '未解放：{title}', en: 'Locked: {title}' },
  'v33.freeTitle': { ja: '自由観察と次の発見のヒント', en: 'Free Observation & Field Suggestions' },
  'v33.freeLead': {
    ja: '課題を選んでいなくても、日々の探索・育成・工房観察の成果はすべて自動で記録されます。',
    en: 'Even without selecting a focus task, all daily expeditions, care, and workshop observations are logged automatically.'
  },
  'v33.observeNowBtn': { ja: 'いまの工房を観察・記録', en: 'Observe Workshop Now' },
  'v33.summaryMetrics': {
    ja: '<span>高度研究 <b>{done}</b> / 18課題</span><span>研究書主要課題 <b>{core}</b> / {coreTotal}</span><span>クリア後観察 <b>{obs}</b>件</span>',
    en: '<span>Advanced Research <b>{done}</b> / 18</span><span>Core Monograph <b>{core}</b> / {coreTotal}</span><span>Post-Clear Logs <b>{obs}</b></span>'
  },
  'v33.status.locked': { ja: '未解放', en: 'Locked' },
  'v33.status.available': { ja: '研究可能', en: 'Available' },
  'v33.status.active': { ja: '観察中', en: 'Focusing' },
  'v33.status.claimable': { ja: '成果確認可', en: 'Ready' },
  'v33.status.completed': { ja: '完了', en: 'Completed' },

  'v33.taskSelected': { ja: '観察対象に設定しました。', en: 'Set as your current observation focus.' },
  'v33.taskCleared': { ja: '観察対象を解除しました。', en: 'Cleared observation focus.' },
  'v33.taskNotReady': { ja: 'まだ成果確認の条件を満たしていません。', en: 'This research task is not yet ready to compile.' },
  'v33.taskCompiled': { ja: '高度研究「{title}」の成果をまとめました！{ach}', en: 'Compiled research findings for “{title}”{ach}!' },
  'v33.obsLabDup': {
    ja: 'この時間帯の工房観察はすでに記録済みです。探索や育成・休息のあとにまた観察しましょう。',
    en: 'You have already logged a workshop observation for this hour. Try again after exploring, caring, or resting.'
  },
  'v33.obsLabDone': { ja: 'いまの星屑工房の様子を観察記録へ収めました。', en: 'Recorded a fresh observation of Stardust Workshop.' },
  'v33.obsAreaDup': { ja: 'この地点・時間帯の観察はすでに記録済みです。', en: 'You have already logged this spot during this hour.' },
  'v33.obsAreaDone': { ja: '{area}の再生後観察を記録しました。', en: 'Recorded a post-restoration observation of {area}.' },
  'v33.phenomNone': { ja: '観察できる魔法現象が見つかりませんでした。', en: 'No observable magical phenomenon was found.' },
  'v33.phenomDup': { ja: 'この現象はすでに記録済みです。', en: 'This phenomenon occurrence is already recorded.' },
  'v33.phenomFail': { ja: '記録できませんでした。', en: 'Could not record this phenomenon.' },
  'v33.phenomFirst': { ja: '魔法現象「{name}」を図鑑へ初記録しました！', en: 'First discovery! Logged “{name}” in the Magical Phenomena Compendium!' },
  'v33.phenomComp': { ja: '魔法現象「{name}」の比較観察を記録しました！', en: 'Recorded a comparative observation of “{name}”!' },
  'v33.phenomObs': { ja: '魔法現象「{name}」の観察を記録しました。', en: 'Logged an observation of “{name}.”' },
  'v33.titleSet': { ja: '称号を設定しました。', en: 'Equipped commemorative title.' },
  'v33.titleCleared': { ja: '称号表示を外しました。', en: 'Removed displayed title.' },

  // --- Phenomena Tab ---
  'phenom.alertTitle': { ja: '✦ 観察できる魔法現象が {n}件 あります', en: '✦ {n} Observable Magical {unit} Available' },
  'phenom.alertSub': {
    ja: '発生した現象をティティが観察・記録すると、魔法現象図鑑と研究記録へ収められます。',
    en: 'Observe and log an active phenomenon to record it in the Magical Phenomena Compendium.'
  },
  'phenom.recordFirst': { ja: '「{name}」を記録（初発見）', en: 'Log “{name}” (New)' },
  'phenom.recordComp': { ja: '「{name}」を記録（比較）', en: 'Log “{name}” (Compare)' },
  'phenom.liveDot': { ja: '観察可', en: 'Active' },
  'phenom.obsCount': { ja: '観察 {n}回', en: 'Observed {n}×' },
  'phenom.unknownTitle': { ja: '未発見の魔法現象', en: 'Undiscovered Phenomenon' },
  'phenom.scopeLab': { ja: '星屑工房', en: 'Workshop' },
  'phenom.scopeRegion': { ja: '探索地域', en: 'Region' },
  'phenom.places': { ja: '関連場所：{list}', en: 'Locations: {list}' },
  'phenom.skills': { ja: '関連能力：{list}', en: 'Resonant Abilities: {list}' },
  'phenom.titiNote': { ja: 'ティティの考察', en: 'Titi’s Field Note' },
  'phenom.firstObs': { ja: '初回観察の記録', en: 'First Discovery Log' },
  'phenom.participants': { ja: '居合わせた仲間：{list}', en: 'Companions Present: {list}' },
  'phenom.compTitle': { ja: '比較観察の記録（{n}件）', en: 'Comparative Observations ({n})' },
  'phenom.compEmpty': {
    ja: '別の時間帯・地域・仲間や能力の組み合わせで再観察すると、比較記録が追記されます。',
    en: 'Observe again under a different hour, region, or companion pairing to add comparative notes.'
  },
  'phenom.hintTitle': { ja: '発見のヒント', en: 'Discovery Hint' },
  'phenom.simOffHint': {
    ja: '※ 設定で「トイメルの自律生活」を有効にすると、工房や探索地域で魔法現象と出会えます。',
    en: 'Enable “Autonomous Toymel Life” in Settings to encounter magical phenomena in the workshop and regions.'
  },
  'phenom.summaryStrip': {
    ja: '<span>魔法現象図鑑 <b>{disc}</b> / {total}種</span><span>比較観察 <b>{comp}</b>件</span>',
    en: '<span>Phenomena Compendium <b>{disc}</b> / {total}</span><span>Comparative Logs <b>{comp}</b></span>'
  },
  'phenom.summaryNote': {
    ja: '発生した現象を観察・記録して初めて図鑑に載ります。同じ出来事の重複計上はされません。',
    en: 'Phenomena enter the Compendium only after Titi observes them; each occurrence is counted once.'
  },

  // --- Archives / Goals / Achievements / Milestones ---
  'arch.sub.records': { ja: '研究記録（{u}/{t}）', en: 'Archives ({u}/{t})' },
  'arch.sub.goals': { ja: '長期目標・収集', en: 'Goals & Overview' },
  'arch.sub.achievements': { ja: '研究功績・称号（{e}/{t}）', en: 'Titles ({e}/{t})' },
  'arch.sub.milestones': { ja: '記念日・節目', en: 'Milestones' },
  'arch.equippedRibbon': { ja: '✦ 現在の称号「{title}」', en: '✦ Equipped Title: “{title}”' },
  'arch.goalsHeading': { ja: 'いま取り組める長期目標', en: 'Long-Term Goals' },
  'arch.doneTag': { ja: '達成', en: 'Done' },
  'arch.colHeading': { ja: '収集・研究の全体見取り図', en: 'Collection & Research Overview' },
  'arch.col.species': { ja: 'トイメル図鑑（発見済）', en: 'Toymel Compendium' },
  'arch.col.speciesSub': { ja: '現在所持：{u}種（計{p}体）', en: 'With you: {u} species ({p} Toymel)' },
  'arch.col.research': { ja: '高度生命共生研究', en: 'Advanced Research' },
  'arch.col.researchSub': { ja: '6分野×3段階', en: '6 Fields × 3 Tiers' },
  'arch.col.phenom': { ja: '魔法現象図鑑', en: 'Magical Phenomena' },
  'arch.col.phenomSub': { ja: '工房4種・地域8種', en: '4 Workshop · 8 Regional' },
  'arch.col.ach': { ja: '研究功績・称号', en: 'Achievements & Titles' },
  'arch.col.achSub': { ja: '記念称号のみ（能力補正なし）', en: 'Purely commemorative (no stat buffs)' },
  'arch.col.story': { ja: 'メイン物語（全8章）', en: 'Main Story (8 Chapters)' },
  'arch.col.storySub': { ja: 'クリア後物語：{d} / {t}話', en: 'Post-Game: {d} / {t} events' },
  'arch.col.items': { ja: '素材・原型玩具（発見済）', en: 'Materials & Toys' },
  'arch.col.itemsVal': { ja: '素材 {d}/{t}', en: 'Materials {d}/{t}' },
  'arch.col.itemsSub': { ja: '原型玩具 {d}/{t}種', en: 'Prototype Toys {d}/{t}' },
  'arch.unboundedNote': {
    ja: '上限のない継続記録（達成率の分母には含めません）：思い出アルバム {alb}件 ／ クリア後観察 {obs}件 ／ 比較観察 {comp}件',
    en: 'Open-ended chronicles (never part of fixed completion %): Memory Album {alb} · Post-Clear Logs {obs} · Comparisons {comp}'
  },
  'arch.achIntro': {
    ja: '研究功績と称号はすべて純粋な記念です。能力補正や報酬倍率、コンテンツ制限はありません。一度獲得した称号は編成や仲間が変わっても失われません。',
    en: 'All achievements and titles are purely commemorative—zero stat bonuses, multipliers, or content locks. Once earned, they remain yours permanently.'
  },
  'arch.unequipBtn': { ja: '称号表示を外す', en: 'Hide Title' },
  'arch.earnedDay': { ja: '{day}日目獲得', en: 'Earned Day {day}' },
  'arch.notEarned': { ja: '未獲得', en: 'Locked' },
  'arch.titleHeading': { ja: '称号「{title}」', en: 'Title: “{title}”' },
  'arch.equippedBtn': { ja: '表示中（外す）', en: 'Equipped (Hide)' },
  'arch.equipBtn': { ja: 'この称号をつける', en: 'Equip Title' },
  'arch.msDefaultDay': { ja: '大切な節目の記録', en: 'Cherished Milestone' },
  'arch.lockedRecord': { ja: '未解読の研究記録', en: 'Unread Archive Entry' },
  'arch.recordOpen': { ja: '閲覧可', en: 'Unlocked' },
  'arch.recordLocked': { ja: '未発見', en: 'Undiscovered' },
  'arch.lockedRecordBody': {
    ja: '物語と各地の研究を進めると、セレスティアやティティの研究記録がここへ集まります。',
    en: 'Progress through the main story and regional studies to collect Celestia’s and Titi’s archive entries here.'
  },
  'album.legacyNote': {
    ja: '※ 旧セーブの原文記録をそのまま保持しています。',
    en: 'Original Japanese archive note preserved from an earlier save.'
  },

  // --- Settings Dialog ---
  'settings.title': { ja: '設定・データ管理', en: 'Settings & Save Data' },
  'settings.langSection': { ja: '言語 / Language', en: 'Language / 言語' },
  'settings.langNote': {
    ja: '日本語と英語をいつでも切り替えられます。進行状況・セーブデータ・音響はそのまま維持されます。',
    en: 'Switch freely between Japanese and English at any time. Your progress, saves, and audio stay untouched.'
  },
  'settings.audioSection': { ja: 'サウンド設定', en: 'Audio Settings' },
  'settings.bgm': { ja: 'BGM', en: 'Music (BGM)' },
  'settings.se': { ja: '効果音', en: 'Sound Effects (SE)' },
  'settings.ambient': { ja: '環境音', en: 'Ambient Audio' },
  'settings.mute': { ja: 'ミュート', en: 'Mute All' },
  'settings.simSection': { ja: '生命シミュレーション設定', en: 'Living World Settings' },
  'settings.simToggle': { ja: 'トイメルの自律生活（生命AI・魔法現象）', en: 'Autonomous Toymel Life (Living AI & Phenomena)' },
  'settings.reducedMotion': { ja: '動きを控えめにする（モーション軽減）', en: 'Reduced Motion' },
  'settings.saveSection': { ja: 'セーブデータ管理', en: 'Save Data Backup' },
  'settings.exportSave': { ja: 'セーブを書き出す (JSON)', en: 'Export Save (JSON)' },
  'settings.importSave': { ja: 'セーブを読み込む (JSON)', en: 'Import Save (JSON)' },
  'settings.pwaSection': { ja: 'アプリ・オフライン情報', en: 'App & Offline Status' },
  'settings.checkUpdate': { ja: '更新を確認', en: 'Check for Updates' },
  'settings.applyUpdate': { ja: '今すぐ更新', en: 'Update Now' },
  'settings.installBtn': { ja: 'アプリをインストール', en: 'Install App' },
  'settings.creditLine': {
    ja: 'ゆめいろトイラボ Ver.4.1 ／ 制作：Tovrinea Studio',
    en: 'YUMEIRO TOY LAB Ver.4.1 · Created by Tovrinea Studio'
  },
  'settings.copyright': { ja: '© 2026 Tovrinea Studio', en: '© 2026 Tovrinea Studio' },

  // --- PWA & Fullscreen ---
  'pwa.updateBanner': { ja: '新しいバージョンが準備できました', en: 'A new version is ready' },
  'pwa.updateNow': { ja: '今すぐ更新', en: 'Update Now' },
  'pwa.later': { ja: 'あとで', en: 'Later' },
  'pwa.offline': { ja: 'オフライン動作中', en: 'Playing Offline' },
  'pwa.checkOffline': {
    ja: 'オフラインのため更新を確認できません。オンライン時に自動で再確認します。',
    en: 'Cannot check for updates while offline. It will check automatically once you reconnect.'
  },
  'pwa.updateFound': {
    ja: '新しいバージョンが見つかりました。「今すぐ更新」から反映できます。',
    en: 'A new version is ready! Choose “Update Now” to apply it.'
  },
  'pwa.downloading': {
    ja: '新しいバージョンをバックグラウンドで準備中です…',
    en: 'Preparing the new version in the background…'
  },
  'pwa.upToDate': { ja: '現在お使いのバージョンは最新です。', en: 'You are already running the latest version.' },
  'pwa.checkError': {
    ja: '更新の確認に失敗しました。時間をおいて再度お試しください。',
    en: 'Update check failed. Please try again later.'
  },
  'pwa.installStarted': { ja: 'アプリのインストールを開始しました。', en: 'Started installing the app.' },
  'pwa.installedNotice': {
    ja: '「ゆめいろトイラボ」をアプリとしてインストールしました。',
    en: 'YUMEIRO TOY LAB has been installed as an app.'
  },
  'pwa.backOnline': {
    ja: 'オンラインに復帰しました。更新を確認しています…',
    en: 'Back online. Checking for updates…'
  },
  'pwa.wentOffline': {
    ja: 'オフライン状態です。キャッシュ済みデータでそのままプレイできます。',
    en: 'You are offline. You can keep playing seamlessly using cached data.'
  },
  'pwa.iosTitle': { ja: 'ホーム画面に追加（iPhone / iPad）', en: 'Add to Home Screen (iPhone / iPad)' },
  'pwa.iosBody': {
    ja: '<div class="pwa-guide-body"><p>Safariからホーム画面に追加すると、アドレスバーなしのアプリとしてすぐに起動できます。</p><ol class="pwa-guide-steps"><li>画面下部（または上部）の<strong>「共有」ボタン</strong>（四角から上向き矢印）をタップします。</li><li>メニューを下にスクロールし、<strong>「ホーム画面に追加」</strong>を選びます。</li><li>右上の<strong>「追加」</strong>をタップすると、ホーム画面にアイコンが作成されます。</li></ol><p class="pwa-guide-note"><strong>セーブデータの引き継ぎについて：</strong>iPhone/iPadではSafariとホーム画面アプリで保存領域が分かれる場合があります。アプリへ移行する際は、設定画面の<strong>「セーブを書き出す」→「セーブを読み込む」</strong>をご利用ください。</p></div>',
    en: '<div class="pwa-guide-body"><p>Add YUMEIRO TOY LAB from Safari to launch it cleanly as a full-screen app.</p><ol class="pwa-guide-steps"><li>Tap the <strong>Share</strong> button (square with an upward arrow) in Safari.</li><li>Scroll down and choose <strong>Add to Home Screen</strong>.</li><li>Tap <strong>Add</strong> in the top corner to place the icon on your home screen.</li></ol><p class="pwa-guide-note"><strong>Transferring Saves:</strong> On iPhone/iPad, Safari and Home Screen apps can use separate storage. Use <strong>Export Save → Import Save</strong> in Settings when switching.</p></div>'
  },
  'pwa.otherTitle': { ja: 'アプリとしてインストール', en: 'Install as an App' },
  'pwa.otherBody': {
    ja: '<div class="pwa-guide-body"><p>お使いのブラウザーではアプリ内ボタンからの直接インストールに対応していないか、すでにインストール可能です。</p><ul class="pwa-guide-steps"><li><strong>Chrome / Edge（PC・Android）：</strong>アドレスバー右端のインストールアイコン、またはブラウザーメニューの「アプリをインストール」「ホーム画面に追加」から追加できます。</li><li><strong>iPhone / iPad：</strong>Safariで開き、「共有」→「ホーム画面に追加」を選んでください。</li><li>インストールせずに、このままブラウザー上でもすべての機能をお楽しみいただけます。</li></ul></div>',
    en: '<div class="pwa-guide-body"><p>Your browser may not support direct in-page install prompts, or the app is already ready to install from the browser menu.</p><ul class="pwa-guide-steps"><li><strong>Chrome / Edge (PC & Android):</strong> Click the install icon in the address bar, or open the browser menu and select “Install App” / “Add to Home Screen.”</li><li><strong>iPhone / iPad:</strong> Open in Safari, then tap Share → Add to Home Screen.</li><li>You can also enjoy the entire game right here in your browser without installing.</li></ul></div>'
  },

  'fs.ariaEnter': { ja: '全画面表示に切り替え（FULLSCREEN）', en: 'Enter Fullscreen' },
  'fs.ariaExit': { ja: '全画面表示を解除（EXIT FULLSCREEN）', en: 'Exit Fullscreen' },
  'fs.alreadyStandalone': {
    ja: 'すでにホーム画面のWebアプリ全画面モードで表示しています。',
    en: 'Already running in standalone full-screen app mode.'
  },
  'fs.exitFailed': {
    ja: '全画面表示を解除できませんでした。Escキーや端末の戻る操作をお試しください。',
    en: 'Could not exit fullscreen automatically. Try pressing Esc or using your device’s Back gesture.'
  },
  'fs.iosNotice': {
    ja: 'iPhoneでは共有メニューから「ホーム画面に追加」すると全画面で遊べます。通常画面のままプレイできます。',
    en: 'On iPhone, use Share → Add to Home Screen for full-screen play. You can keep playing normally here too.'
  },
  'fs.unsupported': {
    ja: 'このブラウザー環境では全画面表示に対応していません。通常画面のままプレイできます。',
    en: 'Fullscreen mode is not supported in this browser. You can keep playing normally.'
  },
  'fs.failed': {
    ja: '全画面表示に切り替えられませんでした。通常画面のままプレイできます。',
    en: 'Could not switch to fullscreen. You can continue playing normally.'
  }
});
