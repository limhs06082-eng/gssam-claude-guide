/**
 * 개념 그림 만들기 — Codex CLI의 이미지 생성 기능으로 그림을 만들고 WebP로 줄인다.
 *
 *   node scripts/generate-figures.mjs                 # 아직 없는 그림만 만든다
 *   node scripts/generate-figures.mjs code-loop git-snapshots   # 지정한 그림만
 *   node scripts/generate-figures.mjs --force code-loop          # 이미 있어도 다시 만든다
 *   node scripts/generate-figures.mjs --optimize-only            # 원본(.figures-src)만 다시 줄인다(textPatches 다시 적용)
 *   node scripts/generate-figures.mjs --concurrency 3
 *   node scripts/generate-figures.mjs three-ways --edit "'일 말기기'를 '일 맡기기'로 고쳐 줘"
 *        # 이미 만든 원본을 Codex에 붙여 보내 글자 같은 작은 부분만 고친다
 *
 * 준비: Codex CLI(`codex`)가 설치되어 로그인되어 있어야 한다.
 *
 * - 그림 목록과 프롬프트는 scripts/figures.json 한 곳에서 관리한다.
 *   모든 그림에 같은 STYLE 문단이 앞에 붙어 그림끼리 생김새가 맞는다.
 * - 원본 PNG는 .figures-src/ (git에 올리지 않음), 사이트용 WebP는 public/figures/{id}.webp.
 * - 그림 속 한국어 글자는 생성 모델이 틀릴 수 있다. 만든 뒤 반드시 눈으로 확인하고,
 *   틀렸으면 --edit 로 그 부분만 고친다. 그래도 같은 글자를 틀리면 figures.json의 textPatches로 덮는다.
 *   (자세한 순서는 content/AUTHORING.md의 "개념 그림" 절)
 */
import { spawn } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC_DIR = path.join(ROOT, ".figures-src");
const OUT_DIR = path.join(ROOT, "public", "figures");
const manifest = JSON.parse(await fs.readFile(path.join(import.meta.dirname, "figures.json"), "utf8"));

const args = process.argv.slice(2);
const force = args.includes("--force");
const optimizeOnly = args.includes("--optimize-only");
const ei = args.indexOf("--edit");
const editNote = ei >= 0 ? args[ei + 1] : null;
const ci = args.indexOf("--concurrency");
const concurrency = ci >= 0 ? Number(args[ci + 1]) : 3;
const ids = args.filter((a, i) => !a.startsWith("--") && args[i - 1] !== "--concurrency" && args[i - 1] !== "--edit");

const targets = manifest.figures.filter((f) => ids.length === 0 || ids.includes(f.id));
for (const id of ids) if (!manifest.figures.some((f) => f.id === id)) console.warn(`! figures.json에 없는 id: ${id}`);

await fs.mkdir(SRC_DIR, { recursive: true });
await fs.mkdir(OUT_DIR, { recursive: true });

const exists = (p) =>
  fs.access(p).then(
    () => true,
    () => false,
  );

function runCodex(fig, edit) {
  const file = `${fig.id}.png`;
  const prompt = edit
    ? [
        "Use your image generation tool to EDIT the attached image. Change only this:",
        edit,
        "Keep everything else exactly the same: layout, drawings, colors, every other label.",
        `Save the result as a PNG named "${file}" in the current working directory, overwriting the old file.`,
        "Do not create any other files. When done, reply with only the saved file path.",
      ].join("\n")
    : [
    "Use your image generation tool to create exactly ONE image, then save it as a PNG file named",
    `"${file}" in the current working directory (overwrite if it exists). Do not create any other files.`,
    "Do not edit the image with code after generation except to convert/copy it to that file name.",
    "",
    "STYLE (applies to the whole image):",
    manifest.style,
    "",
    "CONTENT:",
    fig.prompt,
    "",
    "All Korean text must be spelled exactly as written above, with no extra words. Check every Korean syllable",
    "against the quoted text before saving (for example 맡기기 is not 말기기). Landscape 16:9.",
    "When done, reply with only the saved file path.",
  ].join("\n");

  const codexArgs = ["exec", "--skip-git-repo-check", "-s", "workspace-write"];
  // 수정 모드에서는 기존 원본을 붙여 보내 그 그림을 고치게 한다.
  if (edit) codexArgs.push("-i", path.join(SRC_DIR, file));
  codexArgs.push("-");
  return new Promise((resolve) => {
    const child = spawn("codex", codexArgs, {
      cwd: SRC_DIR,
      // codex는 실행 파일(.exe)이라 셸 없이 띄운다. 셸을 거치면 한글·공백이 든 경로가 깨진다.
      shell: false,
      stdio: ["pipe", "pipe", "pipe"],
    });
    let log = "";
    child.stdout.on("data", (d) => (log += d));
    child.stderr.on("data", (d) => (log += d));
    child.stdin.end(prompt);
    child.on("close", (code) => resolve({ code, log }));
  });
}

/**
 * 생성 모델이 끝내 틀리게 그리는 글자는 figures.json의 textPatches로 덮어 고친다.
 *   { "box": [x0, y0, x1, y1], "text": "일 맡기기", "color": "#a44c2c", "weight": 700 }
 * box는 원본 PNG 좌표에서 틀린 글자가 차지한 영역(글자 윤곽 기준). 그 자리를 바탕색으로 지우고
 * Pretendard로 그린 글자를 같은 높이로 맞춰 가운데에 놓는다. 글자는 브라우저(Chrome/Edge)로 그린다.
 */
let browserPromise;
async function renderText(text, color, weight) {
  if (!browserPromise) {
    const { chromium } = await import("playwright-core");
    const candidates = [
      "C:/Program Files/Google/Chrome/Application/chrome.exe",
      "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
      "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
      "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
      "/usr/bin/google-chrome",
      "/usr/bin/chromium",
    ];
    const { existsSync } = await import("node:fs");
    const executablePath = candidates.find((p) => existsSync(p));
    if (!executablePath) throw new Error("textPatches에는 Chrome 또는 Edge가 필요합니다");
    browserPromise = chromium.launch({ executablePath, headless: true });
  }
  const browser = await browserPromise;
  const page = await browser.newPage({ viewport: { width: 2400, height: 400 } });
  // 빈 페이지는 file:// 글꼴을 읽지 못하므로 글꼴 파일을 data URL로 넣는다.
  const fontFile = { 600: "Pretendard-SemiBold.otf", 700: "Pretendard-Bold.otf", 800: "Pretendard-ExtraBold.otf" }[weight] ?? "Pretendard-Bold.otf";
  const fontData = await fs.readFile(path.join(ROOT, "node_modules/pretendard/dist/public/static", fontFile));
  const fontUrl = "data:font/otf;base64," + fontData.toString("base64");
  await page.setContent(
    `<html><head><style>@font-face{font-family:P;src:url("${fontUrl}")}html,body{margin:0;background:transparent}
    span{font-family:P;font-size:200px;line-height:1.4;color:${color};padding:40px;display:inline-block;white-space:nowrap}</style></head>
    <body><span id="t">${text}</span></body></html>`,
  );
  await page.evaluate(async () => {
    await document.fonts.ready;
    if (!document.fonts.check("200px P")) throw new Error("Pretendard 글꼴을 불러오지 못했습니다");
  });
  const buf = await page.locator("#t").screenshot({ omitBackground: true });
  await page.close();
  // 여백을 잘라 글자 윤곽만 남긴다.
  return sharp(buf).trim({ threshold: 1 }).png().toBuffer();
}

async function applyTextPatches(fig, input) {
  if (!fig.textPatches?.length) return input;
  const composites = [];
  for (const p of fig.textPatches) {
    const [x0, y0, x1, y1] = p.box;
    const pad = 8;
    // 지우개 색은 원본 바탕색을 그대로 쓴다(영역 왼쪽 위 바깥의 한 점).
    const { data: bg } = await sharp(input)
      .extract({ left: x0 - pad - 2, top: y0 - pad - 2, width: 1, height: 1 })
      .raw()
      .toBuffer({ resolveWithObject: true });
    const eraser = await sharp({
      create: {
        width: x1 - x0 + pad * 2,
        height: y1 - y0 + pad * 2,
        channels: 4,
        background: { r: bg[0], g: bg[1], b: bg[2], alpha: 1 },
      },
    })
      .png()
      .toBuffer();
    composites.push({ input: eraser, left: x0 - pad, top: y0 - pad });
    const glyphs = await renderText(p.text, p.color ?? "#241e1a", p.weight ?? 700);
    const resized = await sharp(glyphs).resize({ height: y1 - y0 + 1 }).png().toBuffer();
    const { width } = await sharp(resized).metadata();
    composites.push({ input: resized, left: Math.round((x0 + x1) / 2 - width / 2), top: y0 });
  }
  return sharp(input).composite(composites).png().toBuffer();
}

async function optimize(fig) {
  const src = path.join(SRC_DIR, `${fig.id}.png`);
  const out = path.join(OUT_DIR, `${fig.id}.webp`);
  const patched = await applyTextPatches(fig, await fs.readFile(src));
  // 글자가 잘리지 않도록 자르지 않고 바탕색으로 여백을 채워 16:9에 맞춘다.
  await sharp(patched)
    .resize(1600, 900, { fit: "contain", background: "#fbfaf7" })
    .flatten({ background: "#fbfaf7" })
    .webp({ quality: 84 })
    .toFile(out);
  const { size } = await fs.stat(out);
  return size;
}

async function handle(fig) {
  const src = path.join(SRC_DIR, `${fig.id}.png`);
  if (editNote || (!optimizeOnly && (force || !(await exists(src))))) {
    const started = Date.now();
    const before = (await exists(src)) ? (await fs.stat(src)).mtimeMs : 0;
    console.log(`… ${fig.id} ${editNote ? "수정" : "생성"} 중`);
    const { code, log } = await runCodex(fig, editNote);
    const after = (await exists(src)) ? (await fs.stat(src)).mtimeMs : 0;
    if (code !== 0 || after === 0 || (editNote && after === before)) {
      console.log(`✗ ${fig.id} 실패 (exit ${code})\n${log.slice(-1500)}`);
      return false;
    }
    console.log(`  ${fig.id} 생성 완료 (${Math.round((Date.now() - started) / 1000)}초)`);
  }
  if (!(await exists(src))) {
    console.log(`✗ ${fig.id}: 원본이 없습니다`);
    return false;
  }
  const size = await optimize(fig);
  console.log(`✓ ${fig.id} → public/figures/${fig.id}.webp (${Math.round(size / 1024)}KB)`);
  return true;
}

const queue = [...targets];
let failed = 0;
await Promise.all(
  Array.from({ length: Math.max(1, concurrency) }, async () => {
    while (queue.length) {
      const fig = queue.shift();
      if (!(await handle(fig))) failed++;
    }
  }),
);
console.log(`\n완료: ${targets.length - failed}/${targets.length}`);
if (browserPromise) await (await browserPromise).close();
process.exit(failed ? 1 : 0);
