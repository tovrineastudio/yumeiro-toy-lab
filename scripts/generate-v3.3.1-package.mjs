import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { crc32, deflateRawSync } from 'node:zlib';
import * as game from '../game.mjs';
import { regionalResearch } from '../research.mjs';
import { ensureStoryState } from '../story/story-save.mjs';
import { ensureV33State } from '../story/v33-research-engine.mjs';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'docs', 'v3.3.1-package');
const BACKUP_DIR = path.join(ROOT, 'backups', 'v3.3-pre-v3.3.1');
const ZIP_PATH = path.join(ROOT, 'yumeiro-v3.3.1-review-package.zip');

const MODIFIED_FILES = [
  'story/story-engine.mjs',
  'story/story-ui.mjs',
  'story/v33-journal-ui.mjs',
  'story/v33-research-data.mjs',
  'story/v33-research-engine.mjs',
  'ui.mjs',
  'style.css',
  'server.js',
  'sw.js',
  'pwa-version.json',
];

fs.rmSync(OUT_DIR, { recursive: true, force: true });
fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.join(OUT_DIR, 'modified-files'), { recursive: true });
fs.mkdirSync(path.join(OUT_DIR, 'repro-saves'), { recursive: true });

// 1. Copy modified files preserving relative paths
for (const rel of MODIFIED_FILES) {
  const src = path.join(ROOT, rel);
  const dst = path.join(OUT_DIR, 'modified-files', rel);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
}
fs.copyFileSync(
  path.join(ROOT, 'tests', 'v3.3.1-targeted-verification.test.mjs'),
  path.join(OUT_DIR, 'v3.3.1-targeted-verification.test.mjs')
);

// 2. Generate unified diff against pre-v3.3.1 backup
let diffOutput = '';
for (const rel of MODIFIED_FILES) {
  const oldPath = path.join(BACKUP_DIR, rel);
  const newPath = path.join(ROOT, rel);
  if (!fs.existsSync(oldPath)) continue;
  const res = spawnSync('diff', ['-u', oldPath, newPath], { encoding: 'utf8' });
  if (res.stdout) diffOutput += res.stdout + '\n';
}
fs.writeFileSync(path.join(OUT_DIR, 'v3.3.1-changes.diff'), diffOutput, 'utf8');

// 3. Generate & validate 2 reproduction save JSON fixtures
function buildReproBaseState() {
  const g = game.fresh();
  g.stage = 'lab';
  g.starter = 'por';
  g.clear = true;
  g.ending = true;
  g.done = [0, 1, 2, 3, 4, 5];
  g.open = [0, 1, 2, 3, 4, 5];
  for (const i of g.done) {
    g.regions[i].records = regionalResearch[i].required.map((q) => q.id);
  }
  g.rp = 180;
  g.day = 40;
  g.tick = 120;
  g.area = 5;
  g.research = 500;
  g.clearMeta = { day: 35, rank: 7, discovered: 16, clearCount: 1 };
  g.serial = 3;
  g.pets = [
    { uid: 1, id: 'por', name: 'ポルル', bond: 10, xp: 76, bonus: [5, 5, 5, 5, 5], fatigue: 0, trips: 5, legacyTrips: 0, uses: 5, history: [] },
    { uid: 2, id: 'pap', name: 'パピュロン', bond: 10, xp: 76, bonus: [5, 5, 5, 5, 5], fatigue: 0, trips: 5, legacyTrips: 0, uses: 5, history: [] },
    { uid: 3, id: 'cot', name: 'コットンラビ', bond: 10, xp: 76, bonus: [5, 5, 5, 5, 5], fatigue: 0, trips: 5, legacyTrips: 0, uses: 5, history: [] },
  ];
  g.party = [1, 2, 3];
  g.catalog.species = ['por', 'pap', 'cot'];
  g.catalog.areas = [0, 1, 2, 3, 4, 5];

  const story = ensureStoryState(g);
  story.completed = [
    'ch0_01_atelier_morning',
    'ch1_01_forest_departure',
    'ch6_04_dream_circulation_restored',
    'ch7_05_new_dream_era',
    'pg_01_01_new_morning_lab',
    'pg_01_02_celestia_final_margin',
    'pg_01_03_small_question',
  ];
  story.unlockedReplays = [...story.completed];

  const v33 = ensureV33State(g);
  v33.unlocked = true;
  v33.unlockedAtDay = 36;

  // Validate strictly against formal game.decode
  game.decode(JSON.stringify(g));
  return g;
}

const repro1 = {
  backupVersion: 4,
  state: buildReproBaseState(),
  settings: { bgm: true, se: true, simEnabled: true },
};
const repro2 = {
  backupVersion: 4,
  state: buildReproBaseState(),
  settings: { bgm: true, se: true, simEnabled: false },
};

fs.writeFileSync(
  path.join(OUT_DIR, 'repro-saves', 'repro-01-locked-arc6-0tasks.json'),
  JSON.stringify(repro1, null, 2),
  'utf8'
);
fs.writeFileSync(
  path.join(OUT_DIR, 'repro-saves', 'repro-02-lab-obs-a01-simoff-check.json'),
  JSON.stringify(repro2, null, 2),
  'utf8'
);

// 4. Run targeted verification & npm run build to capture genuine verification log
const testRun = spawnSync('node', ['tests/v3.3.1-targeted-verification.test.mjs'], {
  cwd: ROOT,
  encoding: 'utf8',
});
if (testRun.status !== 0) {
  throw new Error(`Targeted verification failed:\n${testRun.stdout}\n${testRun.stderr}`);
}
const buildRun = spawnSync('npm', ['run', 'build'], {
  cwd: ROOT,
  encoding: 'utf8',
});
if (buildRun.status !== 0) {
  throw new Error(`npm run build failed:\n${buildRun.stdout}\n${buildRun.stderr}`);
}

const verificationLog = [
  '# Ver.3.3.1 Targeted Verification & Build Log',
  `Generated: ${new Date().toISOString()}`,
  '',
  '## 1. Targeted Verification Suite (node tests/v3.3.1-targeted-verification.test.mjs)',
  testRun.stdout.trim(),
  '',
  '## 2. Production Build & Syntax / PWA Sync (npm run build)',
  buildRun.stdout.trim(),
  '',
].join('\n');
fs.writeFileSync(path.join(OUT_DIR, 'v3.3.1-verification.log'), verificationLog, 'utf8');

// 5. Write concise Japanese Fix Report
const reportMd = `# ゆめいろトイラボ Ver.3.3.1 限定修正レポート

## 1. 修正対象（移行前必須修正 2件）
1. **第六話群（および全物語開始経路）の解放条件の厳格化**
2. **高度研究 A01 の探索能力使用根拠の厳格化（および関連する魔法現象記録の現在編成混入・比較件数二重加算の是正）**

## 2. 原因と修正内容

### 修正1：第六話群の解放条件
- **原因**:
  - 研究タブの「関連物語」（\`story/v33-journal-ui.mjs\`）が未解放イベントに対しても \`v33StartPostGame\` ボタンを描画していた。
  - \`StoryEngine.startEvent\`（\`story/story-engine.mjs\`）および \`ui.mjs\` の \`v33StartPostGame\` が、直接開始時に \`ev.requires\` / \`ev.conditions\`（主要13課題完了条件を含む）を検証していなかった。
  - 完了時の \`postGameCulmination\` 記念記録・\`ach_15_future_research\` 功績付与にも主要研究達成ガードがなかった。
- **修正内容**:
  - \`StoryEngine.canStartEvent(eventId)\` を新設し、未完了・前提イベント（\`requires\`）・宣言的条件（\`conditions\`）を一貫評価。
  - \`StoryEngine.startEvent\` でライブ開始・改ざんされた \`activeSession\` 再開・未解放リプレイ開始をすべてブロック（不正な \`activeSession\` は再開拒否時にクリア）。
  - \`story/v33-journal-ui.mjs\`・\`story/story-ui.mjs\`・\`ui.mjs\`（\`v33StartPostGame\`）を \`canStartEvent\` 基準に統一し、未解放の関連物語は非活性ラベル（\`未解放：...\`）表示とした。
  - \`postGameCulmination\` 記念記録と \`ach_15_future_research\` 功績に \`isMajorResearchReadyForArc6(g)\` ガードを追加。

### 修正2：高度研究 A01 の観察根拠（および関連現象記録の是正）
- **原因**:
  - \`recordObservation\`（\`story/v33-research-engine.mjs\`）が観察対象ペット（工房観察時の \`g.party\` を含む）から自動的に所持能力を \`agg.skillsObserved\` へコピーしていたため、探索に出ず工房観察を1回行っただけで A01 が成果確認可能になっていた。
  - \`ui.mjs\` の探索行動フックが存在しない \`choiceObj.skill\` と \`g.step\`（正しくは \`g.tick\`）を参照していた。
  - \`observePhenomenonRecord\` が過去の現象記録に現在の \`g.party\` を混入させ、さらに \`recordObservation\` 側でも \`comparisonCount\` を加算して 1回の比較が +2 されていた。
- **修正内容**:
  - \`recordObservation\` で \`agg.skillsObserved\`（および多能力連携カウント）を、正式な探索能力使用（\`kind: 'explore' | 'expedition_skill' | 'returnLab'\` かつ明示的な \`usedSkills\`）のみから記録するよう厳格化。所持・編成・工房観察・通常探索では加算されない。
  - \`ui.mjs\` で \`game.choices(g)\` の実使用ペット（\`choiceObj.pets\` / \`choiceObj.pet\`）、自由飛行（\`game.moveCost(g) === 0\`）、探索帰還時の \`g.trip.usedAt\` / \`g.trip.repairUser\` から正規の使用能力のみを抽出し、\`dedupeKey\` を \`g.tick\` 基準へ修正。
  - \`story/v33-research-data.mjs\` の A01 説明文・ヒントを正式設計書（探索で2種以上の探索能力を実際に使用）と一致させた。
  - \`observePhenomenonRecord\` で過去記録（\`isLiveActive !== true\`）への現在編成混入を遮断し、\`skipComparisonIncrement: true\` で比較件数二重加算を解消。

## 3. 重点検証結果（自動検証）
- **Test 1（未解放第六話群の遮断）**: 研究完了0件のクリア後セーブで、C03研究詳細・物語一覧ともに開始ボタン非出力（\`未解放：これから生まれる夢\` 表示）、\`canStartEvent\` / \`startEvent\` / \`startReplay\` / 改ざん \`activeSession\` 再開のすべてを拒否、完了記録・功績・記念記録の汚染ゼロを確認（PASS）。
- **Test 2（正規解放後の開始・連鎖・回想）**: 主要13課題完了後、前提 \`pg_06_01\` 未完了時は \`pg_06_02\` をブロックしつつ \`pg_06_01\` 開始→\`pg_06_02\` 連鎖および直接開始の両経路で完了・功績・記念記録・回想再生が正常動作することを確認（PASS）。
- **Test 3 & 4（A01 探索能力使用根拠：sim有効／無効の両方）**: 工房観察・声かけ・育成・自由観察・通常探索では \`skillsObserved\` が空のまま A01 が \`観察可能\` を維持し、1種類使用時点でも未達成、実探索（\`game.depart\`→\`move\`→\`exploreAction\`→\`returnLab\`）で2種以上の探索能力を使用して初めて \`成果確認可能\`→確定成功・重複確定拒否・セーブ／ロード往復一致することを確認（PASS）。
- **Test 5（魔法現象の過去記録分離・比較件数）**: 過去現象記録へ現在の \`g.party\` が混入せず、\`skillsObserved\` にも波及せず、条件差のある再観察で \`comparisonCount\` が正確に +1（二重加算なし）になることを確認（PASS）。
- **資産・既存システム維持確認**: 全334イベント・クリア後20話・高度研究18課題・正式画像146点・\`npm run build\` 全モジュール構文チェックおよび PWA 同期パスを確認。

## 4. 変更ファイル一覧
- \`story/story-engine.mjs\`
- \`story/story-ui.mjs\`
- \`story/v33-journal-ui.mjs\`
- \`story/v33-research-data.mjs\`
- \`story/v33-research-engine.mjs\`
- \`ui.mjs\`
- \`style.css\`
- \`server.js\`
- \`sw.js\` / \`pwa-version.json\`（\`npm run build\` による自動同期）
- \`tests/v3.3.1-targeted-verification.test.mjs\`（重点検証テスト追加）

## 5. 未確認事項
- 実ブラウザ上での手動クリック操作・描画目視確認（レスポンシブ表示や未解放ラベルの視認性を含む実機ブラウザ通し確認は未実施。同梱の \`repro-saves/\` セーブデータ2件をインポートして即再現・確認可能）。
`;
fs.writeFileSync(path.join(OUT_DIR, 'v3.3.1-fix-report.md'), reportMd, 'utf8');

// 6. Zip into yumeiro-v3.3.1-review-package.zip using pure Node.js (node:zlib)
function walkFiles(dir, base = dir) {
  const list = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) list.push(...walkFiles(full, base));
    else list.push({ full, rel: path.relative(base, full).split(path.sep).join('/') });
  }
  return list;
}

function buildZipBuffer(entries) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const { full, rel } of entries) {
    const data = fs.readFileSync(full);
    const compressed = deflateRawSync(data);
    const crc = crc32(data) >>> 0;
    const nameBuf = Buffer.from(rel, 'utf8');

    const local = Buffer.alloc(30 + nameBuf.length);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6);
    local.writeUInt16LE(8, 8);
    local.writeUInt16LE(0, 10);
    local.writeUInt16LE(0, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(compressed.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(nameBuf.length, 26);
    local.writeUInt16LE(0, 28);
    nameBuf.copy(local, 30);

    const central = Buffer.alloc(46 + nameBuf.length);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0x0800, 8);
    central.writeUInt16LE(8, 10);
    central.writeUInt16LE(0, 12);
    central.writeUInt16LE(0, 14);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(compressed.length, 20);
    central.writeUInt32LE(data.length, 24);
    central.writeUInt16LE(nameBuf.length, 28);
    central.writeUInt16LE(0, 30);
    central.writeUInt16LE(0, 32);
    central.writeUInt16LE(0, 34);
    central.writeUInt16LE(0, 36);
    central.writeUInt32LE(0, 38);
    central.writeUInt32LE(offset, 42);
    nameBuf.copy(central, 46);

    localParts.push(local, compressed);
    centralParts.push(central);
    offset += local.length + compressed.length;
  }

  const centralBuf = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localParts, centralBuf, eocd]);
}

const zipEntries = walkFiles(OUT_DIR);
fs.rmSync(ZIP_PATH, { force: true });
fs.writeFileSync(ZIP_PATH, buildZipBuffer(zipEntries));

const stat = fs.statSync(ZIP_PATH);
console.log(`\nCreated ${ZIP_PATH} (${stat.size} bytes, ${zipEntries.length} files)`);
