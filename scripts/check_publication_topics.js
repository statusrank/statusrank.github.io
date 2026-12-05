// Run after Jekyll builds: node scripts/check_publication_topics.js
"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const source = fs.readFileSync("assets/js/homepage-interactions.js", "utf8");
const configSource = fs.readFileSync("_config.yml", "utf8");
const chineseHomepageFlag = configSource.match(/^\s*chinese_homepage_enabled\s*:\s*(true|false)\s*(?:#.*)?$/m);
assert.ok(chineseHomepageFlag, "Expected an explicit chinese_homepage_enabled boolean in _config.yml");
const chineseHomepageEnabled = chineseHomepageFlag[1] === "true";
const hook = '  document.addEventListener("DOMContentLoaded", function () {';
assert.equal(source.split(hook).length, 2, "Expected one initialization hook");
const inspectedSource = source.replace(
  hook,
  "  globalThis.taxonomy = { topics: TOPIC_LABELS, keywords: KEYWORD_LABELS, papers: PUBLICATION_METADATA };\n" + hook
);

const focusTitle = "When AUC Meets Generative Reconstruction: A Unified Principle for Balanced Visual Representation Learning";

const languages = chineseHomepageEnabled ? ["en", "zh-CN"] : ["en"];

for (const language of languages) {
  const sandbox = {
    document: { documentElement: { lang: language }, addEventListener() {} }
  };
  vm.runInNewContext(inspectedSource, sandbox);
  const { topics, keywords, papers } = sandbox.taxonomy;
  const page = language === "en" ? "_site/index.html" : "_site/zh/index.html";
  const html = fs.readFileSync(page, "utf8");
  const readable = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  const controls = [...html.matchAll(/data-filter-group="topic" data-filter-value="([^"]+)"/g)]
    .map(match => match[1]).filter(value => value !== "all");
  assert.deepEqual(controls.sort(), Object.keys(topics).sort(), page + ": topic controls drifted");

  for (const [title, data] of Object.entries(papers)) {
    assert.ok(readable.includes(title), page + ": stale or missing title: " + title);
    assert.ok(["journal", "conference", "preprint"].includes(data.kind), title + ": unknown kind");
    assert.ok(data.topics.length, title + ": missing filter topic");
    assert.equal(new Set(data.topics).size, data.topics.length, title + ": repeated topics");
    data.topics.forEach(topic => assert.ok(topics[topic], title + ": unknown topic " + topic));
    if (data.kind === "preprint") continue; // Their visible keywords come from _data/preprints.yml.
    assert.ok(data.keywords.length, title + ": missing keywords");
    assert.equal(new Set(data.keywords).size, data.keywords.length, title + ": repeated keywords");
    data.keywords.forEach(keyword => {
      assert.ok(keywords[keyword]?.en && keywords[keyword]?.zh, title + ": missing bilingual keyword");
      assert.ok(topics[keywords[keyword].topic], keyword + ": unknown color family");
    });
  }

  assert.equal(papers[focusTitle].keywords.join("|"), "visual-representation|auc-optimization");
  assert.equal(papers[focusTitle].topics.join("|"), "visual-representation|auc-ranking");
  const nonAucTitles = [
    "Guiding Diffusion-based Reconstruction with Contrastive Signals for Balanced Visual Representation",
    "Bidirectional Logits Tree: Pursuing Granularity Reconcilement in Fine-Grained Classification",
    "Harnessing Hierarchical Label Distribution Variations in Test Agnostic Long-tail Recognition",
    "Collaborative Preference Embedding against Sparse Labels",
    "Compare to Correct: Pairwise-Guided Logit Adjustment for LLM Test-Time Scaling"
  ];
  nonAucTitles.forEach(title => assert.ok(!papers[title].topics.includes("auc-ranking"), title + ": spurious AUC category"));
  console.log(page + ": PASS (localized taxonomy, metadata coverage, keyword definitions, and category regressions)");
}
