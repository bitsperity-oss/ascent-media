import { group,line,arrow,box,label,polygon } from "../view/draw.js";
import { layer,gradient } from "../view/surface.js";
import { frond } from "../material/botany.js";
import { pebble } from "../material/stone.js";
import { lilyPond } from "../material/jetty.js";
import { random } from "../core/numbers.js";
import { decimal } from "../view/plot.js";

// Two channels in plan view. Direction is signed. Phase is cumulative
// displacement so that changing a rate need not teleport any ripple.
export function confluence(seed=745){
  const pond=lilyPond(seed),r=random(seed);
  const lip=y=>399-64*Math.cos(y*.014)+16*Math.cos(y*.078);
  const points=Array.from({length:101},(_,i)=>[lip(i*4),4*i]);
  const bank=layer(760,400,ctx=>{
    polygon(ctx,[[0,0],...points,[0,400]],gradient(ctx.createLinearGradient(0,0,410,44),"#253a22","#959b3d","#536e37"));
    for(let i=0;i<100;i++){
      const y=400*r();
      pebble(ctx,i,lip(y)-10,y,12+r()*24);
    }
    for(let i=0;i<64;i++){
      const x=320*r(),y=400*r();
      frond(ctx,x,y,32+r()*86,-r()*3,i+seed);
    }
  },1.5);
  const flecks=Array.from({length:57},()=>[r()*595,r()*80-40,9+r()*48]);
  return (ctx,p,time,entries,{caption}={})=>{
    pond(ctx,time);ctx.drawImage(bank,0,0,760,400);
    entries.forEach(({name,rate,phase=rate*time},i)=>{
      const y=i?289:110,ink=rate<0?"#ffe09c":"#a8fff6";
      group(ctx,{y},()=>{
        for(const [w,c] of [[121,"#341c0fe8"],[110,"#bb7535"],[100,"#fbd091"],[96,"#184745"]])
          line(ctx,[[-10,0],[lip(y),0]],c,w);
        box(ctx,0,-46,lip(y)+52,92,gradient(ctx.createLinearGradient(0,-46,0,46),"#134e50","#2e8387","#368c8c","#174647"));
        for(const [u,v,w] of flecks){
          const x=((u+phase*37)%595+595)%595-60;
          if(x<lip(y))line(ctx,[[x,v],[x+w,v+2]],"#cafef94b",1.3);
        }
        const a=[267,0],b=[398,0];
        if(rate)arrow(ctx,rate>0?a:b,rate>0?b:a,ink,6,20);
        box(ctx,18,-30,218,60,"#0b2f30ed",16);
        label(ctx,name+"   "+(rate>0?"+":"")+decimal(rate,2)+" l/min",127,1,{size:26,max:198,color:ink});
      });
    });
    if(caption){
      box(ctx,502,169,243,62,"#092a2de5",18);
      label(ctx,caption,623,200,{size:26,color:"#fff2ce",max:228});
    }
  };
}
