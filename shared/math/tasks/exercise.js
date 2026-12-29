import "./exercise.css";
import "../stage/illustration.css";
import "../stage/detail.css";
import "../stage/formula-reader.css";
import { el,button,announce } from "../stage/dom.js";
import { mount } from "../stage/mount.js";
import { fieldView } from "./fields.js";
import { evaluate } from "./answer.js";
import { illustration } from "../stage/illustration.js";
import { stillDrawing } from "../models/solution-clip.js";

// Steps stay in this document. The host sees only the optional position in the work.
export function exercise({lead,steps,decoration=true,ending,layout=""}) {
  const ui=mount({lead,layout:"exercise "+layout,decoration});
  const {root,content,tools,host,forward}=ui;
  const state=steps.map(()=>({assisted:false,done:false,self:false,attempts:0,values:{}}));
  const path=el("ol",{class:"path","aria-label":"Aufgaben"});
  const live=el("div",{role:"status",class:"sr"});
  const panels=[];
  const dots=steps.map((step,i)=>{
    const dot=el("li",{},step.tag??String(i+1));
    path.append(dot);
    return dot;
  });
  const challenge=el("div",{class:"problem"});
  const picturePane=el("div",{class:"illustration"});
  content.append(picturePane,challenge);
  if(steps.length>1) root.querySelector("header").append(path);
  root.append(live);
  let n=-1,view;
  const back=button("Zurück",()=>visit(n-1),"back");
  const onward=button("Weiter",()=>visit(n+1),"next","continue primary");
  tools.append(back);
  ui.foot.insertBefore(onward,forward);
  const prompt=i=> i<steps.length?"Aufgabe "+(i+1)+" von "+steps.length : "Ende";

  function visit(index,focus=true) {
    if(index<0||index>=steps.length||n===index) return;
    if(import.meta.six&&n>=0)ui.sound.stop();
    if(n>=0) panels[n].form.hidden=true;
    view?.destroy?.();
    view=undefined;
    n=index;
    root.dataset.step=n+1;
    ui.aim.open(n===0);
    const step=steps[n], record=state[n];
    const pane=panels[n]??=create(n);
    pane.form.hidden=false;
    picturePane.replaceChildren();
    picturePane.hidden=!(step.paint||step.widget);
    content.classList.toggle("single",picturePane.hidden);
    if(step.widget){
      view=step.widget({container:picturePane,record,update:pane.update,ui});
    } else if(step.paint){
      view=illustration(stillDrawing(step),{container:picturePane,record,ui});
    }
    dots.forEach((d,i)=>d.setAttribute("aria-current",String(n===i)));
    back.hidden=n===0;
    onward.hidden=n===steps.length-1;
    forward.hidden=!onward.hidden;
    onward.replaceChildren(record.done?"Nächster Schritt":"Überspringen");
    onward.className=record.done?"primary":"skip";
    host.mark(n);
    if(focus) {
      pane.heading.focus({preventScroll:true});
      root.scrollIntoView({block:"start"});
      announce(live,prompt(n));
    }
  }
  function create(index) {
    const step=steps[index], record=state[index];
    const form=el("form",{novalidate:"",class:"workpad"});
    const heading=el("h2",{tabindex:"-1"},step.title);
    const prompt=el("p",{class:"question"},step.question??"");
    const note=el("div",{class:"result",tabindex:"-1"});
    const controls=el("div",{class:"actions"});
    const helpText=el("p",{class:"hint"});
    const answers=()=>({...record.values,...Object.fromEntries(inputs.map((f,i)=>[step.fields[i].id,f.read()]))});
    let reads=[];
    function update(key,value){
      // Revising after a displayed solution, even by switching proof mode,
      // starts a supported attempt. Other steps keep their own history.
      if(!note.hidden) record.assisted=true;
      if(value!==undefined) record.values[key]=value;
      record.values=answers();
      reads.forEach((keys,i)=>{
        if(key===undefined||keys.has(key))inputs[i].mark();
      });
      record.last=null;
      note.classList.remove("issue");
      note.replaceChildren();
      note.hidden=true;
      if(record.done) {
        record.done=false;
        record.self=false;
        dots[index].removeAttribute("data-done");
        onward.replaceChildren("Überspringen");
        onward.className="skip";
      }
      submit.hidden=false;
      view?.request?.();
    }
    const inputs=step.fields.map((f,i)=>fieldView(f,"a"+index+"-"+f.id,update));
    const submit=el("button",{type:"submit",class:"primary"},step.checkLabel??"Prüfen");
    const hint=button("Hinweis",()=>{
      ui.sound.act("show");
      record.assisted=true;
      helpText.hidden=false;
      helpText.textContent=step.hint;
      hint.hidden=true;
      announce(live,step.hint);
      view?.request?.();
    },"light");
    const compare=button("Lösung vergleichen",()=>review(true));
    compare.hidden=true;
    helpText.hidden=true;
    note.hidden=true;
    controls.append(submit);
    if(step.hint) controls.append(hint);
    controls.append(compare);
    form.append(heading,prompt,...inputs.map(x=>x.node),controls,helpText,note);
    challenge.append(form);
    function done(self=false){
      ui.sound.act(self?"compare":index===steps.length-1?"close":"check");
      note.classList.remove("issue");
      record.done=true;
      record.self=self;
      submit.hidden=true;
      compare.hidden=true;
      hint.hidden=true;
      note.hidden=false;
      dots[index].dataset.done=self?"self":record.assisted?"assisted":"solo";
      const result=self ? "Selbst geprüft" : record.assisted?"Mit Hilfe gezeigt":"Selbstständig gezeigt";
      note.replaceChildren(el("strong",{},result), el("p",{},step.success??step.solution));
      if(index===steps.length-1 && ending) note.append(el("p",{},ending));
      if(index<steps.length-1){
        const next=button("Nächster Schritt",()=>visit(index+1),"next","primary continue");
        note.append(next);
        onward.replaceChildren("Nächster Schritt");
        onward.className="primary";
      }
      note.focus();
      announce(live,result);
      view?.request?.();
    }
    function review(given) {
      ui.sound.act("paper");
      note.classList.remove("issue");
      if(given) record.assisted=true;
      compare.hidden=true;
      submit.hidden=true;
      note.hidden=false;
      note.replaceChildren(el("strong",{},"Zum Vergleichen"),el("p",{},step.solution));
      const self=step.criteria??["Ich kann jeden Schritt meiner Antwort anhand der Lösung begründen."];
      const checks=self.map(text=>{
        const c=el("input",{type:"checkbox",onchange:()=>accept.disabled=!checks.every(k=>k.checked)});
        note.append(el("label",{class:"option"},c,el("span",{},text)));
        return c;
      });
      const accept=button("Selbstprüfung abschließen",()=>done(true),null,"primary");
      accept.disabled=true;
      const again=button("Überarbeiten",()=>{
        record.assisted=true;
        update();
        inputs[0]?.focus();
      });
      note.append(el("div",{class:"actions"},again,accept));
      note.focus();
    }
    form.addEventListener("submit",event=>{
      event.preventDefault();
      record.values=answers();
      record.attempts++;
      const result=evaluate(step.fields,record.values);
      reads=result.reads;
      record.last=result;
      inputs.forEach((input,i)=>input.mark(result.evidence[i]));
      if(step.validate){
        const issue=step.validate(record.values,record);
        if(issue){
          if(import.meta.six)ui.sound.act("again");
          note.classList.add("issue");
          record.assisted=true;
          note.replaceChildren(issue);
          note.hidden=false;
          note.focus();
          announce(live,issue);
          view?.request?.();
          return;
        }
      }
      if(result.pending===-1 && step.manual?.(record.values)) return review(false);
      if(result.accepted) return done();
      if(result.pending===-1 && result.manual) return review(false);
      const err=result.evidence[result.pending];
      // Focus goes to the first issue. Feedback is visible for every field.
      if(result.evidence.some(v=>v.state==="retry")) record.assisted=true;
      if(import.meta.six&&err.state==="retry")ui.sound.act("again");
      compare.hidden=err.state==="empty" || (record.attempts<2 && err.state!=="unsupported");
      inputs[result.pending].focus();
      announce(live,err.message);
      view?.request?.();
    });
    return {form,heading,update};
  }
  visit(0,false);
  host.listen(i=>visit(i));
  return {ui,visit,state};
}
