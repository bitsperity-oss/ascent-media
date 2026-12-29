import {Fraction as Q} from "../core/numbers.js";
import {readingWindow} from "./reading-window.js";
import {paperStack} from "./paper-stack.js";
import {ten} from "./decades.js";

// Measurements are in millimetres. A thickness in metres is multiplied
// before rounding. Only the reading at the end is quantized.
export function stackTest(a,b,{size=10,step=1}={}){
  const read=readingWindow(0,step).read;
  const samples=[a,b].map(value=>paperStack(1,Q.from(value).div(ten(-3))));
  if(!Number.isSafeInteger(size)||size<=0||size>1e6)throw RangeError("Blätter je Bündel prüfen");
  function trial(groups){
    const count=size*groups;
    if(!Number.isSafeInteger(groups)||groups<=0||count>1e6)throw RangeError("Bündelzahl prüfen");
    const stacks=samples.map(paper=>{
      const mm=paper.mm.mul(count);
      const shown=read(mm);
      return {mm,shown,window:readingWindow(shown,step).band};
    });
    const [left,right]=stacks;
    return {groups,count,left,right,different:!left.shown.equals(right.shown),
      gap:right.shown.sub(left.shown)};
  }
  return {samples,size,step:Q.from(step),trial};
}
