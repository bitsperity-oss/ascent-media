import { number } from "./answer.js";

// For inventory codes the string itself is the requested construction.
// A missing zero, an illegal digit and an arithmetic expression are
// different from a valid positional spelling, even with the same value.
export function readDigits(raw,base=10){
  const text=String(raw??"").trim();
  if(!Number.isInteger(base)||base<2||base>10)throw RangeError("Ziffernvorrat prüfen");
  if(!/^(?:\d+|\d{1,3}(?:[ \u00a0\u202f\u2009]\d{3})+)$/.test(text))return;
  const digits=text.replace(/\s/g,"");
  if(Array.from(digits).some(d=>Number(d)>=base))return;
  return digits;
}

export function numeral(id,label,answer,{base=10,wrong,...rest}={}){
  const expected=String(answer);
  if(!expected||readDigits(expected,base)!==expected)throw RangeError("Ziffern des Beispiels prüfen");
  return number(id,label,expected,{...rest,wrong,keypad:"numeric",check(raw){
    const digits=readDigits(raw,base);
    if(!digits)return base!==10?"Hier sind nur die Ziffern 0 bis "+(base-1)+" erlaubt.":
      "Schreibe die Ziffern hintereinander. Leerzeichen passen zwischen ganze Dreiergruppen.";
    return digits===expected;
  }});
}
