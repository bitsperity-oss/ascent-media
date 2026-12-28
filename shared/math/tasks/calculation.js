import { withAccessory } from "../models/solution-clip.js";
import { el,button } from "../stage/dom.js";
import { measurement } from "../core/measurement.js";
import "./calculation.css";

// A scratch calculation has no access to the expected answer and does
// not change the evidence state. Keep each work step's scratch text
// separate from both the worksheet and any later independent case.
export function calculation(widget,{mode="rad",example="(1 + 1/4)^4",digits=12}={}){
  if(!["deg","rad"].includes(mode)||!Number.isSafeInteger(digits)||digits<1||digits>14)
    throw Error("Winkelmodus oder Stellenzahl prüfen");
  return withAccessory(widget,({record,container},mount)=>{
    const field=el("input",{type:"text",maxlength:160,autocomplete:"off",autocapitalize:"off",spellcheck:"false",
      value:record.scratch??"",placeholder:example,"aria-label":"Eigene Rechnung"});
    const out=el("output",{role:"status","aria-live":"polite"});
    function clear(){
      field.removeAttribute("aria-invalid");
      out.textContent="";
      record.scratch=field.value;
    }
    function evaluate(){
      clear();
      try{
        const result=measurement(field.value,{mode});
        const text=Number(result.toPrecision(digits)).toString().replace(".",",").replaceAll("-","−");
        out.textContent="≈ "+text;
      }catch(e){
        field.setAttribute("aria-invalid","true");
        out.textContent=e.message;
      }
    }
    field.oninput=clear;
    field.onkeydown=e=>{
      if(e.key==="Enter"&&!e.isComposing){e.preventDefault();evaluate();}
    };
    const calculator=el("section",{class:"calc-strip","aria-label":"Rechenfeld"},
      el("small",{},"Rechenfeld · "+(mode==="rad"?"Bogenmaß":"Gradmaß")+" · ^ für Potenzen"),
      el("div",{},field,button("Berechnen",evaluate)),out);
    container.append(calculator);
    return mount();
  });
}
