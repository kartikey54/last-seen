// Plays the finished build in a real browser with real taps and checks what a visitor would see.
// The browser clock is stepped, so a 52-second match takes a few seconds and never flakes.
//   node e2e/play.mjs [folder for screenshots]
// Needs Playwright (npm i playwright) and the answers for the seed:
//   ./build.sh lab answers
import { readFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import assert from "node:assert/strict";

const require = createRequire(process.env.PLAYWRIGHT_FROM ?? import.meta.url);
const { chromium } = require("playwright");
const root = resolve(import.meta.dirname, "..");
const shots = process.argv[2];
if (shots) mkdirSync(shots, { recursive: true });
const { seed, reads } = JSON.parse(readFileSync(`${root}/build/answers.json`, "utf8"));
const game = pathToFileURL(`${root}/dist/index.html`).href;
const FIRST_READY = 2000, READY = 1300, REVEAL = 2600;

const browser = await chromium.launch();
const results = [];

async function open(name, viewport, { hash = "", setup, touch = false } = {}) {
  const context = await browser.newContext({ viewport, hasTouch: touch });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.clock.install({ time: new Date("2027-01-04T10:00:00") });
  if (setup) await page.addInitScript(setup);
  await page.goto(game + hash);
  await page.clock.pauseAt(new Date("2027-01-04T10:00:05"));
  const shot = async (label) => shots && page.screenshot({ path: `${shots}/${name}-${label}.png` });
  return { page, errors, shot, close: () => context.close() };
}

async function tapArena(page, slot, [x, y], { mirror = false, off = 0, touch = false } = {}) {
  const r = await page.locator(slot).boundingBox();
  const side = Math.min(r.width, r.height) * 0.94;
  const ax = mirror ? 13 - (x + off) : x + off;
  const px = r.x + (r.width - side) / 2 + (ax / 13) * side;
  const py = r.y + (r.height - side) / 2 + (y / 13) * side;
  if (touch) await page.touchscreen.tap(px, py);
  else await page.mouse.click(px, py);
}

const number = async (page, id) => Number((await page.locator(id).textContent()).replaceAll(",", ""));
const link = `#c=${(seed >>> 0).toString(36)}.${(3000).toString(36)}.KAI`;

async function match(t, { slots = ["#slot"], off = 0, touch = false, watch } = {}) {
  for (const [i, read] of reads.entries()) {
    await t.page.clock.runFor((i ? READY : FIRST_READY) - 300);
    if (watch) await watch(i, "ready");
    await t.page.clock.runFor(300 + read.watch * 1000 - 700);
    if (watch) await watch(i, "watch");
    await t.page.clock.runFor(700 + 420);
    for (const [s, slot] of slots.entries())
      for (const a of read.answers) await tapArena(t.page, slot, a, { mirror: s === 1, off: s ? 1.4 : off, touch });
    await t.page.clock.runFor(read.dark * 720 - 420);
    if (watch) await watch(i, "dark");
    await t.page.clock.runFor(read.dark * 280 + 1500);
    if (watch) await watch(i, "reveal");
    await t.page.clock.runFor(REVEAL - 1500);
  }
  await t.page.clock.runFor(400);
}

async function check(name, run) {
  try { await run(); results.push([true, name]); }
  catch (e) { results.push([false, `${name}\n    ${e.message.split("\n").slice(0, 6).join("\n    ")}`]); }
}

// Words must never sit on the arena, at any size.
async function clear(page, slots, words) {
  for (const slot of slots) {
    const r = await page.locator(slot).boundingBox();
    const side = Math.min(r.width, r.height) * 0.94;
    const box = { l: r.x + (r.width - side) / 2, t: r.y + (r.height - side) / 2 };
    for (const w of words) {
      const b = await page.locator(w).boundingBox();
      if (!b) continue;
      const over = Math.min(b.x + b.width, box.l + side) - Math.max(b.x, box.l) > 1 &&
        Math.min(b.y + b.height, box.t + side) - Math.max(b.y, box.t) > 1;
      assert.ok(!over, `${w} covers the arena in ${slot}`);
    }
  }
}

const booth = `localStorage.getItem("last-seen.booth") ?? localStorage.setItem("last-seen.booth",
  ["Winter Finals", "1", "40", String(Date.parse("2027-01-04T16:00:00")), "https://example.com/last-seen/", "1", "0"].join("\\n"));
  localStorage.getItem("last-seen.scores") ?? localStorage.setItem("last-seen.scores",
  [["ZOE",6120],["MAX",5480],["IVY",4975],["TOM",4310],["ANA",3890],["LEO",3120],["SAM",2650],["KIT",2210],["BEA",1840],["JON",1430],["RAE",900]]
  .map(([n,s],i)=>[n,s,Date.parse("2027-01-04T09:30:00")+i*150000,i+1,0].join(",")).join("\\n"));`;

await Promise.all([
  check("solo: accurate taps win a prize, sign the board and make a link", async () => {
    const t = await open("solo", { width: 1920, height: 1080 }, { hash: link, setup: booth });
    await t.page.clock.runFor(6000);
    await t.shot("attract");
    assert.match(await t.page.locator("#dare").textContent(), /KAI scored 3,000/);
    await clear(t.page, ["#slot"], ["h1", ".how", "#play", "#duel", "#prize", "#board"]);
    const goal = await number(t.page, "#prize-score");
    await t.page.locator("#play").click();
    await match(t, { watch: async (i, phase) => {
      await clear(t.page, ["#slot"], ["#cue", "#read-title", "#read-hint", "#score"]);
      await t.shot(`${i + 1}-${phase}`);
    } });
    assert.equal(await t.page.locator("body").getAttribute("data-screen"), "result");
    const total = await number(t.page, "#total");
    assert.ok(total > 6500, `accurate play only scored ${total}`);
    assert.ok(total >= goal);
    assert.match(await t.page.locator("#result-title").textContent(), /win a prize/);
    for (const k of "NIA") await t.page.keyboard.press(k);
    await t.shot("result");
    assert.match(await t.page.locator("#qr").getAttribute("data-url"), new RegExp(`^https://example.com/last-seen/#c=.*NIA$`));
    await t.page.locator("#done").click();
    await t.page.clock.runFor(300);
    assert.match(await t.page.locator("#board li").first().textContent(), /NIA/);
    await t.page.clock.resume();
    await t.page.reload();
    await t.page.clock.pauseAt(new Date("2027-01-04T10:05:00"));
    await t.page.clock.runFor(300);
    assert.match(await t.page.locator("#board li").first().textContent(), /NIA/, "score lost on reload");
    await t.page.keyboard.press("h");
    await t.page.clock.runFor(100);
    await t.shot("host");
    assert.equal(await t.page.locator("#host-event").inputValue(), "Winter Finals");
    assert.equal(await t.page.locator("#host-prizes").inputValue(), "39");
    assert.deepEqual(t.errors, []);
    await t.close();
  }),
  check("misses score less and the walk-away timer returns to the title", async () => {
    const t = await open("miss", { width: 1280, height: 720 }, { hash: link });
    await t.page.locator("#play").click();
    await match(t, { off: 1.6, watch: (i, p) => p === "reveal" && t.shot(`${i + 1}-reveal`) });
    const total = await number(t.page, "#total");
    assert.ok(total > 500 && total < 4800, `off by 1.6 scored ${total}`);
    await t.shot("result");
    await t.page.clock.runFor(41000);
    assert.equal(await t.page.locator("body").getAttribute("data-screen"), "attract");
    assert.equal(await t.page.locator("#board li").count(), 1);
    assert.deepEqual(t.errors, []);
    await t.close();
  }),
  check("nobody playing: back to the title after two reads, nothing saved", async () => {
    const t = await open("none", { width: 1280, height: 720 });
    await t.page.locator("#play").click();
    await t.page.clock.runFor(21000);
    assert.equal(await t.page.locator("body").getAttribute("data-screen"), "attract");
    assert.equal(await t.page.locator("#board li").count(), 0);
    assert.deepEqual(t.errors, []);
    await t.close();
  }),
  check("keyboard only: a cursor can place a call", async () => {
    const t = await open("keys", { width: 1280, height: 720 });
    await t.page.keyboard.press("Enter");
    await t.page.clock.runFor(5300);
    await t.page.keyboard.down("ArrowRight");
    await t.page.clock.runFor(300);
    await t.page.keyboard.up("ArrowRight");
    await t.page.keyboard.press("Space");
    await t.page.clock.runFor(200);
    await t.shot("cursor");
    await t.page.clock.runFor(4000);
    assert.notEqual(await t.page.locator("#cue").textContent(), "No call");
    assert.deepEqual(t.errors, []);
    await t.close();
  }),
  check("duel: two arenas, the right one mirrored", async () => {
    const t = await open("duel", { width: 1920, height: 1080 });
    // A duel has no challenge seed, so this checks both seats take calls and a winner is named.
    await t.page.locator("#duel").click();
    await t.page.clock.runFor(5900);
    await clear(t.page, ["#slot-a", "#slot-b"], ["#cue", "#read-title", "#score-a", "#score-b"]);
    await tapArena(t.page, "#slot-a", [4, 4]);
    await tapArena(t.page, "#slot-b", [9, 9], { mirror: true });
    await t.page.clock.runFor(200);
    await t.shot("dark");
    await t.page.clock.runFor(2600);
    await t.shot("reveal");
    await t.page.clock.runFor(50000);
    assert.match(await t.page.locator("#duel-title").textContent(), /wins|Dead heat/);
    await t.shot("result");
    assert.deepEqual(t.errors, []);
    await t.close();
  }),
  check("duel on a portrait kiosk", async () => {
    const t = await open("kiosk", { width: 1080, height: 1920 });
    await t.shot("attract");
    await t.page.locator("#duel").click();
    await t.page.clock.runFor(5900);
    await clear(t.page, ["#slot-a", "#slot-b"], ["#cue", "#read-title", "#score-a", "#score-b"]);
    await tapArena(t.page, "#slot-a", [4, 4]);
    await tapArena(t.page, "#slot-b", [9, 9], { mirror: true });
    await t.page.clock.runFor(200);
    await t.shot("dark");
    await t.page.clock.runFor(2600);
    assert.match(await t.page.locator("#cue").textContent(), /takes it|Dead heat/);
    assert.deepEqual(t.errors, []);
    await t.close();
  }),
  check("phone: portrait layout plays by touch", async () => {
    const t = await open("phone", { width: 390, height: 844 }, { hash: link, touch: true, setup: booth });
    await t.shot("attract");
    await clear(t.page, ["#slot"], ["h1", ".how", "#dare", "#play", "#prize", "#board"]);
    await t.page.locator("#play").tap();
    await match(t, { touch: true, watch: async (i, p) => {
      await clear(t.page, ["#slot"], ["#cue", "#read-title", "#read-hint", "#score"]);
      if (i === 1) await t.shot(`2-${p}`);
    } });
    assert.ok((await number(t.page, "#total")) > 6500);
    await t.shot("result");
    assert.deepEqual(t.errors, []);
    await t.close();
  }),
  check("host panel: the dial reacts to prizes", async () => {
    const t = await open("host", { width: 1280, height: 800 });
    await t.page.locator("#event").hover();
    await t.page.mouse.down();
    await t.page.clock.runFor(1600);
    await t.page.mouse.up();
    await t.page.locator("#host-prizes-on").check();
    await t.page.locator("#host-prizes").fill("100");
    const many = await number(t.page, "#dial");
    await t.page.locator("#host-prizes").fill("10");
    const few = await number(t.page, "#dial");
    assert.ok(few > many, `${few} should be harder than ${many}`);
    await t.page.locator("#host-code").fill("2468");
    await t.page.locator("#host-close").click();
    assert.equal(await number(t.page, "#prize-score"), few);
    let answer = "1111";
    t.page.on("dialog", (d) => d.accept(answer));
    await t.page.keyboard.press("h");
    assert.ok(await t.page.locator("#host").isHidden(), "a wrong code opened the panel");
    answer = "2468";
    await t.page.keyboard.press("h");
    assert.ok(await t.page.locator("#host").isVisible());
    assert.deepEqual(t.errors, []);
    await t.close();
  }),
]);

await browser.close();
for (const [ok, name] of results) console.log(`${ok ? "pass" : "FAIL"}  ${name}`);
process.exit(results.every(([ok]) => ok) ? 0 : 1);
