import { group,box,line,polygon } from "../view/draw.js";
import { gradient } from "../view/surface.js";
import { bean } from "./bean.js";

// Both the close-up and the small transparent packet use these slots.
// Position and radius are expressed in local units of packet height.
export function pocket(i,base=10){
  const n=base===2?1:base===5?1:2;
  const rows=base/n;
  return [(i%n-(n-1)/2)*.201,(Math.floor(i/n)-(rows-1)/2)*.154+.018];
}

export function sleeve(ctx,x,y,h){
  group(ctx,{x,y,sx:h/100},()=>{
    box(ctx,-24,-48,55,104,"#35200d49",6);
    box(ctx,-27,-50,54,100,gradient(ctx.createLinearGradient(-24,0,26,0),
      "#0c594a","#2f7862","#1d5648"),4,"#183c2b");
    box(ctx,-22,-38,44,80,"#fff4cd",4,"#e0c591");
    polygon(ctx,[[-25,-49],[25,-49],[20,-42],[-21,-42]],"#afce92","#123f33",1);
    line(ctx,[[-20,46],[20,46]],"#d1ce95",1.3,[2,3]);
  });
}
export function filledPacket(ctx,x,y,h,base=10,seed=1){
  sleeve(ctx,x,y,h);
  for(let i=0;i<base;i++){
    const [a,b]=pocket(i,base);
    bean(ctx,x+h*a,y+h*b,h*(base===2?.114:.082),{id:i+seed});
  }
}

export function boxSlot(i,base=10){
  const cols=base===10?5:base===5?3:2;
  const rows=Math.ceil(base/cols);
  return [((i%cols)-(cols-1)/2)*.198,(Math.floor(i/cols)-(rows-1)/2)*.464];
}

export function crate(ctx,x,y,side){
  group(ctx,{x,y,sx:side/200},()=>{
    box(ctx,-102,-98,214,214,"#41291452",10);
    box(ctx,-105,-105,210,210,gradient(ctx.createLinearGradient(-77,-100,66,100),
      "#ffdd85","#b87031","#e4a95c"),10,"#6e3715");
    box(ctx,-99,-99,198,198,"#623f29",5,"#fbdc93");
    box(ctx,-95,-95,190,190,"#bc8750",5,"#663918");
    line(ctx,[[-98,0],[98,0]],"#583a21",6);
    line(ctx,[[-98,1],[98,1]],"#f4c27e",4);
  });
}

export function caseOfSeeds(ctx,x,y,side,base=10){
  crate(ctx,x,y,side);
  for(let i=0;i<base;i++){
    const [a,b]=boxSlot(i,base);
    filledPacket(ctx,x+a*side,y+b*side,side*.341,base,i+5);
  }
}
