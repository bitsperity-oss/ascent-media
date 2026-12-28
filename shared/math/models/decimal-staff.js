import {tenPairs} from "./ten-pairs.js";

// Only inner marks count. Once the part of the denominator coprime
// to ten is removed, all remaining factors can pair up. Every copy
// of an outside factor has to divide the numerator.
export function decimalStaff(divisions){
  const unit=tenPairs(1,divisions);
  const step=unit.outside.reduce((p,k)=>p*k,1);
  const intervals=divisions/step;
  const count=intervals-1;
  function fits(n){
    return Number.isInteger(n)&&n>0&&n<divisions&&n%step===0;
  }
  function mark(i){
    if(!Number.isInteger(i)||i<1||i>count)throw RangeError("Innere Kerbe der Skala wählen.");
    return tenPairs(i*step,divisions);
  }
  return {divisions,unit,step,intervals,count,fits,mark};
}
