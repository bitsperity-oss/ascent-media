import { trayColumns } from "./tray-columns.js";
import { seedTray } from "../material/seed-tray.js";
import { boards } from "../material/jetty.js";
import { frond } from "../material/botany.js";
import { followPiece } from "../view/follow.js";
import { box,group } from "../view/draw.js";
import { layer,gradient } from "../view/surface.js";
import { gridTransit } from "../core/grid-route.js";
import { patterns } from "../models/bernoulli.js";
import { mix } from "../core/numbers.js";

// One of sixteen outcomes in a four-place bed. A known bit never
// changes place while the next possible branch is being opened.
export function bedPosition(bits,n){
  const [a,b,c,d]=bits;
  return [[380,191,505],[380,104+182*a,372],[213+334*b,104+182*a,278],
    [213+334*b,60+(2*a+c)*91,196],[119+(2*b+d)*174,60+(2*a+c)*91,149]][n];
}

export function bedBranch(row,index,m){
  const n=index+1;
  if(row.index%2**(4-n))return;
  const local=m.after(7*index),copy=row.bits[index];
  // Park the parent before showing its second copy. No two trays ever
  // occupy the same space or expose the same question mark twice.
  const opacity=copy?local.range(1.7,2.4):1;
  if(!opacity)return;
  const start=bedPosition(row.bits,index),end=bedPosition(row.bits,n);
  const t=local.range(0,1.7);
  const [x,y,width]=end.map((v,i)=>mix(start[i],v,t));
  const bits=row.bits.map((b,i)=>i===index?b*local.range(2.6,4.4):b);
  return {x,y,width,opacity,bits,known:local.t<2.6?index:n};
}

const rows=patterns(4);
const from=rows.map(({bits:[a,b,c,d]})=>[2*b+d,1+2*a+c]);
const to=rows.map(({k,rank})=>[k,5-rank]);
const exchange=gridTransit(from,to,{origin:[105.6,54],pitch:[137.2,56],size:64,times:[0,1,6.6,7.8]});

export function gatherBeds(m){
  const move=exchange(m);
  return (row,end)=>move(row.index,bedPosition(row.bits,4),end);
}

// A single drawing of the wood, the sixteen patterns and their destinations
// is shared by the branching and sorting shots, including the author preview.
export function bedSortScene(){
  const tray=seedTray(4),columns=trayColumns(4,{tray,y:334,height:270});
  const table=boards(760,400,{planks:5,seed:13});
  const stage=layer(760,400,ctx=>{
    table(ctx);
    box(ctx,0,0,760,400,gradient(ctx.createLinearGradient(0,0,760,400),"#230f0ab7","#65371960","#220e0cbf"));
    for(const [x,y,a,l,s] of [[-26,41,.52,183,12],[795,327,3.98,176,452],[19,416,-1.23,139,934]])
      frond(ctx,x,y,l,a,s);
  },1.6);
  function bench(ctx){
    ctx.drawImage(stage,0,0,760,400);
  }
  function frame(ctx,x,y,w,opacity=1){
    followPiece(ctx,x,y,w*1.04,w*.358,{opacity});
  }
  function gather({ctx,m,p},selected,pin=false){
    const picked=columns.paths[selected];
    group(ctx,{opacity:1-m.range(0,1.3)},()=>bench(ctx));
    const focus=m.t>12&&m.t<20?2:null;
    const pose=gatherBeds(m);
    const follow=m.range(0,1)-m.range(8,10);
    columns.draw(ctx,p,{pose,focus,counts:m.t>=8,opacity:m.range(7.5,8),
      visibility:row=>row===picked?1:1-.51*follow});
    const place=row=>pose(row,[...columns.slot(row),columns.width]);
    frame(ctx,...place(picked),pin?1:1-m.range(10,12));
    if(pin)return columns.paths.map(place);
  }
  return {bench,columns,tray,frame,gather};
}
