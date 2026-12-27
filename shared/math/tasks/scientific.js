import { number } from "./answer.js";
import { normalized } from "../models/decades.js";

const raised="⁰¹²³⁴⁵⁶⁷⁸⁹";
export function scientificParts(input){
  const n=input.trim().replaceAll("−","-").replace(/[·⋅×]/g,"*")
    .replace(/10([⁺⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)/gu,(_,s)=>"10^"+[...s].map(c=>c==="⁻"?"-":c==="⁺"?"+":raised.indexOf(c)).join(""));
  const match=n.match(/^([+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+))\s*(?:[eE]|\*\s*10\s*\^)\s*(?:\(\s*([+-]?\s*\d+)\s*\)|([+-]?\s*\d+))$/);
  if(!match)throw new SyntaxError("Verwende a*10^n oder aEn, zum Beispiel 5,6*10^(-3) oder 5,6E-3.");
  const q=normalized(match[1]);
  const exponent=Number((match[2]??match[3]).replace(/\s/g,""));
  if(!Number.isSafeInteger(exponent))throw new RangeError("Prüfe die Größe des Exponenten.");
  return {q,exponent};
}

export function scientific(id,label,target,{shift=0,unit,wrong}={}){
  const {coefficient,exponent}=normalized(target);
  return number(id,label,null,{unit,placeholder:"a · 10^n",check:raw=>{
    const {q,exponent:n}=scientificParts(raw);
    const exact=q.coefficient===coefficient&&n+q.exponent===exponent+shift;
    if(q.exponent!==0)return (exact?"Der Wert stimmt. ":"")+"Der Betrag des vorderen Faktors muss mindestens 1 und kleiner als 10 sein. Passe auch den Exponenten an.";
    if(q.coefficient!==coefficient)return "Welche Ziffer steht zuerst an einer Stelle ungleich null? Übernimm auch alle folgenden bedeutenden Ziffern in ihrer Reihenfolge.";
    if(n===exponent+shift)return true;
    if(shift&&n===exponent)return "Das ist noch der Exponent der Ausgangseinheit. Ist die neue Einheit größer oder kleiner?";
    if(n===-(exponent+shift))return "Prüfe das Vorzeichen. Eine positive Zahl kleiner als eins hat einen negativen Zehnerexponenten.";
    return wrong??"Zähle die Schritte zwischen der ersten Ziffer ungleich null und der Einerstelle.";
  }});
}
