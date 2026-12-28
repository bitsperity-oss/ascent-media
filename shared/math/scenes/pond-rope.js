import { hemp,stanchions } from "../material/hemp.js";
import { lilyPond } from "../material/jetty.js";
import { group,dot,box,label,arrow } from "../view/draw.js";
import { spanMark } from "../view/marks.js";

// Count intervals from the start, not the posts. Physical posts, marks
// and slider share one coordinate transform, also when the unit changes.
export function pondRope(parts=4,units=2){
  if(![parts,units].every(Number.isSafeInteger)||parts<1||units<1||parts*units>24||units>6)
    throw new RangeError("Einteilung am Teich prüfen");
  const pond=lilyPond(),post=stanchions();
  const left=84,right=676,max=units*parts;
  const x=i=>left+(right-left)*i/max;
  function show(ctx,p,{t=0,from,pos,notches=1,text,start=0}={}){
    pond(ctx,t);
    const y=188;
    const cream="#fff1d2",dark="#0d3237",gold="#ffc958";
    box(ctx,40,y-63,680,132,"#09272f59",24);
    for(let i=0;i<=max;i+=parts)post(ctx,[x(i),251],[x(i),y],{w:30});
    hemp(ctx,u=>[x(max*u),y],{width:15,count:112});
    for(let i=0;i<=max;i++){
      const whole=i%parts===0;
      if(whole){
        dot(ctx,x(i),y,13,cream,dark,3.8);
        box(ctx,x(i)-30,248,60,55,dark,11);
        label(ctx,start+i/parts,x(i),276,{size:36,color:cream});
      }else group(ctx,{opacity:typeof notches==="function"?notches(i):notches},()=>{
        box(ctx,x(i)-6,y-19,12,38,cream,4,dark);
      });
    }
    if(from!=null){
      dot(ctx,x(from),y,18,dark,cream,5);
      if(pos!=null&&pos!==from)arrow(ctx,[x(from),135],[x(pos),135],gold,5,14);
    }
    if(pos!=null){
      dot(ctx,x(pos),y,24,dark,cream,2);
      dot(ctx,x(pos),y,17,dark,gold,9);
    }
    if(text){
      box(ctx,150,29,460,71,dark,15);
      label(ctx,text,380,66,{size:36,color:cream,weight:570,max:433});
    }
    if(units<=3){
      box(ctx,x(0)-15,312,x(parts)-x(0)+30,72,dark,13);
      spanMark(ctx,p,x(0),x(parts),321,"ein Ganzes",{size:30,color:cream});
    }
  }
  return {left,right,max,x,show};
}
