# Run after Jekyll builds: bundle exec ruby scripts/check_surveys.rb
require "nokogiri"
require "yaml"
require "uri"

def verify(condition, message)
  raise message unless condition
end

def verify_destination(value, message)
  verify(value.is_a?(String) && !value.empty?, message)
  uri = URI.parse(value)
  return if uri.is_a?(URI::HTTPS) && uri.host && !uri.host.empty?

  relative_path = value.delete_prefix("/")
  verify(value.start_with?("/") && !value.start_with?("//") && !relative_path.split("/").include?("..") && File.file?(relative_path), message)
rescue URI::InvalidURIError
  raise message
end

surveys = YAML.safe_load_file("_data/surveys.yml")
labels = YAML.safe_load_file("_data/publication_topics.yml")
config = YAML.safe_load_file("_config.yml")
homepage_pages = ["index.html"]
homepage_pages << "zh/index.html" if config["chinese_homepage_enabled"] != false
published, held = surveys.partition { |survey| survey["published"] == true }
approved = %w[lm-agents jev ar-image-acceleration modality-competition]
verify(published.map { |survey| survey.fetch("id") } == approved, "Only the approved surveys may be displayed, in order")
verify(surveys.map { |survey| survey["id"] }.uniq.length == surveys.length, "Duplicate survey IDs")
verify(!File.file?("assets/js/survey-explorer.js"), "Removed survey explorer script remains in the source")

homepage_pages.each do |page|
  html = File.read(File.join("_site", page), encoding: "UTF-8")
  doc = Nokogiri::HTML(html)
  language = page.start_with?("zh/") ? "zh" : "en"
  content = doc.at_css(".page__content")
  verify(content, "Missing homepage content: #{page}")
  held.each do |survey|
    %w[title url paper demo image].each do |key|
      verify(!html.include?(survey[key]), "Unpublished survey #{key} leaked: #{page}") if survey[key]
    end
    verify(File.file?(survey.fetch("image").delete_prefix("/")), "Retain unpublished survey figure")
  end
  unless config["surveys_enabled"]
    verify(doc.css("#surveys, .survey-paper-list, .survey-paper").empty?, "Disabled survey section still published: #{page}")
    surveys.each do |survey|
      verify(!html.include?(survey.fetch("title")), "Disabled survey title leaked: #{page}")
      verify(File.file?(survey.fetch("image").delete_prefix("/")), "Survey figure must remain recoverable")
    end
    verify(File.file?("_includes/surveys.html"), "Survey template must remain recoverable")
    verify(content.css(".highlight-paper-list .paper-box").length == 8, "Hiding surveys must not affect highlights: #{page}")
    verify(content.at_css(".publication-catalog"), "Hiding surveys must not remove publications: #{page}")
    puts "#{page}: PASS (survey section hidden, original data/template/figures retained, highlights and publications preserved)"
    next
  end
  survey_heading = content.at_css("h1#surveys")
  verify(doc.css("#surveys").length == 1 && survey_heading, "Missing unique surveys anchor: #{page}")
  highlights = content.at_css(".highlight-paper-list")
  list = content.at_css(".survey-paper-list")
  catalog = content.at_css(".publication-catalog")
  verify(highlights && list && catalog && doc.css(".survey-paper-list").length == 1, "Missing unique publication or survey section: #{page}")
  siblings = content.element_children
  section_positions = [highlights, survey_heading, list, catalog].map { |node| siblings.index(node) }
  verify(section_positions.all? && section_positions.each_cons(2).all? { |before, after| before < after }, "Wrong section order: #{page}")

  cards = list.css("article.paper-box.survey-paper")
  verify(cards.length == published.length && cards.all? { |card| card.parent == list }, "Wrong survey paper structure or count: #{page}")
  verify(list.css(".survey-paper__kind").empty?, "Redundant Survey Paper eyebrow must not appear in cards: #{page}")
  verify(!html.include?("survey-explorer.js"), "Orphan survey explorer script referenced: #{page}")
  verify(doc.css(".survey-list, .survey-switcher, .survey-panels, .survey-card, dialog.survey-viewer, [data-survey-explorer], [data-survey-zoom]").empty?, "Obsolete interactive survey markup remains: #{page}")

  cards.zip(published).each do |card, survey|
    id = survey.fetch("id")
    verify(card["id"] == "survey-#{id}" && doc.css("[id='survey-#{id}']").length == 1, "Wrong or duplicate survey paper ID: #{page}, #{id}")
    verify(!card.key?("hidden"), "Survey papers must be visible without JavaScript: #{page}, #{id}")
    verify(!card["class"].split.include?("survey-paper--wide"), "Survey must retain the horizontal paper-card variant: #{page}, #{id}")
    verify(card.css(".paper-box-image").length == 1 && card.css(".paper-box-text").length == 1, "Survey must share the highlighted-paper image/text structure: #{page}, #{id}")

    title = card.at_css("h2.survey-paper__title")
    verify(title && title["id"] == "survey-title-#{id}" && doc.css("[id='survey-title-#{id}']").length == 1, "Missing unique survey title: #{page}, #{id}")
    verify(title.text.strip == survey["title"] && card["aria-labelledby"] == title["id"], "Wrong official survey title or accessible name: #{page}, #{id}")
    title_link = title.at_css("a")
    if survey["paper"]
      verify(title_link && title_link["href"] == survey["paper"] && ![survey["url"], survey["demo"]].include?(survey["paper"]), "Wrong survey title destination: #{page}, #{id}")
    else
      verify(%w[ar-image-acceleration modality-competition].include?(id) && !title_link && title.at_css("span.publication-title"), "Unexpected missing or linked paper title: #{page}, #{id}")
    end
    verify(card.at_css(".survey-paper__description").nil?, "Compact survey paper cards should not repeat title/keyword summaries: #{page}, #{id}")

    allowed_urls = %w[url paper demo pdf image_full].filter_map { |key| survey[key] }.uniq
    allowed_urls.each { |url| verify_destination(url, "Invalid declared survey destination: #{page}, #{id}") }
    card.css("a[href]").each do |link|
      verify(allowed_urls.include?(link["href"]), "Undeclared survey destination: #{page}, #{id}, #{link['href']}")
    end
    footer = card.at_css(".survey-paper__footer")
    verify(footer && footer.at_css(".publication-meta"), "Missing survey footer tags: #{page}, #{id}")
    if id == "ar-image-acceleration"
      verify(survey["image"] == "/images/surveys/ar-image-acceleration-figure-1.png" && survey["image_full"] == survey["image"], "AR survey must use Figure 1: #{page}")
      links = footer.css("a").map { |link| [link.text.strip, link["href"]] }
      verify(links == [["GitHub", survey.fetch("url")], ["Demo", survey.fetch("demo")]] && survey["url"] != survey["demo"], "Expected distinct AR GitHub and Demo links: #{page}")
    elsif survey["url"]
      repository = footer.at_css(".survey-paper__resources a.resource-link--code")
      verify(repository && repository["href"] == survey["url"] && footer.css("a").length == 1, "Expected only the repository link in the survey footer: #{page}, #{id}")
    else
      verify(id == "modality-competition" && footer.css("a, .survey-paper__resources").empty?, "Expected a tags-only survey footer: #{page}, #{id}")
    end

    author_nodes = card.css(".survey-paper__authors")
    authors = survey["authors"] || []
    verify(author_nodes.length == (authors.empty? ? 0 : 1), "Unexpected author line: #{page}, #{id}")
    unless authors.empty?
      author_text = author_nodes.first.text
      offset = 0
      authors.each do |author|
        position = author_text.index(author, offset)
        verify(position, "Missing author or wrong author order: #{page}, #{id}, #{author}")
        offset = position + author.length
      end
      citation = [survey["venue"], survey.fetch("year")].compact.join(", ")
      verify(author_text.tr("\u00a0", " ").end_with?("#{authors.last}. #{citation}."), "Wrong survey citation: #{page}, #{id}")
      verify(!author_text.match?(/Preprints\.org/i), "Unexpected preprint host in citation: #{page}, #{id}")
      if authors.include?("Shilong Bao")
        emphasis = author_nodes.first.css("strong, b").select { |node| node.text.strip == "Shilong Bao" }
        verify(emphasis.length == 1, "Missing homepage-author emphasis: #{page}, #{id}")
      end
    end

    images = card.css(".paper-box-image img")
    verify(images.length == 1, "Missing survey figure: #{page}, #{id}")
    image = images.first
    verify(image["src"] == survey["image"] && File.file?(survey["image"].delete_prefix("/")), "Wrong survey image: #{page}, #{id}")
    verify(image["width"] == survey["image_width"].to_s && image["height"] == survey["image_height"].to_s, "Wrong intrinsic image dimensions: #{page}, #{id}")
    verify(image["alt"] == survey["alt_#{language}"] && !image["alt"].to_s.empty?, "Missing image description: #{page}, #{id}")
    image_link = card.at_css(".paper-box-image a")
    verify(image_link["href"] == survey["image_full"], "Wrong full-size figure destination: #{page}, #{id}") if image_link

    keyword_rows = card.css(".publication-meta")
    verify(keyword_rows.length == 1, "Missing standard publication tag row: #{page}, #{id}")
    topics = survey.fetch("topics")
    verify((2..3).cover?(topics.size) && topics.uniq == topics, "Expected 2–3 distinct survey tags: #{page}, #{id}")
    tags = keyword_rows.first.css(".publication-topic")
    verify(tags.map { |tag| tag["data-topic"] } == topics, "Wrong topic IDs: #{page}, #{id}")
    verify(tags.map(&:text) == topics.map { |topic| labels.fetch(topic).fetch(language) }, "Wrong localized publication tags: #{page}, #{id}")
    verify(!card.text.match?(/coming soon|source.checked|author.verified|待核|核验|占位/i), "Public maintenance notes or placeholder: #{page}, #{id}")
    if survey["image_source"] && !allowed_urls.include?(survey["image_source"])
      verify(!card.to_html.include?(survey["image_source"]), "Maintenance metadata leaked: #{page}, #{id}")
    end
  end

  verify(catalog.css(".survey-paper, .survey-paper-list").empty?, "Surveys must not become filtered catalog papers: #{page}")
  verify(highlights.css(".paper-box").length == 8, "Highlight group must remain unchanged: #{page}")
  puts "#{page}: PASS (standard survey paper boxes, localized content, authors, real resources, tags, no explorer, unchanged publications)"
end
