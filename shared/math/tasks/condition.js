import { spotMap } from "./spot-map.js";
import { el } from "../stage/dom.js";
import "./condition.css";
import { gridLayout } from "../view/book.js";
import { fourFields } from "../view/contingency.js";
import { box,line } from "../view/draw.js";

// Remove cells from the original sample space. Keep the margins
// visible as original totals, not recalculated conditional counts.
export function maskCells({table,rows,columns,unit="Fälle",key="hidden",paper="linen",label}){
  const options={x:12,y:9,width:736,h:104,weights:[1.15,1.05,1.05,.82]};
  const layout=gridLayout(options.weights,4,options);
  const items=rows.flatMap((name,i)=>columns.map((col,j)=>({
    id:2*i+j,name:name+" · "+col+" · "+table.cells[i][j],count:table.cells[i][j],
    point:layout.cell(i+1,j+1),width:layout.edges[j+2]-layout.edges[j+1]
  })));
  return ({container,record,update})=>{
    const hidden=()=>record.values[key]??[];
    const status=el("p",{class:"condition-note",role:"status"});
    function paint({ctx,p}){
      fourFields(ctx,p,table,{...options,unit,rows,columns,size:34});
      for(const {point:[x,y],width,id} of items)if(hidden().includes(id)){
        const w=width-5,h=options.h-5;
        box(ctx,x-w/2,y-h/2,w,h,p.ink,9);
        for(const s of [-1,1])line(ctx,[[x-24,y-24*s],[x+24,y+24*s]],p.paper,4);
      }
    }
    const view=spotMap(container,{height:434,label,frame:()=>({paper,paint}),
      spots:items.map(({point:[x,y],width,id,name})=>({x,y,w:width,h:options.h,
        name,pressed:()=>hidden().includes(id)})),
      select:id=>{
        const values=hidden();
        update(key,values.includes(id)?values.filter(j=>j!==id):[...values,id]);
      }});
    function request(){
      view.request();
      const left=items.filter(v=>!hidden().includes(v.id)).reduce((n,v)=>n+v.count,0);
      status.textContent="Sichtbar   "+left+" von "+table.total+" · Die Randsummen zeigen weiterhin alle Fälle.";
    }
    container.append(status);request();
    return {request,destroy:view.destroy};
  };
}
