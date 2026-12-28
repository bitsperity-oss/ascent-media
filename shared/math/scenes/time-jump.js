import { clockText,dayClock } from "../view/day-clock.js";
import { unfold } from "./unfold.js";
import { group,label,line,dot } from "../view/draw.js";
import { mix } from "../core/numbers.js";

// Split a duration at whole hours, preserving the scale of each part.
export function timeJump(start,duration,{alt,explain}={}){
  if(!(Number.isInteger(duration)&&duration>=1&&duration<=180&&start>=0&&Number.isInteger(start)))
    throw RangeError("Zeitabschnitt prüfen");
  const end=start+duration,times=[start];
  for(let h=start-start%60+60;h<end;h+=60)times.push(h);
  times.push(end);
  return {...unfold({alt:alt??"Die Uhr steht auf "+clockText(start)+". Gesucht ist die Zeit nach "+duration+" Minuten.",
    explain:explain??times.map(clockText).join(", dann ")+".",
    body:307,foot:91,start:clockText(start)+" + "+duration+" min",finish:clockText(end)+" Uhr",
    develop:4.2,size:43,
    draw({ctx,p,progress}){
      const elapsed=progress*duration;
      dayClock(ctx,p,{x:179,y:155,r:131,start,elapsed,ring:duration<=60});
      const u=n=>mix(367,687,(n-start)/duration);
      line(ctx,[[367,148],[687,148]],p.grid,6);
      if(elapsed>0)line(ctx,[[367,148],[u(start+elapsed),148]],p.mark,6);
      for(const [i,t] of times.entries()){
        const before=times[i-1];
        const shown=t-start<=elapsed;
        dot(ctx,u(t),148,8,shown?p.ink:p.paper,p.ink,2);
        if(!shown)continue;
        label(ctx,clockText(t),u(t),i%2?247:59,{size:31,color:p.ink});
        if(i>0)group(ctx,{opacity:1},()=>{
          const x=(u(t)+u(before))/2;
          label(ctx,"+"+(t-before),x,i%2?107:191,{size:30,color:p.mark});
        });
      }
    }}),requireAnswer:true};
}
