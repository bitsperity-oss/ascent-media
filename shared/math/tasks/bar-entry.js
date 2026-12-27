import { handles } from "./handles.js";
import { scaleBars,barAxes,column } from "../view/bars.js";
import { decimal } from "../view/plot.js";

// Integer tick index and physical measurement are independent. The marker is
// the upper edge even on a truncated axis. Keyboard and dragging share a scale.
export function barEntry({items,min=0,max,unit="",step=1,division=1,paper="linen",alt,overlay}){
  const s=scaleBars({x:100,y:64,w:603,h:249,count:items.length,min,max,step});
  const read=n=>n/division;
  const format=n=>decimal(read(n))+(unit?" "+unit:"");
  return handles({axes:"y",alt,paper,
    describe:values=>items.map(({name,key})=>name+" bei "+format(values[key])).join(". "),
    controls:items.map(({key,name,start=min})=>({key,label:name,min:min*division,max:max*division,start:start*division,format})),
    points:()=>items.map(({key},i)=>({at:[s.X(i),200],pick:(_,y)=>({[key]:s.read(y)*division})})),
    paint(frame){
      const {ctx,p,model}=frame;
      barAxes(ctx,p,s,{unit,size:24});
      const values=items.map(({key})=>read(model.positions[key]));
      items.forEach(({name,key},i)=>column(ctx,p,s,i,values[i],{
        text:format(model.positions[key]),name,ink:i%2?p.other:p.mark,offset:44,handle:true
      }));
      overlay?.({...frame,s,values});
    }
  });
}
