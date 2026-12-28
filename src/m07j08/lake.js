import { group,line,polygon,dot,box,label } from "../../shared/math/view/draw.js";
import { gradient,layer,ellipse } from "../../shared/math/view/surface.js";
import { mountainAir } from "../../shared/math/material/valley.js";
import { grain } from "../../shared/math/material/fibre.js";
import { random,mix } from "../../shared/math/core/numbers.js";

// Ten soundings from shore to shore, in metres. Their sum is ten.
export const depths=[.3,.5,.7,2.5,4,.6,.5,.4,.3,.2];
export const W=880,H=440,LEVEL=172,METRE=60;
export const spot=i=>158+i*69;
const shore=[[-10,-.55],[60,-.5],[112,-.16],[128,0]],far=[[806,0],[828,-.2],[890,-.6]];
function bed(flat){
  const keys=[...shore,...depths.map((d,i)=>[spot(i),mix(d,1,flat)]),...far],out=[];
  for(let x=0;x<=W;x+=4){
    const i=keys.findIndex(([a])=>a>x),[a,p]=keys[i-1],[b,q]=keys[i],u=(x-a)/(b-a);
    out.push([x,LEVEL+METRE*mix(p,q,u*u*(3-2*u))]);
  }
  return out;
}
const air=layer(W,H,g=>{
  g.save();g.beginPath();g.rect(0,0,W,H);g.clip();
  g.translate(0,-34);mountainAir(g,W,290,"dawn",31);g.restore();
  g.fillStyle=gradient(g.createLinearGradient(0,LEVEL-60,0,LEVEL+6),"#fff1cc00","#fff1cc8c");g.fillRect(0,LEVEL-60,W,66);
  grain(g,8,12);
},1.5);
const speckle=(()=>{const r=random(90);return Array.from({length:260},()=>[r()*W,LEVEL+r()*(H-LEVEL),.8+r()**3*5,r()]);})();
export function lake(ctx,{open=1,flat=0,time=0,calm=false,water=1}={}){
  ctx.drawImage(air,0,0,W,H);
  const ground=bed(flat);
  if(water>0)group(ctx,{opacity:water},()=>{
    ctx.fillStyle=gradient(ctx.createLinearGradient(0,LEVEL,0,H-20),"#7fc6bd","#2f8d95","#155a6e","#0c3550");ctx.fillRect(100,LEVEL,730,H-LEVEL);
    for(let i=0;i<8;i++){const x=150+i*84;polygon(ctx,[[x,LEVEL],[x+26,LEVEL],[x+64,LEVEL+150],[x+20,LEVEL+150]],gradient(ctx.createLinearGradient(0,LEVEL,0,LEVEL+150),"#f3ffe03b","#f3ffe000"));}
  });
  ctx.save();ctx.beginPath();ctx.moveTo(0,H+5);for(const p of ground)ctx.lineTo(...p);ctx.lineTo(W,H+5);ctx.closePath();
  ctx.fillStyle=gradient(ctx.createLinearGradient(0,LEVEL-30,0,H),"#b98f5e","#7c5a41","#3f2f2f");ctx.fill();ctx.clip();
  for(const [x,y,r,k] of speckle){ellipse(ctx,x,y,r*1.4,r);ctx.fillStyle=k<.5?"#f3d59c2e":"#22151433";ctx.fill();}
  for(const [d,c] of [[16,"#e6bd8059"],[40,"#2a1b1a40"],[74,"#e6bd8026"]])line(ctx,ground.map(([x,y])=>[x,y+d]),c,3);
  ctx.restore();
  line(ctx,ground,"#efcb8e",3.5);
  const r=random(6);
  for(const [a,b] of [[0,122],[816,W]])for(let x=a;x<b;x+=3){const y=ground[Math.round(x/4)]?.[1]??LEVEL;line(ctx,[[x,y+2],[x+r()*5-2,y-5-r()*10]],r()<.5?"#46683f":"#6d8a4c",2);}
  if(open<1)group(ctx,{opacity:1-open},()=>{
    polygon(ctx,[[118,LEVEL],[816,LEVEL],[W+10,LEVEL+66],[W+10,H+5],[-10,H+5],[-10,LEVEL+84]],gradient(ctx.createLinearGradient(0,LEVEL,0,H),"#d5e3c9","#7fb8b2","#3a8590","#1d5a6c"));
    const q=random(41);
    for(let i=0;i<80;i++){const v=q(),y=LEVEL+5+v**1.5*255,w=16+q()*60*(.4+v),x=q()*W+(calm?0:7*Math.sin(time*.7+i));line(ctx,[[x,y],[x+w,y]],i%2?"#fff8dc4d":"#14506033",1+2*v);}
  });
  if(water>0)group(ctx,{opacity:water},()=>line(ctx,[[126,LEVEL],[808,LEVEL]],"#f6fff0",2.6));
}
export function sign(ctx,x,y,w,h,rows,opacity=1){
  group(ctx,{x,y,opacity},()=>{
    box(ctx,-6,0,12,h*.5+46,"#5d3b25",3,"#33201a");
    box(ctx,-w/2+4,-h/2+6,w,h,"#1d13125c",10);
    box(ctx,-w/2,-h/2,w,h,gradient(ctx.createLinearGradient(0,-h/2,0,h/2),"#e2b478","#b9814a"),10,"#5d3b25");
    for(let i=1;i<4;i++)line(ctx,[[-w/2+9,-h/2+i*h/4],[w/2-9,-h/2+i*h/4+2]],"#8a5a3247",1.6);
    for(const [i,[text,size,value]] of rows.entries()){
      const Y=(i-(rows.length-1)/2)*h/rows.length*.84;
      if(value){label(ctx,text,-w/2+22,Y,{size,color:"#2f1c14",align:"left",weight:600});label(ctx,value,w/2-22,Y,{size:size*1.25,color:"#2f1c14",align:"right",face:"Fraunces"});}
      else label(ctx,text,0,Y,{size,color:"#2f1c14",face:"Fraunces"});
    }
  });
}
// A walker of 1,70 m at the scale of the soundings.
export function walker(ctx,x,y,{step=0,flip=1,opacity=1}={}){
  const s=METRE*1.7/100,a=Math.sin(step);
  group(ctx,{x,y,sx:s*flip,sy:s,opacity},()=>{
    for(const d of [-1,1]){const k=d*a*13;line(ctx,[[0,-46],[k*.6,-24],[k,-3]],d<0?"#20303c":"#2b4150",9);line(ctx,[[k-2,-2],[k+8,-2]],"#4b2c1d",7);}
    ctx.beginPath();ctx.roundRect(-25,-80,17,34,7);ctx.fillStyle="#8a4b2c";ctx.fill();
    ctx.beginPath();ctx.roundRect(-11,-82,23,42,10);ctx.fillStyle="#d3573a";ctx.fill();
    line(ctx,[[2,-74],[12,-60],[22,-54]],"#b7452d",7);
    line(ctx,[[23,-72],[23+a*3,0]],"#6b4526",3.4);
    dot(ctx,2,-91,9,"#e2ab7f");ellipse(ctx,2,-97,15,3.6);ctx.fillStyle="#3c2a22";ctx.fill();
    ctx.beginPath();ctx.arc(2,-98,8.5,Math.PI,0);ctx.closePath();ctx.fill();
  });
}
