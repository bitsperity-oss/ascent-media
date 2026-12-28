import {lanterns,tenths,words,light,gold,cyan,oneBar} from "../../shared/math/scenes/nine-ribbons.js";
import {box,group,line} from "../../shared/math/view/draw.js";
import {mix} from "../../shared/math/core/numbers.js";
import {four,seven,six,end,order,pieces,design} from "./order.js";

const garden=lanterns();
function stage({ctx,m,model}){
  garden(ctx,m,model.show);
  return model.show;
}
const show=(ctx,a,draw)=>group(ctx,{opacity:a},draw);
function message(ctx,m,from,until,text,y,color=light,size=37){
  const v=from?m.range(from,from+.47):1;
  const opacity=until?v*(1-m.range(until-.5,until)):v;
  show(ctx,opacity,()=>words(ctx,text,380,y,color,size));
}
export function distribute(view){
  const {ctx,m}=view,solved=stage(view);
  const c=four.cycle;
  words(ctx,"4 m  =  "+c.available+" dm",380,169,light,33);
  tenths(ctx,4,solved?{split:m.range(.51,1.35),share:m.range(1.6,2.52)}:{});
  if(solved)message(ctx,m,2.57,null,"9 · 4 dm   +   "+c.rest+" dm Rest",333,cyan,34);
  else words(ctx,"9 gleich lange Stücke",380,333,gold,32);
}
export function repeat(view){
  const {ctx,m}=view,solved=stage(view);
  if(!solved){
    words(ctx,"4 m   →   40 dm",380,180,light,35);
    words(ctx,"9 · 4 dm   +   4 dm Rest",380,246,cyan);
    words(ctx,"4 dm   →   ? cm",380,316,gold,37);
    return;
  }
  message(ctx,m,0,2.44,"4 dm   =   40 cm",170,light,32);
  message(ctx,m,2.55,5.1,"4 cm   =   40 mm",170,light,32);
  const a=m.range(1.33,2.22),b=m.range(2.31,2.98);
  show(ctx,1-b,()=>tenths(ctx,4,{split:1,share:1,carry:a}));
  show(ctx,b*(1-m.range(4.41,5.11)),()=>tenths(ctx,4,{split:m.range(2.67,3.39),share:m.range(3.21,3.81)}));
  message(ctx,m,0,2.4,"36 cm verteilt, 4 cm übrig",334,cyan,32);
  message(ctx,m,3.73,5.17,"36 mm verteilt, 4 mm übrig",334,cyan,32);
  show(ctx,m.range(5.19,5.81),()=>{
    oneBar(ctx,four,242,219);
    words(ctx,"=  4/9 m",505,219,cyan,48);
    words(ctx,"Die 4 kehrt als Restzahl zurück.",380,309,light,34);
  });
}
export function reverse(view){
  const {ctx,m}=view,solved=stage(view);
  oneBar(ctx,seven,174,205);
  words(ctx,"=  0,7777 … m",480,204,light,42);
  if(!solved){words(ctx,"Neun Stücke  =  ? m",380,301,cyan);return;}
  const c=seven.cycle;
  message(ctx,m,.42,null,c.available+"  =  9 · 7  +  "+c.rest,265,cyan,34);
  message(ctx,m,2,null,"9 · 7/9 m  =  7 m",320,gold,37);
}
export function cut(view){
  const {ctx,m}=view,solved=stage(view);
  if(!solved){
    words(ctx,"Bestellt",205,195,light,32);
    words(ctx,"Geschnitten",551,195,light,32);
    line(ctx,[[380,167],[380,330]],gold,2);
    oneBar(ctx,six,182,276,59);
    words(ctx,"0,666 m",549,276,cyan,53);
    return;
  }
  message(ctx,m,0,null,"9 · "+pieces.ticks+" mm  =  "+pieces.ticks*9n+" mm",181,light,36);
  // A true 1 : 1000 remainder at the end of the six metres.
  const length=622,all=Number(six.ninths*pieces.scale);
  const t=m.range(1.37,3.33),v=t*149+1;
  const x=i=>691-(all-i)/all*length*v;
  const last=x(all-Number(pieces.leftoverTicks));
  const top=mix(236,245,t);
  box(ctx,69,top-18,last-69,36,gold,2);
  box(ctx,last,top-18,691-last,36,cyan);
  const step=v<7?100:v<72?10:1;
  for(let i=all;i>=0&&x(i)>=69;i-=step){
    const u=x(i);
    line(ctx,[[u,top-17],[u,top+(i%10===0?17:-6)]],"#4a311c",2.4);
  }
  message(ctx,m,0,1.37,"6 m Band",305,light,34);
  message(ctx,m,1.5,3.28,"Das rechte Ende unter der Lupe",306,light,31);
  show(ctx,m.range(3.35,3.86),()=>{
    line(ctx,[[last,273],[last,287],[691,287],[691,273]],cyan,3);
    words(ctx,"6000 mm − 5994 mm",292,319,light,37);
    words(ctx,"=  "+pieces.leftoverTicks+" mm",608,319,cyan,37);
  });
}
export function boundary(view){
  const {ctx,m}=view,solved=stage(view);
  oneBar(ctx,end,175,207);
  words(ctx,solved?"=  9/9 m  =  1 m":"=  0,9999 … m",475,205,light,40);
  if(!solved){words(ctx,"Was bleibt bei 9 : 9 übrig?",380,299,gold);return;}
  const share=m.range(.41,2.1);
  for(let i=0;i<9;i++){
    const w=71-13*share;
    box(ctx,380+(i-4)*71-w/2,252,w,25,i%2?cyan:gold,5*share);
  }
  message(ctx,m,2.15,null,"9 · 1 m  +  0 m Rest",318,gold,35);
}
export function before(view){
  const {ctx,m}=view,solved=stage(view);
  oneBar(ctx,order,169,189,49);
  words(ctx,"=  0,1666 … m",500,190,light,39);
  if(!solved){
    words(ctx,"Meter   →   Dezimeter",380,272,cyan);
    return;
  }
  message(ctx,m,.32,null,"1,666 … dm = 1 dm + 6/9 dm",254,cyan,36);
  message(ctx,m,2.46,null,"15/9 dm  =  15/90 m  =  1/6 m",315,gold,36);
}
export function own(view){
  const {ctx,m,model}=view,solved=stage(view);
  const q=design(model);
  if(q)oneBar(ctx,q,345,200,57);
  else words(ctx,"1,??? … m",380,200,gold,52);
  if(!solved){words(ctx,"In ganzen Metern bestellen",380,303,light,35);return;}
  message(ctx,m,.4,null,"1 m + "+q.digit+"/9 m  =  "+q.value+" m",266,cyan,35);
  message(ctx,m,2.13,null,"Für neun Laternen  ·  "+q.ninths+" m",324,gold,34);
}
