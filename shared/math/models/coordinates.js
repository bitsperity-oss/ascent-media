import { polynomial } from "../core/expression.js";

// Keep both components exact through the assessment. Decimal commas
// make '|' or ';' unambiguous separators even when coordinates are fractions.
export function pair(text){
  let s=String(text).trim();
  if(s[0]==="("&&s.at(-1)===")"){
    let depth=0;
    for(let i=0;i<s.length;i++){
      depth+=Number(s[i]==="(")-Number(s[i]===")");
      if(depth===0){if(i===s.length-1)s=s.slice(1,-1);break;}
    }
  }
  const parts=s.split(/[|;]/);
  if(parts.length!==2)throw new SyntaxError("Trenne x und y durch | oder durch ein Semikolon.");
  return parts.map(a=>polynomial(a)[0]);
}
export function asPoint(text){
  try{return pair(text).map(a=>a.number());}
  catch{return null;}
}
