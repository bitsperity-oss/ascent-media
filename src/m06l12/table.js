import {mix} from "../../shared/math/core/numbers.js";
import {group,line,dot,box} from "../../shared/math/view/draw.js";
import {decimal} from "../../shared/math/view/plot.js";
import {gradient} from "../../shared/math/view/surface.js";
import {labelFade as show} from "../../shared/math/view/label-fade.js";
import {forestTable} from "../../shared/math/material/bark.js";
import {bean} from "../../shared/math/material/bean.js";
import {seedbed} from "../../shared/math/material/seedbed.js";
import {drop} from "../../shared/math/material/ripple.js";
import {partitionTray,portionRail,sideInk,sideLight} from "../../shared/math/material/partition-tray.js";
import {plaque,gold,milk} from "../../shared/math/scenes/shore-chart.js";
import {harvest,before,early,late,wall,changed,small,large,one,two} from "./garden.js";

const table=forestTable();
function tag(ctx,text,x,y,w,color=milk,size=34){
  plaque(ctx,text,x,y,{w,size,color});
}
function change(ctx,from,to,t,x,y,w,color=milk){
  show(ctx,1-t,()=>tag(ctx,from,x,y,w,color));
  show(ctx,t,()=>tag(ctx,to,x,y,w,color));
}
function bowl(ctx,x,y,r){
  dot(ctx,x+5,y+8,r,"#331e1975");
  dot(ctx,x,y,r,gradient(ctx.createLinearGradient(x,y-r,x,y+r),
    "#fff3c7","#ecb272","#b3592f","#873c24"),"#78412b",2);
  dot(ctx,x,y,r-6,gradient(ctx.createRadialGradient(x+12,y+16,16,x,y,r-6),
    "#fff1bd","#ffdf98","#df9758","#8e4625"),"#fff3c7",2);
  for(let i=0;i<32;i++){
    const t=i*Math.PI/16;
    dot(ctx,x+(r-3.5)*Math.cos(t),y+(r-3.5)*Math.sin(t),1.6,"#793922");
  }
}

export function twoHarvests({ctx,m,model}){
  table(ctx);
  const t=model.show?m.range(.18,1.3):0;
  const n=harvest.seeds/harvest.bowls;
  for(const [i,x,w] of [[0,18,538],[1,565,177]]){
    const c=sideInk[i];
    box(ctx,x,21,w,357,c+"ef",20,"#ffebc1");
    tag(ctx,i?"Rechts":"Links",x+w/2,57,i?142:168,sideLight[i]);
    line(ctx,[[x+14,249],[x+w-14,249]],milk,2,[7,7]);
    show(ctx,1-t,()=>tag(ctx,"½",x+w/2,315,89,milk,51));
    show(ctx,model.show?m.range(2.2,3.22):0,()=>
      tag(ctx,(i?before.right:before.left)+"",x+w/2,342,83,sideLight[i],39));
  }
  for(let b=0;b<harvest.bowls;b++){
    const x=109+181*b;
    bowl(ctx,x,163,75);
    for(let i=0;i<n;i++){
      const move=model.show&&i>=n/2?m.stagger(b*3+i-3,.093,.6,.96):0;
      const u=x+(i%3-1)*35,v=mix(i<3?143:183,289,move);
      bean(ctx,u,v,19+3*Math.sin(move*Math.PI),{id:b*n+i,light:b===1&&i===4});
    }
  }
}

function tray(ctx,cm,m){
  const d=246;
  partitionTray(ctx,64,82,d,d,cm/100,{time:m.t});
  tag(ctx,"1 m × 1 m",187,33,208);
  tag(ctx,cm+" cm",109,371,157,sideLight[0],32);
  tag(ctx,(100-cm)+" cm",267,371,147,sideLight[1],32);
}
function rail(ctx,y,i,amount,whole,scale){
  portionRail(ctx,389,y,318,33,i,{amount,whole,total:scale});
}

export function catchRain({ctx,m,model}){
  table(ctx);
  tray(ctx,75,m);
  const wet=model.show?m.range(.27,1.54):0,half=model.show?m.range(2.21,3.6):0;
  change(ctx,"1,2 mm Regen","1 200 ml",wet,550,43,316);
  for(const [i,bed] of [early.a,early.b].entries()){
    const y=114+i*121;
    const all=bed.rain.number(),use=bed.pour.number(),color=sideLight[i];
    show(ctx,1-wet,()=>tag(ctx,i?"rechts":"links",547,y,169,color));
    const side=i?"rechts · ":"links · ";
    show(ctx,wet,()=>change(ctx,side+all+" ml",side+use+" ml",half,547,y,316,color));
    rail(ctx,y+36,i,wet*mix(all,use,half),wet*all,early.rain.number());
  }
  change(ctx,"Gesammelt","Zum Gießen",half,550,359,280);
}

const row=seedbed(9,1,()=>"green",{seed:516,side:55});
const short=seedbed(3,1,()=>"green",{seed:723,side:55});
const empty=seedbed(1,1,()=>"empty",{side:55});
function bed(ctx,x,y,n,{size=55,fade=0}={}){
  const strip=n===9?row:n===3?short:null;
  group(ctx,{x,y,sx:size/55},()=>{
    box(ctx,-5,-5,n*55+10,65,"#be9056",4,"#ffe2a6");
    if(strip)strip.draw(ctx);
    else throw Error("Unbekanntes Beet");
    group(ctx,{opacity:fade,x:(n-1)*55},()=>{
      empty.draw(ctx);
      dot(ctx,27.5,27.5,19,null,"#ffecab",3);
    });
  });
}
export function fewer({ctx,m,model}){
  table(ctx);
  const u=model.show?m.range(.43,1.68):0;
  const v=model.show?m.range(2.48,3.67):0;
  change(ctx,"Vor dem Umzug","Je eine weniger",u,380,43,346);
  for(const [i,first] of [early.a,early.b].entries()){
    const later=i?late.b:late.a;
    const n=first.plants,color=sideLight[i];
    const center=i?628:262;
    tag(ctx,first.pour+" ml",center,110,180,color);
    bed(ctx,center-n*26,164,n,{size:52,fade:u});
    change(ctx,n+" Pflanzen",later.plants+" Pflanzen",u,center,269,210,color);
    show(ctx,1-u,()=>tag(ctx,"je "+first.each+" ml",center,342,221,color));
    show(ctx,v,()=>tag(ctx,"je "+decimal(later.each.number())+" ml",center,342,221,color));
  }
}

export function setDivider({ctx,m,model}){
  table(ctx);
  const done=model.show;
  const cm=done?wall:model.positions?.divider??model.values.divider??75;
  tray(ctx,cm,m);
  const fill=done?m.range(.32,1.74):0;
  const each=done?m.range(2.46,3.5):0;
  change(ctx,"600 ml für alle","Je "+changed.each+" ml",each,548,42,312);
  for(const [i,d] of [changed.a,changed.b].entries()){
    const y=128+i*144;
    const label=(i?"Rechts":"Links")+" · "+d.plants+" Pflanzen";
    change(ctx,label,d.plants+" · 60 ml = "+d.pour+" ml",each,548,y,343,sideLight[i]);
    const share=done?d.pour.number()*fill/changed.pour.number():(i?100-cm:cm)/100;
    rail(ctx,y+45,i,share,share,1);
  }
}

const twin=seedbed(2,1,()=>"green",{seed:903,side:55});
// Repeat a complete 3+2 group. Its two beds always have the same order,
// including when the ten plants are shown as two rows.
function unit(ctx,cx,cy,scale=1){
  group(ctx,{x:cx,y:cy,sx:scale},()=>{
    box(ctx,-153,-34,178,68,sideLight[0],6);
    box(ctx,28,-34,123,68,sideLight[1],6);
    group(ctx,{x:-147,y:-27.5},()=>short.draw(ctx));
    group(ctx,{x:34,y:-27.5},()=>twin.draw(ctx));
  });
}
export function otherGarden({ctx,m,model}){
  table(ctx);
  tray(ctx,60,m);
  const a=model.show?m.range(.28,1.3):0;
  const b=model.show?m.range(1.71,2.7):0;
  const c=model.show?m.range(2.7,3.8):0;
  change(ctx,"Höchstens 12",small.left+" + "+small.right+" = 5",a,550,48,308);
  show(ctx,1-a,()=>tag(ctx,"Kleinster Garten?",550,130,334));
  group(ctx,{opacity:a},()=>unit(ctx,550,124));
  show(ctx,1-b,()=>tag(ctx,"Größter Garten?",550,290,327));
  group(ctx,{opacity:b},()=>unit(ctx,550,276,.96));
  group(ctx,{opacity:c},()=>unit(ctx,550,349,.96));
  show(ctx,c,()=>tag(ctx,large.left+" + "+large.right+" = 10",550,205,256,gold));
}

function measure(ctx,x,y,p){
  box(ctx,x-56,y-39,112,112,"#eefbf966",10,milk);
  const rise=65*p;
  if(rise>0){
    box(ctx,x-54,y+71-rise,108,rise,gradient(ctx.createLinearGradient(x,y+71-rise,x,y+71),
      "#a6f2ec","#3388a6"),6);
    line(ctx,[[x-52,y+71-rise],[x+52,y+71-rise]],milk,3);
  }
  for(let i=1;i<=5;i++){
    const v=y+71-i*65/3;
    if(v>y-36)line(ctx,[[x+55,v],[x+55-(i===3?27:13),v]],"#123734",3.5);
  }
}
export function evidence({ctx,m,model}){
  table(ctx);
  const known=model.show?m.range(.33,1.55):0;
  const other=model.show?m.range(2.25,3.62):0;
  for(const [i,d] of [one,two].entries()){
    const x=202+356*i,t=i?known:other;
    box(ctx,x-165,13,330,374,"#143f37eb",17,"#f6d69d");
    tag(ctx,(d.a.plants+d.b.plants)+" Pflanzen",x,52,257,sideLight[i]);
    if(i===0)unit(ctx,x,137,.93);
    else for(const y of [106,169])unit(ctx,x,y,.84);
    const u=x-91;
    measure(ctx,u,256,t);
    show(ctx,1-t,()=>drop(ctx,u,270,29));
    change(ctx,"?","60 ml",t,x+53,269,157);
    change(ctx,"? mm",i?"1,2 mm":"0,6 mm",t,x,356,186,gold);
  }
}
