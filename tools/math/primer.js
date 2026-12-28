import { listening } from "../../shared/math/stage/orientation.js";
import { probes } from "./primer/index.js";
import { el,button,announce } from "../../shared/math/stage/dom.js";
import { briefCheck } from "../../shared/math/tasks/brief-check.js";
import { fieldView } from "../../shared/math/tasks/fields.js";
import { illustration } from "../../shared/math/stage/illustration.js";
import { primerClip } from "./primer/clip.js";

// Explanations and quick checks open in the real work window. Unsaved
// writing survives the round trip in memory only. Neither typed answers
// nor attempt states are part of the address or a server request.
const practice=new Map();
const states={open:"Offen",practice:"In Arbeit",viewed:"Lösung angesehen",assisted:"Mit Hilfe gelöst",solo:"Selbstständig gelöst"};
const link=(text,hash,cls="")=>el("a",{href:"#"+hash,class:cls},text);
const keyOf=(topic,path)=>topic.id+"/"+path.from;
function trial({topic,path}){
  const key=keyOf(topic,path);
  if(!practice.has(key))practice.set(key,briefCheck(probes[key].fields));
  return practice.get(key);
}
export function consult(gate){trial(gate).help();}

function inputsFor(spec,state,changed){
  return spec.fields.map(field=>{
    const id="warm-"+field.id;
    const input=fieldView(field,id,()=>{
      if(state.edit(field.id,input.read()))changed();
    });
    const value=state.values[field.id];
    if(value!==undefined){
      for(const node of input.node.querySelectorAll("input")){
        if(node.type==="radio")node.checked=node.value===value;
        else if(node.type==="checkbox")node.checked=value.includes(node.value);
        else node.value=value;
      }
    }
    return input;
  });
}
function mountPicture(spec,state,container){
  if(!spec.picture)return;
  const ui={calm:matchMedia("(prefers-reduced-motion: reduce)")};
  const record={get done(){return state.shown;},get values(){return state.values;}};
  const clip=primerClip(spec.picture);
  return illustration(clip,{container,ui,record});
}

function reference(previous,gate){
  const {path,home}=gate;
  const work=previous.works.find(w=>w.id===path.work);
  const a=link("",home+"/"+work.id,"warm-book");
  a.append(el("img",{src:"/cover/"+work.id,alt:""}),
    el("span",{},el("small",{},previous.id+" · "+work.format),el("strong",{},work.title)));
  const part=el("section",{class:"warm-reference"},el("h3",{},"Noch einmal ansehen"),a);
  if(path.quiz){
    const quiz=previous.works.find(w=>w.id===path.quiz);
    part.append(link("Kurzprobe · "+quiz.title,home+"/"+quiz.id,"warm-quiz"));
  }
  part.append(el("p",{},"Du kehrst zu dieser Frage zurück. Dein Entwurf bleibt in diesem Tab erhalten."));
  return part;
}

export function showPrimer(root,topics,gate,returning=false,preference){
  const desk=listening(preference);
  const {topic,path}=gate;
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
  const figure=el("div",{class:"warm-figure"});
  const controls=el("div",{class:"warm-controls"});
  const form=el("form",{class:"warm-form",autocomplete:"off"});
  const fields=inputsFor(spec,state,sync);
  const submit=el("button",{type:"submit",class:"warm-submit"},"Prüfen");
  const help=button("Hinweis",()=>{
    desk.sound.act("show");
    state.showHint();sync();announce(live,spec.hint);
    hint.focus({preventScroll:true});hint.scrollIntoView({block:"nearest"});
  });
  const compare=button("Lösung ansehen",()=>{
    if(!state.compare())return;
    desk.sound.act("paper");
    sync();showResult();
  });
  const hint=el("p",{class:"warm-hint",tabindex:"-1"},spec.hint);
  const live=el("p",{class:"warm-live",role:"status"});
  const result=el("div",{class:"warm-result",tabindex:"-1"});
  const proceed=next?link("Nächste Frage →","vorwissen/"+keyOf(topic,next),"warm-next"):
    link(topic.id+" starten →",topic.works[0].id,"warm-next");
  controls.append(submit,help,compare);
  form.append(...fields.map(f=>f.node),controls,hint,live,result,proceed);
  const referenceCard=reference(previous,gate);
  const layout=el("div",{class:"warm-layout"},task,el("div",{class:"warm-side"},figure,referenceCard),form);
  if(!spec.picture)figure.hidden=true;
  const field=path.field;
  const classification=["Science","Mathematics",...field.path].join(" → ")+" · MSC "+field.msc;
  section.append(home,heading,nav,layout,el("p",{class:"warm-source"},classification));
  root.replaceChildren(section);
  const picture=mountPicture(spec,state,figure);

  function sync(){
    for(const entry of cells){
      const code=entry.state.status();
      entry.link.dataset.state=code;
      entry.mark.textContent=states[code];
    }
    fields.forEach((f,i)=>f.mark(state.result?.evidence[i]));
    live.textContent="";
    hint.hidden=!state.hint||state.shown;
    submit.hidden=state.shown;
    help.hidden=state.hint||state.shown;
    compare.hidden=!state.assisted||state.shown;
    controls.hidden=state.shown;
    result.hidden=!state.shown;
    if(state.shown){
      result.replaceChildren(el("h4",{},states[state.status()]),el("p",{},spec.solution),
        el("h4",{},"Dafür brauchst du das in "+topic.id),el("p",{},spec.transfer));
    }else result.replaceChildren();
    if(next)proceed.textContent=state.shown?"Nächste Frage →":"Frage überspringen →";
    proceed.classList.toggle("ready",state.shown);
    picture?.request();
  }
  function showResult(){
    result.focus({preventScroll:true});
    result.scrollIntoView({block:"nearest"});
    if(!picture)return;
    // Keep the reveal visible even after a virtual keyboard closes. On
    // short screens the explanation follows the moving diagram in order.
    requestAnimationFrame(()=>{
      if(!root.contains(result)||result.hidden)return;
      const top=figure.getBoundingClientRect().top;
      if(top<0)figure.scrollIntoView({block:"start"});
    });
  }
  form.onsubmit=event=>{
    event.preventDefault();
    if(state.shown)return;
    const verdict=state.check();
    sync();
    if(state.solved){desk.sound.act("check");return showResult();}
    const i=verdict.pending;
    fields[i].focus();
    announce(live,verdict.evidence[i].message);
  };
  sync();
  if(returning){
    task.querySelector("h3").focus({preventScroll:true});
    task.scrollIntoView({block:"start"});
  }else{
    window.scrollTo(0,0);
    headline.focus({preventScroll:true});
  }
  return {destroy(){desk.close();picture?.destroy();}};
}
