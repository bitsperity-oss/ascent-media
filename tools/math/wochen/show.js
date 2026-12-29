import { el } from "../../../shared/math/stage/dom.js";
import { workCode } from "../work-code.js";
import { directory,home,weekRoute } from "./route.js";

const link=(text,path,cls="")=>el("a",{href:"#"+path,class:cls},text);
const sheet=(text,name)=>el("a",{href:"/heft/6/"+name,rel:"noopener noreferrer",target:"_blank"},text);
const workbook=()=>el("a",{href:"/heft/6/Werkstatt-6.html",download:"Werkstatt-6.html"},
  "Werkstatt für unterwegs · 60 Aufgaben herunterladen");
const cover=work=>el("img",{src:work.cover??"/cover/"+work.id,alt:"",loading:"lazy",width:240,height:150});
const fold=(title,text)=>el("details",{},el("summary",{},title),el("p",{},text));
const titleNode=title=>el("h2",{tabindex:"-1"},title);
let data;
export async function weeksFor(hash,topics){
  data??=fetch("/wochen/6").then(r=>{
    if(!r.ok)throw Error("Der Wochenplan konnte nicht geladen werden.");
    return r.json();
  }).catch(err=>{data=undefined;throw err;});
  const weeks=await data;
  const route=weekRoute(hash,weeks,topics);
  if(route)return {...route,weeks};
}

function directoryView(section,weeks,topics,thumbnail){
  const pending=[];
  const title=titleNode("Ein Jahr im Tal");
  section.append(el("div",{class:"wk-head"},
    el("div",{},el("small",{},"Klasse 6 · Wochenplan"),title,
      el("p",{},"Jede Woche beginnt mit etwas, das du selbst ausprobieren kannst. Such dir ein Thema aus und nimm dir die Zeit, die du brauchst.")),
    el("div",{class:"wk-invite"},link("Mit Woche 1 beginnen →",home(1),"wk-go"),link("Die kurzen Lernproben","lernprobe"))));
  section.append(fold("Für die Begleitung","Ein möglicher Rhythmus für 36 Wochen mit vier Unterrichtsstunden pro Woche. Die Medienzeit ist ein kleiner Teil davon. Plane auch gemeinsames Erklären und eigene Versuche ein. In Woche 18 und 36 bleibt Raum zum Nachholen. Rund drei Wochen nach einem Thema kehrt die Idee auf einer neuen Karte zurück. Verschiebe sie bei Bedarf. Der Plan speichert keine Antworten."));
  for(const [i,start] of [1,19].entries()){
    const half=weeks.slice(start-1,start+17);
    const list=el("ol",{class:"wk-shelf"});
    section.append(el("h3",{class:"wk-season"},i?"Vom Maßstab aufs Glasdach":"Von der Bohne zum Bergsee"),list);
    const groups=new Map();
    for(const w of half){
      if(!w.topic)continue;
      if(!groups.has(w.topic))groups.set(w.topic,[]);
      groups.get(w.topic).push(w);
    }
    for(const [id,rows] of groups){
      const topic=topics.find(t=>t.id===id);
      const head=link("",id,"wk-topic");
      const {node,draw}=thumbnail(topic,false,336);
      if(draw)pending.push(()=>{if(node.isConnected)draw();});
      head.append(node,el("div",{},el("small",{},id),el("h4",{},topic.title)));
      const li=el("li",{},head);
      for(const row of rows){
        const a=link("",home(row.number),"wk-line");
        a.setAttribute("aria-label","Woche "+row.number+" · "+row.title);
        a.append(el("b",{},String(row.number)),el("span",{},row.title));
        li.append(a);
      }
      list.append(li);
    }
    const last=half.at(-1);
    section.append(link("Woche "+last.number+" · "+last.title+" →",home(last.number),"wk-pause"));
  }
  section.append(el("div",{class:"wk-bottom"},sheet("Zum Ausdrucken · Werkheft 6","Werkheft-6"),
    link("Alle zwölf Lernkarten","lernprobe/karten"),workbook(),link("Die Jahreskarte öffnen","tal/6")));
  // Paint all twelve for the printed year too, after both fonts are ready.
  document.fonts.ready.then(()=>pending.forEach(draw=>draw()));
  return title;
}

function watch(week,topic){
  const ids=week.works;
  const works=ids.map(id=>topic.works.find(w=>w.id===id));
  const minutes=Math.ceil(works.reduce((sum,w)=>sum+w.seconds,0)/60);
  const items=el("ol",{class:"wk-works"});
  const section=el("section",{class:"wk-film"},
    el("small",{},"Diese Woche · etwa "+minutes+" min am Bildschirm"),
    el("p",{},"Du kannst mit jedem Werk starten. Die Wiedergabe endet nach dieser Liste."),items);
  for(const work of works){
    const a=link("",home(week.number)+"/"+work.id);
    a.append(cover(work),el("div",{},el("small",{},workCode(work.id)+" · "+work.format),el("h4",{},work.title)));
    items.append(el("li",{},a));
  }
  return section;
}
function notebook(week,topic){
  const list=el("ul",{class:"wk-paper"});
  for(const {no,folio} of week.sheets){
    const id=topic.id+"-"+no;
    const prompt=topic.paper.tasks[no-1].task;
    list.append(el("li",{},el("details",{},
      el("summary",{},topic.id+" · Aufgabe "+no+" · Seite "+folio),
      el("p",{},prompt),
      sheet("Zeichenblatt öffnen →",topic.id+"#a-"+id))));
  }
  const area=el("section",{class:"wk-pages"},el("h3",{},"Auf Papier"),list);
  if(week.number===1)area.append(sheet("Zuerst nur die zwei Blätter mit den Bohnen","Erste-Runde"));
  if(topic.id==="6J"&&week.sheets.some(s=>s.no===8))area.append(sheet("Zum Falten · zwei Netze","Faltbogen"));
  for(const field of topic.paper.fields??[]){
    if(field.works.some(id=>week.works.includes(id)))area.append(sheet(field.label+" · Feldheft",field.edition));
  }
  return area;
}
function weekView(section,{week:w,weeks,now},topics,returning){
  const topic=topics.find(t=>t.id===w.topic);
  const title=titleNode(w.title);
  const nav=el("div",{class:"wk-links"},link("← Alle Wochen",directory));
  if(topic)nav.append(link(w.topic+" · "+topic.title+" →",w.topic));
  section.append(nav);
  const content=el("div",{class:"wk-main"});
  const head=el("div",{class:"wk-try"},
    el("small",{},"Klasse 6 · Woche "+w.number+" von "+weeks.length+(topic?"":" · Zeit zum Nachholen")),title,
    el("p",{},w.explore));
  content.append(head);
  if(topic)content.append(watch(w,topic));
  const body=el("div",{class:"wk-body"});
  if(w.sheets.length)body.append(notebook(w,topic));
  const close=el("h3",{tabindex:"-1"},"Zum Schluss");
  const challenge=el("section",{class:"wk-last"},close,el("p",{},w.question),
    fold("Nach deinem Versuch",w.solution));
  body.append(challenge);
  if(!topic)content.classList.add("wk-open");
  if(w.recall){
    const prior=topics.find(t=>t.id===w.recall);
    body.append(el("div",{class:"wk-return"},el("small",{},"Weißt du noch?"),
      el("p",{},"Versuche es einmal ohne die früheren Bilder."),
      link(prior.id+" · "+prior.title+" →",now+"/karte")));
  }
  if(w.later)body.append(el("div",{class:"wk-return"},el("small",{},"Für einen späteren Tag"),
    el("p",{},"Lass nach dem Regenversuch ein paar Wochen vergehen. Dann kannst du prüfen, ob du die Idee auf einen anderen Behälter übertragen kannst."),
    link("6L · Die letzte Karte →",now+"/danach")));
  const drill=w.works.map(workCode).find(code=>["6D12","6F12","6I13","6L11"].includes(code));
  if(drill||w.later)body.append(el("div",{class:"wk-return"},el("small",{},"Ohne Netz üben"),
    el("p",{},drill?"In der Werkstatt findest du unter "+drill+" drei Blätter. Eines kannst du für einen anderen Tag aufheben.":
      "Wähle unten in der Werkstatt eine der fünf gemischten Runden. Sie führt dich zu vier Orten aus diesem Jahr."),
    workbook()));
  content.append(body);section.append(content);
  if(w.later&&topics.find(t=>t.id==="6L")?.year?.outlook?.length)
    body.append(el("div",{class:"wk-return"},el("small",{},"Wenn du noch weitergehen willst"),
      el("p",{},"Was kannst du mit drei Ideen aus verschiedenen Themen herausfinden? Wähle eine Runde für einen späteren Tag."),
      link("Ausblick auf Klasse 7 →","ausblick/6")));
  const foot=el("div",{class:"wk-links wk-bottom"});
  if(w.number>1)foot.append(link("← Woche "+(w.number-1),home(w.number-1)));
  foot.append(w.number<weeks.length?link("Woche "+(w.number+1)+" →",home(w.number+1),"wk-go"):link("Weiter in Klasse 7 →","7A","wk-go"));
  section.append(foot);
  return returning?close:title;
}

export function showWeeks(root,route,topics,returning,thumbnail){
  const section=el("section",{class:"primer weeks"});
  const heading=route.directory?directoryView(section,route.weeks,topics,thumbnail):weekView(section,route,topics,returning);
  section.append(el("p",{class:"warm-source"},"Science → Mathematics · Klasse 6"));
  root.replaceChildren(section);
  heading.focus({preventScroll:true});
  if(returning)heading.scrollIntoView({block:"start"});
  else window.scrollTo(0,0);
}
