import {listenToSix} from "./six-sound.js";
import {showOutlook} from "./ausblick/show.js";
import { listening } from "../../shared/math/stage/orientation.js";
import { el } from "../../shared/math/stage/dom.js";
import { briefCheck } from "../../shared/math/tasks/brief-check.js";
import { states,responseForm } from "./response-form.js";

// Explanations and quick checks open in the real work window. Unsaved
// writing survives the round trip in memory only. Neither typed answers
// nor attempt states are part of the address or a server request.
const link=(text,hash,cls="")=>el("a",{href:"#"+hash,class:cls},text);
const keyOf=(topic,path)=>topic.id+"/"+path.from;
export function createPrimer(probes){
  const practice=new Map();
  function get(key,extra){
    const spec=probes[key]??extra;
    if(!practice.has(key))practice.set(key,briefCheck(spec.fields));
    return {spec,state:practice.get(key)};
  }
  const trial=({topic,path})=>get(path.key??keyOf(topic,path)).state;
  return {
    consult(gate){trial(gate).help();},
    showPrimer(root,topics,gate,returning,preference){
      if(gate.trips)return showOutlook(root,topics,gate,returning,preference,{get,reference});
      return showPrimer(probes,trial,root,topics,gate,returning,preference);
    }
  };
}

function reference(previous,gate){
  const {path,home}=gate;
  const work=previous.works.find(w=>w.id===path.work);
  const a=link("",home+"/"+work.id,"warm-book");
  a.append(el("img",{src:work.cover??"/cover/"+work.id,alt:""}),
    el("span",{},el("small",{},previous.id+" · "+work.format),el("strong",{},work.title)));
  const part=el("section",{class:"warm-reference"},el("h3",{},"Noch einmal ansehen"),a);
  if(path.quiz){
    const quiz=previous.works.find(w=>w.id===path.quiz);
    part.append(link("Kurzprobe · "+quiz.title,home+"/"+quiz.id,"warm-quiz"));
  }
  part.append(el("p",{},"Du kehrst zu dieser Frage zurück. Dein Entwurf bleibt in diesem Tab erhalten."));
  return part;
}

function showPrimer(probes,trial,root,topics,gate,returning,preference){
  const {topic,path}=gate;
  const desk=topic.id.startsWith("6")?listenToSix(preference):listening(preference);
  const list=topic.prepare,number=list.indexOf(path),next=list[number+1];
  const state=trial(gate),spec=probes[keyOf(topic,path)];
  const previous=topics.find(t=>t.id===path.from);
  const section=el("section",{class:"primer"});
  section.dataset.topic=topic.id;
  const headline=el("h2",{tabindex:"-1"},topic.id+" · "+topic.title);
  const start=()=>link("Direkt ins Thema →",topic.works[0].id,"warm-direct");
  const home=el("div",{class:"warm-home"},link("← Themenübersicht",topic.id),desk.ear,start());
  const heading=el("header",{},el("small",{},"Vorwissen für"),headline);
  const nav=el("nav",{"aria-label":"Fragen zum Vorwissen"});
  const cells=list.map((q,i)=>{
    const earlier=topics.find(t=>t.id===q.from);
    const a=link("","vorwissen/"+keyOf(topic,q));
    const mark=el("span",{class:"warm-mark"});
    a.append(el("span",{},(i+1)+" · "+q.from+ " · "+earlier.title),mark);
    if(q===path)a.setAttribute("aria-current","step");
    nav.append(a);
    return {link:a,mark,state:trial({topic,path:q})};
  });
  const task=el("div",{class:"warm-task"},el("small",{},"Frage "+(number+1)+" von "+list.length),
    el("h3",{tabindex:"-1"},spec.goal),el("p",{},spec.task));
  const proceed=next?link("Nächste Frage →","vorwissen/"+keyOf(topic,next),"warm-next"):
    link(topic.id+" starten →",topic.works[0].id,"warm-next");
  const response=responseForm({spec,state,desk,proceed,step:Boolean(next),follow:"Dafür brauchst du das in "+topic.id,report(){
    for(const entry of cells){
      const code=entry.state.status();
      entry.link.dataset.state=code;
      entry.mark.textContent=states[code];
    }
  }});
  const {form,figure}=response;
  const referenceCard=reference(previous,gate);
  const layout=el("div",{class:"warm-layout"},task,el("div",{class:"warm-side"},figure,referenceCard),form);
  const field=path.field;
  const classification=["Science","Mathematics",...field.path].join(" → ")+" · MSC "+field.msc;
  section.append(home,heading,nav,layout,el("p",{class:"warm-source"},classification));
  root.replaceChildren(section);
  response.mount();
  if(returning){
    task.querySelector("h3").focus({preventScroll:true});
    task.scrollIntoView({block:"start"});
  }else{
    window.scrollTo(0,0);
    headline.focus({preventScroll:true});
  }
  return {destroy(){desk.close();response.destroy();}};
}
