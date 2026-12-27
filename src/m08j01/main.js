import { sequence } from "../../shared/math/stage/sequence.js";
import { bellMeadow } from "../../shared/math/material/bellflower.js";
import { meadow } from "../../shared/math/view/meadow.js";
import { group,label,line,dot } from "../../shared/math/view/draw.js";
import { dots,boxplot } from "../../shared/math/models/boxplot.js";
import { ranked } from "../../shared/math/view/ranks.js";
import { interpolate } from "../../shared/math/models/plane.js";
import { lanes,rankPaths } from "../../shared/math/core/lanes.js";
import { linear } from "../../shared/math/core/motion.js";

const field=bellMeadow(71);
const data=[[4,5,4,3,5,4,3,4],[6,2,8,1,6,3,2,5]];
const plots=data.map((xs,i)=>meadow(xs,4,{cell:79,seed:180+i}));
const x=n=>76+76*n;
const X=[43,401],y=127;
const row=i=>120+i*167,slot=j=>89+83*j;
const markers=data.map(values=>ranked(values));
const sort=data.map(rankPaths);
const start=markers.flatMap((points,i)=>points.map(v=>{
  const [a,b]=plots[i].middle(v.i);
  return [a+X[i],b+y];
}));
const spread=markers.flatMap((points,i)=>points.map(v=>[slot(v.i),row(i)+(v.i<4?-34:34)]));
const seats=markers.flatMap((points,i)=>points.map(v=>[slot(v.i),row(i)]));
const open=lanes(start,spread,{extent:[52,52],first:"y",delay:.15});
const close=lanes(spread,seats,{extent:[52,52],first:"y"});
function grass({ctx,m}){field(ctx,m.reduced?0:m.t);}
function view({ctx,p,m}){
  const u=m.range(0,4),num=m.range(8,12),toRow=m.range(13,15),toPlot=m.range(23,29);
  const unfold=m.range(13,14.1,linear)+m.range(14.1,15.8,linear);
  const collect=m.range(15.8,16.5,linear),order=m.range(16.6,21.7,linear);
  group(ctx,{opacity:1-u},()=>field(ctx,m.reduced?0:m.t+7));
  for(const [i,plot] of plots.entries()){
    const color=i?p.mark:p.other,values=data[i],q=boxplot(values),base=row(i);
    group(ctx,{opacity:u*(1-toRow)},()=>{
      plot.paint(ctx,p,X[i],y,{grid:m.range(1,4)});
      group(ctx,{opacity:1-m.range(12,13)},()=>label(ctx,"Wiese "+(i+1),X[i]+158,77,{color,size:29,face:"Fraunces"}));
    });
    group(ctx,{opacity:toPlot},()=>{
      line(ctx,[[x(0),base+21],[x(8),base+21]],p.ink,2);
      for(let j=0;j<=8;j++)label(ctx,j,x(j),base+47,{size:23,color:p.ink});
      label(ctx,i+1,32,base-36,{size:30,color});
    });
    const stack=dots(q.sorted);
    for(const v of markers[i]){
      const id=8*i+v.i;
      const [column,offset]=sort[i](v.i,order);
      const mid=unfold<2?open(id,unfold):collect<1?close(id,collect):[slot(column),base+83*offset];
      const end=[x(v.value),base-stack[v.rank].row*28];
      const [l,h]=interpolate(mid,end,toPlot);
      group(ctx,{opacity:num},()=>{
        dot(ctx,l,h,24-toPlot*11,color,p.paper,2);
        if(toPlot<.6)label(ctx,v.value,l,h,{size:25,color:p.paper});
      });
    }
    group(ctx,{opacity:m.range(30,33)},()=>{
      const mid=x(q.median);
      line(ctx,[[mid,base-102],[mid,base+15]],p.ink,2.4,[4,5]);
      label(ctx,"Median 4",mid+26,base-84,{color:p.ink,size:26,weight:600,align:"left"});
    });
    group(ctx,{opacity:m.range(37,40)},()=>{
      for(const v of [q.min,q.max])dot(ctx,x(v),base,19,null,color,3);
    });
  }
}
sequence([
 {paper:"meadow",paint:grass,lines:[[0,"Ein Luftzug reicht, und die Wiese ist in Bewegung. Wo stehen die meisten Glockenblumen?"]]},
 {paper:"linen",paint:view,lines:[
   [7,"Schau von oben. Wir vergleichen zwei Modellwiesen und markieren auf beiden acht gleich große Felder."],
   [15,"In jedem Feld zählen wir offene Blüten. Jedes Feld liefert eine Zahl."],
   [21,"Jede Wiese bekommt eine Reihe. Nachbarn tauschen den Platz, bis alle Zahlen von klein nach groß geordnet sind."],
   [29,"Ein Punkt steht jetzt für ein Feld. Felder mit gleicher Blütenzahl liegen übereinander."],
   [37,"Die Mitte beider Reihen liegt bei vier. Unten liegt sie genau zwischen drei und fünf."],
   [45,"Auf Wiese 1 zählen wir drei bis fünf Blüten je Feld. Auf Wiese 2 sind es eine bis acht."],
   [51,"Wie zeigt man die Mitte und die Streuung in einem Bild?"]
 ]}
],{cover:3});
