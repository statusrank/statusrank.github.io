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
  "  globalThis.papers = PUBLICATION_METADATA;\n" + hook
);

const focusTitle = "When AUC Meets Generative Reconstruction: A Unified Principle for Balanced Visual Representation Learning";

const languages = chineseHomepageEnabled ? ["en", "zh-CN"] : ["en"];

for (const language of languages) {
  const sandbox = {
    document: { documentElement: { lang: language }, addEventListener() {} }
  };
  vm.runInNewContext(inspectedSource, sandbox);
  const { papers } = sandbox;
  const page = language === "en" ? "_site/index.html" : "_site/zh/index.html";
  const html = fs.readFileSync(page, "utf8");
  const readable = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  const labelBlock = html.match(/<script type="application\/json" id="publication-topic-labels">([\s\S]*?)<\/script>/);
  assert.ok(labelBlock, page + ": missing paper topic dictionary");
  const labels = JSON.parse(labelBlock[1]);
  const controls = [...html.matchAll(/data-filter-group="topic" data-filter-value="([^"]+)"/g)]
    .map(match => match[1]).filter(value => value !== "all");
  assert.equal(new Set(controls).size, controls.length, page + ": duplicate controls");
  assert.deepEqual(controls, [
    "auc-ranking", "learning-theory", "visual-understanding", "representation",
    "multimodal-learning", "llm-reasoning", "llm-evaluation", "efficient-inference",
    "ai-safety", "trustworthy-genai", "recommendation", "ai4sci"
  ], page + ": unexpected research filters or display order");
  const catalog = html.slice(html.indexOf('<div class="publication-catalog"')).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  const usedTopics = new Set([...html.matchAll(/data-topics="([^"]+)"/g)]
    .flatMap(m => m[1].split(" ")).filter(topic => controls.includes(topic)));

  for (const [title, data] of Object.entries(papers)) {
    assert.ok(readable.includes(title), page + ": stale or missing title: " + title);
    assert.ok(["journal", "conference"].includes(data.kind), title + ": unknown kind");
    assert.ok(data.topics.length >= 2 && data.topics.length <= 3, title + ": expected 2–3 topics");
    assert.equal(new Set(data.topics).size, data.topics.length, title + ": repeated topics");
    data.topics.forEach(topic => assert.ok(Object.hasOwn(labels, topic), title + ": unknown topic " + topic));
    if (catalog.includes(title)) {
      const filterTopics = data.topics.filter(topic => controls.includes(topic));
      assert.ok(filterTopics.length, title + ": not reachable through topic filters");
      filterTopics.forEach(topic => usedTopics.add(topic));
    }
  }
  assert.deepEqual(controls.sort(), [...usedTopics].sort(), page + ": topic filter without matching publications");

  const tpami = "Towards Size-invariant Salient Object Detection: A Generic Evaluation and Optimization Approach";
  const icml = "Size-invariance Matters: Rethinking Metrics and Losses for Imbalanced Multi-object Salient Object Detection";
  assert.equal(papers[tpami].topics.join("|"), "visual-understanding|imbalanced-learning");
  assert.equal(papers[icml].topics.join("|"), "visual-understanding|imbalanced-learning");
  assert.equal(papers[focusTitle].topics.join("|"), "representation|auc-ranking|generative-models");
  const nonAucTitles = [
    "Compare to Correct: Pairwise-Guided Logit Adjustment for LLM Test-Time Scaling",
    "Guiding Diffusion-based Reconstruction with Contrastive Signals for Balanced Visual Representation",
    "Bidirectional Logits Tree: Pursuing Granularity Reconcilement in Fine-Grained Classification",
    "Harnessing Hierarchical Label Distribution Variations in Test Agnostic Long-tail Recognition",
    "Collaborative Preference Embedding against Sparse Labels"
  ];
  nonAucTitles.forEach(title => assert.ok(!papers[title].topics.includes("auc-ranking"), title + ": spurious AUC category"));
  console.log(page + ": PASS (topic coverage, filter matches, and classification regressions)");
}
