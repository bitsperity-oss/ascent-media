import "./urn-draw.css";
import { el,button } from "../stage/dom.js";
import { picture } from "../view/picture.js";
import { inventory } from "../material/pouch.js";
import { urnTrack } from "../models/urn-track.js";
import { urnRecord } from "../scenes/urn-record.js";

// A single complete experiment before the learner reconstructs the
// sample space. Keep the two draws across revisits and answer changes.
export function urnDraw(tree,{names,alt,key="path",paper="meadow"}){
  if(tree.draws!==2)throw new RangeError("Das Protokoll hat zwei Plätze");
  return ({container,record,update,ui})=>{
    const canvas=el("canvas",{role:"img","aria-label":alt});
    const note=el("p",{role:"status",class:"draw-note"});
    const draw=button("Erste Kugel ziehen",next,"next","primary");
    const tray=el("div",{class:"urn-draw"},note,draw);
    container.append(canvas,tray);
    const path=[...(record.values[key]??[])];
    let track=urnTrack(tree,path),at=-Infinity;
    function next(){
      if(draw.disabled||path.length>=tree.draws)return;
      const balls=inventory(track.node.bag);
      const colour=balls[Math.floor(Math.random()*balls.length)];
      path.push(colour);
      track=urnTrack(tree,path);
      at=performance.now();
      draw.disabled=true;
      update(key,[...path]);
      sync(ui.calm.matches);
    }
    function sync(done){
      const over=path.length===tree.draws;
      draw.hidden=over;
      draw.disabled=!done;
      draw.textContent=path.length?"Zweite Kugel ziehen":"Erste Kugel ziehen";
      const namesOf=xs=>xs.map(k=>names[k]).join(", ");
      const sample=path.length?"Gezogen wurde "+namesOf(path)+". ":"";
      const back=path.length&&tree.replace&&done?(over?
        "Zurückgelegt. Die Karten zeigen die Reihenfolge. ":"Zurückgelegt. Die Karte hält die Farbe fest. "):"";
      const remaining=done&&!over?"Im Beutel liegen "+namesOf(inventory(track.node.bag))+".":"";
      note.textContent=(sample+back+remaining).trim();
      canvas.setAttribute("aria-label",alt+" "+note.textContent);
      view.request();
    }
    const view=picture(canvas,time=>{
      const t=ui.calm.matches?track.duration:Math.max(0,Math.min(track.duration,(time-at)/1000));
      if(draw.disabled&&t===track.duration)sync(true);
      function paint({ctx,p}){
        urnRecord(ctx,p,track,t,{replace:tree.replace,names});
      }
      return {t,paint,paper,playing:t<track.duration};
    });
    sync(true);
    return view;
  };
}
