import { pondBench,pierGauge } from "./pond-bench.js";
import { group,line,box,dot,label } from "../view/draw.js";
import { gradient } from "../view/surface.js";
import { pipePath } from "../models/water-parcel.js";
import { decimal } from "../view/plot.js";
import { clamp } from "../core/numbers.js";

const arc=(x,y,r,a,b)=>Array.from({length:21},(_,i)=>{
  const t=a+Math.PI*i/20*b;
  return [x+r*Math.cos(t),y+r*Math.sin(t)];
});
function copper(ctx,x,y,angle=0){
  group(ctx,{x,y,angle},()=>{
    box(ctx,-13,-23,26,46,gradient(ctx.createLinearGradient(0,-23,0,23),
      "#702c21","#fdc482","#c87b48","#632d1e","#e69053"),5,"#482213");
    for(const d of [-8,8])line(ctx,[[d,-20],[d,20]],"#693322",1.3);
    dot(ctx,0,0,4,"#ffe993","#672c19");
    line(ctx,[[-2,-2],[2,2]],"#672c19",1.4);
  });
}

// Schematic cross-section. The transparent tube is already filled.
// Reflection and glints are decoration. Only swept volume determines
// the two coloured boundaries, including inside the elbows.
export function measuringChannel(parcel,{capacity=8}={}){
  const scene=pondBench(),r=54,x=586,y=349,w=154,h=236;
  const points=[[-8,122],...arc(234,176,r,-Math.PI/2,.5),
    ...arc(342,279,r,Math.PI,-.5),[x-w/2,333]];
  const tube=pipePath(points,parcel.pipe);
  const position=amount=>{
    const v=parcel.at(amount);
    return v.inPipe>0?tube.point((v.start+v.end)/2):[x,y-h*(v.bottom+v.top)/(2*capacity)];
  };
  function draw(ctx,p,time,amount,{zoom=1,caption=true}={}){
    const sample=parcel.at(amount);
    if(sample.level>capacity)throw RangeError("Skala überschritten");
    const [u,v]=position(amount);
    // Keep the entire graduated ruler in shot, including while following
    // the front around an elbow at the other side of the picture.
    const dx=clamp(380-u*zoom,760*(1-zoom),Math.min(0,747-(x+w/2+61)*zoom));
    const dy=clamp(200-v*zoom,400*(1-zoom),0);
    group(ctx,{x:dx,y:dy,sx:zoom},()=>{
      scene(ctx,p,time);
      for(const [color,width] of [["#38241a",38],["#f0b472",33],["#13474c",29],["#2e8b99",23]])
        line(ctx,points,color,width);
      if(sample.inPipe>0)group(ctx,{},()=>{
        const span=tube.span(sample.start,sample.end);
        ctx.beginPath();
        span.forEach(([a,b],i)=>i?ctx.lineTo(a,b):ctx.moveTo(a,b));
        ctx.lineWidth=24;ctx.lineCap="butt";ctx.strokeStyle="#ffcc5e";ctx.stroke();
      });
      line(ctx,points.map(([a,b])=>[a-2,b-6]),"#faffdf89",4.2);
      for(let i=0;i<30;i++){
        const s=(i*parcel.pipe/30+amount)%parcel.pipe;
        dot(ctx,...tube.point(s),i%3?1.8:3.1,"#eafff8ad");
      }
      for(const [a,b,t] of [[43,122,0],[205,122,0],[288,206,Math.PI/2],[288,259,Math.PI/2],[403,333,0],[493,333,0]])
        copper(ctx,a,b,t);
      pierGauge(ctx,x,sample.level,{y,h,w,capacity,marks:[0,2,4,6,8]});
      if(sample.inTank>0){
        const y0=y-sample.top*h/capacity,H=sample.inTank*h/capacity;
        box(ctx,x-w/2+5,y0,w-10,H,"#ffca4fce");
        line(ctx,[[x-w/2+6,y0],[x+w/2-6,y0]],"#fff2ac",2.5);
      }
    });
    if(caption){
      const hundredths=Math.round(sample.inPipe*100);
      box(ctx,26,25,405,60,"#0f3535ed",16,"#fadfa2");
      label(ctx,"Gold im Rohr  "+decimal(hundredths/100,2)+" l",42,55,{align:"left",color:"#ffca5f",size:22,max:209});
      label(ctx,"Im Glas  "+decimal((Math.round(parcel.size*100)-hundredths)/100,2)+" l",415,55,{align:"right",color:"#ffca5f",size:22,max:150});
    }
    return sample;
  }
  return {draw,position,tube};
}
