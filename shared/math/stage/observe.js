import { mount } from "./mount.js";
import { el,button } from "./dom.js";
import "./observe.css";

// The same visual instrument can be explored freely first, then reused in a later task.
export function observe({lead,widget,comment}){
  const ui=mount({lead,decoration:false,layout:"observe"});
  const container=el("div",{class:"illustration"});
  const caption=el("p",{class:"remark","aria-live":"polite"});
  ui.content.append(container,caption);
  let view;
  function reset(){
    view?.destroy?.();
    container.replaceChildren();
    const record={values:{}};
    function update(key,value){
      if(key!==undefined)record.values[key]=value;
      caption.textContent=comment(record.values);
    }
    view=widget({container,record,update,ui});
    update();
  }
  ui.tools.append(button("Zurücksetzen",reset,"reset"));
  reset();
  return ui;
}
