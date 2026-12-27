import { firBough } from "../material/fir-bough.js";
import { landscape } from "../material/valley.js";
import { spaceFrame } from "../models/space-frame.js";
import { gradient,layer } from "../view/surface.js";
import { pebble } from "../material/stone.js";
import { spruce } from "../material/spruce.js";
import { frond } from "../material/botany.js";
import { grain } from "../material/fibre.js";
import { group,dot,box,line } from "../view/draw.js";
import { random } from "../core/numbers.js";

export function boughShadow(A,B,seed=182){
  const r=random(seed),sky=landscape(),tree=spruce(seed+1),bough=firBough(A,B);
  const earth=layer(1200,820,ctx=>{
    box(ctx,0,0,1200,820,gradient(ctx.createLinearGradient(0,20,1100,810),
      "#20402c","#6b803c","#b7b963","#757f30","#1f4333"));
    for(let j=0;j<3000;j++){
      const x=r()*1200,y=r()*820;
      line(ctx,[[x,y],[x+10*r()-4,y-r()*20]],j%3?"#ffdb4553":"#183a2596",1+2*r());
    }
    for(const [w,color] of [[308,"#4c391dbd"],[287,"#a97a3b"],[249,"#d4a561"],[196,"#f7d68c"]])
      line(ctx,[[1320,429],[723,403],[465,440],[240,588],[240,819]],color,w);
    for(let j=0;j<1300;j++){
      const x=r()*1200,y=r()*820;
      if(j<248)pebble(ctx,j%8,x,y,2+r()**3*16);
      else dot(ctx,x,y,r()*2.9,j%2?"#492f1d55":"#fff7c17d");
    }
    for(let j=0;j<43;j++)frond(ctx,r()*1170,340*r()+(j%2?480:-86),48+r()*112,r()*6,seed+j);
    grain(ctx,16,seed+7);
  },1.2);
  const trunk=layer(83,738,ctx=>{
    box(ctx,0,0,83,738,gradient(ctx.createLinearGradient(0,0,83,0),
      "#2b211b","#68402a","#985a35","#ce8936","#523119"));
    for(let i=0;i<590;i++){
      const x=r()*83,y=r()*765,h=r()*105;
      line(ctx,[[x,y],[x-3*r(),y-h*.31],[x+7*r()-3,y-h]],i%4?"#34191358":"#ffd06877",.8+3*r());
    }
    grain(ctx,18,seed);
  },1.4);
  return (ctx,{turn=0,fade=0}={})=>{
    const c=spaceFrame({unit:70+turn*12,target:[0,0,1.9],center:[380,202],pitch:.79*(1-turn),yaw:.55*(1-turn)});
    const [u,v]=c.directions,[x,y]=c.project([0,0,0]);
    const [left,bottom]=c.project([A[0]-.24,A[1],0]);
    group(ctx,{opacity:1-fade},()=>{
      sky(ctx,760,400,"dawn",163);
      for(const [x,y,h] of [[12,372,431],[140,307,218],[614,318,227],[752,365,442]])tree(ctx,x,y,h);
      if(turn<.999)group(ctx,{},()=>{
        ctx.transform(u[0]/70,u[1]/70,-v[0]/70,-v[1]/70,x,y);
        ctx.drawImage(earth,-600,-410,1200,820);
      });
      group(ctx,{opacity:.78},()=>bough(ctx,c,{shadow:true}));
      ctx.drawImage(trunk,left-35,bottom-731,62,738);
      for(const [a,b,t] of [[0,0,.4],[0,-4,2.1],[-13,0,3.8],[5,4,5.2]])
        frond(ctx,left+a,bottom+b,80,t,seed+16+t);
      bough(ctx,c);
    });
    return c;
  };
}
