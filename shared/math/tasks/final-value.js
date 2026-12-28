import {Fraction} from "../core/numbers.js";
import {number} from "./answer.js";

// Use only when the learner has already supplied the operation separately.
// Copying the operation verbatim cannot stand in for its numerical result.
// Accept a proper mixed numeral, a signed fraction or an exact decimal.
const unicode={"½":"1/2","⅓":"1/3","⅔":"2/3","¼":"1/4","¾":"3/4","⅕":"1/5",
  "⅖":"2/5","⅗":"3/5","⅘":"4/5","⅙":"1/6","⅚":"5/6","⅛":"1/8","⅜":"3/8","⅝":"5/8","⅞":"7/8"};
export function readResult(raw){
  const text=String(raw).trim();
  if(!text||text.length>80)return;
  const sign=text[0]==="-"||text[0]==="−"?-1:1;
  let body=text.replace(/^[+−-]/,"").trim().replaceAll("⁄","/");
  const tail=unicode[body.at(-1)];
  if(tail)body=(body.slice(0,-1)+" "+tail).trim();
  if(/^(?:\d+(?:[.,]\d+)?|[.,]\d+)$/.test(body))
    return Fraction.decimal(body).mul(sign);
  const parts=/^(?:(\d+)\s+)?(\d+)\s*\/\s*(\d+)$/.exec(body);
  if(!parts)return;
  const [,whole,n,d]=parts;
  const a=BigInt(n),b=BigInt(d);
  if(!b||whole!==undefined&&a>=b)return;
  return new Fraction(a,b).add(BigInt(whole??0)).mul(sign);
}
export function finalValue(id,label,answer,{diagnose,...options}={}){
  const target=readResult(answer);
  if(!target)throw RangeError("Ein exaktes Ergebnis vorgeben.");
  return number(id,label,String(answer),{placeholder:"Zahl oder Bruch",...options,check(raw,values){
    const value=readResult(raw);
    if(!value)return {state:"syntax",message:"Gib das Ergebnis ohne Rechnung ein. Zum Beispiel 9/5, 1 4/5 oder 1,8. Der Nenner muss größer als null sein."};
    return value.equals(target)||diagnose?.(value,values)||false;
  }});
}
