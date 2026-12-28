import {Fraction} from "../core/numbers.js";
import {placeText} from "./decimal-lens.js";
import {journey} from "./rates.js";

// Heights relative to a mark, in whole centimetres. The first coordinate
// sent to journey is distance travelled, never height or clock time.
export function liftPath(points){
  if(!Array.isArray(points)||points.length<2||points.some(n=>!Number.isSafeInteger(n)))
    throw RangeError("Mindestens zwei Höhen in ganzen Zentimetern angeben.");
  let sum=0;
  const stops=points.map((h,i)=>{
    if(i)sum+=Math.abs(h-points[i-1]);
    if(!Number.isSafeInteger(sum))throw RangeError("Der Weg ist zu lang.");
    return [sum,h];
  });
  const {distance,displacement,legs}=journey(stops);
  const below=legs.reduce((s,l)=>s+Math.abs(Math.min(0,l.u)-Math.min(0,l.v)),0);
  const from=points[0],to=points.at(-1);
  // A repeated height on the return trip is a different position in
  // the journey. Locate the exact distance first, then recover the mark.
  function after(share){
    const t=Fraction.from(share);
    if(t.n<0n||t.n>t.d)throw RangeError("Ein Anteil von null bis eins.");
    const walked=t.mul(distance);
    const leg=legs.find(({b})=>walked.sub(b).n<=0n);
    const height=walked.sub(leg.a).mul(Math.sign(leg.ds)).add(leg.u);
    return {walked,height,change:height.sub(from)};
  }
  return {from,to,stops,legs,below,distance,change:displacement,after};
}
export function metres(cm,signed=false){
  const prefix=cm>0&&signed?"+":"";
  return prefix+placeText(cm).replace(/,00$/,"").replace(/(,\d)0$/,"$1");
}
