import { el,button } from "../stage/dom.js";
import { picture } from "../view/picture.js";
import { decimal } from "../view/plot.js";
import { axes3,planeGrid,spot3,shadows3 } from "../view/space.js";
import { readTriple,float3 } from "../models/triple.js";
import { shadow3 } from "../models/space-frame.js";
import { clamp } from "../core/numbers.js";
import "./coordinates.css";
import "./space-points.css";

// Authoritative answers are text triples. Gestures fill exactly those
// fields. A held component (z by default) fixes the plane before the
// projection can be inverted. Never infer a third number from a pixel.
export function spacePoints({frame:c,targets,alt,step=1,axes={},before,after,paper="linen",showPlanes=true}){
  if(!(step>0&&Number.isFinite(step))||!targets.length)throw Error("Raster und Punktliste prüfen");
  const visible=q=>q&&q.every((x,j)=>x>=c.box[j][0]&&x<=c.box[j][1]);
  return ({container,record})=>{
    const canvas=el("canvas",{role:"img","aria-label":alt,class:"coord-plane"});
    const tray=el("div",{class:"coord-index"});
    const form=container.closest(".content").querySelector("form:not([hidden])");
    const inputs=targets.map(({id})=>form.querySelector('[name$="-'+id+'"]'));
    const read=()=>inputs.map(i=>{try{return float3(readTriple(i.value));}catch{return null;}});
    let active=0,held;
    const axis=()=>targets[active].axis??2;
    const value=()=>targets[active].fixed??(held*step);
    const scale=el("input",{type:"range",step:1,"aria-label":"Zeichenhöhe"});
    const display=el("span");
    const controls=el("label",{class:"space-control"},display,scale);
    const abort=new AbortController();
    const keys=targets.map(({name},i)=>{
      const b=button(name,()=>choose(i));
      inputs[i].addEventListener("focus",()=>choose(i),{signal:abort.signal});
      inputs[i].addEventListener("input",()=>{if(i===active)choose(i);},{signal:abort.signal});
      tray.append(b);
      return b;
    });
    function choose(index){
      active=index;
      const j=axis(),[lo,hi]=c.box[j],q=read()[active];
      const min=Math.ceil(lo/step),max=Math.floor(hi/step);
      held=clamp(Math.round((q?.[j]??targets[active].start??0)/step),min,max);
      scale.min=min;scale.max=max;scale.value=held;
      controls.hidden=targets[index].fixed!==undefined;
      keys.forEach((b,i)=>b.setAttribute("aria-pressed",String(i===index)));
      sync();
    }
    function sync(){
      display.textContent=targets[active].name+" · "+"xyz"[axis()]+" = "+decimal(value());
      scale.setAttribute("aria-valuetext",display.textContent);
      const positions=read().map((q,i)=>targets[i].name+(q?" bei "+q.map(x=>decimal(x)).join(" | "):" offen"));
      canvas.setAttribute("aria-label",alt+" "+positions.join(". ")+". "+display.textContent);
      view.request();
    }
    function write(q){
      if(!visible(q))return;
      const field=inputs[active];
      field.value=q.map(x=>decimal(x,9)).join(" | ");
      field.dispatchEvent(new Event("input",{bubbles:true}));
    }
    scale.oninput=()=>{
      held=scale.valueAsNumber;
      const q=read()[active];
      if(q)write(shadow3(q,axis(),value()));
      sync();
    };
    canvas.onclick=e=>{
      const r=canvas.getBoundingClientRect(),s=Math.min(r.width/760,r.height/400);
      const pos=[(e.clientX-r.left-r.width/2)/s+380,(e.clientY-r.top-r.height/2)/s+200];
      const q=c.coords(pos,axis(),value());
      if(q)write(q.map((x,j)=>j===axis()?value():Math.round(x/step)*step));
    };
    function paint(frame){
      const {ctx,p}=frame,v=read().map(x=>visible(x)?x:null);
      if(showPlanes)planeGrid(ctx,p,c,axis(),{level:value(),fill:p.grid,edge:p.ink+"70"});
      axes3(ctx,p,c,{labels:true,...axes});
      before?.(frame,v,active);
      if(v[active])shadows3(ctx,p,c,v[active],{r:4});
      for(const [i,q] of v.entries())if(q){
        const {name,offset,ink}=targets[i];
        spot3(ctx,p,c,q,{name,offset,ink:ink??(i===active?p.mark:p.ink),r:i===active?9:6.5});
      }
      after?.(frame,v,active);
    }
    container.append(canvas,tray,controls);
    const view=picture(canvas,()=>({paint,paper,model:record}));
    choose(0);
    return {request:sync,destroy(){abort.abort();view.destroy();}};
  };
}
