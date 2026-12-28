import { group,dot,line,label } from "./draw.js";
import { gradient } from "./surface.js";

const tau=2*Math.PI;
export function clockText(minutes){
  if(!Number.isInteger(minutes)||minutes<0)throw RangeError("Zeitpunkt in ganzen Minuten angeben");
  const pair=v=>String(v).padStart(2,"0");
  return pair(Math.floor(minutes/60)%24)+":"+pair(minutes%60);
}

// Position the shorter hand continuously. The ring measures time taken
// from a known instant, including the wrap from minute 59 to minute 0.
export function dayClock(ctx,p,{x=196,y=193,r=142,start,elapsed=0,ring=true}){
  if(!(elapsed>=0&&Number.isFinite(start+elapsed)&&r>0))throw RangeError("Uhrzeit prüfen");
  const time=start+elapsed;
  const point=(angle,d)=>[x+r*d*Math.sin(angle),y-r*d*Math.cos(angle)];
  dot(ctx,x+3,y+6,r,"#41290d53");
  dot(ctx,x,y,r,gradient(ctx.createLinearGradient(x-r,y-r,x+r,y+r),
    "#fff3c8","#af6929","#ffda86","#7e4c27"),"#623e1d",2.4);
  dot(ctx,x,y,r*.931,"#fff4d8","#8d5b2b",3);
  const dark="#194737",light="#a23819";
  for(let i=0;i<60;i++){
    const a=tau*i/60,major=i%5===0;
    line(ctx,[point(a,.88),point(a,major?.765:.844)],dark,major?3.4:1.55);
    if(i%15===0)label(ctx,i/5||12,...point(a,.694),{size:r*.176,weight:580,color:dark});
  }
  if(ring&&elapsed>0){
    group(ctx,{},()=>{
      ctx.beginPath();
      const a=tau*(start%60)/60-Math.PI/2;
      ctx.arc(x,y,r*1.058,a,a+tau*Math.min(1,elapsed/60));
      ctx.lineWidth=r*.057;ctx.strokeStyle=p.mark;ctx.lineCap="round";ctx.stroke();
    });
  }
  const short=tau*time/720,long=tau*time/60;
  line(ctx,[point(short,-.08),point(short,.395)],dark,.071*r);
  line(ctx,[point(long,-.156),point(long,.565)],light,.036*r);
  dot(ctx,x,y,.066*r,"#d4a557","#47280f",2);
}
