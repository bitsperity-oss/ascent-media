import { growthRule,fitsGrowth } from "../core/growth-rule.js";
import { term } from "./answer.js";
export function growthTerm(id,label,variable,expected,{name="A",wrong}={}){
  return term(id,label,variable,"",{wrong,check:raw=>fitsGrowth(growthRule(raw,variable,name),expected)});
}
