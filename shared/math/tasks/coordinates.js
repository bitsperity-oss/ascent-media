import "./coordinates.css";
import { el,button } from "../stage/dom.js";
import { picture } from "../view/picture.js";
import { figurePoint } from "../stage/stroke.js";
import { pointLoupe } from "./point-loupe.js";
import { pointGrid } from "../models/point-grid.js";
import { coordinateNames } from "../models/point-names.js";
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
export function coordinates({grid,targets,axes,alt,step=1,paper="linen",connect=false,landmarks=[],paths=[],avoid=[],underlay,overlay}){
  const raster=pointGrid(grid,step);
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
    let zoom;
    const lens=button("Punkt mit Lupe setzen",open,"loupe","round pin-open");
    lens.setAttribute("aria-haspopup","dialog");
    tray.append(lens);
    function choose(i){
      active=i;
      const label=(targets[i].name??targets[i].id)+" mit Lupe setzen";
      lens.title=label;
      lens.setAttribute("aria-label",label);
      buttons.forEach((b,j)=>b.setAttribute("aria-pressed",String(j===i)));
      view.request();
    }
    const reference=paths.map(path=>path.map(q=>grid.point(...q)));
    function paint(frame,draft){
      const {ctx,p}=frame;
      const coords=read();
      if(draft){
        coords[active]=draft;
        const text=draft.map(x=>decimal(x,8)).join(" | ");
        const values={...frame.model.values,[targets[active].id]:text};
        frame={...frame,model:{...frame.model,values,done:false}};
      }
      coordinateWindow(ctx,p,grid,axes);
      underlay?.(frame,coords);
      const entries=coords.flatMap((at,i)=>{
        if(!visible(at))return [];
        const {id,name=id}=targets[i];
        return [name+" bei "+inputs[i].value.trim()];
      });
      const description=entries.length?alt+" Eingezeichnet sind "+entries.join(", ")+".":alt;
      if(!draft&&canvas.getAttribute("aria-label")!==description)canvas.setAttribute("aria-label",description);
      const lines=reference.slice();
      if(connect&&coords.every(visible)){
        const path=coords.map(q=>grid.point(...q));
        if(connect==="closed"){
          polygon(ctx,path,p.mark+"1f",p.mark,3);
          lines.push([...path,path[0]]);
        }else{
          line(ctx,path,p.mark,3);
          lines.push(path);
        }
      }
      const pins=landmarks.map(pin=>({tone:"other",...pin}));
      coords.forEach((at,i)=>{
        if(visible(at))pins.push({...targets[i],at,tone:"mark",active:i===active});
      });
      const edges=lines.flatMap(path=>path.slice(1).map((b,i)=>[path[i],b]));
      const names=coordinateNames(grid,pins,{edges,avoid});
      const points=pins.map(pin=>grid.point(...pin.at));
      for(const [i,pin] of pins.entries()){
        const [x,y]=points[i], [u,v]=names[i].box;
        if(Math.hypot(u-x,v-y)>40)line(ctx,[[x,y],[u,v]],p[pin.tone],1.5);
      }
      for(const [i,pin] of pins.entries()){
        const [x,y]=points[i],ink=p[pin.tone];
        if(pin.active)dot(ctx,x,y,15,ink+"25");
        const shared=points.some(([x1,y1],j)=>j>i&&x===x1&&y===y1);
        const filled=pin.fill&&!shared;
        dot(ctx,x,y,shared?12:pin.r??7,filled?p[pin.fill]:ink,filled?ink:p.paper,2);
      }
      overlay?.(frame,coords);
      for(const [i,{id,name=id,tone}] of pins.entries()){
        const [x,y]=names[i].box;
        label(ctx,name,x,y,{color:p[tone],size:24,weight:600,halo:p.paper});
      }
    }
    container.append(canvas,tray);
    const view=picture(canvas,()=>({paint,paper,model:record}));
    choose(0);
    function commit(q){
      if(!visible(q))return;
      const field=inputs[active];
      const text=q.map(x=>decimal(x,8)).join(" | ");
      // Do not discard an exact expression or its evidence when the
      // learner deliberately returns to the point already on the grid.
      const current=field.value.trim();
      let same=current===text;
      if(current&&!same)try{
        const before=pair(current);
        same=pair(text).every((v,i)=>v.equals(before[i]));
      }catch{ /* Replace the unfinished pair with this selection. */ }
      if(!same){
        field.value=text;
        field.dispatchEvent(new Event("input",{bubbles:true}));
      }
      const next=read().findIndex(q=>!q);
      if(next!==-1)choose(next);
    }
    function open(){
      if(zoom?.open)return;
      const q=read()[active],{id,name=id}=targets[active];
      zoom=pointLoupe({grid,raster,paint,paper,record,alt,name,initial:visible(q)?q:undefined,
        written:inputs[active].value.trim(),commit});
    }
    canvas.onclick=e=>commit(raster.hit(figurePoint(canvas.getBoundingClientRect(),e)));
    return {request:view.request,destroy(){zoom?.close();abort.abort();view.destroy();}};
  };
}
