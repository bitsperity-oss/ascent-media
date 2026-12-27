import { solutionSet } from "./sets.js";

// Ask for forbidden inputs separately from the solution set. Accept
// a single number, x ≠ a, a finite semicolon list or a set of exclusions.
export function excluded(id,label,values,{variable="x",...options}={}){
  const field=solutionSet(id,label,values,{domain:"R",...options});
  return {...field,check:raw=>{
    let text=raw.trim().replaceAll("!=","≠");
    if(text.includes("≠")){
      const parts=text.split(";");
      text=parts.map(s=>{
        if(!s.includes("≠"))return s;
        const a=s.split("≠").map(t=>t.trim());
        if(a.length!==2||a[0]!==variable||!a[1])throw new SyntaxError("Gib nur die ausgeschlossenen Zahlen an.");
        return a[1];
      }).join(";");
    }
    return field.check(text);
  }};
}
