import {Fraction} from "../core/numbers.js";
import {meanTransfer} from "./mean-transfer.js";

// Observations use the scale of the instrument. A blank is an unfinished
// edit. An explicit omission is the only way to exclude a date.
export function readTenth(entry){
  if(entry.omitted)return null;
  const text=entry.text.trim();
  if(!text)return undefined;
  if(!/^(?:\d{1,2}(?:[.,]\d)?|[.,]\d)$/.test(text))return NaN;
  const [whole,part="0"]=text.split(/[.,]/);
  return Number(whole)*10+Number(part);
}
export function observations(rows){
  const values=rows.map(readTenth),days=[],measured=[];
  for(const [i,x] of values.entries())if(Number.isFinite(x)){
    days.push(i);
    measured.push(x);
  }
  return {values,days,measured};
}
export function summarizeTenths(rows){
  const {values,days,measured}=observations(rows);
  if(!days.length||values.some(v=>v!==null&&!Number.isFinite(v)))return null;
  const transfer=meanTransfer(measured);
  const n=days.length,{sum,sorted}=transfer;
  const lo=sorted[Math.floor((n-1)/2)],hi=sorted[Math.floor(n/2)];
  return {values,days,measured,transfer,lo,hi,
    exact:{count:new Fraction(n),sum:new Fraction(sum,10),mean:new Fraction(sum,10*n),median:new Fraction(lo+hi,20)}};
}
