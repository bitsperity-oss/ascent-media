import {original,A,B,note,spots,pin,channel,chosen} from "./field.js";
import {shoreChart,plaque,ink,gold,milk,ice,rose} from "../../shared/math/scenes/shore-chart.js";
import {clearing} from "../../shared/math/material/clearing.js";
import {boards} from "../../shared/math/material/jetty.js";
import {labelFade as show} from "../../shared/math/view/label-fade.js";
import {box,dot,line,label,group,polygon} from "../../shared/math/view/draw.js";
import {layer,gradient} from "../../shared/math/view/surface.js";
import {decimal} from "../../shared/math/view/plot.js";

const mist=layer(760,400,ctx=>{
  const woods=clearing(3672);
  woods(ctx);
  // Hide the intervening bank. There is deliberately no "true" line
  // to trace or read off between the four measurements.
  box(ctx,0,0,760,400,gradient(ctx.createLinearGradient(0,0,0,362),
    "#d5dbc222","#e2e8d2dc","#90b4a6","#2c716a","#144b55"));
  for(let i=0;i<42;i++){
    const u=i*61%760,v=54+i*27%196;
    ctx.fillStyle=gradient(ctx.createRadialGradient(u,v,0,u,v,92),"#ecf5d735","#ecf5d700");
    ctx.fillRect(u-95,v-95,190,190);
  }
  boards(600,77,{planks:2})(ctx,80,323);
},1.7);
const map=shoreChart({length:12,scale:50,bottom:323});
const points=[0,4,8,12];
const units=ctx=>plaque(ctx,"m",726,363,{size:31,color:gold,w:38});
export function arrival({ctx,m,model}){
  ctx.drawImage(mist,0,0,760,400);
  const t=model.show?m.range(.14,1.3):0;
  if(model.show){
    for(const [i,p] of original.strips.entries()){
      const a=m.stagger(i,.51,1.05,.72);
      group(ctx,{opacity:a},()=>map.strip(ctx,p,i===1?"#357d75":"#ad752f"));
      show(ctx,a,()=>plaque(ctx,p.area,[217,380,543][i],i===1?238:271,{w:62,size:36}));
    }
    map.stroke(ctx,original,t);
  }
  map.stations(ctx,points);
  units(ctx);
  for(const s of [4,8])map.plumb(ctx,s,4);
  show(ctx,1-t,()=>plaque(ctx,"12 m Steg",380,40,{w:211,size:35}));
  show(ctx,model.show?m.range(2.49,3.3):0,()=>plaque(ctx,"8 + 16 + 8 = 32 m²",380,40,{w:378,size:35,color:gold}));
}

const small=shoreChart({length:12,scale:37,bottom:254});
function pinBoard(ctx,selected){
  for(const {point:[x,y],id} of spots){
    const focus=String(selected)===id;
    box(ctx,x-53,y-44,106,88,focus?gold:"#234f49",17,focus?milk:"#8baf9c");
    if(focus)polygon(ctx,[[x-10,y-44],[x,y-54],[x+10,y-44]],gold);
    label(ctx,id+" m",x,y+1,{color:focus?ink:milk,size:33,weight:600,read:true});
  }
}
function marker(ctx,u,v,name,w,color){
  line(ctx,[[u,v],[u+w,v]],color,2.4,[4,6]);
  plaque(ctx,name,u+w+(w>0?32:-32),v,{color,w:61,size:32});
}
export function compare({ctx,m,model}){
  const pair=pin(model),{x,y}=small;
  small.axes(ctx,{units:false});
  small.stroke(ctx,A.survey,1,{color:gold});
  small.stroke(ctx,B.survey,1,{color:ice,dash:[8,7]});
  marker(ctx,x(6),y(6),"A",170,gold);
  line(ctx,[[x(6),y(2)],[x(6)-65,y(1.05)]],ice,2.4,[4,6]);
  plaque(ctx,"B",x(6)-94,y(1.05),{w:48,color:ice,size:32});
  for(const j of [2,4,6])plaque(ctx,String(j),110,y(j),{size:28,w:41,h:34});
  for(let s=0;s<=12;s++){
    line(ctx,[[x(s),y(0)],[x(s),y(0)+7]],milk,2.2);
    if(s%2===0)plaque(ctx,String(s),x(s),y(0)+23,{size:24,w:40,h:30});
  }
  if(pair){
    const u=x(pair.x);
    line(ctx,[[u,y(0)],[u,y(6)]],milk,3.1,[7,6]);
    for(const [v,c] of [[pair.a,gold],[pair.b,ice]])dot(ctx,u,y(v.number()),7,c,ink,2.6);
    dot(ctx,u,y(0),7.8,milk,ink,2);
  }
  if(!model.show){pinBoard(ctx,pair?.x);return;}
  for(const [i,[q,c]] of [[pair.a,gold],[pair.b,ice]].entries()){
    const u=x(pair.x)+(i?7:-7),a=m.stagger(i,1.18,.18,1.09);
    line(ctx,[[u,y(0)],[u,y(a*q.number())]],c,4);
    show(ctx,a,()=>plaque(ctx,(i?"B   ":"A   ")+q+" m",i?555:205,345,{color:c,w:181,size:37}));
  }
}
function base(ctx){
  map.axes(ctx);
  map.stations(ctx,points);
  for(const p of original.strips)map.strip(ctx,p,"#285f5f");
  for(const s of [4,8])map.plumb(ctx,s,4,1,{sign:false});
  map.stroke(ctx,original,1,{color:milk,dash:[8,7]});
}
export function receipt({ctx,m,model}){
  base(ctx);
  const {x,y}=map;
  map.stations(ctx,[5],{color:ice});
  map.plumb(ctx,5,5,1,{color:ice});
  plaque(ctx,"4 m",x(4)-49,y(4)-30,{w:81});
  plaque(ctx,"4 m",x(8)+49,y(4)-30,{w:81});
  const t=model.show?m.range(.22,1.45):0;
  map.correction(ctx,original,5,5,t);
  show(ctx,1-t,()=>plaque(ctx,"32 m²",380,235,{size:39,w:154}));
  show(ctx,t,()=>plaque(ctx,"4 · 1 : 2",380,201,{size:34,w:161,color:gold}));
  show(ctx,model.show?m.range(2.21,3.28):0,()=>plaque(ctx,"34 m²",380,266,{size:39,w:163,color:ice}));
}

const proof=shoreChart({length:12,scale:45,bottom:329});
export function decision({ctx,m,model}){
  const {x,y}=proof;
  proof.axes(ctx);
  proof.stations(ctx,[...points,5,6]);
  for(const p of note.survey.strips)proof.strip(ctx,p,"#214f50",null);
  const a=model.show?m.range(.31,1.54):0;
  group(ctx,{opacity:a},()=>{
    polygon(ctx,[[x(5),y(5)],[x(6),y(6)],[x(8),y(4)]],"#bb773e");
  });
  proof.stroke(ctx,A.survey,1,{color:gold});
  proof.stroke(ctx,note.survey,1,{color:milk,dash:[8,7]});
  for(const [s,v] of [[4,4],[8,4],[5,5],[6,6]])
    proof.plumb(ctx,s,v,1,{sign:false,dash:s===6?[6,6]:[],color:s===6?gold:milk,foot:false});
  line(ctx,[[x(5),y(5)],[x(5)-55,y(5)-32]],milk,2.8);
  plaque(ctx,"5 m",x(5)-97,y(5)-32,{w:95});
  line(ctx,[[x(6),y(6)],[x(6)+48,y(6)]],gold,2.8);
  plaque(ctx,"A   6 m",x(6)+115,y(6),{w:143,color:gold});
  const b=model.show?m.range(2.13,3.5):0;
  show(ctx,1-b,()=>plaque(ctx,"34 m²",612,136,{size:37,w:155}));
  show(ctx,b,()=>plaque(ctx,"34 < 35 < 36",619,136,{size:34,w:227,color:gold}));
}

const long=shoreChart({length:10,scale:41,bottom:337});
export function garden({ctx,m,model}){
  const {x,y}=long,v=chosen(model);
  long.axes(ctx);
  for(const p of channel.strips)long.strip(ctx,p,"#285f5f");
  long.stations(ctx,[0,3,6,8,10]);
  const t=model.show?m.range(.15,1.71):0;
  for(const s of [0,6,10]){
    long.plumb(ctx,s,4,1,{color:milk,sign:false,foot:false});
    plaque(ctx,"4",x(s),y(4)-32,{size:30,w:42});
  }
  for(const [j,s] of [3,8].entries()){
    const change=v&&(j?v.right:v.left),q=v&&(j?v.q:v.p);
    const color=!change||change.delta.n===0n?milk:change.delta.n>0n?gold:ice;
    const w=q?.number()??4,loc=y(w);
    long.plumb(ctx,s,w,1,{color,sign:false,dash:[8,6]});
    if(v){
      long.correction(ctx,channel,s,w,1,{color});
      line(ctx,[[x(s),y(4)],[x(s),loc]],ink,4);
      line(ctx,[[x(s),y(4)],[x(s),loc]],color,2.2);
    }
    plaque(ctx,!q?"?":decimal(w),x(s),Math.min(y(4),loc)-27,{size:30,w:71,color});
    const mid=j?687:73;
    const sign=change?.delta.n>0n?"+":"−";
    show(ctx,1-t,()=>plaque(ctx,j?"4 m":"6 m",mid,240,{size:30,w:100,color:milk}));
    show(ctx,t,()=>plaque(ctx,sign+v.piece+" m²",mid,240,{size:30,w:125,color}));
    const u=x(j?6:0),end=x(j?10:6);
    show(ctx,1-t,()=>{
      line(ctx,[[mid,264],[mid,309],[j?end:u,309]],milk,2,[5,6]);
      line(ctx,[[u+4,302],[u+4,309],[end-4,309],[end-4,302]],milk,2.4);
    });
  }
  if(model.show)show(ctx,m.range(2.91,4),()=>plaque(ctx,"40 m²",380,41,{size:33,w:142,color:gold}));
}
