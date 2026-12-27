import { observe } from "../../shared/math/stage/observe.js";
import { handles } from "../../shared/math/tasks/handles.js";
import { impressions } from "../../shared/math/tasks/impressions.js";
import { plane } from "../../shared/math/models/plane.js";
import { arch } from "../../shared/math/models/arch.js";
import { stoneArch } from "../../shared/math/scenes/stone-arch.js";
import { parabola } from "../../shared/math/view/parabola.js";
import { line,arrow,dot,label,box } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";

const g=plane([-17,17],[-1,12],[6,22,748,286],true),scene=stoneArch();
const initial={l:-10,r:10,h:6};
const design=({l,r,h})=>arch(l,r,h);
const unit=v=>decimal(v)+" m";
const describe=({l,r,h})=>"Füße bei "+unit(l)+" und "+unit(r)+". Mitte bei "+unit((l+r)/2)+", Höhe "+unit(h)+".";
function marks({l,r,h}){
  return [{at:g.point(l,0),pick:x=>({l:g.model(x,0)[0]})},
    {at:g.point(r,0),pick:x=>({r:g.model(x,0)[0]})},
    {at:g.point((l+r)/2,h),pick:(x,y)=>({h:g.model(x,y)[1]})}];
}
const instrument=handles({paper:"dusk",alt:"Steinbogen mit drei goldenen Griffen.",describe,points:marks,
  controls:[["l","Ufer links",-14,-4],["r","Ufer rechts",4,14],["h","Krone",2,9]]
    .map(([key,label,min,max])=>({key,label,min,max,start:initial[key],format:unit})),
  paint({ctx,p,model}){
    const a=design(model.positions);
    scene(ctx,g,a);
    for(const s of model.values.impressions??[]){
      const b=design(s);
      for(const [ink,width] of [["#5c240dd4",5.5],["#ffbd82",3]])
        parabola(ctx,p,g,b.f,{left:b.left,right:b.right,ink,width,dash:[12,7]});
    }
    const [x,y]=g.point(a.middle,a.height);
    line(ctx,[[x,y],[x,g.y(0)]],"#fffbdd",2.5,[6,7]);
    line(ctx,[[g.x(a.left),286],[g.x(a.right),286]],"#fffbdd",2);
    parabola(ctx,p,g,a.f,{left:a.left,right:a.right,ink:"#fff09f",width:4});
    for(const [{at:[u,v]},i] of marks(model.positions).map((mark,i)=>[mark,i])){
      dot(ctx,u,v,13,"#fff5b4","#153b36",3.4);dot(ctx,u,v,5,"#a84b28");
      for(const d of [-1,1]){
        const end=t=>i===2?[u,v+d*t]:[u+d*t,v];
        arrow(ctx,end(17),end(35),"#153b36",6,14);
        arrow(ctx,end(17),end(34),"#fff5c3",2.6,10);
      }
    }
    box(ctx,133,326,494,51,"#0e3330ef",25);
    label(ctx,"Spannweite "+unit(a.width)+"   ·   Höhe "+unit(a.height),380,352,{size:26,max:455,color:"#ffedbf"});
  }});
observe({lead:"Zieh die beiden Ufer seitwärts oder die Krone nach oben. Merke dir bis zu drei Umrisse. Wie viele verschiedene Bögen passen über dieselben Ufer?",
  widget:impressions(instrument,{initial,remove:"Letzten entfernen"}),
  comment(values){
    const current={...initial,...values},a=design(current),past=values.impressions??[];
    const same=past.find(b=>b.l===current.l&&b.r===current.r&&b.h!==current.h);
    const middle="Die Krone sitzt über "+unit(a.middle)+", genau zwischen den Füßen. ";
    const history=" "+past.map((b,i)=>"Bogen "+(i+1)+" reicht von "+unit(b.l)+" bis "+unit(b.r)+" bei "+unit(b.h)+" Höhe.").join(" ")+(past.length===3?" Der nächste ersetzt den ältesten.":"");
    if(same)return "Gleiche Ufer, zwei Höhen. Welche Messung mitten im Bogen könnte die Entwürfe unterscheiden?"+history;
    if(!past.length)return middle+"Merke den Umriss und bewege anschließend nur die Krone.";
    const other=past.at(-1),b=design(other);
    if(b.width===a.width&&b.middle!==a.middle&&a.height===b.height)
      return "Die ganze Öffnung ist um "+unit(Math.abs(b.middle-a.middle))+" verschoben. Wie hast du das geschafft?"+history;
    return middle+"Verschiebe nur ein Ufer um 2 m. Wie weit wandert die Krone?"+history;
  }});
