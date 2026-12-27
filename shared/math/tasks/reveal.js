import { picture } from "../view/picture.js";
import { el,button } from "../stage/dom.js";

// Teach after a prediction. A deliberate hint or substantive attempt changes the view.
// The second problem owns its own record. Neither a view change nor a replay grants evidence.
export function reveal({paint,paper,alt,explain,duration=3.2,width,height}){
  return ({container,ui,record})=>{
    const canvas=el("canvas",{role:"img","aria-label":alt});
    let origin,visible=false;
    const replay=button("Noch einmal ansehen",()=>{
      origin=undefined;
      view.request();
    },"play");
    replay.hidden=true;
    container.append(canvas,replay);
    const view=picture(canvas,time=>{
      const show=record.assisted||record.done;
      const calm=ui.calm.matches;
      if(show!==visible){
        visible=show;
        origin=undefined;
        canvas.setAttribute("aria-label",show&&explain?explain:alt);
      }
      const t=show?(calm?duration:Math.min(duration,(time-(origin??=time))/1000)):0;
      replay.hidden=!show||calm;
      return {t,width,height,paint,paper,reduced:calm,playing:show&&t<duration,model:{...record,show}};
    });
    ui.calm.addEventListener("change",view.request);
    return {request:view.request,destroy(){
      ui.calm.removeEventListener("change",view.request);
      view.destroy();
    }};
  };
}
