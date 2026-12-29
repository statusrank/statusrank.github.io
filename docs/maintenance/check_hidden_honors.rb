# Run from repository root after Jekyll builds.
# Kept under excluded docs/ so hidden honor names are not copied to the site.
require "nokogiri"
require "yaml"

def verify(condition, message)
  raise message unless condition
end

def normalize(value)
  value.gsub(/<[^>]*>/, "").gsub(/\s+/, "").downcase
end

hidden = {
  cgs: ["中国图学学会青年人才托举激励计划", "Young Talent Support and Incentive Program of the China Graphics Society"],
  acm_nomination: ["ACM China优秀博士学位论文奖提名", "ACM 中国优秀博士学位论文奖提名", "ACM China Excellent Doctoral Dissertation Award Nomination"],
  beijing: ["高创计划", "Young Elite Scientists Sponsorship Program of the Beijing High Innovation Plan"],
  acm_sigmm: ["ACM China SIGMM优秀博士学位论文奖", "ACM China SIGMM Excellent Doctoral Dissertation Award"],
  cas: ["中国科学院优秀博士学位论文", "中国科学院百篇优博论文", "Distinguished Dissertation Award of Chinese Academy of Sciences"],
  bsig: ["北京图象图形学学会优秀博士学位论文奖", "Outstanding Doctoral Dissertation Award of Beijing Society of Image and Graphics"]
}.transform_values { |names| names.map { |name| normalize(name) } }

sources = %w[_pages/about.md _pages/about-zh.md].map { |path| normalize(File.read(path, encoding: "UTF-8")) }.join
hidden.each do |id, names|
  verify(names.any? { |name| sources.include?(name) }, "Original honor missing from recoverable source: #{id}")
end

config = YAML.safe_load_file("_config.yml")
homepage_pages = ["index.html"]
homepage_pages << "zh/index.html" if config["chinese_homepage_enabled"] != false

Dir.glob("_site/**/*.{html,xml,json,txt,md,yml,js,css,rb}").each do |path|
  data = normalize(File.read(path, encoding: "UTF-8"))
  hidden.each do |id, names|
    verify(names.none? { |name| data.include?(name) }, "Hidden honor still emitted: #{id} in #{path}")
  end
end

homepage_pages.each do |page|
  doc = Nokogiri::HTML(File.read(File.join("_site", page), encoding: "UTF-8"))
  news_lists = doc.css(".reader-news > ul, .news-scroll > ul")
  verify(news_lists.length == 1, "News list split by comments: #{page}")
  verify(news_lists.first.css("li").length == 27, "Unexpected retained News count: #{page}")
  heading = doc.css("h1").find { |h| h.text.match?(/Honors and Awards|荣誉与奖励/) }
  honors = heading&.next_element
  verify(honors && honors.name == "ul" && honors.css("li").length == 15, "Wrong retained honors list: #{page}")
  years = honors.css("li").map do |item|
    year = item.at_css("em:first-child")&.text.to_s.strip
    verify(year.match?(/\A\d{4}\z/), "Missing award year: #{page}, #{item.text.strip}")
    year.to_i
  end
  verify(years == years.sort.reverse, "Awards must be newest first across all categories: #{page}, #{years}")
  (news_lists.first.css("li") + honors.css("li")).each { |li| verify(!li.text.strip.empty?, "Empty list item: #{page}") }
  %w[GoldReviewer NotableReviewer].each do |name|
    verify(normalize(honors.text).include?(name.downcase), "Unrelated reviewer honor removed: #{page}")
  end
  verify(honors.text.include?("National Scholarship") || honors.text.include?("国家奖学金"), "Unrelated scholarship removed: #{page}")
  verify(honors.text.include?("FishEye Traffic Violation") && honors.at_css('a[href*="/competitions/12650/"]'), "Competition result removed: #{page}")
  if page.start_with?("zh/")
    bio = normalize(doc.at_css(".about-copy").text)
    ["竞赛冠军7项", "先后主持国家自然科学基金青年基金C类", "Associate Editor", "Action Editor"].each do |text|
      verify(bio.include?(normalize(text)), "Unrelated Chinese biography content removed: #{text}")
    end
  end
  puts "#{page}: PASS (six honors hidden from all generated text, source retained, News/honors lists intact, unrelated facts preserved)"
end

verify(!File.exist?("_site/AGENTS.md") && !Dir.exist?("_site/docs"), "Private instructions or verification records exposed")
