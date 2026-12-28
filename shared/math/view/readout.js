import { Fraction } from "../core/numbers.js";
import { decimal } from "./plot.js";

// Round only once, on the decimal lattice. A binary64 rendering of
// e.g. 1079/200 would fall just short of the half-centilitre mark.
function fixed({n,d},digits){
  const scale=10n**BigInt(digits),a=(n<0n?-n:n)*scale;
  const units=(2n*a+d)/(2n*d),sign=n<0n&&units?"−":"";
  const tail=String(units%scale).padStart(digits,"0").replace(/0+$/,"");
  return {text:sign+String(units/scale)+(tail?","+tail:""),rounded:units*d!==a};
}

// Use only for a model readout. An unrounded floating-point value by
// itself cannot establish a mathematical identity. Pass approximate for
// measured or estimated inputs even when they happen to end on a digit.
export function readout(value,digits=2,{name="",unit="",approximate=false}={}){
  if(!(value instanceof Fraction||Number.isFinite(value))||!Number.isInteger(digits)||digits<0||digits>15)
    throw RangeError("Messwert und Anzeigegenauigkeit prüfen");
  const {text,rounded}=value instanceof Fraction?fixed(value,digits):
    {text:decimal(value,digits),rounded:Number(value.toFixed(digits))!==value};
  const relation=approximate||rounded?"≈ ":name?"= ":"";
  return (name?name+" ":"")+relation+text+(unit?" "+unit:"");
}
