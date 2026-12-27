import "./matrix.css";
import { el,button } from "../stage/dom.js";

// Real buttons preserve the same hit area and row/column coordinates for touch,
// keyboard and assistive technology. A new task gets an independent selection.
export function matrix({rows,cols=rows,key="selected",title,rowName,colName,mark="✓",
  content=(a,b)=>"",id=(a,b)=>a+","+b,describe}){
  return ({container,record,update})=>{
    const grid=el("table",{class:"matrix"});
    grid.append(el("caption",{},title));
    const head=el("tr",{},el("td",{}));
    for(const c of cols)head.append(el("th",{scope:"col","aria-label":colName+" "+c},c));
    grid.append(el("thead",{},head));
    const body=el("tbody",{});
    const note=el("p",{class:"matrix-note",role:"status"});
    const buttons=[];
    const selected=()=>record.values[key]??[];
    const sync=()=>{
      const values=selected();
      for(const [a,b,x,control] of buttons){
        const on=values.includes(x);
        control.setAttribute("aria-pressed",String(on));
        control.textContent=on?mark:content(a,b);
      }
      note.textContent=describe?describe(values):"Markiert   "+values.length;
    };
    for(const a of rows){
      const tr=el("tr",{},el("th",{scope:"row","aria-label":rowName+" "+a},a));
      for(const b of cols){
        const x=id(a,b);
        const control=button("",()=>{
          const values=selected();
          update(key,values.includes(x)?values.filter(k=>k!==x):[...values,x]);
          sync();
        });
        control.dataset.cell=x;
        control.setAttribute("aria-label",rowName+" "+a+", "+colName+" "+b);
        buttons.push([a,b,x,control]);
        tr.append(el("td",{},control));
      }
      body.append(tr);
    }
    grid.append(body);
    const pane=el("div",{class:"matrix-scroll"},grid);
    container.append(pane,note);
    sync();
    return {request:sync};
  };
}
