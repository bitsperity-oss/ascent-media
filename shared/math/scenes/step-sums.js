import { staircase } from "../models/staircase.js";
import { forestTable } from "../material/bark.js";
import { pebble } from "../material/stone.js";
import { readRegion,readTogether } from "../view/reading.js";
import { grain } from "../material/fibre.js";
import { gradient,layer } from "../view/surface.js";
import { label,line,box,dot,group,brace } from "../view/draw.js";

const paper="#fff3cd",gold="#ffcb68",dark="#122e27";

// A signed or symbolic base is a single inscription. Only the added
// units are pebbles. The n original column totals disappear before the
// first transfer. A frame groups exactly q units with each base.
export function stepSums(count){
  if(count<2||count>6)throw RangeError("Zwei bis sechs Fächer erwartet");
  const board=staircase(count),table=forestTable();
  const pitch=666/count,x=i=>380+pitch*(i-(count-1)/2);
  const gap=Math.min(62,183/(count-1)),radius=gap*.46;
  const y=j=>202-(j+.5)*gap;
  const w=Math.min(132,pitch-22);
  const tray=layer(760,400,g=>{
    table(g);
    box(g,27,13,708,384,"#321c13aa",21);
    box(g,24,7,712,384,gradient(g.createLinearGradient(98,10,523,380),
      "#ffd895","#b96c2d","#ffdf89","#b37a45"),19,"#512d17");
    box(g,30,13,700,372,gradient(g.createLinearGradient(210,14,458,362),
      "#214c42","#193a35","#0d2f29"),15,dark);
    line(g,[[53,320],[706,320]],"#a88d60",1.5);
    for(let i=0;i<count;i++){
      const left=x(i)-w/2;
      if(i)line(g,[[x(i)-pitch/2,36],[x(i)-pitch/2,299]],"#f7de8e46",1.6);
      box(g,left+1,216,w,48,"#061a17c9",9);
      box(g,left,211,w,46,gradient(g.createLinearGradient(left,212,left+w,252),
        "#edc284","#ffecbd","#eab679"),9,"#d99643");
      line(g,[[left+9,215],[left+w-9,215]],"#ffedbe",1.3);
    }
    grain(g,13,429,1);
  },1.65);

  const begin=.65,end=begin+board.steps*1.6,duration=(20+board.steps*16)/10;
  function paint({ctx,m,model},{base,terms,common,conclusion}){
    ctx.drawImage(tray,0,0,760,400);
    const progress=model.show?Math.max(0,Math.min(board.steps,(m.t-begin)/1.6)):0;
    const before=model.show?1-m.range(.1,begin):1;
    const grouped=model.show?m.range(end,end+.55):0;
    const result=model.show?m.range(end+.35,end+.91):0;
    for(let i=0;i<count;i++){
      const u=x(i),top=202-gap*board.q;
      label(ctx,base,u,233,{color:"#381e10",weight:600,size:34,max:w-13,face:"Fraunces"});
      group(ctx,{opacity:before},()=>label(ctx,"= "+terms[i],u,289,{color:paper,size:31,max:pitch-17}));
      group(ctx,{opacity:grouped},()=>{
        box(ctx,u-w/2-5,top,w+10,265-top,"#fff4cf0b",13,"#b9dfcd");
        label(ctx,"= "+common,u,289,{color:paper,size:31,max:pitch-17});
      });
    }
    for(const a of board.at(progress)){
      const u=x(a.x),v=y(a.y);
      if(a.moving||a.spare&&grouped)group(ctx,{opacity:a.moving?1:grouped},()=>{
        dot(ctx,u,v,radius*1.05,null,gold,3.8);
      });
      pebble(ctx,9+a.id*5,u,v,radius,a.moving ? .45 : 0);
      label(ctx,"+1",u,v-1,{color:"#fff9e7",size:Math.min(23,gap*.48),weight:600,
        halo:"#2c1f16",haloWidth:4,max:radius*1.67});
    }
    group(ctx,{opacity:before},()=>{
      label(ctx,"Ein Kiesel zählt +1",380,350,{color:paper,size:28});
    });
    if(model.show&&board.steps)group(ctx,{opacity:(1-before)*(1-grouped)},()=>{
      label(ctx,"Die Summe bleibt gleich",380,350,{color:gold,size:28});
    });
    group(ctx,{opacity:result},()=>readTogether(ctx,()=>{
      label(ctx,conclusion,380,350,{color:paper,size:34,max:615,read:true});
      if(board.rest){
        const left=x(count-board.rest)-24,right=x(count-1)+24,top=y(board.q)-radius-8;
        brace(ctx,left,right,top,-12,gold,2.4);
        readRegion(ctx,left-11,top-12,right-left+22,2*radius+25,28);
        label(ctx,"Rest "+board.rest,(left+right)/2,top-34,{color:gold,weight:600,size:28,read:true});
      }
    }));
  }
  return {board,duration,paint};
}
