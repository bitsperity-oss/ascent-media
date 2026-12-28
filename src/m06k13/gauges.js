import {rainCups} from "../../shared/math/scenes/rain-cups.js";
import {rankPaths} from "../../shared/math/core/lanes.js";
import {line,box,group,dot,arrow} from "../../shared/math/view/draw.js";
import {gradient,ellipse} from "../../shared/math/view/surface.js";
import {first,last,readSheet,mm,inspect} from "./log.js";

const cream="#fff7d4",mint="#aaf3e4",gold="#ffcb64",ink="#123b36";
const {stage,mid,word,note}=rainCups(1294);
const base=271;
const gauge=x=>[5,10,20,50,100,200,500,1000].find(k=>x<=k);
const day=i=>"T"+(i+1);
const record=v=>v===null?"fehlt":Number.isFinite(v)?mm(v):"offen";
export const describe=values=>"Regenhöhen in Millimetern. "+values.map((v,i)=>"Tag "+(i+1)+(v===null?" fehlt":Number.isFinite(v)?", "+mm(v):" noch offen")).join(". ")+".";
function glass(ctx,x,top,y,mark){
  const edge=mark?gold:cream;
  if(y===null){
    line(ctx,[[x-43,top],[x-43,base],[x+43,base],[x+43,top]],cream,3,[9,8]);
    word(ctx,"?",x,166,cream,65);
    return;
  }
  box(ctx,x-45,top,90,base-top+4,gradient(ctx.createLinearGradient(x-45,0,x+45,0),
    "#c3f6eb78","#41796c83","#07333a8d","#163b489a","#a7d6c578"),5,edge);
  ellipse(ctx,x,top,45,6);
  ctx.strokeStyle=edge;ctx.lineWidth=mark?4:2.6;ctx.stroke();
  if(y<base){
    box(ctx,x-43,y,86,base-y,gradient(ctx.createLinearGradient(x-43,y,x+42,base),
      "#64e2d5","#228b97","#0b516c"),1);
    ellipse(ctx,x,y,43,Math.min(5,(base-y)/2));
    ctx.fillStyle="#a5f8ee";ctx.fill();
    line(ctx,[[x-42,y],[x+42,y]],mint,2);
  }
  line(ctx,[[x-36,top+13],[x-36,base-7]],"#ffeec69d",4);
  for(let i=0;i<=10;i++){
    const Y=base-18*i;
    line(ctx,[[x+44-(i%5===0?28:12),Y],[x+44,Y]],cream,i%5===0?3.5:2);
  }
  if(mark)line(ctx,[[x-43,base+4],[x+43,base+4]],gold,5);
}
function row(ctx,values,{focus=[],moving=[],cap,days=values.map((_,i)=>i),target}={}){
  stage(ctx);
  const ceiling=cap??gauge(Math.max(0,...values.filter(Number.isFinite)));
  const y=v=>base-180*v/ceiling;
  word(ctx,"mm",39,34,cream,29);
  for(const n of [0,ceiling/2,ceiling]){
    word(ctx,mm(n),38,y(n),cream,30,65);
    line(ctx,[[73,y(n)],[728,y(n)]],"#fffae396",1.9,[6,6]);
  }
  for(const [i,v] of values.entries()){
    const x=mid(days[i]);
    const emphasis=focus.includes(i),color=emphasis?gold:cream;
    glass(ctx,x,68,Number.isFinite(v)?y(v):null,emphasis);
    if(!moving.includes(i))word(ctx,record(v),x,32,color,35,119);
    word(ctx,day(days[i]),x,315,color,32);
  }
  if(target!==undefined){
    const pts=[[67,y(target)],[731,y(target)]];
    line(ctx,pts,ink,7);
    line(ctx,pts,gold,4,[10,6]);
  }
}
function ranks(ctx,values,progress,caption){
  stage(ctx);
  word(ctx,"Von klein nach groß   ·   mm",380,40,gold,34);
  const days=values.map((_,i)=>i).filter(i=>Number.isFinite(values[i]));
  const n=days.length;
  const path=rankPaths(days.map(i=>values[i]));
  for(const [i,d] of days.entries()){
    const [j,rise]=path(i,progress);
    const x=380+(j-(n-1)/2)*136,y=188+rise*136;
    const mark=progress===1&&Math.abs(j-(n-1)/2)<=.5;
    dot(ctx,x+3,y+5,57,"#1123266b");
    dot(ctx,x,y,56,ink,mark?gold:cream,mark?6:2);
    word(ctx,day(d),x,y-21,mark?gold:mint,28);
    word(ctx,mm(values[d]),x,y+17,mark?gold:cream,39,98);
  }
  note(ctx,progress===1?caption:"Jede Zahl behält ihren Tag");
}
export function gap({ctx,m,model}){
  if(!model.show){row(ctx,first);note(ctx,"Das Regenbuch   ·   fünf Tage");return;}
  const focus=m.t<2?[1]:m.t<3.6?[2]:[0,1,3,4];
  row(ctx,first,{focus});
  note(ctx,m.t<2?"Tag 2   ·   gemessene 0 mm":m.t<3.6?"Tag 3   ·   keine Messung":"Vier gemessene Tage");
}
export function middle({ctx,m,model}){
  if(!model.show){row(ctx,first);note(ctx,"Welche beiden stehen in der Mitte?");return;}
  ranks(ctx,first,m.range(.32,3.8),"Median   ·   (2 + 4) : 2 = 3 mm");
}
export function logbook({ctx,m,model}){
  const {sheet}=model.values;
  const {report}=inspect(sheet);
  if(!model.show||!report){
    row(ctx,readSheet(sheet));
    note(ctx,sheet?.own?"Deine Regenhöhen in mm":"Zweite Messstelle   ·   Beispiel");
    return;
  }
  const {transfer:{moves,mean,median,sum,at},days,values,measured}=report;
  if(m.t<4.96){
    ranks(ctx,values,m.range(.23,3.56),"Median   ·   "+mm(median)+" mm");
    return;
  }
  const progress=m.range(5.47,9.78),u=moves.length*progress,{levels,active}=at(u);
  const focus=active?[active.from,active.to]:[];
  // Keep the ruler fixed, even as the largest reading shrinks.
  row(ctx,levels,{focus,days,cap:gauge(Math.max(...measured)),moving:levels.map((_,i)=>i),target:mean});
  if(progress===1)word(ctx,mm(sum)+" mm : "+days.length+" = "+mm(mean)+" mm",401,32,cream,34,586);
  if(active){
    const a=mid(days[active.from]),b=mid(days[active.to]);
    line(ctx,[[a,275],[a,289],[b,289],[b,275]],ink,11);
    line(ctx,[[a,275],[a,289],[b,289],[b,275]],mint,5);
    arrow(ctx,[a,289],[b,289],ink,2.2,12);
    dot(ctx,a+(b-a)*(u%1),289,7,gold,ink,2.3);
  }
  note(ctx,progress<1?mm(sum)+" mm auf "+days.length+" Tage verteilt":
    "Median "+mm(median)+" mm   ·   Mittelwert "+mm(mean)+" mm");
}
export function recovered({ctx,m,model}){
  const k=model.show?m.range(.48,3.34):0;
  row(ctx,[40,0,k?160*k:null,20,80],{cap:200,focus:[2],moving:k>0&&k<1?[2]:[]});
  note(ctx,k===1?"30 mm − 14 mm = 16 mm":"Gesamthöhe   ·   30 mm in fünf Tagen");
}
export function limits({ctx,m,model}){
  if(!model.show){row(ctx,last);note(ctx,"Fünf Tage   ·   eine Lücke");return;}
  stage(ctx);
  // Two witnesses in a single view. The extra values are examples even if
  // a learner produced two other, equally conclusive completions.
  if(m.t>2.4)word(ctx,"Beispiele in mm   ·   T3 im Quadrat",380,41,cream,34);
  for(const [i,n] of [0,100].entries()){
    const values=[30,50,n,60,90];
    const path=rankPaths(values);
    const t=m.range(.41+2*i,2.38+2*i);
    for(const [j,v] of values.entries()){
      const [slot,r]=path(j,t),x=380+126*(slot-2),y=119+147*i+r*124;
      const mark=t===1&&slot===2;
      if(j===2)box(ctx,x-35,y-35,70,70,ink,7,gold);
      else dot(ctx,x,y,36,ink,mark?cream:"#a1d2c2",mark?7:2);
      word(ctx,mm(v),x,y,j===2?gold:cream,38);
    }
    if(m.t>=4.38)line(ctx,[[343,165+147*i],[417,165+147*i]],cream,5);
  }
  group(ctx,{opacity:m.range(4.44,4.89)},()=>note(ctx,"Der Median liegt zwischen 5 und 6 mm"));
}
