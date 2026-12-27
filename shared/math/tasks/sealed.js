import { picture } from "../view/picture.js";
import { el } from "../stage/dom.js";

// The observation belongs to a check, never to a hint. A failed
// prediction, an empty submission or an edit leaves the cover closed.
// Use for tasks with objectively checkable forecasts, not open prose.
export function sealed({paint,alt,explain,paper="linen",duration=2.4,checkLabel="Vorhersage festhalten"}){
  return {
    checkLabel,
    validate(values,record){
      const {pending,evidence}=record.last;
      if(pending>=0)return "Die Messung bleibt verdeckt. "+evidence[pending].message;
      if(record.last.manual)throw Error("Prognosen benötigen eine eindeutige Prüfung.");
      return null;
    },
    widget({record,container,ui}){
      const canvas=el("canvas",{role:"img","aria-label":alt});
      container.append(canvas);
      let start;
      const view=picture(canvas,t=>{
        const open=record.done;
        const age=!open?0:ui.calm.matches?duration:Math.min(duration,(t-(start??=t))/1000);
        return {paint,paper,t:age,reduced:ui.calm.matches,playing:open&&age<duration,model:{...record,open}};
      });
      function request(){
        if(!record.done)start=undefined;
        canvas.setAttribute("aria-label",record.done?explain:alt);
        view.request();
      }
      ui.calm.addEventListener("change",request);
      return {request,destroy(){ui.calm.removeEventListener("change",request);view.destroy();}};
    }
  };
}
