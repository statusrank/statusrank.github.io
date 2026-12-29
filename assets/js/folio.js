// This script runs at the end of the page, before the shared catalog indexes
// the rows on DOMContentLoaded. Reuse the original citation and resource links.
function indexHighlights(){
 const catalog=document.querySelector(".publication-catalog");
 const years=new Map(Array.from(catalog.querySelectorAll("h2"),h=>[h.textContent.trim(),h.nextElementSibling]));
 const existing=new Set(Array.from(catalog.querySelectorAll("li a:first-child"),a=>a.href));
 for(const card of document.querySelectorAll(".highlight-paper-list .paper-box")){
  const [heading,citation]=card.querySelectorAll(".paper-box-text > p");
  const title=heading?.querySelector("a");
  const year=card.querySelector(".badge")?.textContent.match(/\b20\d{2}\b/)?.[0];
  if(!title||!citation||!year||existing.has(title.href))continue;
  const list=years.get(year)||catalog.querySelector("#earlier-publications + ul");
  const row=document.createElement("li");
  row.className="highlight-result";
  row.append(title.cloneNode(true)," ",...citation.cloneNode(true).childNodes);
  // The citation year ends in a period; page ranges such as 2079–2087 do not.
  const older=Array.from(list.children).find(item=>item.textContent.match(/\b(20\d{2})\./)?.[1]<year);
  list.insertBefore(row,older||null);
  existing.add(title.href);
 }
}
indexHighlights();

document.addEventListener("DOMContentLoaded",()=>{
 const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
 const theme=$("#theme");
 all(".profile-links button").forEach(button=>{
  const dialog=document.getElementById(button.getAttribute("aria-controls"));
  button.onclick=()=>{dialog.showModal();dialog.scrollTop=0};
  dialog.addEventListener("click",event=>{
   if(event.target!==dialog)return;
   const b=dialog.getBoundingClientRect();
   if(event.clientX<b.left||event.clientX>b.right||event.clientY<b.top||event.clientY>b.bottom)dialog.close();
  });
 });
 // homepage-interactions normalizes the resource link text first.
 function icon(name){
  const svg=theme.querySelector("svg").cloneNode(true);
  svg.querySelector("use").setAttribute("href","#ui-"+name);
  return svg;
 }
 const resources={code:"code",video:"player-play",poster:"photo",slides:"presentation",
                  project:"external-link",website:"world",dataset:"database",pdf:"file-text"};
 all(".resource-link").forEach(link=>{
  const kind=Object.keys(resources).find(k=>link.classList.contains("resource-link--"+k));
  if(!kind)return;
  link.removeAttribute("data-icon");
  link.prepend(icon(resources[kind]));
 });
 function toggleLabel(button,open,label){
  button.setAttribute("aria-expanded",open);
  button.replaceChildren(label,icon("chevron-down"));
 }
 theme.onclick=()=>{
  const root=document.documentElement,light=root.dataset.theme==="dark";
  root.dataset.theme=light?"light":"dark";
  theme.querySelector("use").setAttribute("href",light?"#ui-moon":"#ui-sun");
  theme.title=light?"Switch to dark theme":"Switch to light theme";
  theme.setAttribute("aria-label",theme.title)
 };
 const news=$(".reader-news ul");
 const moreNews=document.createElement("button");
 news.id="news-updates";
 moreNews.setAttribute("aria-controls",news.id);
 $("#-news").append(moreNews);
 function showNews(open){
  toggleLabel(moreNews,open,open?"Show fewer":"View all "+news.children.length+" updates");
  Array.from(news.children).forEach((item,i)=>item.hidden=!open&&i>=6);
 }
 moreNews.onclick=()=>showNews(moreNews.getAttribute("aria-expanded")!=="true");
 const highlights=$(".highlight-paper-list");
 all(".reader-news li").forEach(li=>{
  const stamp=li.querySelector("em");
  const date=document.createElement("time");
  date.dateTime=stamp.textContent.replaceAll(".","-");
  const [year,month,day]=stamp.textContent.split(".");
  const shortMonth="Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ")[+month-1];
  date.textContent=shortMonth+(day?" "+Number(day)+", ":" ")+year;
  stamp.replaceWith(date);
  const copy=document.createElement("span");
  while(li.childNodes.length>1)copy.append(li.childNodes[1]);
  const celebration=document.createElement("span");
  celebration.setAttribute("aria-hidden","true");
  celebration.textContent=copy.textContent.includes("Congratulations")?"🎉💐":"🎉";
  copy.prepend(celebration);
  li.append(" ",copy);
 });
 // The timeline is split into separate spans by homepage-interactions.
 // Keep text boundaries when copying a row as plain text, too.
 all(".experience-period,.experience-role").forEach(label=>label.after(" "));
 for(const stamp of all("ul.page-section-body > li > .section-date")){
  const row=stamp.parentElement;
  row.parentElement.classList.add("dated-list");
  const date=document.createElement("time");
  date.textContent=stamp.textContent.trim();
  date.dateTime=date.textContent.replaceAll(".","-");
  const copy=document.createElement("span");
  while(stamp.nextSibling)copy.append(stamp.nextSibling);
  if(copy.firstChild?.nodeType===Node.TEXT_NODE)copy.firstChild.nodeValue=copy.firstChild.nodeValue.trimStart();
  row.replaceChildren(date," ",copy);
 }
 highlights.insertBefore(highlights.children[5],highlights.children[2]);
 showNews(false);
 all(".highlight-paper-list .paper-box").forEach(card=>{
  const body=card.querySelector(".paper-box-text");
  const stamp=card.querySelector(".badge");
  const line=document.createElement("div");
  line.className="paper-venue";
  stamp.className="venue";
  line.append(stamp);
  // Keep the full distinction, including its percentage, in one place.
  // The catalog already has its own copy of the complete citation.
  const distinction=body.querySelector('strong > font[color="red"]');
  if(distinction){
   stamp.textContent=stamp.textContent.replace(/\s*\([^)]*\)\s*$/,"");
   const feature=document.createElement("span");
   feature.className="paper-distinction";
   const label=distinction.textContent.trim().replace(/^\(|\)$/g,"").replace(/,\s*/," · ");
   feature.append(icon("star"),label);
   line.append(feature);
   distinction.parentElement.remove();
  }
  const parts=stamp.textContent.trim().match(/^(.+) (\d{4})$/);
  if(parts){
   const year=document.createElement("span");
   year.textContent=parts[2];
   stamp.replaceChildren(parts[1]+" ",year);
  }
  body.prepend(line);
  card.querySelector("img").alt="Figure from "+card.querySelector(".paper-box-text a").textContent;
 });
 const catalog=$(".publication-catalog");
 const controls=$(".publication-catalog__intro");
 const labels=JSON.parse($("#publication-topic-labels").textContent);
 // Research areas are navigation, not extra keywords on a paper.
 const areas=[
  ["personalization","Personalized Intelligence",["recommendation"]],
  ["safety","AI Safety & Robustness",["ai-safety","trustworthy-genai","adversarial-robustness"]],
  ["reasoning","LLM Reasoning & Efficient Inference",["llm-reasoning","llm-evaluation","efficient-inference"]],
  ["science","AI for Science (AI4SCI)",["ai4sci"]],
  ["foundations","AUC Optimization & Learning Theory",["auc-ranking","learning-theory"]],
  ["vision","Visual & Multimodal Learning",["visual-understanding","multimodal-learning","representation"]]
 ];
 const rows=Array.from(catalog.querySelectorAll(":scope > ul > li"));
 const terms=new Map(rows.map(row=>[row,row.dataset.topics.split(" ")]));
 const memberships=new Map(rows.map(row=>{
  const ids=terms.get(row);
  const matches=areas.filter(([id,,topics])=>{
   if(id==="vision"&&ids.includes("recommendation"))return false;
   return topics.some(t=>ids.includes(t));
  });
  return [row,new Set(matches.map(([id])=>id))];
 }));
 const buttons=new Map(all("[data-filter-group=topic]").map(t=>[t.dataset.filterValue,t]));
 buttons.get("all").closest(".publication-filter-group").hidden=true;
 const area=document.createElement("select");
 area.setAttribute("aria-label","Research area");
 area.add(new Option("All Research Areas","all"));
 for(const [id,label] of areas)area.add(new Option(label,id));
 const topic=document.createElement("select");
 topic.setAttribute("aria-label","Research topic");
 const count=document.createElement("output");
 count.className="result-count";
 const selectors=document.createElement("div");
 selectors.className="research-selectors";
 selectors.append(area,topic);
 controls.append(selectors,count);
 const inArea=row=>area.value==="all"||memberships.get(row).has(area.value);
 function loadTopics(){
  const pool=rows.filter(inArea);
  topic.replaceChildren(new Option("All Topics","all"));
  for(const [id,button] of buttons){
   if(id==="all")continue;
   const n=pool.filter(row=>terms.get(row).includes(id)).length;
   if(n>0&&n<pool.length)topic.add(new Option(button.textContent,id));
  }
  topic.hidden=topic.options.length===1;
 }
 // The shared catalog handles publication type and topic first. Apply the area
 // intersection afterwards so highlighted papers appear exactly once per search.
 function updateResults(){
  const filtered=area.value!=="all"||!!$(".publication-filter.is-active:not([data-filter-value=all])");
  for(const row of rows){
   if(!inArea(row)||(!filtered&&row.classList.contains("highlight-result")))row.hidden=true;
  }
  for(const header of catalog.querySelectorAll(":scope > h2")){
   const list=header.nextElementSibling;
   header.hidden=list.hidden=!list.querySelector("li:not([hidden])");
  }
  const total=rows.filter(row=>!row.hidden).length;
  catalog.querySelector(".publication-empty-state").hidden=total!==0;
  count.hidden=!filtered;
  count.textContent=filtered?total+(total===1?" paper":" papers"):"";
 }
 controls.addEventListener("click",e=>{if(e.target.closest(".publication-filter"))updateResults()});
 area.onchange=()=>{loadTopics();buttons.get("all").click()};
 topic.onchange=()=>buttons.get(topic.value).click();
 loadTopics();
 updateResults();

 const links=all("nav a");
 const sections=all("#about-me,.page__content > h1");
 for(const link of links){
  const section=document.getElementById(link.hash.slice(1));
  if(section.classList.contains("page-section-heading"))section.textContent=link.title;
 }
 function markSection(){
  const top=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)+12;
  const current=sections.filter(s=>s.getBoundingClientRect().top<=top).pop()||sections[0];
  links.forEach(a=>{
   if(a.hash==="#"+current.id)a.setAttribute("aria-current","location");
   else a.removeAttribute("aria-current");
  });
 }
 function go(){
  const node=document.getElementById(location.hash.slice(1));
  if(!node)return;
  node.tabIndex=-1;
  node.focus({preventScroll:true});
  node.scrollIntoView();
  markSection();
 }
 window.addEventListener("hashchange",go);
 const tracker=new IntersectionObserver(markSection,{threshold:[0,1]});
 sections.forEach(s=>tracker.observe(s));
 all(".page__content > h1 + *, .profile-links").forEach(s=>tracker.observe(s));
 window.addEventListener("resize",markSection);
 document.addEventListener("scrollend",markSection);
 links.forEach(a=>a.addEventListener("click",event=>{
  if(a.hash!==location.hash||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  event.preventDefault();
  go();
 }));
 go();markSection()
});
