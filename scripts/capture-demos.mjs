/**
 * "이런 것도 만들 수 있어요" 페이지의 예시 화면을 찍는다.
 *
 *   node scripts/capture-demos.mjs
 *   DEMO_DIR=다른/폴더 OUT_DIR=저장/폴더 PREFIX=이름- node scripts/capture-demos.mjs   (다른 사이트의 예시를 찍을 때)
 *
 * public/demos/*.html 을 파일로 직접 열어, 실제로 써 볼 때의 모습(재생 중, 결과 표시 등)을 만든 뒤
 * 1200×750 WebP로 public/screenshots/demos/ 에 저장한다. 마이크는 가짜 소리로 대신한다.
 * 브라우저는 컴퓨터에 설치된 Chrome 또는 Edge를 쓴다.
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright-core";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const DEMO_DIR = path.resolve(process.env.DEMO_DIR ?? path.join(ROOT, "public", "demos"));
const OUT = path.resolve(process.env.OUT_DIR ?? path.join(ROOT, "public", "screenshots", "demos"));
const PREFIX = process.env.PREFIX ?? "";
const FILE_OF = (id) => {
  const flat = path.join(DEMO_DIR, `${id}.html`);
  return fs.existsSync(flat) ? flat : path.join(DEMO_DIR, id, "index.html");
};

const CANDIDATES = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
];
const executablePath = CANDIDATES.find((p) => fs.existsSync(p));
if (!executablePath) {
  console.error("Chrome 또는 Edge를 찾지 못했습니다.");
  process.exit(1);
}

/** 예시마다 "써 보는 중"인 모습을 만드는 짧은 동작. 버튼을 이름으로 찾아 누른다. */
const SCENES = {
  "noise-light": async (page) => {
    await page.evaluate(() => {
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      gain.gain.value = 0.0006;
      const dst = ctx.createMediaStreamDestination();
      osc.connect(gain).connect(dst);
      osc.start();
      navigator.mediaDevices.getUserMedia = async () => dst.stream;
    });
    await page.getByRole("button", { name: /시작/ }).first().click();
    await page.waitForTimeout(7200);
  },
  "moon-phases": async (page) => {
    await page.locator('input[type="range"]').first().evaluate((el) => {
      el.value = el.max > 20 ? "5" : el.value;
      el.dispatchEvent(new Event("input", { bubbles: true }));
    });
    await page.waitForTimeout(400);
  },
  "sun-shadow": async (page) => {
    const summer = page.getByRole("button", { name: /여름/ }).first();
    if (await summer.count()) await summer.click();
    await page.locator('input[type="range"]').first().evaluate((el) => {
      el.value = String(Math.round((+el.min + +el.max) / 2 - (+el.max - +el.min) / 6));
      el.dispatchEvent(new Event("input", { bubbles: true }));
    });
    const rec = page.getByRole("button", { name: /기록/ }).first();
    if (await rec.count()) await rec.click();
    await page.waitForTimeout(400);
  },
  "rhythm-maker": async (page) => {
    const fun = page.getByRole("button", { name: /신나는/ }).first();
    if (await fun.count()) await fun.click();
    await page.getByRole("button", { name: /재생/ }).first().click();
    await page.waitForTimeout(1300);
  },
  "dictation": async (page) => {
    await page.getByRole("button", { name: /시작/ }).first().click();
    await page.waitForTimeout(500);
    const box = page.locator("input:not([type]), input[type=text], textarea").filter({ hasNot: page.locator("[readonly]") }).last();
    await box.fill("우리는 운동장 에서 공놀이를했어요");
    await page.getByRole("button", { name: /확인/ }).first().click();
    await page.waitForTimeout(500);
  },
  "seat-shuffle": async (page) => {
    const boxes = page.locator('input[type="checkbox"]');
    const n = Math.min(await boxes.count(), 3);
    for (let i = 0; i < n; i++) await boxes.nth(i).check();
    await page.getByRole("button", { name: /섞기/ }).first().click();
    await page.waitForTimeout(2600);
  },
};

fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ executablePath, args: ["--autoplay-policy=no-user-gesture-required"] });
const only = process.argv.slice(2);
for (const [id, scene] of Object.entries(SCENES)) {
  if (only.length && !only.includes(id)) continue;
  const file = FILE_OF(id);
  if (!fs.existsSync(file)) { console.log("없음", file); continue; }
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
  await page.addInitScript(() => { try { localStorage.clear(); } catch {} if (window.speechSynthesis) window.speechSynthesis.speak = () => {}; });
  await page.goto(pathToFileURL(file).href);
  await page.waitForTimeout(400);
  try { await scene(page); } catch (e) { console.log(id, "장면 만들기 일부 실패:", e.message.split("\n")[0]); }
  const png = await page.screenshot({ type: "png" });
  const out = path.join(OUT, `${PREFIX}${id}.webp`);
  await sharp(png).resize(1200, 750).webp({ quality: 82 }).toFile(out);
  console.log("저장", path.relative(ROOT, out));
  await page.close();
}
await browser.close();
