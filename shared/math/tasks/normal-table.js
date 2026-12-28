import { withAccessory } from "../models/solution-clip.js";
import { el,button } from "../stage/dom.js";
import { normal } from "../models/normal.js";
import { measurement } from "../core/measurement.js";
import "./calculation.css";

// A local table for the standard normal law. It never inherits a
// question's bounds or marks a response. Compute mass directly, even
// when both displayed cumulative values would round to one.
export function normalTable(widget){
  return withAccessory(widget,({record,container},mount)=>{
    const Z=normal();
    const out=el("output",{role:"status","aria-live":"polite"});
    const inputs=["Untere z-Grenze","Obere z-Grenze"].map((label,i)=>{
      const field=el("input",{type:"text",maxlength:120,autocomplete:"off",autocapitalize:"off",spellcheck:"false",
        value:record.zScratch?.[i]??"",placeholder:i?"bis z":"von z","aria-label":label});
      field.oninput=()=>{
        record.zScratch=inputs.map(q=>q.value);record.showZ=false;
        inputs.forEach(q=>q.removeAttribute("aria-invalid"));out.textContent="";
      };
      field.onkeydown=e=>{
        if(e.key==="Enter"&&!e.isComposing){e.preventDefault();if(!i)inputs[1].focus();else evaluate();}
      };
      return field;
    });
    function evaluate(){
      const values=[];
      const fmt=x=>String(Number(x.toPrecision(8))).replace(".",",").replaceAll("-","−");
      for(const q of inputs){
        try{
          const text=q.value.trim();
          if(!text)throw SyntaxError("Beide z-Grenzen eingeben.");
          values.push(measurement(text));
        }catch(e){
          q.setAttribute("aria-invalid","true");out.textContent=e.message;q.focus();return;
        }
      }
      const [a,b]=values;
      if(a>b){out.textContent="Die untere Grenze muss links liegen oder gleich der oberen sein.";return;}
      record.showZ=true;
      out.replaceChildren("Φ("+fmt(a)+") ≈ "+fmt(Z.cdf(a)),el("br"),
        "Φ("+fmt(b)+") ≈ "+fmt(Z.cdf(b)),el("br"),"Fläche ≈ "+fmt(Z.between(a,b)));
    }
    const panel=el("section",{class:"calc-strip","aria-label":"Flächentabelle"},
      el("small",{},"Standardnormalverteilung · Grenzen in z"),
      el("div",{},...inputs,button("Fläche",evaluate)),out);
    const child=mount();
    container.append(panel);
    if(record.showZ)evaluate();
    return child;
  });
}
