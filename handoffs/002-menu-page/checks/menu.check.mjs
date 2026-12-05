// Hidden acceptance checks for 002-menu-page. The coordinator runs them with
// ./handoffs/002-menu-page/checks/run.sh after the result PR arrives.
// Named .check.mjs so `npm test` (node --test) doesn't pick them up.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const rows = [...readFileSync("context/menu.md", "utf8").matchAll(/^\| ([^|]+?) \| ([^|]+?) \| (\d+\.\d\d) \|$/gm)]
  .map(([, name, , price]) => ({ name, price: `$${price}` }));

test("menu.md has 12 items", () => assert.equal(rows.length, 12));

test("menu.html exists with a Menu title", () => {
  assert.ok(existsSync("menu.html"));
  assert.match(readFileSync("menu.html", "utf8"), /<title>[^<]*Menu[^<]*<\/title>/);
});

test("every item and price appears in menu.html, in order", () => {
  const text = readFileSync("menu.html", "utf8").replace(/&amp;/g, "&");
  let at = 0;
  for (const { name, price } of rows) {
    const i = text.indexOf(name, at);
    assert.ok(i >= 0, `${name} missing or out of order`);
    const p = text.indexOf(price, i);
    assert.ok(p >= 0 && p - i < 600, `${name}: price ${price} not near the item`);
    at = i + name.length;
  }
});

test("three section headings in order", () => {
  const h2 = [...readFileSync("menu.html", "utf8").matchAll(/<h2[^>]*>([^<]+)<\/h2>/g)].map((m) => m[1].trim());
  const want = ["Bread", "Pastry", "Cakes and cookies"];
  assert.deepEqual(h2.filter((h) => want.includes(h)), want);
});

test("every page has Menu right after Home in the nav", () => {
  for (const page of ["index.html", "about.html", "menu.html"]) {
    const nav = readFileSync(page, "utf8").match(/<nav[\s\S]*?<\/nav>/)?.[0] ?? "";
    const links = [...nav.matchAll(/<a [^>]*href="([^"]+)"/g)].map((m) => m[1]);
    const home = links.indexOf("index.html");
    assert.equal(links[home + 1], "menu.html", `${page}: Menu isn't right after Home`);
  }
});

test("no JavaScript on the menu page", () => {
  assert.doesNotMatch(readFileSync("menu.html", "utf8"), /<script/i);
});
