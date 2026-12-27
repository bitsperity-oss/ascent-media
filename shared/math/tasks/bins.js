import "./bins.css";
import { el,button } from "../stage/dom.js";
import { picture } from "../view/picture.js";

// Give every entry its own explicit alternatives. An unassigned entry is
// distinguishable from either answer and can be restored by a second press.
export function bins({items,groups,key="bins",title,describe,paint,paper,alt,width=760,height=400}){
  return ({container,record,update})=>{
    const canvas=el("canvas",{role:"img","aria-label":alt});
    canvas.style.aspectRatio=width+"/"+height;
    container.append(canvas);
    const read=()=>record.values[key]??{};
    const view=picture(canvas,()=>({paint,paper,width,height,model:{...record,assigned:read()}}));
    const list=el("div",{class:"bins",role:"group","aria-label":title});
    const note=el("div",{class:"bins-note",role:"status"});
    const buttons=[];
    const sync=()=>{
      const values=read();
      for(const [x,k,b] of buttons)b.setAttribute("aria-pressed",String(values[x]===k));
      const info=describe(values);
      note.textContent=info;
      canvas.setAttribute("aria-label",alt+" "+info);
      view.request();
    };
    for(const v of items){
      const name=String(v);
      const row=el("div",{class:"bin"},el("span",{},name));
      for(const [k,text] of Object.entries(groups)){
        const control=button(text,()=>{
          const next={...read()};
          if(next[v]===k)delete next[v];
          else next[v]=k;
          update(key,next);
          sync();
        });
        control.dataset.slot=k;
        control.dataset.value=name;
        control.setAttribute("aria-label",name+" zu "+text);
        buttons.push([v,k,control]);
        row.append(control);
      }
      list.append(row);
    }
    container.append(list,note);
    sync();
    return view;
  };
}
