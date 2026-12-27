import { number } from "./answer.js";
import { measurement } from "../core/measurement.js";

export function measured(id,label,expected,{tolerance,mode="deg",unit,wrong,...options}){
  if(!Number.isFinite(expected)||!(Number.isFinite(tolerance)&&tolerance>0))throw Error("Messwert und Toleranz angeben");
  return number(id,label,expected,{...options,unit,wrong,check:raw=>{
    const value=measurement(raw,{mode,angle:unit==="°"});
    const delta=Math.abs(value-expected);
    return delta<=tolerance+Number.EPSILON*Math.abs(expected);
  }});
}
