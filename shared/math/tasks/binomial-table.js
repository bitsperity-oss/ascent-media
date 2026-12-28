import { withAccessory } from "../models/solution-clip.js";
import { el,button } from "../stage/dom.js";
import { percentage } from "../view/percentage.js";
import "./calculation.css";
import "./binomial-table.css";

// Independent scratchpad. Changing the law invalidates any stale result,
// but looking up a probability never marks the learner's answer.
export function binomialTable(widget,laws){
  if(!laws.length)throw Error("Mindestens eine Verteilung auswählen");
  return withAccessory(widget,({record,container},mount)=>{
    const out=el("output",{role:"status","aria-live":"polite"});
    const select=el("select",{"aria-label":"Binomialmodell"},
      ...laws.map(({n,p},i)=>el("option",{value:i},"n = "+n+"   ·   p "+percentage(p))));
    const input=el("input",{type:"text",inputmode:"numeric",maxlength:5,autocomplete:"off",
      placeholder:"k",value:record.countScratch?.k??"","aria-label":"Trefferzahl k"});
    select.value=String(record.countScratch?.i??0);
    function save(open){
      out.replaceChildren();
      input.removeAttribute("aria-invalid");
      record.countScratch={i:select.selectedIndex,k:input.value,open};
    }
    function evaluate(){
      save(false);
      const law=laws[select.selectedIndex],k=Number(input.value);
      if(!input.value.trim().match(/^\d+$/)||!Number.isSafeInteger(k)||k>law.n){
        out.textContent="Ganze Trefferzahl von 0 bis "+law.n+" eingeben.";
        input.setAttribute("aria-invalid","true");input.focus();return;
      }
      record.countScratch.open=true;
      for(const [sign,q] of [["≤",law.through(k)],["=",law.groups[k].mass],["≥",law.from(k)]]){
        out.append(el("span",{},"P(X "+sign+" "+k+") "+percentage(q)));
      }
    }
    select.onchange=input.oninput=()=>save(false);
    input.onkeydown=e=>{
      if(e.key==="Enter"&&!e.isComposing){e.preventDefault();evaluate();}
    };
    const panel=el("section",{class:"calc-strip bin-table","aria-label":"Binomialtabelle"},
      el("small",{},"Binomialtabelle · Modell und Trefferzahl wählen"),select,
      el("div",{},input,button("Nachschlagen",evaluate)),out);
    const child=mount();
    container.append(panel);
    if(record.countScratch?.open)evaluate();
    return child;
  });
}
