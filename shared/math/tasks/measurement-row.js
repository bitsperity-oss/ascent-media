import {el,button} from "../stage/dom.js";
import {illustration} from "../stage/illustration.js";
import {stillDrawing} from "../models/solution-clip.js";
import "./measurement-row.css";

// Store only the working copy. A switch to the example never overwrites
// the learner's measurements. A missing reading can be restored in place.
export function measurementRow({labels,title,unit,help,inspect,paint,alt,key="sheet"}){
  return context=>{
    const {ui,record,update,container}=context;
    const state=()=>record.values[key]??{own:false,rows:labels.map(()=>({omitted:false,text:""}))};
    const choose=own=>{
      const data=state();
      if(own===data.own)return;
      // Swap the calculation draft too. update() reads the live fields
      // and invalidates evidence that depended on the previous row.
      const fields=[...panel.querySelectorAll(".entry input,.entry textarea")];
      const other=fields.map(input=>input.value);
      fields.forEach((input,i)=>{input.value=data.other?.[i]??"";});
      ui.sound.act("paper");
      update(key,{...data,own,other});
    };
    const mode=el("div",{class:"reading-mode",role:"group","aria-label":title});
    const sample=button("Beispiel",()=>choose(false));
    const own=button("Eigene Reihe",()=>choose(true));
    mode.append(sample,own);
    const heading=el("p",{class:"reading-title"},title);
    const tip=el("p",{class:"reading-help"},help);
    const cells=el("div",{class:"reading-cells"});
    cells.style.gridTemplateColumns="repeat("+labels.length+",minmax(0,1fr))";
    const status=el("p",{class:"reading-info",role:"status",id:"reading-info"});
    const editor=el("div",{class:"reading-row"},heading,mode,tip,cells,status);
    const plot=el("div",{});
    container.append(editor,plot);
    const view=illustration(stillDrawing({alt,paint}),{...context,container:plot});
    const controls=labels.map(({label,short},i)=>{
      const change=part=>update(key,{...state(),rows:state().rows.map((entry,j)=>i===j?{...entry,...part}:entry)});
      const input=el("input",{type:"text",inputmode:"decimal",autocomplete:"off",spellcheck:"false",
        "aria-label":label+" in "+unit,"aria-describedby":status.id,oninput:()=>change({text:input.value})});
      const toggle=button("fehlt",()=>{
        ui.sound.tap(.95);
        change({omitted:!state().rows[i].omitted});
      });
      toggle.setAttribute("aria-label",label+" fehlt");
      cells.append(el("div",{},el("label",{},short,input),toggle));
      return {toggle,input};
    });
    const panel=ui.content.querySelector(".workpad:not([hidden])");
    function request(){
      const data=state();
      sample.setAttribute("aria-pressed",String(!data.own));
      own.setAttribute("aria-pressed",String(data.own));
      tip.hidden=cells.hidden=!data.own;
      const {error,index}=inspect(data);
      for(const [i,{input,toggle}] of controls.entries()){
        const {text,omitted}=data.rows[i];
        input.disabled=omitted;
        const shown=omitted?"":text;
        if(input.value!==shown)input.value=shown;
        input.placeholder=omitted?"–":"";
        input.setAttribute("aria-invalid",String(i===index&&Boolean(text)));
        toggle.setAttribute("aria-pressed",String(omitted));
      }
      if(status.textContent!==error)status.textContent=error;
      status.hidden=!error;
      // The questions stay legible while copying measurements. A partial
      // table cannot earn a check or reveal an unrelated sample solution.
      for(const control of panel.querySelectorAll(":scope > .actions button"))control.disabled=!!error;
      view.request();
    }
    request();
    return {request,destroy:view.destroy};
  };
}
