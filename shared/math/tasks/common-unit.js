import { number } from "./answer.js";
import { whole } from "./natural.js";

// Accept any suitable common scale. Both resulting counts depend on the learner's choice.
export function commonUnit(a,b,{max=240}={}){
  const valid=d=>!!d&&d%a[1]===0&&d%b[1]===0;
  const convert=([n,den],id)=>number(id,"Neuer Zähler für "+n+"/"+den,0,{check:(s,v)=>{
    const d=whole(v.d,1,max);
    if(!valid(d))return "Prüfe zuerst die gemeinsame Teilung.";
    return whole(s,0,max*Math.max(1,n))===d/den*n||
      "Wie oft passt "+den+" in "+d+"? Multipliziere auch den Zähler mit diesem Faktor.";
  }});
  return [
    number("d","Gemeinsamer Nenner bis "+max,0,{check:s=>valid(whole(s,1,max))||
      "Die neuen Teile müssen sich zu beiden ursprünglichen Teilungen bündeln lassen."}),
    convert(a,"left"),convert(b,"right")
  ];
}
