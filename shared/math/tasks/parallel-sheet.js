import "./sheet.css";
import "./parallel-sheet.css";
import { el,button } from "../stage/dom.js";
import { fill } from "../models/sheet.js";
import { fixed } from "../models/roots.js";
import { picture } from "../view/picture.js";

// Two recurrences share a time column but never share result cells.
// Editing either formula removes the old preview and invalidates the
// selected day. Relative references are parsed, never evaluated as JS.
export function parallelSheet({n,columns,mark,marked,wrongRow,period="Tag",digits=2,visual}){
  if(columns.length!==2)throw RangeError("Zwei Spalten erwartet");
  const named=columns.map((column,i)=>({...column,key:i?"C":"B"}));
  const widget=({container,record,update})=>{
    const area=el("div",{class:"copy parallel-sheet"});
    const note=el("p",{class:"copy-note",role:"status"});
    const output=el("output",{class:"copy-value"});
    const inputs=named.map(({key,name})=>{
      const input=el("input",{value:record.values[key]??"",autocomplete:"off",autocapitalize:"characters",
        type:"text",spellcheck:"false",placeholder:"= …",maxlength:140});
      input.oninput=()=>{
        update(key,input.value);update("books",null);update("row",null);note.replaceChildren();render();
      };
      input.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();apply();}};
      area.append(el("label",{},key+"3 · "+name,input));
      return input;
    });
    const body=el("tbody");
    const table=el("table",{},el("thead",{},el("tr",{},...["","A · "+period,...named.map(c=>c.key+" · "+c.name)].map(t=>el("th",{scope:"col"},t)))),body);
    const rows=Array.from({length:n+1},(_,i)=>{
      const cells=named.map(()=>el("td"));
      const marker=button(String(i),()=>{
        update("row",record.values.row===i?null:i);render();
      });
      const row=el("tr",{},el("th",{scope:"row"},i+2),el("td",{},marker),...cells);
      body.append(row);
      return {row,cells,marker};
    });
    let view;
    area.append(button("Beide Spalten ausfüllen",apply,"next"),note,table,output);
    container.append(area);
    if(visual){
      const canvas=el("canvas",{role:"img","aria-label":visual.alt});
      container.append(canvas);
      view=picture(canvas,()=>({...visual,t:0,model:record}));
    }
    function render(){
      const {books,row:selected}=record.values;
      for(const [i,{row,cells,marker}] of rows.entries()){
        marker.disabled=!books||!i;
        marker.setAttribute("aria-label",period+" "+i+" markieren");
        marker.setAttribute("aria-pressed",String(i===selected));
        row.classList.toggle("marked",i===selected);
        for(const [j,cell] of cells.entries()){
          const q=books?.[j].rows[i].value??(!i?named[j].initial:null);
          cell.textContent=q===null?"—":fixed(q,digits);
        }
      }
      output.replaceChildren();
      if(selected&&books)for(const [i,book] of books.entries()){
        output.append(el("div",{},named[i].key+(selected+2)+"   "+book.rows[selected].formula));
      }
      view?.request();
    }
    function apply(){
      update("row",null);
      const books=[];
      for(const [i,{initial,key}] of named.entries()){
        try{books.push(fill(inputs[i].value,initial,n,key+"2"));}
        catch(error){
          update("books",null);render();note.textContent=key+"3 · "+error.message;
          inputs[i].focus();return;
        }
      }
      update("books",books);render();note.textContent=mark+".";
    }
    render();
    return {request:render,destroy(){view?.destroy();}};
  };
  function validate(v){
    if(!v.books)return "Gib beide Formeln ein und fülle die Spalten aus.";
    for(const [j,{expected,wrong}] of named.entries())if(!v.books[j].rule.matches(expected))return wrong;
    if(v.row==null)return mark+".";
    if(!marked(v.row,v.books.map(b=>b.rows)))return wrongRow;
    return null;
  }
  return {widget,validate};
}
