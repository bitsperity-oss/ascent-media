import { el,button } from "../stage/dom.js";

// Capture independently selected, immutable measurements in a task's
// local answer record. A change to the apparatus never edits old rows.
export function observations(build,{key="samples",value,describe,count=3,same=(a,b)=>a===b}){
  return args=>{
    const {container,record,update}=args;
    const view=build(args);
    const rows=el("ol",{class:"observation-list"});
    const note=el("span",{role:"status"});
    const samples=()=>record.values[key]??[];
    const add=button("Messung notieren",()=>{
      const v=value(record.values);
      if(v==null){note.textContent="An dieser Stelle ist keine Messung möglich.";return;}
      if(samples().some(s=>same(s,v))){note.textContent="Diese Position ist schon notiert. Wähle eine andere.";return;}
      set([...samples(),v]);
    });
    const undo=button("Letzte zurücknehmen",()=>set(samples().slice(0,-1)));
    function refresh(){
      const list=samples();
      add.disabled=list.length>=count;
      undo.disabled=!list.length;
      rows.replaceChildren(...list.map(v=>el("li",{},describe(v))));
      note.textContent=list.length+" von "+count+" Messungen";
    }
    function set(list){update(key,list);refresh();}
    container.append(el("div",{class:"actions"},add,undo),note,rows);
    refresh();
    return view;
  };
}
