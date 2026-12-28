import { figurePoint } from "../stage/stroke.js";
import { picture } from "../view/picture.js";
import { el,button } from "../stage/dom.js";
import { transitions } from "../core/transitions.js";
import { balanceX,balanceValue,stackPositions,harvest } from "../view/harvest.js";
import { decimal } from "../view/plot.js";
import { clamp } from "../core/numbers.js";
import "./harvest.css";

export function harvestBoard({key="loads",initial=[0,0,0],limit=10,variants=false,show=record=>record.done,
  mode="autumn",units=n=>String(n)}={}){
  const scene=harvest(mode);
  if(!Number.isInteger(limit)||limit<1||limit>10||initial.length!==3||
    initial.some(n=>!Number.isInteger(n)||n<0)||initial.reduce((a,b)=>a+b,0)>limit)
    throw Error("Ungültige Anfangsverteilung");
  return ({container,record,update,ui})=>{
    const canvas=el("canvas",{role:"img",class:"harvest-art"});
    const tray=el("div",{class:"harvest-controls"});
    const status=el("output",{class:"harvest-status"});
    const shape=el("div",{class:"harvest-shapes"});
    const read=()=>record.values[key]??initial;
    const figure=()=>record.values[key+"Shape"]??0;
    const free=()=>limit-read().reduce((a,b)=>a+b,0);
    const track=transitions({pivot:balanceValue(read())??1});
    let action=null,start=0,pointer;
    const controls=initial.map((_,i)=>{
      const up=button("Auf Schale "+i+" legen",()=>change(null,i),"plus","round");
      const down=button("Von Schale "+i+" nehmen",()=>change(i,null),"minus","round");
      const quantity=el("span",{});
      const line=el("div",{},el("strong",{},"Schale "+i),down,quantity,up);
      tray.append(line);return {up,down,quantity};
    });
    const types=variants?["Äpfel","Birnen","Pflaumen"].map((name,i)=>{
      const b=button(name,()=>{update(key+"Shape",i);sync();});
      shape.append(b);return b;
    }):[];
    const view=picture(canvas,t=>{
      const reduced=ui.calm.matches;
      const pivot=track.sample(t,reduced);
      const u=!action||reduced?1:clamp((t-start)/420);
      return {t:0,reduced,playing:pivot.moving||u<1,paint:({ctx})=>{
        const values=read(),now=balanceValue(values);
        const center=now===null?null:pivot.value.pivot;
        const caption=!show(record)?"Verteilt   "+(limit-free())+" von "+limit:
          now==null?"Waage leer":u<1?"…":"Mitte  "+(Math.abs(Number(now.toFixed(3))-now)>1e-10?"≈ ":"")+decimal(now,3);
        scene(ctx,values,{variant:figure(),center,flight:action,progress:u,show:show(record),caption});
      }};
    });
    function sync(){
      const counts=read();
      let summary="";
      for(const [i,{up,down,quantity}] of controls.entries()){
        quantity.textContent=units(counts[i]);
        summary+="Schale "+i+" mit "+units(counts[i])+". ";
        down.disabled=!counts[i];up.disabled=!free();
      }
      types.forEach((v,i)=>v.setAttribute("aria-pressed",String(i===figure())));
      status.textContent=free()===0?"Alle verteilt. Ziehe zwischen Schalen oder nimm eine Frucht zurück.":"Noch "+free()+" von "+limit+" im Vorrat.";
      const center=balanceValue(counts);
      canvas.setAttribute("aria-label",summary+(show(record)&&center!=null?"Mitte bei "+decimal(center,3)+". ":"")+status.textContent);
      view.request();
    }
    function change(from,to){
      if(from===to||from!=null&&!read()[from]||from==null&&!free())return;
      const counts=[...read()];
      const origin=from==null?[balanceX(to),-16]:stackPositions(from,counts[from]).at(-1);
      if(from!=null)counts[from]--;
      if(to!=null)counts[to]++;
      start=performance.now();
      track.change("pivot",balanceValue(counts)??1,start,ui.calm.matches?0:420);
      action={from,to,origin};
      update(key,counts);sync();
    }
    const position=e=>{
      const pos=figurePoint(canvas.getBoundingClientRect(),e);
      if(pos)return Math.max(0,Math.min(2,Math.round((pos[0]-134)/246)));
    };
    canvas.onpointerdown=e=>{
      if(pointer||!e.isPrimary||e.button!==0)return;
      const from=position(e);
      if(from==null)return;
      pointer={id:e.pointerId,from};
      canvas.setPointerCapture(e.pointerId);
    };
    canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(pointer?.id===e.pointerId)pointer=null;};
    canvas.onpointerup=e=>{
      if(e.pointerId!==pointer?.id)return;
      const {from}=pointer,to=position(e);pointer=null;
      if(to==null)return;
      if(from!==to)change(from,to);
      else if(free())change(null,to);
      else change(from,null);
    };
    container.append(canvas,tray,status);
    if(variants)container.append(shape);
    ui.calm.addEventListener("change",sync);sync();
    return {request:sync,destroy(){ui.calm.removeEventListener("change",sync);view.destroy();}};
  };
}
