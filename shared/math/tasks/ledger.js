import { el } from "../stage/dom.js";
import { checkAnswer } from "./answer.js";
import { picture } from "../view/picture.js";
import "./ledger.css";

// A fixed-size editable table with typed cells. Text and numeric literals
// are givens. Each editable cell uses the same answer language as worksheets.
export function ledger({caption,columns,rows,visual,after}){
  if(!columns.length||!rows.length||rows.some(r=>r.length!==columns.length))
    throw Error("Tabelle prüfen");
  const cells=rows.flat().filter(x=>typeof x==="object");
  if(!cells.length||cells.some(c=>!c?.id||!["number","term"].includes(c.type))||
    new Set(cells.map(c=>c.id)).size!==cells.length)throw Error("Eingabefelder der Tabelle prüfen");
  const widget=({container,record,update})=>{
    const inputs=[],area=el("div",{class:"ledger"});
    const table=el("table",{},el("caption",{},caption),el("thead",{},el("tr",{},...columns.map(t=>el("th",{scope:"col"},t)))));
    const body=el("tbody");
    table.append(body);
    for(const row of rows){
      const tr=el("tr");
      for(const [j,c] of row.entries()){
        if(typeof c!=="object"){
          tr.append(j?el("td",{},String(c)):el("th",{scope:"row"},String(c)));
          continue;
        }
        const field=el("input",{"aria-label":c.label,autocomplete:"off",autocapitalize:"off",spellcheck:"false",type:"text",maxlength:140,
          value:record.values[c.id]??"",oninput:()=>{record.tableIssue=null;update(c.id,field.value);}});
        field.onkeydown=e=>{
          if(e.key==="Enter"){e.preventDefault();inputs[inputs.indexOf(field)+1]?.focus();}
        };
        inputs.push(field);tr.append(el("td",{},field));
      }
      body.append(tr);
    }
    const note=el("p",{class:"ledger-note",role:"status"});
    area.append(table,note);container.append(area);
    let drawing;
    if(visual){
      const canvas=el("canvas",{role:"img","aria-label":visual.alt});
      canvas.style.aspectRatio=String((visual.width??760)/(visual.height??400));
      container.append(canvas);
      drawing=picture(canvas,()=>({...visual,t:0,model:record}));
    }
    function render(){
      const issue=record.tableIssue;
      inputs.forEach((f,i)=>f.setAttribute("aria-invalid",String(issue?.i===i)));
      note.textContent=issue?.text??"";
      drawing?.request();
    }
    render();
    return {request:render,destroy(){drawing?.destroy();}};
  };
  function validate(values,record){
    record.tableIssue=null;
    for(const [i,cell] of cells.entries()){
      const result=checkAnswer(cell,values[cell.id],values);
      if(result.state!=="ok"){
        const text=cell.label+" · "+result.message;
        record.tableIssue={i,text};return text;
      }
    }
    return after?.(values,record)??null;
  }
  return {widget,validate};
}
