import { spotMap } from "./spot-map.js";
import { bridgeChoices,bridgeValue } from "../scenes/measuring-bridge.js";
import { el } from "../stage/dom.js";

// The midpoint and function value are independent written evidence.
// Selecting a board alone does not count as a successful construction.
export function keepHalf(bridge,step,{key="half"}={}){
  const {before:{a,b},keep}=step;
  const read=q=>bridgeValue(q.x);
  return {widget({container,record,update}){
    const selected=()=>record.values[key];
    const label="Ausschnitt von "+read(a)+" bis "+read(b)+". Wähle den nächsten Abschnitt.";
    const output=el("output",{});
    output.style.cssText="display:block;padding:10px 14px;font-size:16px";
    function describe(){
      const item=bridgeChoices.find(s=>s.id===selected());
      output.textContent=item?item.name+(item.id==="hit"?"":" behalten")+".":"Noch kein Abschnitt gewählt.";
    }
    const view=spotMap(container,{width:820,height:536,label,
      spots:bridgeChoices.map(q=>({...q,pressed:()=>selected()===q.id})),
      select:i=>update(key,bridgeChoices[i].id),
      frame:()=>({paper:"night",paint({ctx}){
        bridge(ctx,step,{controls:true,selected:selected(),known:record.done});
      }})});
    describe();container.append(output);
    return {request(){describe();view.request();},destroy:view.destroy};
  },validate(values,record){
    if(record.last.pending>=0)return;
    const picked=values[key];
    if(!picked)return "Wähle auch auf dem Steg eine Hälfte oder den genauen Treffer.";
    if(picked===keep)return;
    if(keep==="hit")return "Die Mitte selbst trifft null. Welche Wahl endet genau hier?";
    if(picked==="hit")return "Dein Funktionswert ist ungleich null. Vergleiche sein Vorzeichen mit beiden Randwerten.";
    return "An den Enden dieser Hälfte haben die Funktionswerte dasselbe Vorzeichen. Vergleiche die andere Hälfte.";
  }};
}
