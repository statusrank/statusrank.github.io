# Run after Jekyll builds: bundle exec ruby scripts/check_language_publication.rb
require "nokogiri"
require "yaml"
require "json"

def verify(condition, message)
  raise message unless condition
end

config = YAML.safe_load_file("_config.yml")
root = Nokogiri::HTML(File.read("_site/index.html", encoding: "UTF-8"))
verify(root.at_css("html")["lang"] == "en", "Root homepage must be English")
verify(root.at_css(".page__content"), "English homepage is missing")
chinese = Nokogiri::HTML(File.read("_site/zh/index.html", encoding: "UTF-8"))

if config["chinese_homepage_enabled"] == false
  verify(config.fetch("exclude", []).include?("_pages/about-zh.md"), "Chinese source must be excluded from publishing")
  verify(File.read("_pages/about-zh.md", encoding: "UTF-8").include?("lang: zh-CN"), "Chinese source must remain recoverable")
  verify(root.css(".site-language, link[hreflang='zh-CN'], a[href^='/zh/']").empty?, "Chinese entry points remain on English homepage")
  target = config.fetch("url").sub(%r{/$}, "") + "/"
  verify(chinese.at_css("html")["lang"].start_with?("en"), "Chinese legacy route must use an English redirect page")
  verify(chinese.at_css("link[rel='canonical']")["href"] == target, "Wrong Chinese-route canonical target")
  refresh = chinese.at_css("meta[http-equiv='refresh']")
  verify(refresh && refresh["content"] == "0; url=#{target}", "Missing immediate redirect to English homepage")
  verify(chinese.at_css("meta[name='robots']")["content"].include?("noindex"), "Legacy Chinese route must not be indexed")
  verify(chinese.css(".page__content, .about-copy, .news-scroll, .sidebar, .masthead").empty?, "Chinese profile or page shell is still published")
  verify(!chinese.text.match?(/\p{Han}/), "Chinese content leaked into the legacy redirect route")
  verify(chinese.css("a").all? { |a| a["href"] == target }, "Redirect fallback must point only to English homepage")
  redirects = JSON.parse(File.read("_site/redirects.json"))
  verify(redirects["/zh/"] == target, "Chinese route is missing from the redirect map")
  sitemap = Nokogiri::XML(File.read("_site/sitemap.xml"))
  urls = sitemap.xpath("//*[local-name()='loc']").map(&:text)
  verify(urls.none? { |url| url.match?(%r{/zh(?:/|$)}) }, "Chinese page remains in sitemap")
  verify(!File.exist?("_site/_pages/about-zh.md"), "Chinese source copied to published files")
  puts "PASS: English-only homepage, no language switch/Chinese alternate, legacy Chinese route redirects, no Chinese shell or sitemap entry, source preserved"
else
  verify(chinese.at_css("html")["lang"] == "zh-CN" && chinese.at_css(".page__content"), "Enabled Chinese homepage must render normally")
  puts "PASS: English root and explicitly enabled Chinese homepage"
end
