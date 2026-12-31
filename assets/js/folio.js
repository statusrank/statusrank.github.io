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
 const resources={code:"code",github:"github",video:"player-play",poster:"photo",slides:"presentation",
                  project:"external-link",website:"world",dataset:"database",pdf:"file-text"};
 all(".resource-link").forEach(link=>{
  const kind=Object.keys(resources).find(k=>link.classList.contains("resource-link--"+k));
  if(!kind)return;
  link.removeAttribute("data-icon");
  link.prepend(icon(resources[kind]));
 });
 all(".reader-news li").forEach((li,index)=>{
  const stamp=li.querySelector("em");
  const date=document.createElement("time");
  date.dateTime=stamp.textContent.replaceAll(".","-");
  const [year,month,day]=stamp.textContent.split(".");
  const shortMonth="Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ")[+month-1];
  date.textContent=shortMonth+(day?" "+Number(day)+", ":" ")+year;
  stamp.replaceWith(date);
  const copy=document.createElement("span");
  while(li.childNodes.length>1)copy.append(li.childNodes[1]);
  li.append(" ",copy);
  if(index<6)attachFirework(li,copy,date.textContent,index);
 });
 function attachFirework(row,copy,date,index){
  const star=document.createElement("button");
  star.type="button";
  star.className="news-star";
  star.setAttribute("aria-label","Replay fireworks for "+date);
  const canvas=document.createElement("canvas");
  canvas.width=canvas.height=144;
  canvas.setAttribute("aria-hidden","true");
  const ctx=canvas.getContext("2d");
  if(!ctx)return;
  ctx.setTransform(3,0,0,3,72,72);
  ctx.lineCap="round";
  star.append(canvas);
  copy.prepend(star);
  const reduce=matchMedia("(prefers-reduced-motion: reduce)");
  let visible=false,timer,frame;
  function burst(){
   if(reduce.matches || document.hidden)return;
   cancelAnimationFrame(frame);
   const style=getComputedStyle(star);
   const colors=["--ice","--violet","--rose"].map(c=>style.getPropertyValue(c));
   const start=performance.now();
   const rays=Array.from({length:23},(_,i)=>{
    const angle=(i+Math.random()*.5)*Math.PI*2/23;
    return {x:Math.cos(angle),y:Math.sin(angle),reach:15+Math.random()*7,delay:Math.random()*.15};
   });
   function paint(now){
    ctx.clearRect(-24,-24,48,48);
    const phase=(now-start)/1300;
    if(phase>=1)return;
    rays.forEach(({x,y,reach,delay},i)=>{
     const t=(phase-delay)/.85;
     if(t<=0 || t>=1)return;
     const r=6+(reach-6)*(1-(1-t)**3);
     const tail=r-(i%3===0?5:3)*(1-t);
     const drop=2*t*t;
     ctx.globalAlpha=Math.min(1,10*t,2*(1-t));
     ctx.strokeStyle=colors[(i+index)%3];
     ctx.lineWidth=i%4===0?1.7:1.2;
     ctx.beginPath();
     ctx.moveTo(x*tail,y*tail+drop);
     ctx.lineTo(x*r,y*r+drop);
     ctx.stroke();
    });
    frame=requestAnimationFrame(paint);
   }
   frame=requestAnimationFrame(paint);
  }
  function schedule(){
   clearTimeout(timer);
   cancelAnimationFrame(frame);
   ctx.clearRect(-24,-24,48,48);
   star.disabled=reduce.matches;
   if(!visible || document.hidden || reduce.matches)return;
   timer=setTimeout(function replay(){
    burst();
    timer=setTimeout(replay,13500);
   },260+index*540);
  }
  row.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse")burst()});
  star.addEventListener("click",burst);
  reduce.addEventListener("change",schedule);
  document.addEventListener("visibilitychange",schedule);
  new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting;
   schedule();
  }).observe(star);
 }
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
 // Pair the two venue lists, keeping their existing anchors and reading order.
 const conference=$("#conferences"), journal=$("#journals");
 if(conference?.nextElementSibling?.matches("ul") && journal?.nextElementSibling?.matches("ul") &&
    conference.nextElementSibling===journal.previousElementSibling){
  const columns=document.createElement("div");
  columns.className="service-columns";
  conference.before(columns);
  for(const title of [conference,journal]){
   const group=document.createElement("div");
   const list=title.nextElementSibling;
   group.append(title,list);
   columns.append(group);
  }
 }
 for(const item of all(".page-section-body--honors li")){
  const previous=item.previousElementSibling;
  if(previous && previous.querySelector("time")?.textContent!==item.querySelector("time")?.textContent){
   item.classList.add("year-start");
  }
 }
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
   line.append(" ",feature);
   distinction.parentElement.remove();
  }
  const parts=stamp.textContent.trim().match(/^(.+) (\d{4})$/);
  if(parts){
   const year=document.createElement("span");
   year.textContent=parts[2];
   stamp.replaceChildren(parts[1]+" ",year);
  }
  body.prepend(line);
 });
 const catalog=$(".publication-catalog");
 // The heading spans its own grid row, bounding its sticky label to that year.
 for(const heading of catalog.querySelectorAll(":scope > h2")){
  const label=document.createElement("span");
  label.append(...heading.childNodes);
  heading.append(label);
 }
 const controls=$(".publication-catalog__intro");
 const rows=Array.from(catalog.querySelectorAll(":scope > ul > li"));
 // Keep citation text uninterrupted. Reuse the existing links, including
 // those indexed from Highlights, so filtering never changes their targets.
 for(const entry of [...all(".highlight-paper-list .paper-box-text"),...rows]){
  const topics=entry.querySelector(".publication-meta");
  const links=entry.querySelectorAll("a.resource-link");
  if(!topics || !links.length)continue;
  const footer=document.createElement("div");
  footer.className="paper-tools";
  topics.before(footer);
  footer.append(...links,topics);
 }
 const buttons=new Map(all("[data-filter-group=topic]").map(t=>[t.dataset.filterValue,t]));
 buttons.get("all").closest(".publication-filter-group").hidden=true;
 const topic=document.createElement("select");
 topic.setAttribute("aria-label","Research topic");
 const count=document.createElement("output");
 count.className="result-count";
 const selectors=document.createElement("div");
 selectors.className="research-selectors";
 selectors.append(topic);
 controls.append(selectors);
 const heading=$("#-publications");
 heading.setAttribute("aria-label",heading.textContent.trim());
 heading.append(count);
 const empty=catalog.querySelector(".publication-empty-state");
 const reset=document.createElement("button");
 reset.type="button";
 reset.textContent="Clear filters";
 reset.onclick=()=>{
  const allTypes=controls.querySelector('[data-filter-group="kind"][data-filter-value="all"]');
  topic.value="all";
  buttons.get("all").click();
  allTypes.click();
  allTypes.focus();
 };
 empty.replaceChildren("No publications match these filters. ",reset);
 for(const [id,button] of buttons){
  topic.add(new Option(id==="all"?"All Topics":button.textContent,id));
 }
 function updateResults(){
  const filtered=!!$(".publication-filter.is-active:not([data-filter-value=all])");
  // Highlights are already shown above the unfiltered catalog.
  if(!filtered)for(const row of rows){
   if(row.classList.contains("highlight-result"))row.hidden=true;
  }
  for(const header of catalog.querySelectorAll(":scope > h2")){
   const list=header.nextElementSibling;
   header.hidden=list.hidden=!list.querySelector("li:not([hidden])");
  }
  const total=rows.filter(row=>!row.hidden).length;
  empty.hidden=total!==0;
  count.hidden=!filtered||!total;
  count.textContent=count.hidden?"":total+(total===1?" paper":" papers");
 }
 controls.addEventListener("click",e=>{if(e.target.closest(".publication-filter"))updateResults()});
 topic.onchange=()=>buttons.get(topic.value).click();
 updateResults();

 const links=all("nav a");
 const navigation=$("nav");
 // Group headings without their own buttons under the matching navigation link.
 const sectionLinks=new Map(links.map(a=>[a.hash.slice(1),a]));
 sectionLinks.set("-news",sectionLinks.get("about-me"));
 sectionLinks.set("-highlight-papers",sectionLinks.get("-publications"));
 sectionLinks.set("surveys",sectionLinks.get("-publications"));
 const sections=all("#about-me,.page__content > h1").filter(s=>sectionLinks.get(s.id));
 for(const link of links){
  const section=document.getElementById(link.hash.slice(1));
  if(section.classList.contains("page-section-heading"))section.textContent=link.title;
 }
 let tracker, readingLine;
 function markSection(){
  const atEnd=window.scrollY+innerHeight>=document.documentElement.scrollHeight-1;
  const current=atEnd?sections[sections.length-1]:sections.filter(s=>s.getBoundingClientRect().top<=readingLine).pop()||sections[0];
  const active=sectionLinks.get(current.id);
  links.forEach(a=>{
   if(a===active)a.setAttribute("aria-current","location");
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
 function watchHeadings(){
  // Respect minimum font sizes without making the normal phone header three rows tall.
  const root=document.documentElement;
  root.classList.remove("nav-wrap");
  if(matchMedia("(max-width:555px)").matches && navigation.scrollWidth>navigation.clientWidth){
   root.classList.add("nav-wrap");
  }
  readingLine=parseFloat(getComputedStyle(root).scrollPaddingTop)+12;
  tracker?.disconnect();
  // Trigger as each heading enters the strip above the reading line, in either direction.
  tracker=new IntersectionObserver(markSection,{rootMargin:"0px 0px "+Math.min(0,readingLine-innerHeight)+"px"});
  sections.forEach(s=>tracker.observe(s));
  markSection();
 }
 watchHeadings();
 window.addEventListener("resize",watchHeadings);
 document.addEventListener("scrollend",markSection);
 all("nav a,.skip-to-content,.signature,footer a").forEach(a=>a.addEventListener("click",event=>{
  if(a.hash!==location.hash||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  event.preventDefault();
  go();
 }));
 go();
});
