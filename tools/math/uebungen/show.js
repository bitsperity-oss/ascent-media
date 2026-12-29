import {el} from "../../../shared/math/stage/dom.js";
import {listening} from "../../../shared/math/stage/orientation.js";
import {responseForm,states} from "../response-form.js";
import {exercises} from "./plan.js";
import {further} from "./further.js";
import {studio} from "./visuals.js";

const link=(text,hash,cls="")=>el("a",{href:"#"+hash,class:cls},text);
const label=state=>states[state.status()];
const overview="werkstatt";
const intros={
  "6D12":"Die gleichen Zahlen stehen auf verschiedenen Zetteln. Welche Rechnung passt jeweils, und was gibt dein Ergebnis an?",
  "6F12":"Verfolge das Licht über und unter der Null. Wie weit fährt die Lampe, wie hoch hängt sie zum Schluss?",
  "6I13":"Nähe zwei Dreiecke zu einem Segel. Welche Kanten verschwinden vom Rand?",
  "6L11":"Die Tonne ist voll. Finde heraus, wie viel Wasser tatsächlich angekommen ist."
};
const mixed="Nimm dir in Ruhe vier verschiedene Fälle vor. Erkläre vor jeder Rechnung, woran du erkennst, was hier gesucht ist.";
function start(root,node,focus){
  root.replaceChildren(node);
  window.scrollTo(0,0);
  focus.focus({preventScroll:true});
}
function resume(section,model){
  for(const state of ["practice","open","viewed"]){
    for(const [j,set] of section.sets.entries()){
      const i=set.entries.findIndex(c=>c.state.status()===state);
      if(i>=0)return model.url(section,j,i);
    }
  }
  return model.url(section,0,0);
}
function tally(entries){
  let alone=0,help=0;
  for(const {state} of entries)if(state.solved){
    if(state.assisted)help++;else alone++;
  }
  return alone+help?alone+" selbstständig · "+help+" mit Hilfe":entries.length===12?"3 Blätter mit je 4 Fragen":"3 Blätter mit je 5 Fragen";
}
function shelf(root,model,titles,art){
  const heading=el("h2",{tabindex:"-1"},"Vier Orte im Tal");
  const section=el("section",{class:"primer try try-shelf workbook"},
    el("small",{},"Science → Mathematics · Klasse 6"),heading,
    el("p",{},"Wo möchtest du heute üben? Wähle einen Ort und probiere fünf Aufgaben auf einem Blatt. Die zwei anderen Blätter haben neue Zahlen. Heb dir eines für einen anderen Tag auf."));
  const list=el("ul",{class:"try-list"});
  const pending=new Map();
  const observer=new IntersectionObserver(events=>{
    for(const e of events)if(e.isIntersecting){
      const canvas=e.target;
      observer.unobserve(canvas);
      document.fonts.ready.then(()=>{
        if(canvas.isConnected&&pending.has(canvas))art.thumbnail(pending.get(canvas),canvas);
        pending.delete(canvas);
      });
    }
  },{rootMargin:"200px"});
  for(const chapter of model.units){
    const code=chapter.id;
    const canvas=el("canvas",{"aria-hidden":"true",width:608,height:320});
    pending.set(canvas,chapter.sets[0].entries[0]);
    const caption=el("div",{class:"try-caption"},el("small",{},code),
      el("h3",{},titles[code].title),el("span",{},tally(chapter.sets.flatMap(s=>s.entries))));
    const a=link("",resume(chapter,model));
    a.append(el("div",{class:"try-art"},canvas),caption);
    list.append(el("li",{},a));observer.observe(canvas);
  }
  const rounds=el("nav",{"aria-label":"Gemischte Runden"});
  for(const [i,r] of model.combos.entries()){
    const item=link("Runde "+(i+1),resume(r,model));
    item.append(el("span",{},tally(r.sets.flatMap(s=>s.entries))));
    rounds.append(item);
  }
  section.append(list,el("h3",{},"Zum Jahresende"),
    el("p",{},"Kennst du schon alle vier Orte? In jeder Runde begegnest du je einer Frage aus jedem Ort. Die Fragen stammen aus den Blättern oben. Was du dort gelöst oder angefangen hast, findest du hier wieder."),rounds,
    el("p",{class:"warm-source"},"Deine Eingaben bleiben beim Wechsel der Aufgaben hier im offenen Fenster. Wenn du die Datei schließt oder neu lädst, fängst du wieder mit leeren Blättern an."));
  start(root,section,heading);
  return {destroy(){observer.disconnect();pending.clear();art.clear();}};
}

function task(root,model,item,titles,art,desk,returnPath){
  const {card,section:chapter,set,i,back}=item;
  const {code,step,state}=card;
  const variant=chapter.sets.indexOf(set);
  const title=titles[chapter.id]?.title??"Durchs Tal · Runde "+chapter.id.slice(1);
  const heading=el("h2",{tabindex:"-1"},back?"Ein zweiter Versuch":title);
  const home=el("div",{class:"warm-home"},link("← Alle Orte",overview),desk.ear);
  const section=el("section",{class:"primer try workbook exercise","data-card":item.hash},home,heading);
  const marks=[];
  if(!back){
    const select=el("select",{"aria-label":"Übungsblatt"},...chapter.sets.map((s,i)=>
      el("option",{value:i},(i+1)+" · "+s.name)));
    select.value=String(variant);
    select.onchange=()=>{location.hash=model.url(chapter,Number(select.value),0);};
    const nav=el("ol",{class:"try-nav","aria-label":"Aufgaben"});
    for(const [index,c] of set.entries.entries()){
      const a=link("",model.url(chapter,variant,index));
      const mark=el("span",{class:"warm-mark"});
      if(i===index)a.setAttribute("aria-current","step");
      a.append(String(index+1),mark);
      nav.append(el("li",{},a));
      marks.push(()=>{
        a.dataset.state=c.state.status();
        a.setAttribute("aria-label","Aufgabe "+(index+1)+" · "+c.step.title+" · "+label(c.state));
      });
    }
    section.append(el("div",{class:"switch"},select,nav));
  }else section.append(link("← Zur eigenen Aufgabe",back,"escape"));
  if(!i&&!back)section.append(el("p",{class:"drawing-aim"},intros[chapter.id]??mixed));
  const [recall,,transfer,sample]=further[step.idea];
  const spec={...step,picture:art.figure(card),
    solution:step.solution+(step.bridge?" "+step.bridge:""),transfer,sample};
  const intro=el("div",{class:"warm-task"},el("small",{},code+" · "+(back?"Andere Zahlen":set.name)),
    el("h3",{tabindex:"-1"},step.title),el("p",{},step.question));
  const next=i+1<set.entries.length&&!back;
  const onward=back??(next?model.url(chapter,variant,i+1):item.hash);
  const proceed=link(back?"Zur eigenen Aufgabe →":next?"Nächste Frage →":"Blatt ansehen →",onward,"warm-next");
  if(!back&&!next)proceed.href="#ende/"+item.hash;
  const more=el("div",{class:"other"});
  const caption="In Ascent noch einmal ansehen · "+recall+" · "+titles[recall].title;
  const reference=el("p",{class:"warm-reference"},returnPath?link(caption,returnPath):caption);
  const response=responseForm({spec,state,desk,proceed,follow:"Zum Weiterdenken",step:next,report(){
    marks.forEach(show=>show());
    const other=state.shown&&state.assisted?model.detour(item):undefined;
    more.replaceChildren();
    if(other)more.append(link("Ähnliche Aufgabe ohne Hilfe →",other,"warm-next"));
    more.hidden=!other;
    reference.hidden=!(state.hint||state.assisted||state.shown);
  }});
  response.form.append(more);
  const layout=el("div",{class:"warm-layout"},intro,el("div",{class:"warm-side"},response.figure,reference),response.form);
  section.append(layout,el("p",{class:"warm-source"},titles[code].path));
  start(root,section,heading);
  response.mount();
  return response;
}
function review(root,model,item){
  const {section:chapter,set}=item;
  const n=chapter.sets.indexOf(set);
  const heading=el("h2",{tabindex:"-1"},set.name);
  const nav=el("ol",{class:"review"});
  const section=el("section",{class:"primer try try-shelf workbook"},
    link("← Alle Orte",overview,"escape"),heading,el("p",{},"Welche Aufgabe könntest du jemandem erklären? Wähle eine und zeige zuerst am Bild, woran du deine Rechnung festgemacht hast."),nav);
  for(const [i,{state,step}] of set.entries.entries()){
    const a=link(step.title,model.url(chapter,n,i));
    a.dataset.state=state.status();
    a.append(el("span",{class:"warm-mark"},label(state)));
    nav.append(el("li",{},a));
  }
  if(n<chapter.sets.length-1)section.append(link("Nächstes Blatt →",model.url(chapter,n+1,0),"warm-next ready"));
  section.append(el("p",{class:"warm-source"},"„Selbstständig“ bedeutet, dass es hier ohne Hilfe geklappt hat. Prüfe deinen Weg auch nach einer Pause an einem anderen Beispiel."));
  start(root,section,heading);
}
// The exercise sheets and the complete year share the same in-memory
// notebook. Navigating away releases sound and drawings, not the answers.
export function workbookSession(titles,preference,{linked=false}={}){
  const model=exercises(),art=studio();
  function open(raw){
    const end=raw.startsWith("ende/");
    const item=model.open(end?raw.slice(5):raw);
    if(!item&&raw!==overview)return;
    const recall=item&&further[item.card.step.idea][0];
    return {recall,show(root){
      const desk=item&&!end?listening(preference):undefined;
      let page;
      if(!item)page=shelf(root,model,titles,art);
      else if(end)review(root,model,item);
      else page=task(root,model,item,titles,art,desk,linked?"ansehen/"+raw:undefined);
      return {destroy(){page?.destroy();desk?.close();}};
    }};
  }
  return {open,destroy(){art.clear();}};
}

export function mountWorkbook(titles){
  const root=document.getElementById("guide");
  let page,book,tone=true;
  function show(){
    page?.destroy();
    page=(book.open(location.hash.slice(1))??book.open(overview)).show(root);
  }
  function begin(){
    book=workbookSession(titles,{get:()=>tone,set:value=>{tone=value;}});
    show();
  }
  window.addEventListener("hashchange",()=>{if(book)show();});
  window.addEventListener("pagehide",()=>{
    page?.destroy();book?.destroy();
    page=book=undefined;
    root.replaceChildren();
  });
  window.addEventListener("pageshow",event=>{if(event.persisted)begin();});
  begin();
}
