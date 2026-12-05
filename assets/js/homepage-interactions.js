(function () {
  "use strict";

  var isChinese = document.documentElement.lang.toLowerCase().indexOf("zh") === 0;

  var TOPIC_LABELS = {
    "auc-ranking": isChinese ? "AUC 优化" : "AUC Optimization",
    "visual-representation": isChinese ? "视觉表征学习" : "Visual Representation",
    "visual-recognition": isChinese ? "视觉识别" : "Visual Recognition",
    "multimodal-learning": isChinese ? "多模态学习" : "Multimodal Learning",
    "trustworthy-genai": isChinese ? "生成模型安全" : "Generative AI Safety",
    "recommendation": isChinese ? "推荐系统" : "Recommender Systems",
    "llm-evaluation-reasoning": isChinese ? "大模型评测与推理" : "LLM Evaluation & Reasoning"
  };

  var KEYWORD_LABELS = {
    "auc-optimization": { zh: "AUC 优化", en: "AUC Optimization", topic: "auc-ranking" },
    "partial-auc": { zh: "局部 AUC 优化", en: "Partial AUC Optimization", topic: "auc-ranking" },
    "stochastic-optimization": { zh: "随机优化", en: "Stochastic Optimization", topic: "auc-ranking" },
    "minimax-optimization": { zh: "极小极大优化", en: "Minimax Optimization", topic: "auc-ranking" },
    "visual-representation": { zh: "视觉表征学习", en: "Visual Representation Learning", topic: "visual-representation" },
    "contrastive-learning": { zh: "对比学习", en: "Contrastive Learning", topic: "visual-representation" },
    "fine-grained-classification": { zh: "细粒度分类", en: "Fine-grained Classification", topic: "visual-recognition" },
    "long-tailed-recognition": { zh: "长尾识别", en: "Long-tailed Recognition", topic: "visual-recognition" },
    "label-shift": { zh: "标签分布偏移", en: "Label Shift", topic: "visual-recognition" },
    "long-tailed-segmentation": { zh: "长尾语义分割", en: "Long-tailed Segmentation", topic: "visual-recognition" },
    "salient-object-detection": { zh: "显著性目标检测", en: "Salient Object Detection", topic: "visual-recognition" },
    "imbalanced-learning": { zh: "不平衡学习", en: "Imbalanced Learning", topic: "visual-recognition" },
    "adversarial-training": { zh: "对抗训练", en: "Adversarial Training", topic: "auc-ranking" },
    "certified-robustness": { zh: "可认证鲁棒性", en: "Certified Robustness", topic: "auc-ranking" },
    "domain-adaptation": { zh: "域适应", en: "Domain Adaptation", topic: "auc-ranking" },
    "multimodal-learning": { zh: "多模态学习", en: "Multimodal Learning", topic: "multimodal-learning" },
    "boosting": { zh: "提升学习", en: "Boosting", topic: "multimodal-learning" },
    "prompt-tuning": { zh: "提示调优", en: "Prompt Tuning", topic: "multimodal-learning" },
    "open-world-recognition": { zh: "开放世界识别", en: "Open-world Recognition", topic: "multimodal-learning" },
    "backdoor-detection": { zh: "后门检测", en: "Backdoor Detection", topic: "trustworthy-genai" },
    "backdoor-attacks": { zh: "后门攻击", en: "Backdoor Attacks", topic: "trustworthy-genai" },
    "text-to-image-generation": { zh: "文本到图像生成", en: "Text-to-Image Generation", topic: "trustworthy-genai" },
    "bias-mitigation": { zh: "偏差消除", en: "Bias Mitigation", topic: "trustworthy-genai" },
    "concept-erasure": { zh: "概念擦除", en: "Concept Erasure", topic: "trustworthy-genai" },
    "diffusion-models": { zh: "扩散模型", en: "Diffusion Models", topic: "trustworthy-genai" },
    "model-copyright": { zh: "模型版权保护", en: "Model Copyright Protection", topic: "trustworthy-genai" },
    "recommender-systems": { zh: "推荐系统", en: "Recommender Systems", topic: "recommendation" },
    "metric-learning": { zh: "度量学习", en: "Metric Learning", topic: "recommendation" }
  };

  var PUBLICATION_METADATA = {
    "UtilityBench: Measuring Language Model Utility When Errors Have Different Costs": {
      kind: "preprint",
      topics: ["llm-evaluation-reasoning"]
    },
    "Compare to Correct: Pairwise-Guided Logit Adjustment for LLM Test-Time Scaling": {
      kind: "preprint",
      topics: ["llm-evaluation-reasoning"]
    },
    "Pairwise AUC Optimization Needs Corrective Power: A Unified View": {
      kind: "conference",
      topics: ["auc-ranking"],
      keywords: ["auc-optimization", "stochastic-optimization"]
    },
    "When AUC Meets Generative Reconstruction: A Unified Principle for Balanced Visual Representation Learning": {
      kind: "journal",
      topics: ["visual-representation", "auc-ranking"],
      keywords: ["visual-representation", "auc-optimization"]
    },
    "Guiding Diffusion-based Reconstruction with Contrastive Signals for Balanced Visual Representation": {
      kind: "conference",
      topics: ["visual-representation"],
      keywords: ["visual-representation", "contrastive-learning"]
    },
    "BlackMirror: Black-Box Backdoor Detection for Text-to-Image Models via Instruction-Response Deviation": {
      kind: "conference",
      topics: ["trustworthy-genai"],
      keywords: ["backdoor-detection", "text-to-image-generation"]
    },
    "Closing the Approximation Gap of Partial AUC Optimization: A Tale of Two Formulations": {
      kind: "journal",
      topics: ["auc-ranking"],
      keywords: ["partial-auc", "minimax-optimization"]
    },
    "LightFair: Towards an Efficient Alternative for Fair T2I Diffusion via Debiasing Pre-trained Text Encoders": {
      kind: "conference",
      topics: ["trustworthy-genai"],
      keywords: ["bias-mitigation", "text-to-image-generation"]
    },
    "One Image is Worth a Thousand Words: A Usability Preservable Text-Image Collaborative Erasing Framework": {
      kind: "conference",
      topics: ["trustworthy-genai"],
      keywords: ["concept-erasure", "text-to-image-generation"]
    },
    "MixBridge: Heterogeneous Image-to-Image Backdoor Attack through Mixture of Schrödinger Bridges": {
      kind: "conference",
      topics: ["trustworthy-genai"],
      keywords: ["backdoor-attacks", "diffusion-models"]
    },
    "OpenworldAUC: Towards Unified Evaluation and Optimization for Open-world Prompt Tuning": {
      kind: "conference",
      topics: ["multimodal-learning", "auc-ranking"],
      keywords: ["prompt-tuning", "open-world-recognition", "auc-optimization"]
    },
    "Bidirectional Logits Tree: Pursuing Granularity Reconcilement in Fine-Grained Classification": {
      kind: "conference",
      topics: ["visual-recognition"],
      keywords: ["fine-grained-classification"]
    },
    "AUCSeg: AUC-oriented Pixel-level Long-tail Semantic Segmentation": {
      kind: "conference",
      topics: ["visual-recognition", "auc-ranking"],
      keywords: ["long-tailed-segmentation", "auc-optimization"]
    },
    "ReconBoost: Boosting Can Achieve Modality Reconcilement": {
      kind: "conference",
      topics: ["multimodal-learning"],
      keywords: ["multimodal-learning", "boosting"]
    },
    "Harnessing Hierarchical Label Distribution Variations in Test Agnostic Long-tail Recognition": {
      kind: "conference",
      topics: ["visual-recognition"],
      keywords: ["long-tailed-recognition", "label-shift"]
    },
    "Revisiting AUC-oriented Adversarial Training with Loss-Agnostic Perturbations": {
      kind: "journal",
      topics: ["auc-ranking"],
      keywords: ["auc-optimization", "adversarial-training"]
    },
    "AUC-Oriented Domain Adaptation: From Theory to Algorithm": {
      kind: "journal",
      topics: ["auc-ranking"],
      keywords: ["auc-optimization", "domain-adaptation"]
    },
    "Asymptotically Unbiased Instance-wise Regularized Partial AUC Optimization: Theory and Algorithm": {
      kind: "conference",
      topics: ["auc-ranking"],
      keywords: ["partial-auc"]
    },
    "Optimizing Two-way Partial AUC with an End-to-end Framework": {
      kind: "journal",
      topics: ["auc-ranking"],
      keywords: ["partial-auc"]
    },
    "AdAUC: End-to-end Adversarial AUC Optimization Against Long-tail Problems": {
      kind: "conference",
      topics: ["auc-ranking"],
      keywords: ["auc-optimization", "adversarial-training"]
    },
    "Learning with Multiclass AUC: Theory and Algorithms": {
      kind: "journal",
      topics: ["auc-ranking"],
      keywords: ["auc-optimization", "imbalanced-learning"]
    },
    "Collaborative Preference Embedding against Sparse Labels": {
      kind: "conference",
      topics: ["recommendation"],
      keywords: ["recommender-systems"]
    },
    "Towards Size-invariant Salient Object Detection: A Generic Evaluation and Optimization Approach": {
      kind: "journal",
      topics: ["visual-recognition"],
      keywords: ["salient-object-detection"]
    },
    "AUCPro: AUC-Oriented Provable Robustness Learning": {
      kind: "journal",
      topics: ["auc-ranking"],
      keywords: ["auc-optimization", "certified-robustness"]
    },
    "Improved Diversity-Promoting Collaborative Metric Learning for Recommendation": {
      kind: "journal",
      topics: ["recommendation", "auc-ranking"],
      keywords: ["recommender-systems", "metric-learning", "partial-auc"]
    },
    "Rethinking Collaborative Metric Learning: Toward an Efficient Alternative without Negative Sampling": {
      kind: "journal",
      topics: ["recommendation"],
      keywords: ["recommender-systems", "metric-learning"]
    },
    "The Minority Matters: A Diversity-Promoting Collaborative Metric Learning Algorithm": {
      kind: "conference",
      topics: ["recommendation"],
      keywords: ["recommender-systems", "metric-learning"]
    },
    "GoodDiffusion: Proactive Copyright Protection for Diffusion Bridge Models via Learnable Sample-specific Signatures": {
      kind: "conference",
      topics: ["trustworthy-genai"],
      keywords: ["model-copyright", "diffusion-models"]
    },
    "When All We Need is a Piece of the Pie: A Generic Framework for Optimizing Two-way Partial AUC": {
      kind: "conference",
      topics: ["auc-ranking"],
      keywords: ["partial-auc"]
    },
    "Size-invariance Matters: Rethinking Metrics and Losses for Imbalanced Multi-object Salient Object Detection": {
      kind: "conference",
      topics: ["visual-recognition"],
      keywords: ["salient-object-detection"]
    }
  };

  var RESOURCE_LINKS = {
    code: { label: "Code", icon: "</>" },
    video: { label: "Video", icon: "▶" },
    poster: { label: "Poster", icon: "▣" },
    slides: { label: "Slides", icon: "▤" },
    project: { label: "Project", icon: "↗" },
    website: { label: "Website", icon: "⌂" },
    pdf: { label: "PDF", icon: "▤" }
  };

  var RESOURCE_ALIASES = {
    code: "code",
    video: "video",
    poster: "poster",
    slides: "slides",
    project: "project",
    website: "website",
    pdf: "pdf",
    "代码": "code",
    "视频": "video",
    "海报": "poster",
    "幻灯片": "slides",
    "项目主页": "project",
    "网站": "website",
    "会议网站": "website"
  };

  function normalizeTitle(value) {
    return value.replace(/\s+/g, " ").trim().replace(/\.$/, "");
  }

  function makeTopicTags(metadata) {
    var container = document.createElement("span");
    container.className = "publication-meta";
    container.setAttribute("aria-label", isChinese ? "关键词" : "Keywords");

    metadata.keywords.forEach(function (keyword) {
      var definition = KEYWORD_LABELS[keyword];
      var tag = document.createElement("span");
      tag.className = "publication-topic";
      tag.dataset.keyword = keyword;
      tag.dataset.topic = definition.topic;
      tag.textContent = definition[isChinese ? "zh" : "en"];
      container.appendChild(tag);
    });

    return container;
  }

  function enhanceHighlightKeywords() {
    Array.prototype.forEach.call(
      document.querySelectorAll(".highlight-paper-list .paper-box-text"),
      function (item) {
        var titleElement = item.querySelector("a");
        if (!titleElement || item.querySelector(".publication-meta")) return;
        var metadata = PUBLICATION_METADATA[normalizeTitle(titleElement.textContent)];
        if (metadata && metadata.keywords) item.appendChild(makeTopicTags(metadata));
      }
    );
  }

  function enhancePublicationCatalog() {
    var catalog = document.querySelector(".publication-catalog");
    if (!catalog) return;

    var items = Array.prototype.slice.call(catalog.querySelectorAll("ul > li"));
    var controls = catalog.querySelector(".publication-catalog__intro");
    var selected = { kind: "all", topic: "all" };

    if (controls) {
      Array.prototype.forEach.call(
        controls.querySelectorAll('[data-filter-group="topic"]'),
        function (button) {
          var label = TOPIC_LABELS[button.dataset.filterValue];
          if (label) button.textContent = label;
        }
      );
    }

    items.forEach(function (item) {
      var titleElement = item.querySelector(".publication-title") || item.querySelector("a");
      if (!titleElement) return;

      titleElement.classList.add("publication-title");
      var textWalker = document.createTreeWalker(item, NodeFilter.SHOW_TEXT);
      var textNode;
      while ((textNode = textWalker.nextNode())) {
        textNode.nodeValue = textNode.nodeValue.replace(
          /[\u00a0\u1680\u180e\u2000-\u200f\u202f\u205f\u2060\u3000\ufeff]+/g,
          " "
        );
      }
      if (titleElement.nextSibling && titleElement.nextSibling.nodeType === Node.TEXT_NODE) {
        titleElement.nextSibling.nodeValue = titleElement.nextSibling.nodeValue.replace(/^\s*/, " ");
      }
      var title = normalizeTitle(titleElement.textContent);
      var metadata = PUBLICATION_METADATA[title];

      if (!metadata) {
        item.dataset.kind = "unknown";
        item.dataset.topics = "";
        return;
      }

      item.dataset.kind = metadata.kind;
      item.dataset.topics = metadata.topics.join(" ");
      if (metadata.kind !== "preprint") item.appendChild(makeTopicTags(metadata));
    });

    var emptyState = document.createElement("p");
    emptyState.className = "publication-empty-state";
    emptyState.setAttribute("role", "status");
    emptyState.textContent = isChinese
      ? "暂无符合此组合的论文，请调整类型或研究主题。"
      : "No publications match these filters. Try another type or topic.";
    emptyState.hidden = true;
    if (controls) controls.insertAdjacentElement("afterend", emptyState);

    function applyFilters() {
      items.forEach(function (item) {
        var matchesKind = selected.kind === "all" || item.dataset.kind === selected.kind;
        var topics = (item.dataset.topics || "").split(/\s+/);
        var matchesTopic = selected.topic === "all" || topics.indexOf(selected.topic) !== -1;
        item.hidden = !(matchesKind && matchesTopic);
      });

      Array.prototype.slice.call(catalog.children).forEach(function (heading) {
        if (heading.tagName !== "H2") return;
        var list = heading.nextElementSibling;
        if (!list || list.tagName !== "UL") return;
        var hasVisibleItems = Array.prototype.some.call(list.children, function (item) {
          return !item.hidden;
        });
        heading.hidden = !hasVisibleItems;
        list.hidden = !hasVisibleItems;
      });
      emptyState.hidden = items.some(function (item) { return !item.hidden; });
    }

    if (controls) {
      controls.addEventListener("click", function (event) {
        var button = event.target.closest(".publication-filter");
        if (!button || !controls.contains(button)) return;

        var group = button.dataset.filterGroup;
        selected[group] = button.dataset.filterValue;

        Array.prototype.forEach.call(
          controls.querySelectorAll('[data-filter-group="' + group + '"]'),
          function (candidate) {
            var isActive = candidate === button;
            candidate.classList.toggle("is-active", isActive);
            candidate.setAttribute("aria-pressed", String(isActive));
          }
        );

        applyFilters();
      });
    }

    applyFilters();
  }

  function enhanceResourceLinks() {
    var parents = [];

    Array.prototype.forEach.call(document.querySelectorAll(".page__content a"), function (link) {
      var match = link.textContent.trim().match(/^\[(Code|Video|Poster|Slides|Project|Website|PDF|代码|视频|海报|幻灯片|项目主页|网站|会议网站)\]$/i);
      if (!match) return;

      var label = match[1];
      var type = RESOURCE_ALIASES[label.toLowerCase()] || RESOURCE_ALIASES[label];
      var resource = RESOURCE_LINKS[type];
      link.classList.add("resource-link", "resource-link--" + type);
      link.dataset.icon = resource.icon;
      link.textContent = isChinese ? label : resource.label;
      link.setAttribute("aria-label", isChinese ? label : resource.label + " resource");
      if (parents.indexOf(link.parentNode) === -1) parents.push(link.parentNode);
    });

    parents.forEach(function (parent) {
      Array.prototype.forEach.call(parent.childNodes, function (node) {
        if (node.nodeType === Node.TEXT_NODE) {
          node.nodeValue = node.nodeValue.replace(/\s*[|\\]\s*/g, " ");
        }
      });
    });
  }

  function markSectionTypography() {
    var targetSections = [
      { titles: ["Services", "学术服务"], slug: "services" },
      { titles: ["Honors and Awards", "荣誉与奖励"], slug: "honors" },
      { titles: ["Educations & Work Experience", "教育与工作经历"], slug: "experience" },
      { titles: ["Invited Talks", "邀请报告", "学术报告"], slug: "invited-talks" },
      { titles: ["Fundings and Project", "科研项目", "科研项目与开源项目"], slug: "projects" },
      { titles: ["Students", "学生", "学生指导"], slug: "students" }
    ];

    Array.prototype.forEach.call(document.querySelectorAll(".page__content h1"), function (heading) {
      var headingText = heading.textContent.replace(/\s+/g, " ").trim();
      var section = targetSections.find(function (target) {
        return target.titles.some(function (title) {
          return headingText.indexOf(title) !== -1;
        });
      });
      if (!section) return;

      heading.classList.add("page-section-heading", "page-section-heading--" + section.slug);

      var sibling = heading.nextElementSibling;
      while (sibling && sibling.tagName !== "H1") {
        if (/^H[2-6]$/.test(sibling.tagName)) {
          sibling.classList.add("page-section-subheading", "page-section-subheading--" + section.slug);
        } else {
          sibling.classList.add("page-section-body", "page-section-body--" + section.slug);
        }
        sibling = sibling.nextElementSibling;
      }
    });
  }

  function enhanceExperienceTimeline() {
    var timeline = document.querySelector(".experience-timeline");
    if (!timeline) return;

    Array.prototype.forEach.call(timeline.querySelectorAll(".school-box"), function (item) {
      var summary = item.querySelector(".school-box-text p:first-child");
      if (!summary || summary.querySelector(".experience-period")) return;

      var text = summary.textContent.replace(/\s+/g, " ").trim();
      var separator = text.search(/[,，]/);
      if (separator === -1) return;

      var period = document.createElement("span");
      period.className = "experience-period";
      period.textContent = text.slice(0, separator).trim();

      var role = document.createElement("span");
      role.className = "experience-role";
      role.textContent = text.slice(separator + 1).trim();

      var kind = document.createElement("span");
      kind.className = "experience-kind";
      var isWorkExperience = /助理研究员|博士后|Assistant Research Fellow|Postdoctoral Fellow/i.test(role.textContent);
      kind.textContent = isWorkExperience
        ? (isChinese ? "工作经历" : "Work Experience")
        : (isChinese ? "教育经历" : "Education");

      summary.textContent = "";
      summary.appendChild(period);
      summary.appendChild(role);
      summary.appendChild(kind);
    });
  }

  function markSectionDates() {
    Array.prototype.forEach.call(
      document.querySelectorAll(".news-scroll em:first-child, .page-section-body em:first-child"),
      function (date) {
        if (/^\d{4}(?:\.|\s|$)/.test(date.textContent.trim())) {
          date.classList.add("section-date");
        }
      }
    );
  }

  document.addEventListener("DOMContentLoaded", function () {
    enhancePublicationCatalog();
    enhanceHighlightKeywords();
    enhanceResourceLinks();
    markSectionTypography();
    enhanceExperienceTimeline();
    markSectionDates();
  });
})();
