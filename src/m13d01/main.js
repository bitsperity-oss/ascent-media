import { observe } from "../../shared/math/stage/observe.js";
import { stepLog } from "../../shared/math/tasks/step-log.js";
import { exchange } from "../../shared/math/models/exchange.js";
import { lightPassage } from "../../shared/math/models/light-passage.js";
import { meadowPair } from "../../shared/math/scenes/meadow-pair.js";
import { decimal } from "../../shared/math/view/plot.js";

const meadow=meadowPair();
const state=(step,i,p,q)=>({step,i,p,q,run:lightPassage(step)});
const first=state(exchange(0,0).step([240,60]),0,0,0);
const format=n=>5*n+" %";
const summary=({step,i,p,q})=>"Abend "+i+" · A "+decimal(step.to[0].number(),2)+" · B "+
  decimal(step.to[1].number(),2)+(i?" · hin "+format(p)+" · zurück "+format(q):" · Start");
observe({lead:"Verteile 300 Lichteinheiten. Wähle für jede Wiese, welcher Anteil am nächsten Abend wechselt. Die Lichter zeigen die Wege, der Balken misst die Anteile. Du kannst drei Abende festhalten. Werte sind auf höchstens zwei Nachkommastellen gerundet.",
  widget:stepLog({controls:[{label:"A nach B",key:"p",min:0,max:20,start:4,format},
    {label:"B nach A",key:"q",min:0,max:20,start:2,format}],initial:first,next:"Nächster Abend",
    alt:"Zwei Wiesen zu beiden Seiten eines Waldsaums. A liegt links. Die Pfeile zeigen die gewählten Anteile für den nächsten Schritt.",
    advance:({step},{p,q},i)=>state(exchange(p/20,q/20).step(step.to),i,p,q),
    duration:3.1,summary,limit:40,
    paint({ctx,p,m,state:s,settings,duration}){
      const u=m.range(0,duration),moving=u<1;
      meadow(ctx,p,s.run,{progress:u,t:m.t,motion:!m.reduced,
        title:"Abend "+s.i,display:[format(moving?s.p:settings.p),format(moving?s.q:settings.q)]});
    }}),
  comment({log}){
    if(!log)return "";
    const s=log.steps.at(-1),v=s.step;
    const hint=s.i===0?"Was passiert, wenn beide Anteile gleich sind?":s.i===40?"Gehe einen Schritt zurück oder beginne neu.":
      v.to[0].equals(v.from[0])?"Die Aufteilung bleibt gleich. Stehen auch alle Lichter still?":
      "Wie müssten die Anteile sein, damit sich Hin- und Rückweg ausgleichen?";
    return "Abend "+s.i+" · A "+decimal(v.to[0].number(),2)+" · B "+decimal(v.to[1].number(),2)+". "+hint;
  }});
