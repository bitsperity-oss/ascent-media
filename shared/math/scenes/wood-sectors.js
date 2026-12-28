import { group,box,line,label,polygon } from "../view/draw.js";
import { arc } from "../view/geometry.js";
import { layer } from "../view/surface.js";
import { woodRound } from "../material/wood-round.js";
import { forestTable } from "../material/bark.js";
import { sectorRow } from "../models/sector-row.js";

const ink="#0e322d",cream="#fff7d5",amber="#ffcc58",teal="#94f9ec";
export function woodSectors(){
  const table=forestTable(),wheel=woodRound(),cache=new Map();
  const base=layer(760,400,c=>{
    table(c);
    box(c,0,0,760,400,"#1b281b78");
    box(c,41,20,678,361,"#082b28c9",18,"#fbdf9c");
    box(c,48,27,664,347,null,14,"#d4c38e77");
  },1.65);
  function stage(ctx){ctx.drawImage(base,0,0,760,400);}
  function speak(ctx,s,x=380,y=333,color=cream,max=620,size=32){
    label(ctx,s,x,y,{size,color,max,halo:ink,haloWidth:5.5});
  }
  function block(ctx,row,piece,frame){
    const {x,y,direction,turn}=frame;
    const {r,half,n}=row;
    const a=direction-half,b=direction+half;
    const wedge=()=>{
      ctx.beginPath();ctx.moveTo(x,y);ctx.arc(x,y,r,a,b);
      ctx.closePath();
    };
    group(ctx,{},()=>{
      wedge();ctx.clip();
      wheel(ctx,x,y,r,turn);
      wedge();
      ctx.fillStyle=piece.up?"#ffa90021":"#08636169";ctx.fill();
    });
    wedge();
    ctx.strokeStyle=ink;ctx.lineWidth=Math.min(3,60/n);ctx.stroke();
    arc(ctx,[x,y],r,a,b,piece.up?amber:teal,5.5);
  }
  function lay(ctx,row,from,to,get){
    const held=[];
    for(const piece of row.pieces){
      const t=get(piece.i),pos=piece.at(t,from,to);
      if(t>0&&t<1)held.push([piece,pos]);
      else block(ctx,row,piece,pos);
    }
    for(const [piece,pos] of held){
      group(ctx,{x:4,y:9,opacity:.63},()=>{
        ctx.beginPath();ctx.moveTo(pos.x,pos.y);
        ctx.arc(pos.x,pos.y,row.r,pos.direction-row.half,pos.direction+row.half);
        ctx.closePath();ctx.fillStyle="#09150f";ctx.fill();
      });
      block(ctx,row,piece,pos);
    }
  }
  function rowAt(ctx,n,x=380,y=181,r=128){
    const key=n+"-"+r;
    if(!cache.has(key)){
      const row=sectorRow(r,n),w=Math.ceil(row.outer.width+18),h=Math.ceil(row.outer.height+18);
      const print=layer(w,h,g=>lay(g,row,[0,0],[w/2,h/2],()=>1),1.85);
      cache.set(key,{row,w,h,print});
    }
    const {row,w,h,print}=cache.get(key);
    ctx.drawImage(print,x-w/2,y-h/2,w,h);
    return row;
  }
  function compare(ctx,row,x=380,y=181){
    const {outer,interior}=row;
    const a=outer.width/2,b=outer.height/2;
    group(ctx,{x,y},()=>{
      polygon(ctx,interior,"#12464070",cream,3.8);
      line(ctx,[[-a,-b],[a,-b],[a,b],[-a,b],[-a,-b]],amber,3.1,[7,6]);
    });
  }
  return {stage,speak,wheel,lay,rowAt,compare};
}
