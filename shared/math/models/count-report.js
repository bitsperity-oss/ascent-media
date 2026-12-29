import {Fraction as Q} from "../core/numbers.js";
import {percentOf,difference} from "./percent.js";

// A headline about a proportion never determines the headcount on
// its own. Preserve the observed totals, including the unreduced ratios.
export function countReport(marked,all){
  if(![marked,all].every(Number.isSafeInteger)||all<1||marked<0||marked>all)
    throw RangeError("Anzahl und Gesamtzahl prüfen");
  const ratio=new Q(marked,all);
  return {marked,all,other:all-marked,ratio,rate:percentOf(marked,all)};
}

export function twoReports(before,after){
  const {points,relative}=difference(before.rate,after.rate);
  const added=after.marked-before.marked;
  const change=before.marked?percentOf(added,before.marked):null;
  return {before,after,points,relative,added,change};
}

// All possible whole reports with this same ratio in the given limits.
// Work with the reduced denominator to avoid trying invalid counts.
export function reportsFor(ratio,min,max){
  if(!(ratio instanceof Q)||ratio.n<0n||ratio.n>ratio.d||
    !Number.isSafeInteger(min)||!Number.isSafeInteger(max)||min<1||max<min)
    throw RangeError("Anteil und Grenzen prüfen");
  const first=(BigInt(min)+ratio.d-1n)/ratio.d,last=BigInt(max)/ratio.d;
  if(last-first>=10000n)throw RangeError("Zu viele mögliche Gesamtzahlen");
  const out=[];
  for(let k=first;k<=last;k++)out.push(countReport(Number(k*ratio.n),Number(k*ratio.d)));
  return out;
}
