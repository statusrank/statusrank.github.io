# Run after Jekyll builds: bundle exec ruby scripts/check_publications.rb
require "json"
require "nokogiri"
require "yaml"
require "uri"

root = "." # Run from the repository root; avoid Windows locale conversion of the CJK path.
preprints = YAML.safe_load_file(File.join(root, "_data", "preprints.yml"))
labels = YAML.safe_load_file("_data/publication_topics.yml")
topic_script = File.read("_site/assets/js/homepage-interactions.js", encoding: "UTF-8")
config = YAML.safe_load_file(File.join(root, "_config.yml"))
homepage_pages = ["index.html"]
homepage_pages << "zh/index.html" if config["chinese_homepage_enabled"] != false

def verify(condition, message)
  raise message unless condition
end

labels.each do |id, label|
  verify(%w[en zh].all? { |lang| !label.fetch(lang).to_s.strip.empty? }, "Missing bilingual topic: #{id}")
end

expected_titles = {
  "Many Steps, One Pass: Latent Trajectory Simulation for Efficient LiDAR Scene Completion" => "https://openreview.net/forum?id=cJlLf6k9Vc",
  "Compare to Correct: Pairwise-Guided Logit Adjustment for LLM Test-Time Scaling" => "https://arxiv.org/abs/2610.18583",
  "ScaleTrojan: Uncovering Backdoor Vulnerability in Visual Autoregressive Text-to-Image Generation" => "https://arxiv.org/abs/2612.01780",
  "Learn Only What Helps: Task-Prioritized Distillation from Heterogeneous Teachers for 2D Molecular Property Prediction" => "https://openreview.net/forum?id=1HbtexNVt0",
  "When AUC Meets Generative Reconstruction: A Unified Principle for Balanced Visual Representation Learning" => "https://arxiv.org/abs/2611.22094",
  "Pairwise AUC Optimization Needs Corrective Power: A Unified View" => "https://arxiv.org/abs/2610.21743",
  "GoodDiffusion: Proactive Copyright Protection for Diffusion Bridge Models via Learnable Sample-specific Signatures" => "https://proceedings.mlr.press/v306/qin26k.html",
  "Rethinking Collaborative Metric Learning: Toward an Efficient Alternative without Negative Sampling" => "https://doi.org/10.1109/TPAMI.2022.3141095",
  "The Minority Matters: A Diversity-Promoting Collaborative Metric Learning Algorithm" => "https://proceedings.neurips.cc/paper_files/paper/2022/hash/109cf25cbc36037deecdbeabfa199956-Abstract-Conference.html",
  "When All We Need is a Piece of the Pie: A Generic Framework for Optimizing Two-way Partial AUC" => "https://proceedings.mlr.press/v139/yang21k.html"
}

expected_resources = {
  "Many Steps, One Pass:" => ["https://github.com/Chandery/LiTE-LiDAR-Trajectory-Evolution"],
  "ScaleTrojan:" => ["https://github.com/huahuo321/ScaleTrojan"],
  "Pairwise AUC Optimization Needs Corrective Power:" => ["https://github.com/JiaShen-tech/pairwise-auc-corrective-power"],
  "GoodDiffusion:" => ["https://github.com/qsx830/GoodDiffusion"]
}

homepage_pages.each do |page|
  doc = Nokogiri::HTML(File.read(File.join(root, "_site", page), encoding: "UTF-8"))
  catalog = doc.at_css(".publication-catalog")
  verify(catalog, "Missing publication catalog: #{page}")
  doc.css(".highlight-paper-list .paper-box-text, .publication-catalog li, .survey-paper-list .paper-box-text").each do |entry|
    title = entry.at_css(".publication-title, .survey-paper__title a") || entry.at_css("a")
    verify(title && (title.name == "span" || title["href"].to_s.start_with?("https://")), "Invalid paper title: #{page}")
    verify(entry.css("a").none? { |a| ["PDF", "[PDF]"].include?(a.text.strip.upcase) }, "Duplicate PDF button: #{page}")
  end
  verify(doc.css("#preprints").length == 1, "Duplicate preprints anchor: #{page}")
  list = doc.at_css("#preprints").next_element
  verify(list["class"].to_s.split.include?("preprint-list"), "Missing preprint list: #{page}")
  entries = list.css("li.preprint-entry")
  verify(entries.length == preprints.length, "Wrong preprint count: #{page}")
  verify(preprints.map { |paper| paper.fetch("arxiv") }.uniq.length == entries.length, "Duplicate arXiv record: #{page}")
  catalog_titles = catalog.css("li").map do |item|
    (item.at_css(".publication-title") || item.at_css("a")).text.strip.sub(/\.$/, "")
  end
  verify(catalog_titles.uniq == catalog_titles, "Duplicate paper in preprints or publication lists: #{page}")
  language = page.start_with?("zh/") ? "zh" : "en"
  filters = catalog.css('button[data-filter-group="topic"]').drop(1)
  topic_ids = labels.reject { |_, label| label["filter"] == false }.keys
  rendered_labels = JSON.parse(catalog.at_css("#publication-topic-labels").text)
  verify(rendered_labels == labels.transform_values { |label| label.fetch(language) }, "Wrong topic dictionary: #{page}")
  verify(rendered_labels.values.uniq.length == labels.length, "Duplicate topic labels: #{page}")
  # Check the reverse direction too: a new listing must not silently lack metadata.
  doc.css(".highlight-paper-list .paper-box-text, .publication-catalog li:not(.preprint-entry)").each do |item|
    title = (item.at_css(".publication-title") || item.at_css("a")).text.gsub(/[[:space:]]+/, " ").strip.sub(/\.$/, "")
    verify(topic_script.include?("#{title.to_json}:"), "Missing paper topic metadata: #{title}, #{page}")
  end
  verify(filters.map { |button| button["data-filter-value"] } == topic_ids, "Unexpected topic controls: #{page}")
  verify(filters.map(&:text) == topic_ids.map { |id| labels[id][language] }, "Wrong topic labels: #{page}")

  entries.zip(preprints).each do |entry, data|
    topics = entry["data-topics"].to_s.split
    verify(entry["data-kind"] == "preprint" && topics == data.fetch("topics"), "Wrong preprint filters: #{data['arxiv']}")
    verify((2..3).cover?(topics.size) && topics.uniq == topics, "Expected 2–3 distinct tags: #{data['arxiv']}")
    verify((topics - labels.keys).empty? && !(topics & topic_ids).empty?, "Unknown or unfilterable preprint topics: #{data['arxiv']}")
    title = entry.at_css("a.publication-title")
    verify(title.text == data["title"], "Preprint title mismatch: #{page}")
    verify(title["href"] == "https://arxiv.org/abs/#{data['arxiv']}", "Wrong arXiv link: #{page}")
    authors = data["authors"][0...-1].join(", ") + ", and " + data["authors"].last + "."
    verify(entry.at_css(".preprint-entry__authors").text.strip == authors, "Author order mismatch: #{page}")
    verify(entry.at_css(".preprint-entry__authors strong").text == "Shilong Bao", "Missing author emphasis: #{page}")
    badges = entry.css(".publication-keyword")
    verify(badges.map { |tag| tag["data-topic"] } == topics, "Badges must match preprint filters: #{page}")
    verify(badges.map(&:text) == topics.map { |id| labels[id][language] }, "Keyword mismatch: #{page}")
    verify(entry.at_css(".preprint-entry__year").text == data["year"].to_s, "Wrong preprint year: #{page}")
    verify(entry.at_css("a.publication-title").parent == entry, "Preprint title must use the standard list structure: #{page}")
    verify(entry.at_css(".preprint-entry__citation").text.strip == "arXiv:#{data['arxiv']}, #{data['year']}.", "Expected only the arXiv ID and year: #{data['arxiv']}, #{page}")
    verify(entry.css(".publication-keyword").all? { |tag| tag["class"].split.include?("publication-topic") }, "Keywords must share the existing tag style: #{page}")
    verify(entry.at_css(".preprint-entry__heading, .preprint-entry__resources").nil?, "Preprints must not have a separate card layout: #{page}")
    %w[code dataset].each do |resource|
      links = entry.css(".resource-link--#{resource}")
      verify(links.length == (data[resource] ? 1 : 0), "Unexpected #{resource} resource: #{page}")
      verify(links.first["href"] == data[resource], "Wrong #{resource} resource: #{page}") if data[resource]
    end
  end

  expected_titles.each do |title, url|
    links = doc.css(".highlight-paper-list a, .publication-catalog a").select { |a| a.text.strip.sub(/\.$/, "") == title }
    verify(!links.empty? && links.all? { |a| a["href"] == url }, "Wrong publication destination: #{title}, #{page}")
  end

  expected_resources.each do |title_prefix, urls|
    entry = doc.css(".highlight-paper-list .paper-box-text, .publication-catalog li").find { |node| node.text.include?(title_prefix) }
    verify(entry, "Missing publication for resource check: #{title_prefix}, #{page}")
    urls.each { |url| verify(entry.css("a[href]").any? { |link| link["href"] == url }, "Missing verified resource: #{url}, #{page}") }
  end

  compact_text = doc.css(".highlight-paper-list, .publication-catalog").text
  verify(!compact_text.match?(/\(Accepted\)|（已录用）/i), "Unexpected acceptance suffix: #{page}")
  verify(!compact_text.match?(/PMLR \d+|Advances in Neural Information Processing Systems|International Conference on Machine Learning|AAAI Conference on Artificial Intelligence/), "Non-compact conference citation: #{page}")
  sod = doc.css(".highlight-paper-list .paper-box").find { |box| box.text.include?("Size-invariance Matters:") }
  verify(sod, "Missing SI-SOD: #{page}")
  verify(sod.css("a").none? { |a| a.text.match?(/\[(Video|Poster|Slides)\]/) }, "Mislabelled SI-SOD resources: #{page}")
  verify((labels.keys & %w[foundation-models image-generation salient-object-detection]).empty?, "Obsolete topic labels: #{page}")
  verify(labels.fetch("efficient-inference").fetch("en") == "Efficient Inference & Generation", "Expected merged topic")
  %w[preprint llm-evaluation llm-reasoning visual-understanding efficient-inference ai-safety].each do |value|
    verify(catalog.css("button[data-filter-value='#{value}']").length == 1, "Missing filter: #{value}, #{page}")
  end
  catalog.css("a[href]").each { |a| verify(URI.parse(a["href"]).is_a?(URI::HTTPS), "Invalid publication URL: #{page}") }
  puts "#{page}: PASS (preprints, authors, keywords, resources, compact citations, localized destinations)"
end
