import { el,button } from "../stage/dom.js";
import { picture } from "../view/picture.js";
import { clamp } from "../core/numbers.js";
import { transitions } from "../core/transitions.js";
import "./specimens.css";

// Compare completed trials, keeping the adjustable clock discrete in
// model time. A temporary tween only joins the two rendered positions.
export function specimens({levels,initial=0,history=[],measure,paint,alt,stepText,levelText=String,
  variable="Teilung",period="Zeit",finish="Zum Ende",capture="Festhalten",paper="night"}){
  if(!levels.length||levels.some(n=>!Number.isSafeInteger(n)||n<1)||!levels[initial])
    throw RangeError("Stufen prüfen");
  return ({container,ui,record,update})=>{
    const canvas=el("canvas",{role:"img",class:"specimen-view"});
    const dial=(name,min,max)=>el("input",{type:"range","aria-label":name,min,max,step:1});
    const count=dial(variable,0,levels.length-1),clock=dial(period,0,levels[initial]);
    const nText=el("output",{}),tText=el("output",{});
    const tray=el("div",{class:"specimen-pad"});
    const row=(name,input,readout)=>el("label",{},el("span",{},name),input,readout);
    let {i=initial,k=levels[i],kept=history}=record.values.specimen??{};
    const full=()=>levels[i],height=()=>measure(full(),k);
    const tween=transitions({value:height()});
    const view=picture(canvas,t=>{
      const reduced=ui.calm.matches,{value,moving}=tween.sample(t,reduced);
      return {playing:moving,reduced,paint,paper,model:{value:value.value,n:full(),k,kept,moving}};
    });
    function time(j){
      k=clamp(Math.round(j),0,full());
      sync();
    }
    function choose(j){
      const fraction=k/full();
      i=clamp(j,0,levels.length-1);
      k=Math.round(fraction*full());
      sync();
    }
    const last=button(finish,()=>time(full()),"next");
    const save=button(capture,()=>{
      if(k!==full())return;
      kept=[...kept.filter(s=>s.n!==full()),{n:full(),height:height()}].slice(-2);
      i=Math.min(i+1,levels.length-1);
      k=0;
      sync();
    },"plus","primary");
    function sync(){
      const n=full(),text=stepText(k,n),description=alt(n,k,kept);
      clock.max=n;clock.value=k;count.value=i;
      tText.textContent=text;nText.textContent=levelText(n);
      last.disabled=k===n;save.disabled=k!==n;
      count.setAttribute("aria-valuetext",levelText(n));clock.setAttribute("aria-valuetext",text);
      canvas.setAttribute("aria-label",description);
      update("specimen",{i,k,kept});
      tween.change("value",height(),performance.now(),ui.calm.matches?0:340);
      view.request();
    }
    const move=e=>{
      const b=canvas.getBoundingClientRect();
      time(full()*clamp((.81-(e.clientY-b.y)/b.height)/.67));
    };
    canvas.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0)return;
      canvas.setPointerCapture(e.pointerId);move(e);
    };
    canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId))move(e);};
    count.oninput=()=>choose(count.valueAsNumber);
    clock.oninput=()=>time(clock.valueAsNumber);
    tray.append(row(variable,count,nText),row(period,clock,tText),el("div",{},last,save));
    container.append(canvas,tray);
    ui.calm.addEventListener("change",sync);sync();
    return {request:sync,destroy(){view.destroy();ui.calm.removeEventListener("change",sync);}};
  };
}
