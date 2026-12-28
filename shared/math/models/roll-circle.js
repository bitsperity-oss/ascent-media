import { sector } from "./sector.js";

// Canvas y points down. A rightward roll is clockwise. No slip means
// the newly touched arc has exactly the length of the trail on the board.
export function rollCircle(radius,part,x0=0,ground=0){
  if(!(part>=0&&part<=1&&[x0,ground,part].every(Number.isFinite)))
    throw RangeError("Anteil einer Umdrehung von null bis eins angeben");
  const {alpha,length}=sector(radius,part*Math.PI*2);
  const x=x0+length,y=ground-radius;
  return {x,y,length,alpha,mark:[x-radius*Math.sin(alpha),y+radius*Math.cos(alpha)],
    contact:[x,ground]};
}
