import { decodeParcel,openWork } from "./window.js";

const get=id=>document.getElementById(id);
const topics=await fetch("/catalogue").then(response=>response.json());
const grades=[...new Set(topics.map(t=>t.grade))];
const params=new URLSearchParams(location.search);
const single=params.has("single");
const label=(tag,text)=>Object.assign(document.createElement(tag),{textContent:text});
function button(text,handler,active) {
  const element=label("button",text);
  if(active!==undefined) element.setAttribute("aria-pressed",String(active));
  element.onclick=handler;
  return element;
}
let handle,sequence=0;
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
function sheet(topic) {
  const section=label("section","");
  const {tasks,recall,sources}=topic.paper;
  section.className="paper";
  section.append(label("h3",topic.id+" · Im eigenen Heft"),
    label("p","Bearbeite eine Aufgabe auf Papier und erkläre deinen Weg. Die Kürzel zeigen Verbindungen zu anderen Themen. Einiges greift vor."),
    button("Aufgaben drucken",()=>window.print()));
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
    row.append(label("p",task.task),label("small",["BW "+task.ref,...task.links].join(" · ")));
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
function intro(year){
  const section=label("section","");
  section.className="intro";
  const nav=label("nav","");
  for(const id of year.paths){
    const ref=topics.find(t=>t.id===id);
    if(ref)nav.append(button(id+" · "+ref.title,()=>route(id)));
  }
  section.append(label("small","Zum Jahresanfang"),label("h2",year.title),label("p",year.intro),
    label("p",year.entry),fold("Nach dem eigenen Versuch",year.solution),nav);
  return section;
}
function shelf(topic) {
  get("show").hidden=true;
  get("library").hidden=false;
  get("grades").replaceChildren(...grades.map(g=>button(idOf(g),()=>route(topics.find(t=>t.grade===g).id),g===topic.grade)));
  const year=topics.filter(t=>t.grade===topic.grade);
  get("topics").replaceChildren(...year.map(t=>button(t.id+" · "+t.title,()=>route(t.id),t===topic)));
  const play=button("Thema starten",()=>route(topic.works[0].id));
  play.className="start";
  const count=year.flatMap(t=>t.works).length;
  const complete=topic.year?.count===count;
  const all=button(complete?"Jahresplaylist starten":"Jahresplaylist · "+count+" von "+topic.year?.count+" Werken",()=>route("jahr/"+year[0].works[0].id));
  const links=label("nav","");
  links.append(play);
  if(year.length>1&&topic.grade!=="Brücken") links.append(all);
  const cards=document.createElement("article");
  for(const [i,w] of topic.works.entries()){
    const pic=Object.assign(document.createElement("img"),{alt:"",src:"/cover/"+w.id,loading:"lazy"});
    const item=button("",()=>route(w.id));
    item.append(pic,label("small",(i+1)+" · "+w.format+" · "+Math.ceil(w.seconds/60)+" min"),label("strong",w.title));
    cards.append(item);
  }
  const requires=label("nav","");
  for(const id of topic.requires){
    const t=topics.find(t=>t.id===id);
    if(t) requires.append(button("Rückgriff auf "+id+" · "+t.title,()=>route(id)));
  }
  get("shelf").replaceChildren(label("h2",topic.title),label("p",topic.scope),links,cards,requires);
  if(topic.year?.start)get("shelf").prepend(intro(topic.year.start));
  if(topic.paper&&(topic.paper.recall||topic.paper.tasks.length)) get("shelf").append(sheet(topic));
  if(topic.year?.end&&complete){
    const {proof,zoom}=topic.year.end;
    get("shelf").append(label("h3","Dein Jahresbeweis"),label("p",proof),fold("Blick auf das ganze Jahr",zoom));
  }
}

async function render() {
  const ticket=++sequence;
  handle?.close();
  get("error").textContent="";
  if(!topics.length) { get("error").textContent="Noch keine fertigen Werke vorhanden.";return; }
  const hash=location.hash.slice(1);
  const annual=hash.startsWith("jahr/");
  const id=annual?hash.slice(5):hash;
  const topic=topics.find(t=>t.works.some(w=>w.id===id));
  if(!topic) return shelf(topics.find(t=>t.id===id)??topics[0]);
  const list=annual?topics.filter(t=>t.grade===topic.grade).flatMap(t=>t.works):topic.works;
  const pos=list.findIndex(w=>w.id===id), work=list[pos], next=list[pos+1];
  const exit=()=>route(topic.id);
  const advance=()=>next?route((annual?"jahr/":"")+next.id):exit();
  get("library").hidden=true;
  get("show").hidden=false;
  get("bar").hidden=single;
  get("current").textContent=topic.id+" · "+work.title+" · "+(pos+1)+"/"+list.length;
  get("leave").onclick=exit;
  get("skip").onclick=advance;
  get("skip").textContent=next?"Weiter →":"Ende";
  const response=await fetch("/play/"+id);
  if(!response.ok) throw new Error("Werk nicht verfügbar");
  const parcel=decodeParcel(new Uint8Array(await response.arrayBuffer()));
  if(sequence!==ticket) return;
  handle=openWork(get("mount"),parcel,{
    shell:"/shell",title:work.title,languages:[params.get("language")||"de"],
    spot:params.get("spot")??undefined,
    onfinished(){
      document.body.dataset.finished=work.id;
      if(!single&&ticket===sequence) advance();
    },
    onclose(){ if(!single) exit(); },
    onerror(message){ get("error").textContent=message;console.error(message); },
  });
}
function start(){render().catch(e=>{get("error").textContent=e.message;console.error(e);});}
window.addEventListener("hashchange",start);
start();
