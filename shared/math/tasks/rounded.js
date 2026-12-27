import { number } from "./answer.js";
import { measurement } from "../core/measurement.js";

// Match a requested decimal rounding by its bin, not by a tolerance
// around an unrounded reference. The author supplies the target digits.
// For exact ties use a rational task, not a floating-point measurement.
export function rounded(id,label,target,{mode="rad",...options}={}){
  if(!/^-?\d+,\d{1,9}$/.test(target))throw Error("Zielzahl mit Nachkommastellen angeben");
  const [whole,fraction]=target.split(",");
  const bin=Number(whole+fraction),scale=10**fraction.length;
  if(!Number.isSafeInteger(bin))throw Error("Vorgegebene Ziffern prüfen");
  return number(id,label,target,{...options,check:text=>{
    const v=measurement(text,{mode,angle:options.unit==="°"});
    const q=v*scale;
    return Math.sign(q)*Math.round(Math.abs(q))===bin;
  }});
}
