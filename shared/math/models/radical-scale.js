import { Fraction as Q } from "../core/numbers.js";
import { fixed,sideBounds,power } from "./roots.js";

// The tick selection and the printed bounds use exact squares.
// Calculate the fractional pixel position from the residual to avoid
// subtracting almost equal floating point approximations of the root.
export function radicalScale(area,digits=3){
  if(!Number.isSafeInteger(digits)||digits<0||digits>16)throw RangeError("Null bis sechzehn Stellen wählen");
  const [a,b]=sideBounds(area);
  const rows=[];
  let lo=new Q(a),hi=new Q(b);
  for(let i=0;i<=digits;i++){
    const width=hi.sub(lo),hit=width.n===0n;
    const left=fixed(lo,i),right=fixed(hi,i);
    if(hit){
      rows.push({lo,hi,width,left,right,exact:true});
      break;
    }
    const residual=new Q(area).sub(power(lo));
    const mark=residual.div(width).number()/(Math.sqrt(area)+lo.number());
    const tick=width.div(10);
    let next=lo,digit=0;
    while(digit<9&&power(next.add(tick)).sub(area).n<=0n){
      next=next.add(tick);digit++;
    }
    rows.push({lo,hi,width,left,right,exact:false,mark,digit});
    lo=next;hi=lo.add(tick);
  }
  return rows;
}
