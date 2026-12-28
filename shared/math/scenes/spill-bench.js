import { pondBench } from "./pond-bench.js";
import { staff } from "../material/staff.js";
import { supplyPipe } from "../material/oak-tank.js";
import { boards } from "../material/jetty.js";
import { waterJet } from "../material/water-jet.js";
import { rings } from "../material/ripple.js";
import { gradient } from "../view/surface.js";
import { overflowValues } from "../view/overflow-values.js";
import { readout } from "../view/readout.js";
import { group,box,line,dot,label,polygon } from "../view/draw.js";

function glass(ctx,x,y,w,h,depth,tint){
  const level=y-depth;
  box(ctx,x,y-h,w,h,gradient(ctx.createLinearGradient(x,0,x+w,0),"#d3faf5b5","#c6eee470","#fff3cab6"));
  if(depth>0){
    box(ctx,x,level,w,depth,gradient(ctx.createLinearGradient(0,level,0,y),...tint));
    line(ctx,[[x,level],[x+w,level]],"#efffeb",3.3);
  }
  for(const [color,width] of [["#263c37",9],["#90bdb3",6],["#ebfff1",2]])
    line(ctx,[[x,y-h],[x,y],[x+w,y],[x+w,y-h]],color,width);
  for(const X of [x+8,x+w-12])line(ctx,[[X,y-h+5],[X,y-5]],"#f9fff4a8",3.8);
  for(const u of [.55,.65]){
    const X=x+w*u,W=w*.064;
    polygon(ctx,[[X,y-h],[X+W,y-h],[X+W-h*.24,y],[X-h*.24,y]],"#fff8dc21");
  }
}

function plaque(ctx,x,y,w,text,size=25){
  box(ctx,x-w/2,y-22,w,44,"#103332ef",8,"#f7d999b5");
  label(ctx,text,x,y,{size,color:"#ffefca",max:w-20});
}

// Front elevation, 40 × 10 cm with depth 30 cm. The separate collecting
// glass has its own scale and holds 2 l. It never feeds the reservoir.
export function spillBench(run){
  const pond=pondBench(),stand=boards(541,96,{seed:749,planks:3});
  const base=237,w=520,h=130,x=69,edge=x+w,lip=base-h;
  const level=v=>base-v*h/12,jar=v=>332-66*v;
  const ticks=Array.from({length:13},(_,i)=>[i*h/12,i%3?null:i]);
  const brass=(ctx,x,y)=>{
    dot(ctx,x,y,13,"#965a23","#50391f",2);
    dot(ctx,x,y,9,"#f3c771","#66361c",2);
    line(ctx,[[x-5,y+4],[x+5,y-4]],"#714123",3);
  };
  function draw(ctx,p,r,time,{labels=true,golden=false,clock=true,cap="12 l",measure=true,point=edge-10}={}){
    const {volume,lost,q,spill,drain,t}=r;
    if(!(volume>=0&&volume<=12+1e-10&&lost>=0&&lost<=2))throw RangeError("Volumen außerhalb der Skalen");
    pond(ctx,p,time);
    stand(ctx,58,242);
    for(const X of [81,575])for(const Y of [259,319])brass(ctx,X,Y);
    const y=level(volume);
    glass(ctx,x,base,w,h,base-y,["#5acac9e0","#258e9de2","#154564ee"]);
    glass(ctx,628,332,105,132,332-jar(lost),["#8ef4dbdf","#279eacfa","#164966"]);
    for(let i=0;i<=4;i++){
      const v=i/2,u=jar(v);
      line(ctx,[[734,u],[734-(i%2?12:24),u]],"#173e39",4.8);
      line(ctx,[[734,u],[734-(i%2?12:24),u]],"#fff2ca",2.3);
    }
    const input=127;
    supplyPipe(ctx,[[-10,39],[input-21,39],[input,58],[input,81]]);
    if(q>0){
      waterJet(ctx,[input,82],[input,y],time,9*Math.sqrt(q));
      rings(ctx,input,y,43,time%3,{aspect:.21,duration:1.55});
    }
    supplyPipe(ctx,[[80,226],[34,226],[21,240],[21,261]]);
    if(drain>0)waterJet(ctx,[21,261],[21,407],time,9*Math.sqrt(drain));
    group(ctx,{opacity:Number(measure)},()=>staff(ctx,{x:245,y:base,height:h,w:70,ticks,size:21}));
    line(ctx,[[edge-2,lip+3],[606,lip+3]],"#574630",7);
    line(ctx,[[edge-2,lip+2],[606,lip+2]],"#f7c489",2.6);
    // At first contact the right-hand spill rate is positive, yet no
    // volume has crossed the rim. Keep the receiving glass still empty.
    if(spill>0&&lost>0){
      line(ctx,[[edge-15,lip-2],[606,lip-2]],"#45bfc4",Math.max(1,7*Math.sqrt(spill)));
      const a=jar(lost);
      waterJet(ctx,[605,lip-2],[605+76*Math.sqrt((a-lip+2)/227),a],time,10*Math.sqrt(spill));
      rings(ctx,672,a,37,time%3,{aspect:.23,duration:1.4});
    }
    if(golden){
      line(ctx,[[x+2,y],[207,y]],"#ffe589",4);
      line(ctx,[[283,y],[edge,y]],"#ffe589",4);
      dot(ctx,point,y,6,"#fff2a1","#4b3724",2.2);
    }
    if(clock)plaque(ctx,355,40,205,readout(t,3,{unit:"min"}),27);
    if(cap)plaque(ctx,538,78,97,cap,23);
    if(labels){
      const values=overflowValues(run,t);
      plaque(ctx,330,289,391,"Im Becken   "+values.volume,29);
      plaque(ctx,643,367,211,"Überlauf   "+values.lost,23);
      plaque(ctx,220,367,365,"Äußere Rate   "+values.rate,24);
    }
  }
  return {draw,level,jar,lip,edge,base};
}
