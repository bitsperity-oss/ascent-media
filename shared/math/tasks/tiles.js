import { gridLine } from "../core/grid-line.js";
import { el } from "../stage/dom.js";
import "./tiles.css";

// Editable, row-major stamp. Every illuminated tile is the same native
// toggle for touch and keyboard. A stroke sets or clears without toggling
// the same cell repeatedly when it crosses its own trace.
export function tiles({cols,rows,points=[],label="Zeichenfeld",change}){
  if(![cols,rows].every(v=>Number.isSafeInteger(v)&&v>0&&v<=12))throw Error("Raster prüfen");
  const board=el("div",{class:"tiles",role:"group","aria-label":label});
  board.style.setProperty("--cols",cols);
  const coords=Array.from({length:rows*cols},(_,i)=>[i%cols,Math.floor(i/cols)]);
  const cells=new Set(points.map(([x,y])=>y*cols+x));
  const read=()=>coords.filter((_,i)=>cells.has(i));
  let active=0,stroke;
  function set(i,on,batch=false){
    if(cells.has(i)===on)return;
    if(on)cells.add(i);else cells.delete(i);
    buttons[i].setAttribute("aria-pressed",String(on));
    if(!batch)change(read());
  }
  function focus(i){
    if(!buttons[i])return;
    buttons[active].tabIndex=-1;
    active=i;
    buttons[i].tabIndex=0;
    buttons[i].focus({preventScroll:true});
  }
  const buttons=coords.map(([x,y],i)=>{
    const b=el("button",{type:"button","aria-label":"Spalte "+(x+1)+", Zeile "+(y+1),tabindex:i?-1:0,
      "aria-pressed":String(cells.has(i)),
      onkeydown:e=>{
        const offset={ArrowLeft:x?-1:0,ArrowRight:x<cols-1?1:0,ArrowUp:-cols,ArrowDown:cols,Home:-x,End:cols-x-1};
        if(!Object.hasOwn(offset,e.key))return;
        e.preventDefault();focus(i+offset[e.key]);
      },
      onclick:e=>{
        // Pointer actions have already been applied. Native activation is still
        // needed for keyboard users and assistive technology.
        if(!e.detail)set(i,!cells.has(i));
      },
      onpointerdown:e=>{
        if(stroke||!e.isPrimary||e.button!==0)return;
        e.preventDefault();
        board.setPointerCapture(e.pointerId);
        stroke={id:e.pointerId,on:!cells.has(i),at:[x,y]};
        focus(i);
        set(i,stroke.on);
      }
    });
    board.append(b);
    return b;
  });
  const release=e=>{if(stroke?.id===e.pointerId)stroke=null;};
  board.onpointercancel=board.onlostpointercapture=release;
  function paint(e){
    if(!stroke||stroke.id!==e.pointerId)return;
    const rect=board.getBoundingClientRect();
    const x=Math.floor(cols*(e.clientX-rect.left)/rect.width),y=Math.floor(rows*(e.clientY-rect.top)/rect.height);
    if(x<0||x>=cols||y<0||y>=rows){stroke.at=null;return;}
    const size=cells.size;
    for(const [u,v] of gridLine(stroke.at??[x,y],[x,y]))set(v*cols+u,stroke.on,true);
    stroke.at=[x,y];
    if(cells.size!==size)change(read());
  }
  board.onpointermove=e=>{if(board.hasPointerCapture(e.pointerId))paint(e);};
  board.onpointerup=e=>{paint(e);release(e);};
  return {board,read,clear(){
    for(const i of cells)buttons[i].setAttribute("aria-pressed","false");
    cells.clear();
    change([]);
  }};
}
