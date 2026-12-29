import { decodeParcel,openWork } from "./window.js";
import { approach } from "./approach.js";
import { workCode,workId } from "./work-code.js";
import { directory,home as walkHome,localRoute } from "./walk-route.js";

const get=id=>document.getElementById(id);
const topics=await fetch("/catalogue").then(response=>response.json());
const grades=[...new Set(topics.map(t=>t.grade))];
const weeksAvailable=topics.filter(t=>t.grade==="6"&&t.trial&&t.paper).length===12;
const params=new URLSearchParams(location.search);
const single=params.has("single");
const label=(tag,text)=>Object.assign(document.createElement(tag),{textContent:text});
function button(text,handler,active) {
  const element=label("button",text);
  if(active!==undefined) element.setAttribute("aria-pressed",String(active));
  element.onclick=handler;
  return element;
}
let handle,sequence=0,map,finder,primer,returnTo;
// Only the audio switch carries across titles, and only in this tab.
let soundOn=true,voiceOn=true;
const listening={get:()=>soundOn,set:value=>{soundOn=value;}};
function page(active){
  get("show").hidden=true;
  get("library").hidden=false;
  get("grades").hidden=get("playlists").hidden=active!=="browse";
  get("guide").hidden=active==="browse";
  for(const name of ["browse","find","valley"]){
    if(name===active)get(name).setAttribute("aria-current","page");
    else get(name).removeAttribute("aria-current");
  }
}
function leaveGuide(){
  map?.destroy();map=undefined;
  primer?.destroy();primer=undefined;
  get("guide").replaceChildren();
}
async function overview(grade,ticket){
  const guide=await import("./guide.js");
  if(ticket!==sequence)return;
  if(grade){
    page("valley");
    get("browse").href="#"+grade+"A";
    get("valley").href="#tal/"+grade;
    if(map)map.display(grade);
    else {
      map=guide.showValley(get("guide"),topics,grade);
      window.scrollTo(0,0);
    }
  }else{
    finder??=guide.makeFinder(topics);
    const showResults=await finder;
    if(ticket!==sequence)return;
    page("find");
    window.scrollTo(0,0);
    showResults(get("guide"));
  }
}
function idOf(grade){return grade==="Brücken"?grade:"Klasse "+grade;}
function route(hash) {
  if(location.hash==="#"+hash) render();
  else location.hash=hash;
}
function fold(title,body) {
  const details=label("details","");
  details.append(label("summary",title),label("p",body));
  return details;
}
function printLink(text,id){
  const link=label("a",text);
  link.href="/heft/6/"+id;
  link.target="_blank";
  link.rel="noopener noreferrer";
  return link;
}
function printBooks(id,fields=[]){
  const nav=label("nav","");
  nav.className="workbooks";
  nav.setAttribute("aria-label","Druckvorlagen für Klasse 6");
  if(id==="6A")nav.append(printLink("Erste Runde · zwei Blätter","Erste-Runde"));
  nav.append(printLink("Zeichenblätter "+id,id));
  for(const field of fields)nav.append(printLink(field.label+" · Feldheft",field.edition));
  if(id==="6J")nav.append(printLink("Faltbogen","Faltbogen"));
  nav.append(printLink("Ganzes Werkheft","Werkheft-6"),printLink("Karten für später","Karten-6"),
    printLink("Lösungswege für die Begleitung",id==="6A"?"Loesungswege-6#beobachten":"Loesungswege-6#wege-"+id+"-1"));
  for(const field of fields)nav.append(printLink(field.label+" · Begleitung","Loesungswege-6#"+field.guide));
  return nav;
}
function sheet(topic) {
  const section=label("section","");
  const {tasks,recall,sources}=topic.paper;
  section.className="paper";
  section.append(label("h3",topic.id+" · Im eigenen Heft"),
    label("p","Bearbeite eine Aufgabe auf Papier und erkläre deinen Weg. Die Kürzel zeigen Verbindungen zu anderen Themen."+
      (tasks.some(task=>task.preview)?" Den Ausblick kannst du aufheben, bis du das angegebene Thema kennst.":"")),
    button("Aufgaben drucken",()=>window.print()));
  if(topic.grade==="6")section.append(printBooks(topic.id,topic.paper.fields));
  const list=label("ol","");
  for(const {text,url,label:title} of sources){
    const source=label("figure","");
    source.className="source";
    const link=label("a",title);
    link.href=url;
    link.target="_blank";
    link.rel="noopener noreferrer";
    source.append(label("p",text),link);
    section.append(source);
  }
  for(const task of tasks){
    const row=label("li","");
    if(task.preview){
      const notice=label("strong","Ausblick · Methoden aus "+task.preview);
      notice.className="preview-method";
      row.append(notice);
    }
    row.append(label("p",task.task),label("small",[(task.source??"BW")+" "+task.ref,...task.links].join(" · ")));
    if(task.sample)row.append(label("p",task.sample));
    for(const {src,alt} of task.figures??[]){
      const drawing=document.createElement("img");
      Object.assign(drawing,{src,alt,className:"paper-figure"});
      row.append(drawing);
    }
    if(task.check) row.append(fold("Mit einem Lösungsweg vergleichen",task.check));
    list.append(row);
  }
  if(tasks.length) section.append(list);
  if(recall){
    const later=label("div","");
    later.className="recall";
    later.append(label("h3","Einige Tage später"),label("p",recall.task),fold("Erster Hinweis",recall.hint),fold("Nach dem Versuch",recall.solution));
    section.append(later);
  }
  return section;
}
let classFile;
function takeYear(){
  const area=label("div","");
  area.className="take-year";
  area.setAttribute("role","status");
  function ready(url){
    const link=label("a","Klasse 6 herunterladen · eine HTML-Datei");
    link.download="Klasse-6.html";link.href=url;
    area.replaceChildren(link);
  }
  function failed(){
    area.replaceChildren(label("span","Die Ausgabe braucht Chromium für Playwright. Im Projektordner hilft npm run math:jahr."),create);
    create.disabled=false;
  }
  const create=button("Klasse 6 für unterwegs vorbereiten",()=>{
    create.disabled=true;
    area.replaceChildren(label("span","Die Werke und Hefte werden auf diesem Rechner gepackt. Das kann einen Moment dauern."));
    classFile??=fetch("/heft/6/Klasse-6.html",{headers:{"X-Ascent-Export":"6"}}).then(res=>{
      if(!res.ok)throw Error("Export fehlgeschlagen");
      return res.blob();
    }).then(file=>URL.createObjectURL(file)).catch(error=>{classFile=undefined;throw error;});
    classFile.then(ready,failed);
  });
  if(classFile){
    area.textContent="Jahresdatei wird vorbereitet …";
    classFile.then(ready,failed);
  }else area.append(create);
  return area;
}
function intro(year,trials){
  const section=label("section","");
  section.className="intro";
  const nav=label("nav","");
  for(const id of year.paths){
    const ref=topics.find(t=>t.id===id);
    if(ref)nav.append(button(id+" · "+ref.title,()=>route(id)));
  }
  if(trials){
    const link=label("a","Alle Lernproben am Tisch →");
    link.href="#"+directory;
    link.className="to-map";
    nav.append(link);
    if(weeksAvailable){
      const schedule=label("a","Der Wochenplan für Klasse 6 →");
      schedule.href="#wochen/6";schedule.className="to-map";
      nav.append(schedule);
    }
  }
  section.append(label("small","Zum Jahresanfang"),label("h2",year.title),label("p",year.intro),
    label("p",year.entry),fold("Nach dem eigenen Versuch",year.solution),nav);
  if(trials&&weeksAvailable)section.append(takeYear());
  return section;
}
function ending(topic) {
  const {proof,hint,solution,zoom,paths}=topic.year.end;
  const section=label("section","");
  section.className="closing";
  section.tabIndex=-1;
  const nav=label("nav","");
  const available=topics.filter(t=>t.grade===topic.grade).flatMap(t=>t.works);
  for(const [i,id] of paths.entries()){
    const ref=available.find(w=>w.id===id);
    if(ref)nav.append(button((i?"Vertiefen":"Im Bild ansehen")+" · "+ref.title,()=>route("beweis/"+topic.id+"/"+id)));
  }
  const next=topics.find(t=>t.id===Number(topic.grade)+1+"A");
  section.append(label("small","Zum Abschluss der "+topic.grade+". Klasse"),label("h3","Dein Jahresbeweis"),
    label("p",proof),fold("Ein erster Gedanke",hint),fold("Den eigenen Beweis vergleichen",solution),nav,
    fold("Blick auf das ganze Jahr",zoom));
  const mapLink=label("a","Acht Jahre im Blick →");
  mapLink.href="#tal/"+topic.grade;
  mapLink.className="to-map";
  section.append(mapLink);
  if(topic.year.outlook?.length){
    const check=label("a","Drei Ideen für eine neue Aufgabe →");
    check.className="to-map";check.href="#ausblick/6";section.append(check);
  }
  if(next){
    const onward=button("Weiter in Klasse "+next.grade+" · "+next.year.start.title,()=>route(next.id));
    onward.className="new-year";
    section.append(onward);
  }
  return section;
}
function shelf(topic,returning=false) {
  page("browse");
  get("browse").href="#"+topic.id;
  get("valley").href="#tal/"+(topic.year?topic.grade:7);
  get("grades").replaceChildren(...grades.map(g=>button(idOf(g),()=>route(topics.find(t=>t.grade===g).id),g===topic.grade)));
  const year=topics.filter(t=>t.grade===topic.grade);
  get("topics").replaceChildren(...year.map(t=>button(t.id+" · "+t.title,()=>route(t.id),t===topic)));
  const play=button("Thema starten",()=>route(topic.works[0].id));
  play.className="start";
  const count=year.flatMap(t=>t.works).length;
  const complete=topic.year?.count===count;
  const all=button(complete?"Jahresplaylist starten":"Jahresplaylist · "+count+" von "+topic.year?.count+" Werken",()=>route("jahr/"+year[0].works[0].id));
  all.className="annual";
  const links=label("nav","");
  links.append(play);
  if(topic.trial){
    const tryNow=button("Lernprobe mit Alltagsdingen",()=>route(walkHome(topic.id)));
    tryNow.className="try-link";
    links.append(tryNow);
  }
  if(topic.prepare){
    const n=topic.prepare.length;
    const warm=button("Vorwissen prüfen · "+n+(n===1?" Frage":" Fragen"),()=>route("vorwissen/"+topic.id));
    warm.className="warm";
    links.append(warm);
  }
  if(year.length>1&&topic.grade!=="Brücken") links.append(all);
  const cards=document.createElement("article");
  for(const [i,w] of topic.works.entries()){
    const pic=Object.assign(document.createElement("img"),{alt:"",src:"/cover/"+w.id,loading:"lazy"});
    const item=button("",()=>route(w.id));
    const info=label("small",(i+1)+" · "+w.format+" · "+Math.ceil(w.seconds/60)+" min");
    const code=workCode(w.id);
    if(code){
      const ref=label("span",code);
      ref.title="Werkcode für die Suche";
      info.append(ref);info.className="work-code";
    }
    item.append(pic,info,label("strong",w.title));
    cards.append(item);
  }
  const requires=label("nav","");
  requires.className="requires";
  for(const id of topic.requires){
    const t=topics.find(t=>t.id===id);
    if(t) requires.append(button("Rückgriff auf "+id+" · "+t.title,()=>route(id)));
  }
  const opening=topic.year?.question?[label("p",topic.year.question),fold("Mathematische Begriffe",topic.scope)]:[label("p",topic.scope)];
  get("shelf").replaceChildren(label("h2",topic.title),...opening,links,cards,requires);
  if(topic.year?.start)get("shelf").prepend(intro(topic.year.start,topic.trial));
  if(topic.paper&&(topic.paper.recall||topic.paper.tasks.length)) get("shelf").append(sheet(topic));
  if(topic.year?.end&&complete){
    const closing=ending(topic);
    get("shelf").append(closing);
    if(returning){
      closing.focus({preventScroll:true});
      closing.scrollIntoView({block:"start"});
    }
  }
  const active=get("topics").querySelector('[aria-pressed=true]');
  if(active)get("topics").scrollLeft+=active.getBoundingClientRect().left-get("topics").getBoundingClientRect().left;
  if(!returning)window.scrollTo(0,0);
}

async function render() {
  const ticket=++sequence;
  const origin=returnTo;returnTo=undefined;
  handle?.close();handle=undefined;
  get("error").textContent="";
  if(!topics.length) { get("error").textContent="Noch keine fertigen Werke vorhanden.";return; }
  const hash=location.hash.slice(1);
  const valley=/^tal\/(6|7|8|9|10|11|12|13)$/.exec(hash);
  if(valley){
    if(primer)leaveGuide();
    return overview(Number(valley[1]),ticket);
  }
  leaveGuide();
  if(hash==="suche")return overview(null,ticket);
  let walk=localRoute(hash,topics);
  if(weeksAvailable&&hash.startsWith("wochen/")){
    const {weeksFor,showWeeks}=await import("./wochen.js");
    const plan=await weeksFor(hash,topics);
    if(ticket!==sequence)return;
    if(!plan)return shelf(topics.find(t=>t.id==="6A"));
    if(!plan.work&&!plan.card){
      const art=plan.directory?await import("./walk.js"):null;
      if(ticket!==sequence)return;
      page("primer");
      get("browse").href="#"+(plan.week?.topic??"6A");
      get("valley").href="#tal/6";
      showWeeks(get("guide"),plan,topics,origin==="end/"+plan.now,art?.thumbnail);
      return;
    }
    walk=plan;
  }
  if(walk&&!walk.work){
    const {showWalk,showVisits}=await import("./walk.js");
    if(ticket!==sequence)return;
    page("primer");
    if(walk.directory){
      get("browse").href="#6A";
      get("valley").href="#tal/6";
      primer=showVisits(get("guide"),topics,walk);
      return;
    }
    get("browse").href="#"+walk.topic.id;
    get("valley").href="#tal/"+walk.topic.grade;
    primer=showWalk(get("guide"),walk,listening);
    return;
  }
  const gate=approach(hash,topics);
  const kit=gate?await import("./primer.js"):null;
  if(gate){
    if(ticket!==sequence)return;
    if(!gate.work){
      page("primer");
      get("browse").href="#"+gate.topic.id;
      get("valley").href="#tal/"+(gate.topic.year?gate.topic.grade:7);
      primer=kit.showPrimer(get("guide"),topics,gate,origin===gate.home,listening);
      return;
    }
  }
  const found=hash.startsWith("fund/");
  const annual=hash.startsWith("jahr/");
  const [,yearEnd,detour]=hash.split("/");
  const closing=hash.startsWith("beweis/")&&topics.find(t=>t.id===yearEnd&&t.year?.end);
  if(closing&&!closing.year.end.paths.includes(detour))return shelf(closing,true);
  const direct=workId(hash);
  const id=walk?walk.work:gate?gate.work:closing?detour:annual||found?hash.slice(5):direct??hash;
  const topic=topics.find(t=>t.works.some(w=>w.id===id));
  if(!topic) return shelf(topics.find(t=>t.id===id)??topics[0]);
  const list=annual?topics.filter(t=>t.grade===topic.grade).flatMap(t=>t.works)
    :closing||found||gate||walk||direct?topic.works.filter(w=>w.id===id):topic.works;
  const pos=list.findIndex(w=>w.id===id), work=list[pos], next=list[pos+1];
  const exit=()=>route(walk?walk.now:gate?gate.home:found?"suche":closing?"beweis/"+closing.id:topic.id);
  function advance(){
    if(walk){
      if(walk.week&&walk.next===walk.now)returnTo="end/"+walk.now;
      return route(walk.next);
    }
    if(next)return route((annual?"jahr/":"")+next.id);
    if(annual&&topic.year?.end&&list.length===topic.year.count)return route("beweis/"+topic.id);
    exit();
  }
  get("library").hidden=true;
  get("show").hidden=false;
  get("bar").hidden=single;
  const place=walk?.week?(walk.pos+1)+"/"+walk.week.works.length:(pos+1)+"/"+list.length;
  get("current").textContent=topic.id+" · "+work.title+" · "+place;
  get("leave").textContent=walk?.week?"← Woche "+walk.week.number:walk?"← Lernprobe":gate?"← Zur Frage":found?"← Suche":closing?"← Jahresbeweis":"← Übersicht";
  get("leave").onclick=exit;
  get("skip").onclick=gate?()=>route(gate.topic.id):found?()=>route(topic.id):advance;
  get("skip").textContent=walk?.week?(walk.next===walk.now?"Zur Schlussfrage →":"Weiter →"):walk?"Zur nächsten Frage →":gate||found?"Zum Thema →":next?"Weiter →":"Ende";
  const response=await fetch("/play/"+id);
  if(!response.ok) throw new Error("Werk nicht verfügbar");
  const parcel=decodeParcel(new Uint8Array(await response.arrayBuffer()));
  if(sequence!==ticket) return;
  handle=openWork(get("mount"),parcel,{
    shell:"/shell",title:work.title,languages:[params.get("language")||"de"],
    spot:params.get("spot")??undefined,
    stored:{"math-sound":soundOn?"on":"off",...(id.startsWith("m06")?{"math-voice6":voiceOn?"on":"off"}:{})},
    onStore(data){
      const on=data["math-sound"];
      if(on==="off"||on==="on")soundOn=on==="on";
      const voice=data["math-voice6"];
      if(id.startsWith("m06")&&(voice==="off"||voice==="on"))voiceOn=voice==="on";
    },
    onfinished(){
      document.body.dataset.finished=work.id;
      if(!single&&ticket===sequence) advance();
    },
    onclose(){ if(!single&&ticket===sequence) exit(); },
    onerror(message){ get("error").textContent=message;console.error(message); },
  });
  if(gate){
    kit.consult(gate);
    returnTo=gate.home;
  }
}
function start(){render().catch(e=>{get("error").textContent=e.message;console.error(e);});}
window.addEventListener("hashchange",start);
start();
