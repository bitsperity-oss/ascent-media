import { afterAnswer } from "./after-answer.js";
import { handles } from "./handles.js";
import { decimal } from "../view/plot.js";
import { dot,line,label } from "../view/draw.js";
import { staff } from "../material/staff.js";

// Two independently movable marks on opposite sides of one oak staff.
// Both can occupy the same height. A unit on the input can be a subdivision.
export function gauge({marks,max,steps=1,unit="cm",x=380,y=344,height=288,draw,alt,paper="linen",duration=4}){
  if(marks.length!==2||!Number.isSafeInteger(max)||max<1||!Number.isSafeInteger(steps)||steps<1)
    throw Error("Zwei Marken, Höhe und Teilung angeben");
  const count=max*steps;
  const Y=i=>y-height*i/count;
  const X=j=>x+(j?1:-1)*57;
  const format=i=>decimal(i/steps,3)+" "+unit;
  return afterAnswer(handles,{
    axes:"y",alt,paper,duration,controls:marks.map(({key,name,start})=>({key,label:"Marke "+name,min:0,max:count,start,format})),
    describe:values=>marks.map(({key,name})=>name+" bei "+format(values[key])).join(". "),
    points:values=>marks.map(({key},j)=>({at:[X(j),Y(values[key])],pick:(_,z)=>({[key]:(y-z)*count/height})})),
    paint(frame){
      const {ctx,p,model}=frame;
      const lines=marks.map(({key,name},j)=>({
        key,name,x:X(j),y:Y(model.positions[key]),value:model.positions[key]/steps,ink:j?p.other:p.mark
      }));
      draw(frame,lines);
      staff(ctx,{x,y,height,w:51,size:21,ticks:Array.from({length:max+1},(_,i)=>[height*i/max,i%2===0?i:null])});
      for(const [j,l] of lines.entries()){
        line(ctx,[[l.x,l.y],[x+(j?24:-24),l.y]],l.ink,4.2);
        dot(ctx,l.x,l.y,21,p.paper,l.ink,3.8);
        label(ctx,l.name,l.x,l.y,{color:l.ink,size:25,weight:600});
      }
    }
  });
}
