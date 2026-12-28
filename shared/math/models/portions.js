import { matchClouds } from "../core/transport.js";
import { random } from "../core/numbers.js";

// A plan on a 760 × 380 table. Coordinates describe fruit centres.
// Even when nothing is left over the last box must contain a full set.
export function portions(count,unit,{seed=63}={}){
  if(!Number.isSafeInteger(count)||!Number.isSafeInteger(unit)||count<1||unit<2||unit>8||
     count>10*unit||!Number.isSafeInteger(seed))throw RangeError("Bis zu zehn Fächer mit je zwei bis acht Plätzen");
  const groups=Math.floor(count/unit),rest=count%unit,n=groups+Number(rest>0);
  const rng=random(seed);
  const step=Math.min(131,674/n),dy=Math.min(70,232/unit);
  const height=dy*unit+24,w=step-9;
  const x=i=>380+(i-(n-1)/2)*step;
  const y=j=>151+((unit-1)/2-j)*dy;
  const boxes=Array.from({length:n},(_,i)=>({x:x(i)-w/2,y:151-height/2,w,h:height,
    full:i<groups,count:i<groups?unit:rest}));
  const targets=Array.from({length:count},(_,i)=>[x(Math.floor(i/unit)),y(i%unit)]);
  // Find a soft, irregular layout before sorting. Reserve a margin even
  // on the fullest board. Use the actual path minimum to choose the size.
  const list=[];
  const ratio=593/198;
  const cols=Math.min(count,Math.ceil(Math.sqrt(count*ratio))),rows=Math.ceil(count/cols);
  const dx=Math.min(163,620/cols),line=Math.min(106,208/rows);
  for(let i=0;i<count;i++){
    const row=Math.floor(i/cols),size=Math.min(cols,count-cols*row);
    const px=380+(i%cols-(size-1)/2+(rng()-.5)*.24)*dx;
    const py=151+(row-(rows-1)/2+(rng()-.5)*.30)*line;
    list.push([px,py]);
  }
  const motion=matchClouds(list,targets);
  const r=Math.min(31,.48*motion.distance,.49*dy,.5*(w-22));
  return {count,unit,groups,rest,boxes,r,motion,divider:rank=>y(rank-.5)};
}
