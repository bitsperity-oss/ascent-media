import { observe } from "../../shared/math/stage/observe.js";
import { handles } from "../../shared/math/tasks/handles.js";
import { plane } from "../../shared/math/models/plane.js";
import { vertexForm } from "../../shared/math/models/quadratic.js";
import { mirrorWater } from "../../shared/math/material/mirror.js";
import { brush,inkWash } from "../../shared/math/material/ink.js";
import { line,group,dot,box,polygon,label } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";

const bank=214,scale=47;
const grid=plane([-8,8],[0,4],[4,bank-4*scale,16*scale,4*scale]);
const water=mirrorWater({bank}),sky=inkWash();
const make=({x=0,y=10,open=7})=>vertexForm(-1/open,x/4,y/4);
function caption(v){
  const f=make(v),[l,r]=f.intersections();
  return "Der Scheitel liegt bei ("+decimal(f.h)+" | "+decimal(f.k)+"). Die Wasserlinie schneidet den Bogen symmetrisch zu x = "+
    decimal(f.h)+". Spannweite rund "+decimal(r-l,2)+" Einheiten. "+(f.k===1?"Vergrößere die Höhe und beobachte den Abstand der Uferpunkte.":"Verschiebe nur nach links oder rechts. Was bleibt gleich?");
}
function draw({ctx,p,model}){
  const f=make(model.positions),[l,r]=f.intersections();
  const top=grid.point(f.h,f.k),A=grid.point(l,0),B=grid.point(r,0);
  water(ctx,g=>{
    sky(g);
    const arc=Array.from({length:161},(_,i)=>{
      const x=l+(r-l)*i/160;
      return grid.point(x,f.value(x));
    });
    polygon(g,arc,"#ffe9b657");
    brush(g,arc,{width:15});
    line(g,arc,"#ffd383",2.4);
  },{time:3*f.h+f.k,wave:0,opacity:.83,tint:"#32504b"});
  line(ctx,[[0,bank],[760,bank]],"#fbf2cc",2.4);
  for(let n=-7;n<=7;n++){
    const x=grid.x(n);
    line(ctx,[[x,bank-(n?5:12)],[x,bank+(n?5:12)]],"#ffeac4",1.9);
  }
  line(ctx,[[top[0],top[1]+16],[top[0],bank+scale*f.k]],"#ffedc3",2.5,[7,6]);
  dot(ctx,...A,9,"#173e36",p.ink,3);
  dot(ctx,...top,17,"#9f341e","#fff1c8",3);dot(ctx,...top,5,"#ffd577");
  group(ctx,{x:B[0],y:B[1],angle:Math.PI/4},()=>{
    box(ctx,-14,-14,28,28,"#ffe195",3,"#1d3729");
    dot(ctx,0,0,4,"#854119");
  });
  line(ctx,[[B[0]-49,bank],[B[0]-29,bank]],"#ffdb7c",4);
  box(ctx,19,14,227,47,"#16322dda",13);
  label(ctx,"S ("+decimal(f.h)+" | "+decimal(f.k)+")",132,38,{size:25,color:p.ink});
  const plaque=f.h>0?19:484;
  box(ctx,plaque,344,257,44,"#102d2cec",12);
  label(ctx,"Spannweite ≈ "+decimal(r-l,2),plaque+128,366,{size:23,color:p.ink});
}
const widget=handles({paper:"night",paint:draw,describe:caption,
  alt:"Ein Parabelbogen und seine Spiegelung im Wasser. Der rote Punkt ist der Scheitel. Die goldene Raute liegt rechts auf der Wasserlinie.",
  controls:[{key:"x",label:"Seitlich",start:0,min:-7,max:7,format:v=>decimal(v/4)},
    {key:"y",label:"Höhe",start:10,min:4,max:12,format:v=>decimal(v/4)},
    {key:"open",label:"Öffnung",start:7,min:2,max:10,format:v=>"a = −1/"+v}],
  points:v=>{
    const f=make(v);
    return [
      {at:grid.point(f.h,f.k),pick:(u,w)=>{
        const [x,y]=grid.model(u,w);
        return {x:x*4,y:y*4};
      }},
      {at:grid.point(f.intersections()[1],0),pick:u=>({open:Math.max(0,grid.model(u,0)[0]-f.h)**2/f.k})}
    ];
  }});
observe({widget,lead:"Zieh den roten Scheitel nach oben oder zur Seite. Mit der goldenen Raute am Wasser kannst du den Bogen breiter und schmaler machen. Welche Linsen entstehen im Spiegelbild?",comment:caption});
