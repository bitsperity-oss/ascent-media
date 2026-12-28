import { line,trace } from "./draw.js";
import { clamp } from "../core/numbers.js";

// The fifth observation crosses the other four. Progress is measured
// in individual strokes, so a pause never creates an extra mark.
export function tally(ctx,x,y,n,{shown=n,gap=17,h=36,weight=4.2,ink="#16463d",cross=ink}={}){
  if(!(Number.isSafeInteger(n)&&n>=0&&n<=250&&Number.isFinite(shown)))throw RangeError("Strichzahl prüfen");
  const groups=Math.floor(n/5),rest=n%5;
  const span=groups*5.7+(rest?rest-1:-2.7);
  for(let i=0;i<n;i++){
    const u=clamp(shown-i);
    if(u<=0)break;
    const k=i%5,g=Math.floor(i/5);
    const a=x+gap*(5.7*g-span/2),b=a+k*gap;
    const points=k===4?[[a-.45*gap,y+h*.37],[a+3.45*gap,y-h*.37]]:
      [[b+1.5,y-h/2],[b-1.5,y+h/2]];
    line(ctx,trace(points,u),k===4?cross:ink,weight);
  }
}
