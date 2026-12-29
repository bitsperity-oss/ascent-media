import { el,button,announce } from "../../shared/math/stage/dom.js";
import { fieldView } from "../../shared/math/tasks/fields.js";
import { illustration } from "../../shared/math/stage/illustration.js";
import { primerClip } from "./primer/clip.js";

export const states={open:"Offen",practice:"In Arbeit",viewed:"Lösung angesehen",assisted:"Mit Hilfe gelöst",solo:"Selbstständig gelöst"};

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

// The prerequisite probes and the later transfer cards share one feedback loop.
export function responseForm({spec,state,desk,proceed,follow,step=false,report=()=>{}}){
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
  controls.append(submit,help,compare);
  form.append(...fields.map(f=>f.node),controls,hint,live,result,proceed);
  figure.hidden=!spec.picture;
  let picture;
  function sync(){
    report();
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
        el("h4",{},follow),el("p",{},spec.transfer));
      if(spec.sample){
        // A spoken or sketched answer is for comparison, never a scored field.
        result.append(el("details",{},el("summary",{},"Mit einem Beispiel vergleichen"),el("p",{},spec.sample)));
      }
    }else result.replaceChildren();
    if(step)proceed.textContent=state.shown?"Nächste Frage →":"Frage überspringen →";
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
      if(!result.isConnected||result.hidden)return;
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
    if(verdict.evidence[i].state==="retry")desk.retry?.();
    fields[i].focus();
    announce(live,verdict.evidence[i].message);
  };
  return {form,figure,mount(){picture=mountPicture(spec,state,figure);sync();},destroy(){picture?.destroy();}};
}
