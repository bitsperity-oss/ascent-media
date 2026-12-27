import "./coordinates.css";
import { el,button } from "../stage/dom.js";
import { picture } from "../view/picture.js";
import { coordinateWindow } from "../view/system.js";
import { pair,asPoint } from "../models/coordinates.js";
import { polynomial } from "../core/expression.js";
import { decimal } from "../view/plot.js";
import { dot,label,line,polygon } from "../view/draw.js";

export function point(id,name,expected,{wrong,...props}={}){
  const solution=expected.map(x=>polynomial(String(x))[0]);
  return {type:"pair",id,label:name,placeholder:"x | y",...props,check(text){
    const value=pair(text);
    const i=value.findIndex((x,i)=>!x.equals(solution[i]));
    return i===-1?true:(typeof wrong==="function"?wrong(value,i):wrong??"Prüfe die "+(i?"y":"x")+"-Koordinate.");
  }};
}

// One source of truth for keyboard, pointer, chart and feedback. Fields
// live in the regular worksheet, so evidence survives revisiting a step.
export function coordinates({grid,targets,axes,alt,step=1,paper="linen",connect=false,underlay,overlay}){
  return ({container,record})=>{
    const canvas=el("canvas",{role:"img","aria-label":alt,class:"coord-plane"});
    const tray=el("div",{class:"coord-index"});
    const form=container.closest(".content").querySelector("form:not([hidden])");
    const inputs=targets.map(({id})=>form.querySelector('[name$="-'+id+'"]'));
    const read=()=>inputs.map(f=>asPoint(f.value));
    const visible=q=>q&&q[0]>=grid.x0&&q[0]<=grid.x1&&q[1]>=grid.y0&&q[1]<=grid.y1;
    const abort=new AbortController();
    let active=0;
    const buttons=targets.map(({id,name=id},i)=>{
      const b=button(name,()=>choose(i));
      inputs[i].addEventListener("focus",()=>choose(i),{signal:abort.signal});
      tray.append(b);
      return b;
    });
    function choose(i){
      active=i;
      buttons.forEach((b,j)=>b.setAttribute("aria-pressed",String(j===i)));
      view.request();
    }
    function paint(frame){
      const {ctx,p}=frame;
      const coords=read();
      coordinateWindow(ctx,p,grid,axes);
      underlay?.(frame,coords);
      if(connect&&coords.every(visible)){
        const path=coords.map(q=>grid.point(...q));
        if(connect==="closed")polygon(ctx,path,p.mark+"1f",p.mark,3);
        else line(ctx,path,p.mark,3);
      }
      coords.forEach((q,i)=>{
        if(!visible(q))return;
        const [x,y]=grid.point(...q);
        if(i===active)dot(ctx,x,y,15,p.mark+"25");
        dot(ctx,x,y,7,p.mark,p.paper,2);
        const {id,name=id,offset=[17,-19]}=targets[i];
        label(ctx,name,x+offset[0],y+offset[1],{color:p.mark,size:24,weight:600});
      });
      overlay?.(frame,coords);
    }
    container.append(canvas,tray);
    const view=picture(canvas,()=>({paint,paper,model:record}));
    choose(0);
    canvas.onclick=e=>{
      const b=canvas.getBoundingClientRect();
      const scale=Math.min(b.width/760,b.height/400);
      const q=grid.model(380+(e.clientX-b.left-b.width/2)/scale,200+(e.clientY-b.top-b.height/2)/scale)
        .map(n=>Math.round(n/step)*step);
      if(!visible(q))return;
      const field=inputs[active];
      field.value=q.map(x=>decimal(x,8)).join(" | ");
      field.dispatchEvent(new Event("input",{bubbles:true}));
      const next=read().findIndex(q=>!q);
      if(next!==-1)choose(next);
    };
    return {request:view.request,destroy(){abort.abort();view.destroy();}};
  };
}
