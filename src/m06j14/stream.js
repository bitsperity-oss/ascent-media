import {waterBench} from "../../shared/math/scenes/water-bench.js";
import {measuringTank} from "../../shared/math/scenes/measuring-tank.js";
import {aquarium} from "../../shared/math/models/aquarium.js";
import {riverStone} from "../../shared/math/models/river-stone.js";
import {polished} from "../../shared/math/material/river-stone.js";
import {shadow} from "../../shared/math/material/bench.js";
import {line,group,box,dot,polygon} from "../../shared/math/view/draw.js";
import {mix} from "../../shared/math/core/numbers.js";

const {stage,word,cream,mint,gold}=waterBench("lake",102);
const dark="#082d30",rim="#fce4a6";
const hand=riverStone(),paint=polished(hand);
const slim=aquarium(6,5,10),broad=aquarium(9,5,10);
const rockAt=(ctx,m,bottom,options={})=>measuringTank(ctx,slim,180,{
  solid:hand,bottom,paint,elapsed:m.t,still:m.reduced,...options
});
function panel(ctx,text,x,y,w,color=cream,size=34){
  box(ctx,x-w/2+4,y-30,w,68,"#17231169",11);
  box(ctx,x-w/2,y-34,w,68,dark,11,"#d4b276");
  word(ctx,text,x,y,color,size,w-21);
}
function dim(ctx,a,b){
  const [x,y]=a,[u,v]=b;
  line(ctx,[a,b],gold,3.8);
  const x1=u===x?9:0,y1=v===y?9:0;
  for(const [x,y] of [a,b])line(ctx,[[x-x1,y-y1],[x+x1,y+y1]],gold,3.4);
}
export function rock({ctx,index,m}){
  stage(ctx);
  const close=1-m.range(0,5.63);
  const unit=mix(61,50,m.range(6.6,9.3))+18*close,x=230+5*close,y=320+29*close;
  const a=x-3*unit,b=x+3*unit,t=y-5*unit;
  shadow(ctx,x,y+1,unit*3.1,34);
  if(index){
    const show=m.range(8.43,10);
    group(ctx,{opacity:show},()=>{
      // Front elevation. The five-centimetre depth is perpendicular to it.
      box(ctx,a,t,b-a,y-t,"#fcdda328",1,rim);
      dim(ctx,[a,y+23],[b,y+23]);
      dim(ctx,[a-22,y],[a-22,t]);
      word(ctx,"6 cm",x,372,cream,32);
      word(ctx,"5 cm",a-16,t-28,cream,29);
    });
  }
  paint(ctx,x,y,unit);
  if(!index){
    group(ctx,{opacity:m.range(.32,1.73)},()=>panel(ctx,"Ein Bachkiesel",590,111,287,cream,37));
    group(ctx,{opacity:m.range(1.6,3.8)},()=>word(ctx,"Wie viele cm³?",590,231,gold,42,275));
  }else{
    word(ctx,"Schachtel",568,73,cream,39,302);
    word(ctx,"5 cm tief",568,147,mint,36);
    group(ctx,{opacity:m.range(10.27,11.38)},()=>{
      panel(ctx,"150 cm³",568,230,263,gold,43);
      word(ctx,"Mit Luft",568,311,cream,33);
    });
  }
}

function scaleDetail(ctx,m,q,start,end,goal,open){
  const x=464,y=324,len=242,dx=len/10;
  box(ctx,367,28,351,344,dark,17,"#d4b276");
  word(ctx,"Milliliter",591,65,cream,31);
  const at=v=>y-(v-start)*len/(end-start);
  const k=(goal-start)/5;
  for(let i=0;i<10;i++){
    const t=m.stagger(i,.31,2,.29);
    const lit=i<k&&m.t>(goal===180?10:4.7)+i*.3;
    if(t>0)box(ctx,x+5,y-(i+1)*dx+1,21,dx-2,lit?gold:t===1?"#389b94":"#437a7a",3);
  }
  const clue=at(goal);
  if(open){
    line(ctx,[[q.r,q.surface],[337,q.surface],[376,clue],[x+49,clue]],gold,3.3,[7,5]);
    dot(ctx,q.r,q.surface,6,gold);
    word(ctx,goal+" ml",603,clue,gold,41,182);
  }
  line(ctx,[[x,y],[x,y-len]],cream,3.1);
  for(let i=0;i<=10;i++){
    const a=at(start+(end-start)*i/10);
    const major=i===0||i===10;
    line(ctx,[[x-(major?37:16),a],[x+31,a]],open&&i===k?gold:cream,major?4:2.4);
    if(major)word(ctx,start+i*5,408,a,cream,30,74);
  }
  if(!open)word(ctx,m.t<5.4?"10 Teile":"je 5 ml",605,195,mint,39,178);
}
export function initial({ctx,m,index}){
  stage(ctx);
  const q=rockAt(ctx,m,7.76);
  if(!index){
    word(ctx,"Am dünnen Faden",532,100,gold,37,358);
    panel(ctx,"Nur Wasser",532,214,309);
    return;
  }
  scaleDetail(ctx,m.after(9),q,150,200,180,index===2&&m.t>=21);
}
export function dip({ctx,m,index}){
  stage(ctx);
  const bottom=7.76-2.99*m.range(.33,7.87)-1.77*m.range(11.02,17.31)-2.4*m.range(19.2,24.49);
  const q=rockAt(ctx,m,bottom,{guide:m.t>4.5&&index<4});
  if(index===4){
    scaleDetail(ctx,m.after(37),q,200,250,225,m.t>43.4);
    return;
  }
  word(ctx,["Der Spiegel","Nur ein Teil?","Noch tiefer","Gleicher Stand"][index],533,84,gold,39,367);
  const guide=()=>{
    line(ctx,[[q.r+14,q.surface],[604,q.surface]],mint,3.4);
    dot(ctx,q.r+10,q.surface,5,mint);
    line(ctx,[[q.r+15,q.old],[604,q.old]],gold,2.4,[7,5]);
    word(ctx,"vorher",654,q.old,gold,29,116);
  };
  if(m.t>5)guide();
  const note=q.covered?"Ganz unter Wasser":q.displaced>0?"Teilweise im Wasser":"Über dem Wasser";
  panel(ctx,note,524,282,374,mint,34);
}

export function compare({ctx,m,index}){
  stage(ctx);
  const a=measuringTank(ctx,slim,180,{x:157,y:292,unit:22,ticks:false,elapsed:m.t,still:m.reduced});
  const b=rockAt(ctx,m,.6,{x:602,y:292,unit:22,ticks:false,guide:true});
  line(ctx,[[a.r,a.surface],[b.l,b.old]],gold,2.4,[7,5]);
  line(ctx,[[b.l,b.surface],[282,b.surface]],mint,3.8);
  dim(ctx,[380,b.surface],[380,b.old]);
  panel(ctx,"180 ml",157,351,222,mint,38);
  panel(ctx,"225 ml",602,351,222,mint,38);
  const u=m.range(1.54,3.35);
  group(ctx,{opacity:u},()=>{
    word(ctx,"Unterschied",365,66,gold,33,236);
    word(ctx,"45 ml",380,220,gold,41,160);
  });
  if(index)panel(ctx,"45 cm³",380,326,182,gold,38);
}
function slab(ctx,m){
  const u=m.range(2.5,6.6);
  if(!u)return;
  // Parallel projection of the 6 x 5 x 1.5 cm layer onto the side card.
  // The blue front keeps the ruler's physical proportions.
  const x=431,y=229,w=192,h=48,edge=[71*u,-62*u];
  const a=[x,y],b=[x+w,y],c=[b[0]+edge[0],b[1]+edge[1]],d=[x+edge[0],y+edge[1]];
  const lift=([x,y])=>[x,y-h];
  group(ctx,{opacity:u},()=>{
    polygon(ctx,[lift(a),lift(b),lift(c),lift(d)],"#81d6bc",cream,1.9);
    polygon(ctx,[b,c,lift(c),lift(b)],"#1f706f",cream,1.9);
    polygon(ctx,[a,b,lift(b),lift(a)],"#4e9d9c",cream,1.9);
    word(ctx,"6 cm",527,258,cream,33);
    word(ctx,"5 cm",667,98,cream,33);
  });
}
export function raised({ctx,m,index}){
  stage(ctx);
  const q=rockAt(ctx,m,.6,{guide:true,highlight:m.range(.24,2.1)});
  dim(ctx,[q.r+14,q.old],[q.r+14,q.surface]);
  const u=m.range(2.6,6.6);
  if(u>0){
    for(const y of [q.old,q.surface])
      line(ctx,[[q.r+20,y],[mix(q.r+20,424,u),mix(y,y===q.old?229:181,u)]],gold,2.4,[7,6]);
  }
  slab(ctx,m);
  word(ctx,"Die obere Schicht",524,54,gold,33,379);
  if(index)panel(ctx,"1,5 cm hoch",533,325,331,mint,36);
  else panel(ctx,"30 cm² Grundfläche",533,325,367,mint,34);
}
export function twin({ctx,m,index}){
  stage(ctx);
  for(const [i,tank] of [slim,broad].entries()){
    const k=m.range(i?2.45:.66,i?8.2:6.42);
    const x=i?560:177;
    const q=measuringTank(ctx,tank,180,{x,unit:22,y:299,ticks:false,guide:true,
      solid:hand,bottom:mix(7.76,.36,k),paint,elapsed:m.t,still:m.reduced,highlight:k===1?.92:0});
    panel(ctx,[30,45][i]+" cm²",x,353,218,mint,36);
    if(k===1){
      dim(ctx,[q.r+15,q.surface],[q.r+15,q.old]);
      word(ctx,i?"1 cm":"1,5 cm",x,112,gold,37);
      if(index)panel(ctx,"180 → 225 ml",x,41,287,cream,35);
    }
  }
}
export function again({ctx,m,index}){
  stage(ctx);
  const t=m.range(7,13.3);
  const q=measuringTank(ctx,slim,160,{solid:hand,bottom:mix(7.76,.48,t),paint,guide:true,elapsed:m.t,still:m.reduced});
  word(ctx,"Diesmal",536,81,gold,38);
  panel(ctx,"160 ml + 45 ml",532,172,349,cream,37);
  if(index&&q.covered)panel(ctx,"205 ml",532,283,248,mint,42);
  else word(ctx,"?",532,283,mint,57);
}
