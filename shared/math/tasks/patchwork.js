import { el,button } from "../stage/dom.js";
import "./patchwork.css";

// Rectangular cuts retain their true proportions. A material can cross
// several patches, while each patch remains selectable exactly once.
export function patchwork({width,height,parts,materials={},key="patches",title="Teilflächen",measure,legend}){
  if(!(width>0&&height>0))throw Error("Fläche fehlt");
  return ({container,record,update})=>{
    const ground=el("div",{class:"patchwork",role:"group","aria-label":title});
    ground.style.aspectRatio=width+" / "+height;
    if(measure){
      ground.style.backgroundSize=100*measure/width+"% "+100*measure/height+"%";
    }else ground.style.backgroundImage="none";
    const controls=[];
    const note=el("output",{class:"patch-note"});
    function render(){
      const selected=record.values[key]??[];
      for(const [id,b] of controls)b.setAttribute("aria-pressed",String(selected.includes(id)));
      note.textContent=selected.length?"Markiert   "+parts.filter(p=>selected.includes(p.id)).map(p=>p.name).join(" · "):legend;
    }
    for(const {id,x,y,w,h,name,layer,caption} of parts){
      if(x<0||y<0||w<=0||h<=0||x+w>width+1e-8||y+h>height+1e-8)throw Error("Teil außerhalb des Rahmens");
      const b=button("",()=>{
        const s=record.values[key]??[];
        update(key,s.includes(id)?s.filter(v=>v!==id):[...s,id]);
        render();
      });
      b.setAttribute("aria-label",name);b.dataset.patch=id;
      Object.assign(b.style,{left:100*x/width+"%",top:100*y/height+"%",width:100*w/width+"%",height:100*h/height+"%",
        backgroundColor:materials[layer]??"transparent"});
      if(caption)b.append(el("span",{},caption));
      b.append(el("span",{class:"patch-check","aria-hidden":"true"},"✓"));
      controls.push([id,b]);ground.append(b);
    }
    container.append(el("div",{class:"patch-stage"},el("p",{},title),ground,note));
    render();
    return {request:render};
  };
}
