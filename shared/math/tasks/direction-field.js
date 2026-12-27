import { plane } from "../models/plane.js";
import { arrow,box,line,label,dot } from "../view/draw.js";
import { directions } from "../view/directions.js";
import { decimal } from "../view/plot.js";
import { el,button } from "../stage/dom.js";
import { handles } from "./handles.js";
import "./direction-field.css";

// Each row of an autonomous field has one unknown slope. The large
// handle and the printed arrows share the ratio of the two axes. The
// active row is a navigation choice and never counts as an answer.
export function directionField({levels,span=40,parts=2,max=3,initial=1,alt,paper="tide"}){
  if(!(levels.length>1&&levels.length<=6&&levels.every((b,i)=>Number.isFinite(b)&&(!i||b>levels[i-1]))&&
    Number.isSafeInteger(parts)&&parts>0&&Number.isSafeInteger(max*parts)&&max>0))throw RangeError("Feldzeilen prüfen");
  const g=plane([0,span],[levels[0],levels.at(-1)],[73,61,395,265]);
  const times=Array.from({length:7},(_,i)=>(i+.5)*span/7);
  const x=551,y=195,reach=Math.min(129,105*g.sx/(max*g.sy)),k=reach*g.sy/g.sx/parts;
  const controls=levels.map((B,i)=>({key:"rate"+i,label:"B = "+B,min:-parts*max,max:parts*max,start:initial,
    format:n=>decimal(n/parts)}));
  const read=v=>controls.map(c=>(v[c.key]??c.start)/parts);
  function widget(args){
    const {record,container}=args;
    const nav=el("div",{class:"field-rows",role:"group","aria-label":"Bestand B wählen"});
    let active=record.fieldIndex??0;
    const buttons=levels.map((B,i)=>button(String(B),()=>select(i)));
    buttons.forEach((b,i)=>b.setAttribute("aria-label","Zeile "+levels[i]));
    nav.append(...buttons);
    function select(i){
      active=record.fieldIndex=i;
      buttons.forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));
      rows.forEach((row,j)=>row.hidden=j!==i);
      view.request();
    }
    const tip=v=>[x+reach,y-k*v[controls[active].key]];
    const view=handles({controls,paper,axes:"y",alt,
      describe:v=>read(v).map((u,i)=>"Bei "+levels[i]+" ist die Steigung "+decimal(u)).join(". "),
      points:v=>[
        {at:tip(v),pick:(u,w)=>u>500?{[controls[active].key]:(y-w)/k}:{}},
        ...levels.flatMap((B,j)=>[35,185,334,454].map(u=>({at:[u,g.y(B)],pick:()=>{select(j);return {};}})))],
      paint({ctx,p,model}){
        const values=read(model.positions);
        const row=levels[active],pos=g.y(row);
        box(ctx,12,pos-22,475,44,p.glow+"9f",13);
        arrow(ctx,[68,350],[476,350],p.ink,2.4,11);
        label(ctx,"t",490,348,{color:p.ink,size:25});
        label(ctx,"B",39,22,{color:p.ink,size:24});
        for(const [i,B] of levels.entries()){
          label(ctx,String(B),39,g.y(B),{color:p.ink,size:23,weight:i===active?650:500});
          line(ctx,[g.point(0,B),g.point(span,B)],p.grid,1.3,[5,6]);
        }
        for(const a of [0,.5,1]){
          const u=g.x(a*span);
          line(ctx,[[u,344],[u,355]],p.ink,2);
          label(ctx,decimal(a*span),u,376,{size:21,color:p.ink});
        }
        directions(ctx,p,g,{levels,times,rate:B=>values[levels.indexOf(B)],length:42,
          ink:B=>B===row?p.mark:p.other,width:3.1});
        box(ctx,505,14,243,374,p.ink,22);
        label(ctx,"B = "+row,626,50,{color:p.paper,size:27});
        const T=tip(model.positions);
        for(let i=-parts*max;i<=parts*max;i++)
          line(ctx,[[x+reach-4,y-i*k],[x+reach+9,y-i*k]],p.paper+"90",1.6);
        line(ctx,[[x-14,y],[x+reach+15,y]],p.paper+"aa",2.5,[6,6]);
        line(ctx,[[x+reach,y-105],[x+reach,y+105]],p.paper+"8f",2);
        line(ctx,[[x,y],T],p.glow,5);
        dot(ctx,x,y,6,p.paper);
        dot(ctx,...T,17,p.glow,p.paper,2.5);
        label(ctx,"↕",...T,{color:p.ink,size:24,weight:600});
        label(ctx,"B′ = "+decimal(values[active]),626,347,{color:p.paper,size:29});
      }
    })(args);
    const rows=[...container.querySelectorAll(".adjust-row")];
    rows[0].before(nav);
    select(active);
    return view;
  }
  return {widget,read,g};
}
