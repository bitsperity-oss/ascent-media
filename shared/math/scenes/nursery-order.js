import { forestTable } from "../material/bark.js";
import { nursery,plantRack } from "../material/nursery.js";
import { box,line,dot,label,group } from "../view/draw.js";
import { mix } from "../core/numbers.js";

// Three trays with twelve places, and a delivery box. The i-th pot
// always keeps its texture. A seek or a reversal just evaluates its trip.
export function nurseryOrder(){
  const pots=nursery(36),table=forestTable(),rack=plantRack(166,129),parcel=plantRack(130,129,94);
  const x=[97,279,461,669],y=209,side=37;
  const slot=(j,k)=>[x[j]+(Math.floor(k/3)-(j===3?1:1.5))*side,y+(k%3-1)*side];
  return (ctx,p,{count=26,take=9,move=()=>0,highlight=false,delivery=1,titles=[]}={})=>{
    if(!Number.isSafeInteger(count)||!Number.isSafeInteger(take)||count>36||take<0||take>9||take>count)
      throw RangeError("Anzahl der Töpfe und Plätze prüfen");
    table(ctx);
    if(highlight)box(ctx,187,133,366,151,"#ffd76b91",15,"#ffeda1");
    for(let i=0;i<4;i++)group(ctx,{opacity:i===3?delivery:1},()=>{
      (i===3?parcel:rack)(ctx,x[i]-(i===3?65:83),y-64);
      for(let j=0;j<(i===3?9:12);j++)dot(ctx,...slot(i,j),15,"#382418","#b07a4d",1.3);
      if(titles[i]){
        const w=i===3?140:158;
        box(ctx,x[i]-w/2,300,w,66,"#fff1c9",10,p.ink);
        label(ctx,titles[i],x[i],333,{color:p.ink,size:30,max:w-13,weight:580});
      }
    });
    line(ctx,[[576,132],[576,374]],"#ffecbf",2.4,[8,7]);
    const queue=[];
    for(let i=0;i<count;i++){
      const origin=slot(Math.floor(i/12),i%12),order=count-1-i;
      const t=order<take?move(order):0;
      const dest=t?slot(3,8-order):origin;
      const lift=4*t*(1-t);
      const u=mix(origin[0],dest[0],t),v=mix(origin[1],dest[1],t);
      if(lift)dot(ctx,u+3,v+5,16,"#1b0e055e");
      queue.push({u,v:v-27*lift,lift,i});
    }
    for(const {u,v,lift,i} of queue.sort((a,b)=>a.lift-b.lift))
      pots(ctx,u,v,i,{size:36+5*lift,ring:lift?"#fff0ad":null});
  };
}
