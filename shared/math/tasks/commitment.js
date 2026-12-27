import { el,button } from "../stage/dom.js";

// The second instrument is built from a snapshot of the learner's own example.
// A change of example invalidates all dependent input and disposes its surface.
export function commitment({first,accept,second,fix="Übernehmen",change="Beispiel ändern",
  key="example",clear=["steps"]}){
  return args=>{
    const {container,record,update}=args;
    let active;
    const pane=el("div",{class:"commit-pane"});
    const note=el("div",{role:"status"});
    const row=el("div",{class:"actions",style:"padding:10px 14px"});
    container.append(pane,row);
    const render=()=>{
      active?.destroy?.();
      pane.replaceChildren();
      const locked=record.values[key];
      const next=button(locked?change:fix,()=>{
        if(locked){
          update(key,null);
          for(const k of clear)update(k,null);
        }else{
          const answer=accept(record.values);
          if(typeof answer==="string"){
            note.textContent=answer;
            return;
          }
          update(key,answer);
        }
        note.replaceChildren();
        render();
        row.querySelector("button").focus({preventScroll:true});
        container.scrollIntoView({block:"nearest"});
      },locked?"undo":"next",locked?"":"primary");
      row.replaceChildren(next,note);
      active=(locked?second(locked):first)({...args,container:pane,update:(k,v)=>{
        note.replaceChildren();
        update(k,v);
      }});
    };
    render();
    return {request:()=>active?.request?.(),destroy:()=>active?.destroy?.()};
  };
}
