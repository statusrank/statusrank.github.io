"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const configSource = fs.readFileSync("_config.yml", "utf8");
const chineseHomepageFlag = configSource.match(/^\s*chinese_homepage_enabled\s*:\s*(true|false)\s*(?:#.*)?$/m);
assert.ok(chineseHomepageFlag, "Expected an explicit chinese_homepage_enabled boolean in _config.yml");
const chineseHomepageEnabled = chineseHomepageFlag[1] === "true";
const head = fs.readFileSync("_includes/head.html", "utf8");
const bootstrap = head.match(/<script>\s*([\s\S]*?)<\/script>/)[1];
const preferences = fs.readFileSync("assets/js/site-preferences.js", "utf8");
const englishPage = fs.readFileSync("_pages/about.md", "utf8");
const chinesePage = fs.readFileSync("_pages/about-zh.md", "utf8");
const layout = fs.readFileSync("_layouts/default.html", "utf8");
const masthead = fs.readFileSync("_includes/masthead.html", "utf8");

function checkTheme(saved, options = {}) {
  const attributes = {};
  const store = new Map(saved === undefined ? [] : [["site-theme", saved]]);
  const handlers = {};
  const icon = {};
  const label = {};
  const toggle = {
    dataset: { labelDark: "Dark", labelLight: "Light" },
    querySelector: selector => selector.endsWith("__icon") ? icon : label,
    setAttribute: (name, value) => { attributes["control:" + name] = value; },
    addEventListener: (name, listener) => { handlers[name] = listener; }
  };
  const root = {
    className: "no-js",
    setAttribute: (name, value) => { attributes[name] = value; },
    getAttribute: name => attributes[name] ?? null
  };
  const context = {
    document: {
      documentElement: root,
      querySelector: selector => selector === ".theme-toggle" ? toggle : {
        setAttribute: (name, value) => { attributes["meta:" + name] = value; }
      }
    },
    localStorage: {
      getItem: key => {
        if (options.storageUnavailable) throw new Error("Storage unavailable");
        return store.get(key) ?? null;
      },
      setItem: (key, value) => {
        if (options.storageUnavailable) throw new Error("Storage unavailable");
        store.set(key, value);
      }
    },
    // Defaults must not depend on browser language or system color scheme.
    navigator: { language: "zh-CN", languages: ["zh-CN"] },
    matchMedia: () => { throw new Error("System theme must not select the default"); }
  };
  vm.createContext(context);
  if (!options.skipBootstrap) vm.runInContext(bootstrap, context);
  vm.runInContext(preferences, context);
  return { attributes, store, handlers };
}

for (const options of [{}, { storageUnavailable: true }, { skipBootstrap: true }]) {
  assert.equal(checkTheme(undefined, options).attributes["data-theme"], "dark");
}
assert.equal(checkTheme("invalid").attributes["data-theme"], "dark");
assert.equal(checkTheme("dark").attributes["data-theme"], "dark");
const explicitLight = checkTheme("light");
assert.equal(explicitLight.attributes["data-theme"], "light");
assert.equal(explicitLight.attributes["control:aria-pressed"], "false");
explicitLight.handlers.click();
assert.equal(explicitLight.attributes["data-theme"], "dark");
assert.equal(explicitLight.store.get("site-theme"), "dark");
explicitLight.handlers.click();
assert.equal(explicitLight.attributes["data-theme"], "light");
assert.equal(explicitLight.store.get("site-theme"), "light");
const noStorage = checkTheme(undefined, { storageUnavailable: true });
assert.doesNotThrow(() => noStorage.handlers.click());
assert.equal(noStorage.attributes["data-theme"], "light");

assert.match(englishPage, /^permalink: \/\r?$/m);
assert.match(englishPage, /^lang: en\r?$/m);
assert.match(chinesePage, /^permalink: \/zh\/\r?$/m);
assert.match(chinesePage, /^lang: zh-CN\r?$/m);
assert.match(layout, /page\.lang \| default: 'en'/);
assert.match(masthead, /\{% if site\.chinese_homepage_enabled != false %\}/);
assert.match(masthead, /href="\{\{ '\/' \| relative_url \}\}" hreflang="en"/);
assert.match(masthead, /href="\{\{ '\/zh\/' \| relative_url \}\}" hreflang="zh-CN"/);
assert.doesNotMatch(bootstrap + preferences, /navigator\.|location\.(?:replace|assign)|prefers-color-scheme/);

const chineseMode = chineseHomepageEnabled
  ? "Chinese source enabled for publication"
  : "Chinese source preserved with publication disabled";
console.log(`PASS: English root, ${chineseMode}, dark first visit, manual theme persistence, storage fallback`);
