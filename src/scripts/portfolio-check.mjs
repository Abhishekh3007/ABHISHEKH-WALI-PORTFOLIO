import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import puppeteer from "puppeteer-core";

const url = process.env.PORTFOLIO_URL || "http://localhost:1408";
const executablePath =
  process.env.CHROME_PATH ||
  [
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "/usr/bin/chromium",
    "/usr/bin/google-chrome",
  ].find(existsSync);
assert(executablePath, "Set CHROME_PATH to a Chrome or Edge executable");
const output = path.resolve(".next/portfolio-qa");
await mkdir(output, { recursive: true });
const browser = await puppeteer.launch({ executablePath, headless: true });
const results = [];
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.emulateMediaFeatures([
    { name: "prefers-reduced-motion", value: "reduce" },
  ]);
  await page.goto(url, { waitUntil: "networkidle2", timeout: 120000 });
  await page.waitForSelector(".contact-email[href^='mailto:']");
  for (const [name, width, height, theme] of [
    ["desktop", 1440, 1000, "light"],
    ["tablet", 768, 1024, "dark"],
    ["mobile", 390, 844, "light"],
  ]) {
    await page.setViewport({ width, height });
    const isDark = await page.evaluate(() =>
      document.documentElement.classList.contains("dark")
    );
    if (isDark !== (theme === "dark")) await page.click(".theme-toggle");
    await page.waitForFunction(
      (dark) => document.documentElement.classList.contains("dark") === dark,
      {},
      theme === "dark"
    );
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        [...document.images].map((image) => image.decode().catch(() => {}))
      );
      window.scrollTo(0, 0);
    });
    const metrics = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth > innerWidth,
      brokenImages: [...document.images]
        .filter((image) => image.complete && image.naturalWidth === 0)
        .map((image) => image.src),
      nestedControls: document.querySelectorAll("button a, a button").length,
      h1Count: document.querySelectorAll("h1").length,
      cursor: getComputedStyle(document.body).cursor,
      runningAnimations: document
        .getAnimations()
        .filter((animation) => animation.playState === "running").length,
    }));
    assert.equal(metrics.overflow, false, `${name}: horizontal overflow`);
    assert.deepEqual(metrics.brokenImages, [], `${name}: broken images`);
    assert.equal(
      metrics.nestedControls,
      0,
      `${name}: nested interactive controls`
    );
    assert.equal(metrics.h1Count, 1, `${name}: heading structure`);
    assert.notEqual(metrics.cursor, "none", `${name}: native cursor hidden`);
    assert.equal(
      metrics.runningAnimations,
      0,
      `${name}: reduced motion ignored`
    );
    await page.screenshot({
      path: path.join(output, `${name}.png`),
      fullPage: true,
    });
    results.push({ name, width, theme, ...metrics });
  }
  await page.setViewport({ width: 320, height: 780 });
  assert(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth
    ),
    "320px: horizontal overflow"
  );
  await page.setViewport({ width: 390, height: 844 });
  await page.click(".menu-toggle");
  assert.equal(
    await page.$eval(".menu-toggle", (button) =>
      button.getAttribute("aria-expanded")
    ),
    "true"
  );
  await page.keyboard.press("Escape");
  assert.equal(
    await page.$eval(".menu-toggle", (button) =>
      button.getAttribute("aria-expanded")
    ),
    "false"
  );
  await page.click(".menu-toggle");
  await page.click('#mobile-navigation a[href="/#projects"]');
  assert.equal(
    await page.$eval(".menu-toggle", (button) =>
      button.getAttribute("aria-expanded")
    ),
    "false"
  );
  await page.click("#tab-codeclarity");
  await page.keyboard.press("ArrowRight");
  assert.equal(
    await page.$eval("#tab-smartdine", (button) =>
      button.getAttribute("aria-selected")
    ),
    "true"
  );
  assert.equal(
    await page.$eval("#project-smartdine", (panel) => panel.hidden),
    false
  );
  await page.keyboard.press("End");
  assert.equal(
    await page.$eval("#tab-seed-germination-yolo", (button) =>
      button.getAttribute("aria-selected")
    ),
    "true"
  );
  await page.click("#project-seed-germination-yolo .build-notes summary");
  assert.equal(
    await page.$eval(
      "#project-seed-germination-yolo details",
      (details) => details.open
    ),
    true
  );
  await page.keyboard.down("Control");
  await page.keyboard.press("k");
  await page.keyboard.up("Control");
  await page.waitForSelector('[role="dialog"]');
  await page.keyboard.type("Download vCard");
  assert(await page.$("[cmdk-item]"), "Command palette search missing");
  await page.keyboard.press("Escape");
  const vcard = await page.evaluate(async () => {
    const response = await fetch("/vcard");
    return { status: response.status, text: await response.text() };
  });
  assert.equal(vcard.status, 200);
  assert(
    vcard.text.includes("Abhishek") && !vcard.text.includes("Dlithe"),
    "vCard profile is stale"
  );
  const content = await page.$eval("main", (main) => main.textContent);
  assert(
    content.includes("10.2026") && content.includes("abhi.pov"),
    "Profile updates missing"
  );
  assert.equal(
    await page.$eval(".contact-email", (link) => link.href),
    "mailto:waliabhishek120@gmail.com"
  );
  const anchors = await page.evaluate(() =>
    [...document.querySelectorAll('a[href^="#"],a[href^="/#"]')]
      .map((link) => link.hash.slice(1))
      .filter((id) => id && !document.getElementById(id))
  );
  assert.deepEqual(anchors, [], "Broken section navigation");
  await browser
    .defaultBrowserContext()
    .overridePermissions(url, ["clipboard-read", "clipboard-write"]);
  await page.click('button[aria-label="Copy email address"]');
  await page.waitForFunction(
    () =>
      document.querySelector(".copy-status")?.textContent ===
      "Email address copied"
  );
  const preview = await page.evaluate(async () => {
    const response = await fetch("/og/portfolio");
    return {
      status: response.status,
      type: response.headers.get("content-type"),
      size: (await response.arrayBuffer()).byteLength,
    };
  });
  assert.equal(preview.status, 200);
  assert(
    preview.type?.startsWith("image/") && preview.size > 2000,
    "Social preview image is invalid"
  );
  const noScript = await browser.newPage();
  await noScript.setJavaScriptEnabled(false);
  await noScript.goto(url, { waitUntil: "networkidle2" });
  assert.equal(
    await noScript.$$eval(
      '[role="tabpanel"]',
      (panels) =>
        panels.filter((panel) => getComputedStyle(panel).display !== "none")
          .length
    ),
    3,
    "Projects unavailable without JavaScript"
  );
  await noScript.close();
  assert.deepEqual(errors, [], "Browser runtime errors");
  await writeFile(
    path.join(output, "results.json"),
    JSON.stringify({ results, interactions: "passed", errors }, null, 2)
  );
  console.log(
    JSON.stringify(
      { results, interactions: "passed", screenshots: output },
      null,
      2
    )
  );
} finally {
  await browser.close();
}
