import {Fraction as Q} from "../core/numbers.js";
import {ten} from "./decades.js";
import {imageRange} from "./interval.js";
import {readingWindow} from "./reading-window.js";

// Only paper, no cover. A page is a face, not another layer of the stack.
// In a physical measurement this is the average under the given pressure.
export function paperStack(sheets,millimetres){
  if(!Number.isSafeInteger(sheets)||sheets<1||sheets>1e6)throw RangeError("Blattzahl prüfen");
  const mm=Q.from(millimetres);
  if(mm.n<=0n)throw RangeError("Positive Höhe angeben");
  const height=mm.mul(ten(-3));
  const thickness=height.div(sheets);
  const stack=count=>{
    if(!Number.isSafeInteger(count)||count<0)throw RangeError("Blattzahl prüfen");
    return thickness.mul(count);
  };
  const averageBand=(step=1)=>imageRange(readingWindow(mm,step).band,new Q(1,sheets));
  return {sheets,pages:2*sheets,mm,height,thickness,stack,averageBand};
}

// A measuring loupe always keeps the bottom edge fixed. Every time
// the field shrinks to one tenth, each sheet fills ten times as much.
export function detail(stack,level){
  if(!Number.isSafeInteger(level)||level<0||level>12)throw RangeError("Eine ganze Vergrößerungsstufe von 0 bis 12 angeben");
  const span=ten(-level);
  const seen=span.div(stack.thickness);
  return {level,span,seen,fill:stack.height.div(span),fraction:stack.thickness.div(span)};
}
