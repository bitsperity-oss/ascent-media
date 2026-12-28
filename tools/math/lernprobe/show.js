import { el } from "../../../shared/math/stage/dom.js";
import { listening } from "../../../shared/math/stage/orientation.js";
import { briefCheck } from "../../../shared/math/tasks/brief-check.js";
import { responseForm } from "../response-form.js";
import { workCode } from "../work-code.js";
import { walks } from "./walks.js";
import { scenes,challenge } from "./catalogue.js";
import { directory,launch,station } from "./route.js";
export { showVisits,thumbnail } from "./shelf.js";

const link=(text,hash,cls="")=>el("a",{href:"#"+hash,class:cls},text);
const fold=(title,text)=>el("details",{},el("summary",{},title),el("p",{},text));
const printLink=(label,edition)=>el("a",{href:"/heft/6/"+edition,rel:"noopener noreferrer",target:"_blank"},label);

function drawing({width=760,height=400,alt,paint}){
  const canvas=el("canvas",{width:width*2,height:height*2,"aria-label":alt,role:"img"});
  const ctx=canvas.getContext("2d");
  // A single, motionless starting image leaves time to make a prediction.
  document.fonts.ready.then(()=>{
    if(!canvas.isConnected)return;
    ctx.scale(2,2);
    ctx.lineJoin="round";ctx.lineCap="round";
    paint(ctx);
  });
  return canvas;
}
function materials(topic,walk){
  const list=el("div",{class:"try-materials"},el("small",{},"Zum Bereitlegen"),el("p",{},walk.kit));
  if(topic.id==="6A")list.append(printLink("Die zwei Blätter zur ersten Runde","Erste-Runde"));
  if(topic.id==="6J")list.append(printLink("Zwei Netze zum Falten","Faltbogen"));
  return list;
}
function routeMenu(route,walk){
  const list=el("ol",{class:"try-nav","aria-label":"Etappen in der Lernprobe"});
  for(const [i,s] of walk.steps.entries()){
    const a=link(String(i+1),station(route.topic.id,i));
    a.setAttribute("aria-label","Etappe "+(i+1)+" · "+s.name);
    if(route.index===i)a.setAttribute("aria-current","step");
    list.append(el("li",{},a));
  }
  const end=link("Ausklang",route.home+"/pause");
  const later=link("Für später",route.home+"/karte");
  if(route.rest)end.setAttribute("aria-current","step");
  if(route.card)later.setAttribute("aria-current","step");
  list.append(el("li",{},end),el("li",{},later));
  return list;
}
function question(section,route,walk){
  const {topic,index:i,next}=route,step=walk.steps[i];
  const w=topic.works.find(w=>w.id===step.id);
  const title=el("h2",{tabindex:"-1"},step.name);
  const art=drawing(scenes[topic.id](i));
  const tag=el("small",{},topic.id+" · "+walk.name+" · "+(i+1)+" von "+walk.steps.length);
  const body=el("section",{class:"try-body"},el("p",{},step.task),el("p",{class:"try-cue"},step.cue));
  const go=link(w.title+" →",launch(topic.id,i,w.id),"try-go");
  const info=el("small",{},workCode(w.id)+" · "+w.format+" · etwa "+Math.ceil(w.seconds/60)+" min");
  body.append(go,info);
  const side=el("div",{class:"try-side"});
  if(i===0)side.append(materials(topic,walk));
  else side.append(fold("Rückblick · "+walk.steps[i-1].name,walk.steps[i-1].check));
  side.append(link("Ohne Wiedergabe weiter →",next));
  const panel=el("section",{class:"try-panel"},el("div",{class:"try-tag"},tag,title),art,body,side);
  section.append(panel);
  return title;
}
function rest(section,route,walk){
  const heading=el("h2",{tabindex:"-1"},"Jetzt bist du dran");
  const step=walk.steps.at(-1);
  section.append(el("section",{class:"try-rest"},
    el("small",{},route.topic.id+" · "+walk.name),heading,
    el("p",{},walk.last),fold("Nach deinem Versuch",walk.explain),fold("Rückblick · "+step.name,step.check),
    el("h3",{},"An einem anderen Tag"),el("p",{},walk.next),
    link("Karte für später öffnen →",route.home+"/karte","try-go"),
    printLink("Auf Papier · alle zwölf Karten","Karten-6")));
  return heading;
}
function laterCard(section,route,desk,standalone){
  const {topic}=route,spec=challenge(topic),state=briefCheck(spec.fields);
  const heading=el("h2",{tabindex:"-1"},spec.goal);
  const task=el("div",{class:"warm-task"},el("small",{},topic.id+" · Ohne Vorlage"),heading,el("p",{},spec.task));
  const proceed=route.week?link("Zurück zu Woche "+route.week.number+" →",route.now,"warm-next"):
    standalone?link("Zu den Karten →",directory+"/karten","warm-next"):
    link("Zurück zu "+topic.id+" →",topic.id,"warm-next");
  const response=responseForm({spec,state,desk,proceed,follow:"Noch eine Frage"});
  const side=el("div",{class:"warm-side"},response.figure,
    el("div",{class:"warm-reference"},el("p",{},"Du kannst erst auf Papier rechnen. Deine Eingaben verschwinden beim Verlassen dieser Karte.")));
  section.append(el("div",{class:"warm-layout"},task,side,response.form));
  return {heading,response};
}
export function showWalk(root,route,preference,{standalone=false}={}){
  const {topic}=route,walk=walks[topic.id];
  const section=el("section",{class:"primer try","data-topic":topic.id});
  const field=topic.trial.field;
  const back=route.week?link("← Woche "+route.week.number,route.now):
    route.card?link("← Alle Karten",directory+"/karten"):link("← Alle Lernproben",directory);
  const top=el("div",{class:"warm-home"},back);
  if(!standalone&&!route.week)top.append(routeMenu(route,walk));
  section.append(top);
  let heading,desk,response;
  if(route.card){
    desk=listening(preference);
    top.append(desk.ear);
    ({heading,response}=laterCard(section,route,desk,standalone));
  }else heading=route.rest?rest(section,route,walk):question(section,route,walk);
  section.append(el("p",{class:"warm-source"},["Science","Mathematics",...field.path].join(" → ")+" · MSC "+field.msc));
  root.replaceChildren(section);
  response?.mount();
  window.scrollTo(0,0);
  heading.focus({preventScroll:true});
  return {destroy(){response?.destroy();desk?.close();}};
}
