import { decimal } from "../view/plot.js";
import { countParts } from "../models/count-parts.js";
import { scaleBars,barAxes,column } from "../view/bars.js";
import { box,line,group,dot,label } from "../view/draw.js";
import { gradient } from "../view/surface.js";
import { petal } from "../material/flower.js";

const ink="#133c35",cream="#fff7d4",colors=["#216d4e","#ffcb52","#a63820"];
export const leafKinds=["Grün","Gelb","Rot"];
export const leafCounts=[12,5,3];
const leaves=[["#26452c","#397a3e","#bbcc4e"],["#ab681b","#ffbc22","#fff3a3"],["#6d241d","#bd3818","#ff9f3c"]];
const accent=i=>i===1?ink:cream;
export const leafScale=scaleBars({x:114,y:63,w:579,h:252,min:0,max:14,step:2,count:3});
export const percentRuler={x:p=>164+p*5.1,y:i=>89+i*100};
export const roundChart={center:[217,198],r:151};
const text=(ctx,s,x,y,{size=32,color=ink,max=660}={})=>label(ctx,s,x,y,{color,size,max});

export function leaf(ctx,i,x,y,{size=1,angle=-.31}={}){
  group(ctx,{x,y,angle,sx:size},()=>{
    line(ctx,[[0,26],[0,42]],"#613f24",3.1);
    group(ctx,{y:32},()=>petal(ctx,66,33,leaves[i]));
    line(ctx,[[0,29],[0,-27]],i===1?"#ba681e":"#feef8d",1.9);
    for(let j=0;j<4;j++)for(const d of [-1,1])
      line(ctx,[[0,19-j*9],[d*(j===3?9:13),8-j*9]],"#fff2acbb",1.35);
  });
}
export function archive(ctx,t){
  text(ctx,"Fundstücke   ·   20 Blätter",380,43,{size:36});
  for(let i=0;i<3;i++){
    const y=120+i*89;
    text(ctx,leafKinds[i],77,y,{size:33,max:113});
    const n=leafCounts[i];
    for(let j=0;j<n;j++){
      const u=163+j*44;
      leaf(ctx,i,u,y+(1-t)*Math.sin(j*3+i)*8,{size:.94,angle:(1-t)*.59*Math.sin(j+2*i)-.18});
    }
    if(t===1)text(ctx,String(n),701,y,{size:32,max:52});
  }
}
function handle(ctx,x,y){
  dot(ctx,x,y,17,ink,cream,3.8);
  dot(ctx,x,y,5.6,cream);
}
export function leafColumns(ctx,p,values){
  barAxes(ctx,p,leafScale,{unit:"Blätter",size:28});
  for(let i=0;i<3;i++){
    column(ctx,p,leafScale,i,values[i],{ink,fill:colors[i],name:leafKinds[i],size:31,offset:43,text:String(values[i]),handle:true});
  }
}
export function leafBars(ctx,percent){
  const {x,y}=percentRuler;
  for(let i=0;i<=100;i+=20){
    const u=x(i);
    line(ctx,[[u,52],[u,329]],i?"#1c543c55":ink,i?2.1:3.3);
    text(ctx,i+" %",u,361,{size:28,max:99});
  }
  for(const [i,n] of percent.entries()){
    text(ctx,leafKinds[i],78,y(i),{max:130});
    if(n>0)box(ctx,x(0),y(i)-26,x(n)-x(0),52,colors[i],3,ink);
    handle(ctx,x(n),y(i));
  }
}
export function leafStrip(ctx,counts,{x=60,y=178,w=640,h=89,drag=false,labels=true,ticks=true}={}){
  const chart=countParts(counts),at=j=>x+w*j/chart.n;
  for(const {i,count,start,end} of chart.parts){
    if(!count)continue;
    box(ctx,at(start),y,w*count/chart.n,h,colors[i]);
    if(ticks)for(let k=start+1;k<end;k++)line(ctx,[[at(k),y],[at(k),y+h]],accent(i)+"ba",1.7);
    if(labels){
      const u=at((start+end)/2),v=drag?[232,502,643][i]:u;
      if(drag)line(ctx,[[v,y-36],[u,y-6]],ink,2.7);
      text(ctx,leafKinds[i],v,y-(drag?60:37),{max:drag?127:w*count/chart.n-2});
    }
    if(start>0)line(ctx,[[at(start),y-7],[at(start),y+h+7]],ink,4.2);
  }
  box(ctx,x,y,w,h,null,1,ink);
  if(drag){
    const u=at(chart.parts[1].end);
    handle(ctx,u,y+h/2);
    for(const n of [0,5,10,15,20])text(ctx,n*5+" %",at(n),y+h+56,{size:31});
    text(ctx,"Ein Streifen für alle 20 Blätter",380,54,{size:35});
  }
}
export function leafCircle(ctx,counts,{drag=false,legend="angles",center=roundChart.center,r=roundChart.r}={}){
  const chart=countParts(counts);
  for(const {i,count,start,end,degrees,percent} of chart.parts){
    if(count){
      ctx.beginPath();ctx.moveTo(...center);ctx.arc(...center,r,chart.direction(start),chart.direction(end));ctx.closePath();
      ctx.fillStyle=gradient(ctx.createRadialGradient(...center,7,...center,r),colors[i],colors[i],colors[i]+"c4");
      ctx.fill();ctx.strokeStyle=ink;ctx.lineWidth=2.7;ctx.stroke();
      if(count/chart.n>=.09)text(ctx,leafKinds[i].slice(0,2),...chart.rim(center,.68*r,(start+end)/2),{size:32,color:accent(i)});
    }
    if(legend){
      const y=127+i*79;
      leaf(ctx,i,429,y,{size:.77});
      text(ctx,leafKinds[i],517,y,{size:33,max:103});
      const v=decimal((legend==="angles"?degrees:percent).number(),1);
      text(ctx,v+(legend==="angles"?"°":" %"),653,y,{size:33,max:135});
    }
  }
  if(drag){
    text(ctx,"20 gleiche Schritte",568,48,{max:328,size:33});
    for(let j=0;j<chart.n;j++)line(ctx,[chart.rim(center,r,j),chart.rim(center,r+10,j)],ink,3.2);
    const v=chart.parts[0].end;
    line(ctx,[center,chart.rim(center,r,v)],ink,5.3);
    handle(ctx,...chart.rim(center,r,v));
    dot(ctx,...center,6,cream,ink,3);
  }
}
