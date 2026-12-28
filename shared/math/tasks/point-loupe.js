import "./point-loupe.css";
import { el,button } from "../stage/dom.js";
import { openDetail } from "../stage/detail.js";
import { tapInPicture } from "../stage/aim.js";
import { decimal } from "../view/plot.js";
import { line,dot } from "../view/draw.js";

const directions=[
  ["ArrowLeft","Links",-1,0,"back"],["ArrowRight","Rechts",1,0,"next"],
  ["ArrowDown","Unten",0,-1,"next"],["ArrowUp","Oben",0,1,"next"]
];
const pair=q=>q.map(v=>decimal(v,8)).join(" | ");

// This tool owns only a draft. It cannot submit the work, mark a hint
// as read, or overwrite a typed fraction on Escape. Confirmation takes
// the same route as placing a point in the small drawing.
export function pointLoupe({grid,raster,paint,paper,record,alt,name,initial,written,commit}){
  const middle=[(grid.x0+grid.x1)/2,(grid.y0+grid.y1)/2];
  let cursor=initial??raster.nearest(middle),changed=false;
  const normal=q=>grid.point(...q).map((z,i)=>z/(i?400:760));
  const output=el("output",{"aria-label":"Vorschau für "+name});
  const apply=button("Setzen",()=>{
    if(!changed||!dialog.open)return;
    dialog.close();
    commit(cursor);
  },"check","pin-apply");
  const arrows=directions.map(([key,title,dx,dy,glyph])=>{
    const b=button("Nach "+title.toLowerCase(),()=>nudge(dx,dy),glyph,"round pin-arrow");
    b.dataset.key=key;
    return b;
  });
  const steps=el("div",{class:"pin-shift"},...arrows);
  const controls=el("div",{class:"pin-controls"},
    el("div",{class:"pin-read"},output,el("span",{},"Schritt "+decimal(raster.step,8))),
    el("div",{class:"pin-actions"},steps,apply));
  let refresh;
  function sync(){
    const mark=name+" ("+pair(cursor)+")";
    if(initial&&!changed){
      // A typed fraction may sit between two grid positions. Until
      // the first actual move show exactly what was entered.
      const source=written.length>22?"wie eingegeben":written;
      output.textContent=name+" · "+source;
    }else output.textContent=mark;
    apply.disabled=!changed;
    for(const [i,[,,dx,dy]] of directions.entries()){
      const q=raster.shift(cursor,dx,dy);
      arrows[i].disabled=q.every((v,j)=>v===cursor[j]);
    }
  }
  function draft(q,follow){
    if(!q)return;
    cursor=q;changed=true;
    sync();
    refresh(follow?normal(cursor):undefined);
  }
  function nudge(dx,dy){
    const q=raster.shift(cursor,dx,dy);
    if(q.some((v,i)=>v!==cursor[i]))draft(q,true);
  }
  function connect({canvas,port,redraw}){
    refresh=redraw;
    port.classList.add("pin-view");
    const stop=tapInPicture(port,canvas,point=>draft(raster.hit(point),false));
    function navigate(event){
      if(event.altKey||event.metaKey||event.ctrlKey||event.shiftKey)return;
      const direction=directions.find(([key])=>event.key===key);
      if(direction)nudge(direction[2],direction[3]);
      else if(event.key==="Enter"&&!apply.disabled)apply.click();
      else return;
      event.stopPropagation();
      event.preventDefault();
    }
    port.addEventListener("keydown",navigate);
    return ()=>{stop();port.removeEventListener("keydown",navigate);};
  }
  function scene(frame){
    paint(frame,changed?cursor:undefined);
    const {ctx,p}=frame;
    const [x,y]=grid.point(...cursor);
    // A hollow cursor is different from the solid points already set.
    const color=p.ink;
    for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){
      const segment=[[x+u*13,y+v*13],[x+u*22,y+v*22]];
      line(ctx,segment,p.paper,6);
      line(ctx,segment,color,2.4);
    }
    dot(ctx,x,y,12,null,p.paper,5);
    dot(ctx,x,y,12,null,color,2);
  }
  sync();
  const focus=normal(cursor);
  const dialog=openDetail({paint:scene,paper,model:record},{
    alt,point:focus,stamp:"Punkt "+name,
    instrument:{controls,connect,label:"Punkt "+name+" wählen",
      guide:"Ins Raster tippen oder Pfeiltasten nutzen. Zum Verschieben ziehen oder Umschalt und Pfeiltasten drücken."}
  });
  return dialog;
}
