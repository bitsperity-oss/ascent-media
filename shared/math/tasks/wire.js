import { figurePoint } from "../stage/stroke.js";
import { picture } from "../view/picture.js";
import { el,button } from "../stage/dom.js";
import { edgeKey } from "../models/paper-solid.js";
import { dot,line,label } from "../view/draw.js";
import "./wire.css";

function mapToPaper(points,step){
  const values=Object.values(points);
  const [[x0,x1],[y0,y1]]=[0,1].map(k=>[Math.min(...values.map(q=>q[k])),Math.max(...values.map(q=>q[k]))]);
  const s=Math.min(664/(x1-x0),319/(y1-y0));
  const map=([x,y])=>[380+(x-(x1+x0)/2)*s,200-(y-(y1+y0)/2)*s];
  const positions=Object.fromEntries(Object.entries(points).map(([k,q])=>[k,map(q)]));
  return {positions,grid(ctx,p){
    const [u,v]=map([0,0]),spacing=s*step;
    for(let x=u%spacing;x<760;x+=spacing)line(ctx,[[x,0],[x,400]],p.grid,1.1);
    for(let y=v%spacing;y<400;y+=spacing)line(ctx,[[0,y],[760,y]],p.grid,1.1);
  }};
}

// A single edge map is the source of truth for direct manipulation,
// keyboard input, display and checking. Fixed edges are scaffolding.
export function wire({points,all,hidden=[],fixed=[],step=1,alt,paper="linen",preview,marks}){
  const {positions,grid}=mapToPaper(points,step);
  if(!fixed.every(k=>all.includes(k)))throw Error("Vorgezeichnete Kanten prüfen");
  const editable=all.filter(k=>!fixed.includes(k));
  function validate({edges={}}){
    for(const k of Object.keys(edges)){
      if(!editable.includes(k))return k+" ist hier keine Kante. Nimm die Linie durch erneutes Verbinden zurück.";
      if(hidden.includes(k)!==edges[k])return "Prüfe, ob "+k+" in dieser Ansicht sichtbar ist. Zeichne sie erneut mit der passenden Linienart.";
    }
    const missing=editable.filter(k=>!(k in edges));
    if(missing.length)return "Es fehlen noch "+missing.length+" Kante"+(missing.length===1?"":"n")+". Prüfe die Flächen am Punkt "+missing[0][0]+".";
  }
  function widget({container,record,update,ui}){
    const caption=el("span",{class:"wire-status",role:"status"});
    const tray=el("div",{class:"wire-tray"});
    const canvas=el("canvas",{role:"img","aria-label":alt});
    let first=null,dashed=false,origin,opened=false;
    const history=[];
    const values=()=>record.values.edges??{};
    const read=()=>Object.entries(values()).map(([k,d])=>k+(d?" verdeckt":"")).join(", ");
    const undo=button("Letzte Änderung zurück",()=>{
      first=null;
      if(history.length)update("edges",history.pop());
      sync();
    },"undo");
    const style=button("",()=>{dashed=!dashed;sync();});
    style.hidden=!hidden.length;
    const replay=button("Faltung ansehen",()=>{opened=!opened;origin=null;sync();});
    replay.hidden=true;
    function connect(a,b){
      const k=edgeKey(a,b);
      first=null;
      if(a===b||fixed.includes(k)){sync();return;}
      const before=values(),next={...before};
      if(next[k]===dashed)delete next[k];
      else next[k]=dashed;
      history.push(before);
      if(history.length>100)history.shift();
      update("edges",next);
      sync();
    }
    function choose(k){if(first)connect(first,k);else{first=k;sync();}}
    const controls=Object.keys(points).sort().map(k=>{
      const b=button(k,()=>choose(k));
      b.setAttribute("aria-label","Punkt "+k);tray.append(b);return [k,b];
    });
    function sync(){
      if(!record.done)opened=false;
      replay.hidden=!preview||!record.done;
      replay.textContent=opened?"Netz zeigen":"Faltung ansehen";
      tray.hidden=opened;
      undo.disabled=!history.length||opened;
      for(const [k,b] of controls)b.setAttribute("aria-pressed",String(first===k));
      style.textContent=dashed?"Linie gestrichelt":"Linie durchgezogen";
      style.setAttribute("aria-pressed",String(dashed));
      caption.textContent=opened?"Deine beiden Kantenpaare sind farbig hervorgehoben.":first?"Von "+first+" nach …":
        Object.keys(values()).length+" von "+editable.length+" neuen Kanten";
      canvas.setAttribute("aria-label",opened?"Die Faltung zeigt beide geprüften Paare.":alt+" Vorgegeben sind "+fixed.join(", ")+". Ergänzt sind "+(read()||"noch keine Linien")+".");
      drawing.request();
    }
    function paint({ctx,p,m}){
      if(opened){preview(ctx,p,m,record);return;}
      grid(ctx,p);
      const edge=(k,broken,ink,width)=>line(ctx,[positions[k[0]],positions[k[1]]],ink,width,broken?[10,8]:[]);
      for(const k of fixed)edge(k,hidden.includes(k),p.ink,3.8);
      for(const [k,d] of Object.entries(values()))edge(k,d,marks?p.ink+"bd":p.other,4.2);
      if(marks)for(const [k,color] of marks(record.values,p))if(k in values()||fixed.includes(k))edge(k,false,color,7.1);
      for(const [k,pt] of Object.entries(positions)){
        dot(ctx,...pt,17,k===first?p.glow:p.paper,k===first?p.mark:p.ink,2.1);
        label(ctx,k,...pt,{size:21,color:p.ink,weight:600});
      }
    }
    const drawing=picture(canvas,now=>{
      const calm=ui.calm.matches;
      const t=opened?(calm?4:Math.min(4,(now-(origin??=now))/1000)):0;
      return {t,paint,paper,reduced:calm,playing:opened&&t<4};
    });
    function nearest(e){
      const b=canvas.getBoundingClientRect();
      const k=Math.min(b.width/760,b.height/400);
      const pos=figurePoint(b,e);
      if(!pos)return null;
      const [x,y]=pos;
      const dist=([,pt])=>Math.hypot(x-pt[0],y-pt[1]);
      const best=Object.entries(positions).sort((a,b)=>dist(a)-dist(b))[0];
      return dist(best)<Math.max(28,19/k)?best[0]:null;
    }
    let down;
    canvas.style.touchAction="none";canvas.style.cursor="crosshair";
    canvas.onpointerdown=e=>{
      if(down||opened||e.button!==0||!e.isPrimary)return;
      const key=nearest(e);
      if(!key)return;
      down={id:e.pointerId,key};
      canvas.setPointerCapture(e.pointerId);
    };
    canvas.onpointerup=e=>{
      if(down?.id!==e.pointerId)return;
      const {key}=down,k=nearest(e);
      down=null;
      if(k){if(k===key)choose(k);else connect(key,k);}
    };
    canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(down?.id===e.pointerId)down=null;};
    container.append(canvas,tray,el("div",{class:"actions"},style,undo,replay),caption);
    sync();
    ui.calm.addEventListener("change",drawing.request);
    return {request:sync,destroy(){drawing.destroy();ui.calm.removeEventListener("change",drawing.request);}};
  }
  return {widget,validate};
}
