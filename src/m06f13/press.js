import {box,line,polygon,group} from "../../shared/math/view/draw.js";
import {paperStack} from "../../shared/math/models/paper-stack.js";
import {bookTools,slip,text,dark,milk,gold,aqua,red} from "../../shared/math/scenes/book-tools.js";
import {pow,notation} from "../../shared/math/view/notation.js";

export const table=bookTools(),stack=paperStack(100,10);
export const fade=(ctx,u,f)=>group(ctx,{opacity:u},f);

// Rotate a single leaf about its centre line. The four corners and
// the ruling use one perspective projection, including the reverse.
function leaf(ctx,turn){
  const a=turn*Math.PI,side=turn>.5?-1:1;
  const point=(x,y)=>{
    const u=x*side,z=u*Math.sin(a),s=750/(750-z);
    return [564+s*u*Math.cos(a),186+s*y];
  };
  const corners=[[-106,-106],[106,-106],[106,106],[-106,106]].map(q=>point(...q));
  polygon(ctx,corners.map(([x,y])=>[x+8,y+7]),"#27150c73");
  polygon(ctx,corners,side>0?"#fff1c6":"#fae3b4","#8e5e2e",2);
  if(Math.abs(Math.cos(a))<.04)return;
  for(let i=0;i<5;i++){
    const y=5+16*i;
    line(ctx,[point(-81,y),point(i===4?15:80,y)],"#88562b77",2);
  }
  for(const x of [-85,85])line(ctx,[point(x,-88),point(x,85)],"#a0614444",1.3);
  const f=Math.abs(Math.cos(a));
  if(f>.87){
    fade(ctx,(f-.87)/.13,()=>{
      text(ctx,side===1?"Seite 1":"Seite 2",564,143,dark,39,173);
    });
  }
}
export function opening({ctx,p,m}){
  table.desk(ctx);
  table.volume(ctx,{x:211-4*m.range(0,5),y:190,scale:.98,angle:-.063});
  const t=m.range(6.7,7.77);
  fade(ctx,1-t,()=>{
    table.paper(ctx,414,71,300,224);
    text(ctx,stack.pages+" Seiten",564,127,dark,39,260);
    notation(ctx,p,[pow(10,"−4")," m"],564,215,{size:56,ink:red,width:227});
    line(ctx,[[459,260],[673,260]],"#aa7233",2.5);
  });
  fade(ctx,t,()=>{
    leaf(ctx,m.range(9.42,12.53));
    const s=m.range(16.81,17.38);
    fade(ctx,1-s,()=>slip(ctx,"ein Blatt",564,336,206,gold));
    fade(ctx,s*(1-m.range(20.24,21.04)),()=>slip(ctx,"200 : 2",564,336,233));
    fade(ctx,m.range(21.23,22.07),()=>slip(ctx,stack.sheets+" Blätter",564,336,254,aqua));
  });
}
function measure(ctx,y,h,n,scale=1){
  const x=510;
  for(const [color,w] of [[dark,7.5],[gold,3.8]])
    line(ctx,[[x-15,y],[x,y],[x,y-h],[x-15,y-h]],color,w);
  slip(ctx,n+" mm",622,y-h/2,179,aqua,39*scale,70);
}
export function measureBlock({ctx,m}){
  table.desk(ctx);
  const opening=m.range(.87,3.03);
  const y=273,h=151;
  table.block(ctx,stack,{x:72,y,h,w:389,opening});
  fade(ctx,m.range(3.13,4.82),()=>measure(ctx,y,h,stack.mm));
  fade(ctx,m.range(5.11,6.17),()=>slip(ctx,"10 · 10 Blätter",259,64,305));
  const split=m.range(14.03,14.83);
  fade(ctx,m.range(8.13,9.42)*(1-split),()=>slip(ctx,"10 mm : 100",380,330,363,gold));
  fade(ctx,split,()=>slip(ctx,"10 mm : 100  =  0,1 mm",380,330,499,aqua));
}
export function close({ctx,p,m}){
  table.desk(ctx);
  const attach=m.range(7.7,9.6);
  const estimate=m.range(20.13,21.24);
  const offset=88;
  const count=3,stackHeight=stack.mm.number()*7.8;
  for(let j=0;j<count;j++){
    const k=j===0?1:m.stagger(j,1.31,.24,1.72);
    const remove=j===0?0:m.range(18.47,20.05);
    const x=72,y=322-(stackHeight+6*(1-attach))*j-offset*(1-k)-offset*remove;
    fade(ctx,k*(1-remove),()=>{
      table.edges(ctx,x,y,359,stackHeight,stackHeight/stack.sheets,stack.sheets);
      if(attach<1)fade(ctx,1-attach,()=>text(ctx,"100",252,y-stackHeight/2,dark,39));
    });
  }
  fade(ctx,m.range(4.28,5.09)*(1-m.range(17.16,18.22)),()=>slip(ctx,"600 Seiten  ·  300 Blätter",378,46,564,gold,35));
  fade(ctx,attach*(1-m.range(17.16,18.22)),()=>{
    measure(ctx,322,3*stackHeight,stack.stack(300).mul(1000));
    slip(ctx,"3 cm",619,310,164,gold);
  });
  fade(ctx,estimate,()=>{
    slip(ctx,"Am Stapel gemessen",380,46,515);
    slip(ctx,"100 Blätter",250,181,267,gold);
    line(ctx,[[430,244],[470,178],[506,178]],gold,3.8);
    slip(ctx,"rund 10 mm",579,142,274,gold);
    slip(ctx,"je Blatt im Mittel",580,214,287,milk,30);
    box(ctx,449,265,261,73,dark,12,gold);
    notation(ctx,p,["≈ ",pow(10,"−4")," m"],579,302,{ink:aqua,size:44,width:215,height:63});
  });
}
