import {practiceBook} from "../models/practice-book.js";
import {mount} from "../stage/mount.js";
import {el,button,announce} from "../stage/dom.js";
import {fieldView} from "./fields.js";
import {illustration} from "../stage/illustration.js";
import "./exercise.css";
import "../stage/illustration.css";
import "../stage/detail.css";
import "./variations.css";

// Each sheet stands on its own. The optional side trip opens the same
// idea with new givens. The original, including help, remains available.
export function variations({sheets}){
  const {pages,length,similar}=practiceBook(sheets);
  const ui=mount({layout:"exercise variations",decoration:false});
  const {head,content,foot,tools,root,host,forward}=ui;
  const live=el("div",{role:"status",class:"sr"});
  const selector=el("select",{"aria-label":"Übungsblatt"},...sheets.map((sheet,i)=>
    el("option",{value:i},sheet.name)));
  const nav=el("nav",{"aria-label":"Aufgaben auf diesem Blatt"});
  const shelf=el("div",{class:"series"},selector,nav);
  const opening=ui.aim.intent.textContent;
  const slots=sheets.map(()=>0);
  let current,view,origin;
  selector.onchange=()=>visit(Number(selector.value)*length+slots[Number(selector.value)]);
  const back=button("Zurück",()=>visit(current.index-1),"back");
  const onward=button("Überspringen",()=>visit(current.index+1),"next","skip");
  const previous=button("Zur eigenen Aufgabe",()=>visit(origin),"undo","primary return");
  const buttons=Array.from({length},(_,i)=>{
    const b=button(String(i+1),()=>visit(current.sheet*length+i));
    nav.append(b);
    return b;
  });
  head.append(shelf,live);tools.append(back,previous);foot.insertBefore(onward,forward);
  const problem=el("div",{class:"problem"});
  content.append(problem);

  function status(){
    const {sheet,position,record}=current;
    buttons.forEach((b,i)=>{
      const {record:r,step}=pages[sheet*length+i];
      const name=r.done?r.assisted?"mit Hilfe gelöst":"gelöst":r.seen?"Lösung angesehen":r.hint?"Hinweis gelesen":"";
      b.setAttribute("aria-label","Aufgabe "+(i+1)+" · "+step.title+(name?" · "+name:""));
      b.setAttribute("aria-current",String(position===i));
      if(r.done)b.dataset.done=r.assisted?"assisted":"solo";
      else delete b.dataset.done;
    });
    selector.value=String(sheet);
    const detour=origin!==undefined;
    back.hidden=position===0||detour;
    previous.hidden=!detour;
    onward.hidden=detour||position===length-1||record.done;
    forward.hidden=detour||position!==length-1;
  }

  function build(entry){
    const {step,index,record}=entry;
    const heading=el("h2",{tabindex:"-1"},step.title);
    const main=el("div",{class:"case"},heading,el("p",{class:"question"},step.question));
    const image=el("div",{class:"illustration"});
    const task=el("div",{class:"entries"});
    const form=el("form",{novalidate:"",class:"workpad"},main,image,task);
    const actions=el("div",{class:"actions"});
    const note=el("div",{class:"result",tabindex:"-1"});
    const help=el("div",{class:"hint"});
    const submit=el("button",{type:"submit",class:"primary"},"Prüfen");
    const ask=button("Hinweis",()=>{
      entry.help();ui.sound.act("show");sync();announce(live,step.hint);
      help.scrollIntoView({block:"nearest"});reveal.focus({preventScroll:true});
    },"light");
    const reveal=button("Lösungsweg ansehen",()=>{
      entry.help(true);ui.sound.act("paper");sync(true);
    },"book");
    const inputs=step.fields.map(f=>fieldView(f,"a"+index+"-"+f.id,edit));
    const values=()=>Object.fromEntries(inputs.map((node,i)=>[step.fields[i].id,node.read()]));
    actions.append(submit,ask);
    help.append(el("p",{},step.hint),reveal);
    for(const [i,input] of inputs.entries()){
      if(step.fields[i].compact)input.node.classList.add("paired");
    }
    task.append(...inputs.map(f=>f.node),actions,help);
    form.append(note);

    function edit(){
      entry.edit(values());
      sync();
    }
    function sync(focus=false){
      const {done,seen,hint,assisted,last}=record;
      const show=done||seen;
      actions.hidden=done;
      ask.hidden=hint;
      help.hidden=!hint||show;
      note.hidden=!show;
      inputs.forEach((input,i)=>input.mark(last?.evidence[i]));
      status();
      form.classList.toggle("explained",show);
      view?.request();
      note.replaceChildren();
      if(!show)return;
      const mark=seen?"Zum Vergleichen":assisted?"Mit Hilfe gezeigt":"Selbstständig gezeigt";
      note.classList.toggle("comparison",seen);
      note.append(el("strong",{},mark));
      note.append(el("p",{},step.solution));
      if(step.bridge)note.append(el("p",{class:"bridge"},step.bridge));
      if(seen)note.append(el("p",{class:"notice"},"Du kannst deine Antwort noch bearbeiten und prüfen."));
      const options=el("div",{class:"actions"});
      if(origin===undefined){
        if(entry.position+1<length)options.append(button("Nächste Aufgabe",()=>visit(index+1),"next","primary continue"));
        else if(entry.sheet+1<sheets.length)options.append(button("Neues Blatt",()=>visit((entry.sheet+1)*length),"plus"));
      }
      const target=similar(index);
      if(assisted&&origin===undefined&&target!==undefined)
        options.append(button("Ähnliche Aufgabe ohne Hilfe",()=>visit(target,true,index)));
      if(options.childElementCount)note.append(options);
      if(focus){
        note.focus({preventScroll:true});
        const target=matchMedia("(max-width:760px)").matches?image:note;
        target.scrollIntoView({block:"start"});announce(live,mark);
      }
    }
    form.addEventListener("submit",event=>{
      event.preventDefault();
      if(record.done)return;
      const answer=entry.check(values());
      if(record.done){
        ui.sound.act(entry.position===length-1?"close":"check");
        sync(true);
      }else{
        sync();
        if(import.meta.six&&answer.evidence[answer.pending].state==="retry")ui.sound.act("again");
        inputs[answer.pending].focus();
        announce(live,answer.evidence[answer.pending].message);
      }
    });
    return {form,heading,image,sync};
  }
  const panels=[];
  function visit(index,focus=true,from){
    if(!pages[index]||current?.index===index)return;
    view?.destroy();view=undefined;
    if(current)panels[current.index].image.replaceChildren();
    current=pages[index];origin=from;
    const {sheet,position,step}=current;
    slots[sheet]=position;
    root.dataset.step=index+1;
    ui.aim.intent.textContent=sheets[sheet].intent??opening;
    ui.aim.open(position===0);
    const panel=panels[index]??=build(current);
    problem.replaceChildren(panel.form);
    view=illustration(step.clip,{container:panel.image,record:current.record,ui});
    panel.sync();
    host.mark(index);
    if(focus){
      ui.sound.act("turn",{level:.46});
      panel.heading.focus({preventScroll:true});
      root.scrollIntoView({block:"start"});
      announce(live,sheets[sheet].name+" · Aufgabe "+(position+1)+" von "+length);
    }
  }
  visit(0,false);
  host.listen(i=>visit(i));
}
