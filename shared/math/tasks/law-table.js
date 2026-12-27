import { distribution } from "../models/distribution.js";
import { number } from "./answer.js";
import { ledger } from "./ledger.js";
import { polynomial } from "../core/expression.js";

// Accept the full rational simplex, including missing atoms and non-decimal
// probabilities. Never normalize a learner's row before checking its sum.
export function lawTable({values,keys,caption,visual,accept}){
  const read=(key,answers)=>{
    try{
      return distribution(values,values.map((_,i)=>polynomial(answers[key+i]??"")[0]));
    }catch(error){
      if(error instanceof TypeError&&error.message!=="Zahl erwartet")throw error;
      return null;
    }
  };
  const editor=ledger({caption,columns:["x",...values],
    rows:keys.map(key=>[key,...values.map((x,i)=>number(key+i,key+" für x = "+x,null,{
      check(raw){
        const p=polynomial(raw)[0];
        return p.n>=0n&&p.n<=p.d||"Jede Wahrscheinlichkeit muss zwischen 0 und 1 liegen.";
      }
    }))]),
    visual:visual?.(read),
    after(answers){
      const laws={};
      for(const key of keys){
        const law=read(key,answers);
        if(!law)return "In Zeile "+key+" muss die Summe der Wahrscheinlichkeiten genau 1 sein.";
        laws[key]=law;
      }
      return accept?.(laws)??null;
    }});
  return {read,editor};
}
