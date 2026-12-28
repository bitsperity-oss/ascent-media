import { figurePoint } from "./stroke.js";
import { mount } from "./mount.js";
import { el,button } from "./dom.js";
import { picture } from "../view/picture.js";
import { decimal } from "../view/plot.js";
import { clamp } from "../core/numbers.js";
import { shadow3 } from "../models/space-frame.js";
import "./sketchpad.css";
import "./space-pen.css";

// One free coordinate plane at a time. A point is stored in world
// coordinates exactly once. Rotation never edits the recorded path.
export function spacePen({initial,frame,paint,lead,box=[[0,6],[0,6],[0,5]],width=760,height=580,
  axes=["x","y","z"],yaw=135,range=[103,167],start=2,paper="night"}){
  const ui=mount({lead,layout:"sketchpad space-pen",decoration:false});
  const canvas=el("canvas",{role:"img",tabindex:0,"aria-describedby":"space-keys"});
  canvas.style.aspectRatio=String(width/height);
  const panel=el("div",{class:"pad-controls"});
  const info=el("output",{class:"pad-reading"});
  const keyHelp=el("p",{id:"space-keys"},"Tastatur im Bild · Pfeile für x und y, + und − für z. Mit der Leertaste den Stift aufsetzen oder abheben.");
  const planes=["yz","xz","xy"];
  let drawing,held,strokes,angle,axis,cursor,shadows,active,ghost=false;
  const future=[];
  const view=picture(canvas,t=>({paint,paper,reduced:ui.calm.matches,width,height,
    model:{camera:frame(angle),strokes,axis,cursor,shadows,active,ghost},t:ui.calm.matches?0:t/1000,playing:!ui.calm.matches}));
  const change=button("",()=>{
    finish();axis=(axis+2)%3;ghost=true;sync();
  });
  const toggle=button("Schatten",()=>{shadows=!shadows;sync();});
  toggle.setAttribute("aria-label","Schatten");
  const slider=(name,oninput)=>el("input",{type:"range","aria-label":name,step:1,oninput:e=>oninput(e.target.valueAsNumber)});
  const turn=slider("Blickrichtung",n=>{angle=n;sync();});
  turn.min=range[0];turn.max=range[1];
  const level=slider("Lage der Zeichenfläche",n=>{
    finish();cursor=shadow3(cursor,axis,n/10);ghost=true;sync();
  });
  const levelName=el("span"),angleName=el("span");
  panel.append(change,toggle,el("label",{},levelName,level),el("label",{},angleName,turn),info,keyHelp);
  ui.content.append(canvas,panel);
  const undo=button("Rückgängig",()=>{
    if(held!==undefined)return;
    finish();
    if(strokes.length)future.push(strokes.pop());
    locate();sync();
  },"undo");
  const redo=button("Wiederherstellen",()=>{
    if(future.length)strokes.push(future.pop());locate();sync();
  },"redo","round");
  ui.tools.append(undo,redo,button("Leeren",()=>reset([])),button("Zurücksetzen",()=>reset(initial()),"reset","round"));
  const text=v=>"("+v.map(n=>decimal(n,1)).join(" | ")+")";
  function locate(){
    cursor=strokes.at(-1)?.at(-1)??box.map(([a,b])=>(a+b)/2);
  }
  function finish(){drawing=false;active=false;held=undefined;}
  function reset(next){
    finish();axis=start;angle=yaw;shadows=true;strokes=next;future.length=0;locate();ghost=false;sync();
  }
  function sync(){
    change.textContent="Ebene · "+planes[axis];
    toggle.setAttribute("aria-pressed",String(shadows));
    level.min=box[axis][0]*10;level.max=box[axis][1]*10;level.value=cursor[axis]*10;
    const value=axes[axis]+" = "+decimal(cursor[axis],1);
    level.setAttribute("aria-valuetext",value);levelName.textContent="Zeichenfläche · "+value;
    turn.value=angle;turn.setAttribute("aria-valuetext",angle+"°");angleName.textContent="Blickrichtung · "+angle+"°";
    undo.disabled=!strokes.length||held!==undefined;
    redo.disabled=!future.length||drawing;
    const note=(drawing?"Stift unten · ":"Stift · ")+text(cursor)+" · "+strokes.length+(strokes.length===1?" Spur":" Spuren");
    info.textContent=note;
    const feet=planes.map((name,i)=>name+" "+text(shadow3(cursor,i))).join(". ");
    canvas.setAttribute("aria-label",note+(shadows?". Projektionen auf "+feet:""));
    view.request();
  }
  function append(pt,down=false){
    const q=pt.map((v,i)=>clamp(Math.round(v*10)/10,...box[i]));
    if(down){future.length=0;strokes.push([]);active=drawing=true;}
    if(drawing){
      const path=strokes.at(-1);
      if(path.length&&q.every((x,j)=>cursor[j]===x))return;
      if(path.length>=2500)return;
      path.push(q);
    }
    cursor=q;ghost=false;sync();
  }
  function read(e){
    const pos=figurePoint(canvas.getBoundingClientRect(),e,width,height);
    if(pos)return frame(angle).coords(pos,axis,cursor[axis]);
  }
  canvas.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0||held!==undefined)return;
    const pt=read(e);
    if(!pt)return;
    held=e.pointerId;canvas.setPointerCapture(held);append(pt,true);
  };
  canvas.onpointermove=e=>{
    if(e.pointerId===held&&drawing){
      const pt=read(e);if(pt)append(pt);
    }
  };
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{
    if(e.pointerId!==held)return;
    if(e.type==="pointerup"&&drawing){
      const pt=read(e);if(pt)append(pt);
    }
    finish();sync();
  };
  canvas.onkeydown=e=>{
    if(held!==undefined)return;
    const action={ArrowRight:[0,1],ArrowLeft:[0,-1],ArrowUp:[1,1],ArrowDown:[1,-1],"+":[2,1],"-":[2,-1]}[e.key];
    if(action){
      const [i,sign]=action;
      append(shadow3(cursor,i,cursor[i]+sign*(e.shiftKey?1:.2)));
    }else if(e.key===" "){
      if(!e.repeat){if(drawing){finish();sync();}else append(cursor,true);}
    }else return;
    e.preventDefault();
  };
  ui.calm.addEventListener("change",view.request);
  reset(initial());
  return ui;
}
