import { alpineLake } from "../material/alpine-lake.js";
import { staff } from "../material/staff.js";
import { random } from "../core/numbers.js";
import { line,box,dot,group } from "../view/draw.js";
import { gradient } from "../view/surface.js";

// Both instruments read a single horizontal surface. Offset is added
// to the left reading, not to the pixel height. Either scale can be
// covered while the coordinates of the water stay visible.
export function lakeStaves({seed=491,offset=null}={}){
  const scene=alpineLake({seed,horizon:310}),rand=random(seed);
  const gleam=Array.from({length:138},()=>[rand()*794-25,rand(),rand()*73+6]);
  const step=24,origin=202,top=6;
  function gauge(ctx,x,shift,cover,water){
    const ticks=Array.from({length:13},(_,i)=>[i*step,i%2?null:cover?"?":i-top+shift]);
    const mark=(top-shift)*step;
    staff(ctx,{x,y:origin+top*step,height:2*top*step,w:106,ticks,size:32,water,
      notch:cover||mark<0||mark>2*top*step?null:mark});
    dot(ctx,x-53,water,9,"#a83716","#fff5cd",3.3);
  }
  return (ctx,value,t=0,{left=false,right=false,shade=.24}={})=>{
    if(!(Math.abs(value)<=top))throw RangeError("Messbereich der Pegellatte verlassen");
    const y=origin-value*step;
    group(ctx,{x:-76,sx:1.2},()=>scene(ctx,t,{shade}));
    box(ctx,0,y,760,404-y,gradient(ctx.createLinearGradient(0,y,0,410),
      "#7fc8bb","#2b777e","#193e55"));
    for(const [x,v,w] of gleam){
      const a=y+4+(397-y)*v,u=x+9*Math.sin(t*.61+x);
      line(ctx,[[u,a],[u+w,a]],"#fff2d458",1.9);
    }
    line(ctx,[[0,y+2],[760,y+2]],"#482c1a",6);
    line(ctx,[[0,y],[760,y]],"#fff4c9",4);
    gauge(ctx,145,0,left,y);
    if(offset!==null)gauge(ctx,607,offset,right,y);
  };
}
