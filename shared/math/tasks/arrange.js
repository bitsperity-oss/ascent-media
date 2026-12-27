import { spotMap } from "./spot-map.js";
import { el,button } from "../stage/dom.js";
import { motion } from "../core/motion.js";

// Permute objects without allowing duplicates or holes. The state is
// the order itself, so a change of focus is never mathematical evidence.
export function arrange({items,positions,name,paint,label,alt,paper="linen",w=760,h=400}){
  if(!items.length||items.length!==positions.length||new Set(items).size!==items.length)
    throw Error("Für jedes Objekt genau einen Platz vorsehen");
  return ({container,record,update,ui})=>{
    const order=()=>record.values.order??items;
    const note=el("p",{class:"arrange-state",role:"status"});
    note.style.cssText="padding:10px 12px;text-align:center;font-size:17px";
    let selected=-1,flight,start;
    function describe(){
      note.textContent=alt(order())+" · "+(selected<0?"Zwei Plätze zum Tauschen wählen.":name(order()[selected])+" gewählt. Nun den zweiten Platz wählen.");
    }
    const spots=positions.map((pt,i)=>({...pt,name:()=>"Platz "+(i+1)+" · "+name(order()[i]),pressed:()=>selected===i}));
    const view=spotMap(container,{width:w,height:h,label,spots,select:i=>{
      if(selected===-1){selected=i;flight=null;}
      else if(i===selected)selected=-1;
      else{
        const list=[...order()];
        flight=[selected,i];start=undefined;
        [list[i],list[selected]]=[list[selected],list[i]];
        selected=-1;
        update("order",list);
      }
      describe();view.request();
    },frame(time){
      const calm=ui.calm.matches;
      const t=calm||!flight?1:Math.min(1,(time-(start??=time))/600);
      const positionsNow=positions.map(({x,y},i)=>{
        if(!flight?.includes(i)||t===1)return [x,y];
        const from=positions[flight.find(j=>j!==i)];
        const a=motion(t).range(0,1);
        return [from.x+(x-from.x)*a,from.y+(y-from.y)*a-(i===flight[0]?65:-45)*Math.sin(Math.PI*a)];
      });
      return {paint,paper,reduced:calm,t,playing:t<1,model:{...record,order:order(),selected,positions:positionsNow}};
    }});
    const reset=button("Anordnung zurücksetzen",()=>{
      flight=null;selected=-1;update("order",[...items]);describe();view.request();
    },"reset");
    reset.style.margin="0 auto 12px";
    container.append(note,reset);describe();
    ui.calm.addEventListener("change",view.request);
    return {request:view.request,destroy(){view.destroy();ui.calm.removeEventListener("change",view.request);}};
  };
}
