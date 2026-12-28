import { number } from "./answer.js";
import { Fraction as Q } from "../core/numbers.js";

// Use only when the actual representation is the evidence. Magnitudes
// alone belong in a number field, where 0,75 and 3/4 are interchangeable.
export function readFraction(raw){
  const text=String(raw).trim();
  if(text.length>160)return;
  const pair=/^(\d+)\s*[/⁄∕]\s*(\d+)$/.exec(text);
  if(!pair)return;
  const n=BigInt(pair[1]),d=BigInt(pair[2]);
  if(!d)return;
  return {n,d,value:new Q(n,d)};
}
export function writtenFraction(id,label,n,d,{simplest=false,denominator,wrong,...rest}={}){
  const target=new Q(n,d),expected=simplest?target.d:denominator==null?null:BigInt(denominator);
  if(target.n<0n||d<=0||n<0||expected!=null&&(expected<=0n||expected%target.d!==0n||
      denominator!=null&&expected!==BigInt(denominator)))throw RangeError("Schreibweise des Bruchs prüfen");
  const answer=expected==null?n+"/"+d:target.n*(expected/target.d)+"/"+expected;
  return number(id,label,answer,{placeholder:"Zähler/Nenner",...rest,wrong,check(raw){
    const q=readFraction(raw);
    if(!q)return "Schreibe einen Bruch mit einem Schrägstrich, zum Beispiel 2/5. Der Nenner muss größer als null sein.";
    if(!q.value.equals(target))return false;
    if(expected!=null&&q.d!==expected)return simplest?
      "Der Wert stimmt. Beide Zahlen haben noch einen gemeinsamen Teiler größer als eins.":
      "Der Wert stimmt. Schreibe denselben Anteil mit dem Nenner "+expected+".";
    return true;
  }});
}
