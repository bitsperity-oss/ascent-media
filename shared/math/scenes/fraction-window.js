import { label,dot,line,polygon,group,box } from "../view/draw.js";
import { fractionMark } from "../view/marks.js";
import { wovenScale } from "../view/woven-scale.js";
import { readFraction } from "../tasks/written-fraction.js";
import { clamp } from "../core/numbers.js";

// The enlarged interval keeps a connection to its exact bounds on
// the whole. At high magnification use words rather than draw a point
// on a forbidden endpoint when its distance is smaller than the pen.
export function enlargedGap(window,steps,{key,alt,explain}){
  const {left,right,midpoint,position,inside}=window;
  const start=72,length=616,lo=110,hi=650;
  if(left.n<0n||right.n>right.d)throw RangeError("Ausschnitt aus dem Einheitsband wählen");
  const a=start+length*left.number(),b=start+length*right.number();
  return {alt,explain,paper:"linen",duration:3.6,height:360,
    paint({ctx,p,m,model}){
      wovenScale(ctx,p,start,32,length,47,{parts:steps,count:steps,ink:"#27665e"});
      for(const [x,text] of [[35,0],[725,1]])label(ctx,text,x,57,{size:35,color:p.ink});
      box(ctx,a,27,b-a,57,"#ffd47878",1,p.mark);
      polygon(ctx,[[a,84],[b,84],[hi,206],[lo,206]],"#d296381c");
      for(const [x,y,value] of [[a,lo,left],[b,hi,right]]){
        line(ctx,[[x,84],[y,206]],p.mark,2.4,[6,6]);
        fractionMark(ctx,p,String(value.n),String(value.d),y,277,{size:40});
      }
      line(ctx,[[lo,206],[hi,206]],p.ink,4);
      for(const x of [lo,hi])dot(ctx,x,206,11,p.paper,p.ink,4);
      if(!model.show){
        label(ctx,"?",380,263,{color:p.mark,size:48,weight:580});
        return;
      }
      const entered=key&&readFraction(model.values[key])?.value;
      const custom=entered&&inside(entered),q=custom?entered:midpoint;
      const u=position(q).number(),x=lo+(hi-lo)*u;
      const near=Math.min(x-lo,hi-x)<34;
      const full=String(q.n).length<=3&&String(q.d).length<=3;
      group(ctx,{opacity:m.range(0,.6)},()=>{
        line(ctx,[[380,188],[380,224]],p.ink,3);
        box(ctx,165,117,430,54,"#fff4d8",9);
        const title=near?"sehr nah am Rand":custom?"dein Bruch":"ein möglicher Bruch";
        label(ctx,title,380,144,{color:p.ink,size:30,max:408});
      });
      group(ctx,{opacity:m.range(.7,1.4)},()=>{
        if(!near)dot(ctx,x,206,13,p.mark,p.ink,2.5);
        const cx=clamp(x,229,531);
        if(!near&&full){
          if(cx!==x)line(ctx,[[x,222],[cx,239]],p.mark,2);
          fractionMark(ctx,p,String(q.n),String(q.d),cx,287,{size:41,color:p.mark});
        }else label(ctx,"echt dazwischen",380,273,{size:31,color:p.ink,max:365});
      });
    }};
}
