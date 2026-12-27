import { el,button } from "../stage/dom.js";
import { fill } from "../models/sheet.js";
import "./sheet.css";

// The formula and the selected row are independent evidence. A row is
// cleared on every edit so an old mark cannot certify a new calculation.
export function sheet({initial,n,display,period="Jahr",quantity="Bestand",label="Formel in B3",expected,
  wrong="Prüfe, wie du den neuen Wert aus dem vorigen erhältst.",mark,marked,wrongRow,parse}){
  const widget=({container,record,update})=>{
    const rows=[];
    const input=el("input",{"aria-label":label,spellcheck:"false",type:"text",maxlength:140,
      autocomplete:"off",autocapitalize:"characters",placeholder:"= …",value:record.values.formula??""});
    const note=el("p",{class:"copy-note",role:"status"});
    const report=el("output",{class:"copy-value"});
    const area=el("div",{class:"copy"});
    const table=el("table",{},el("thead",{},el("tr",{},...["","A · "+period,"B · "+quantity].map(t=>el("th",{scope:"col"},t)))));
    const list=el("tbody",{});
    table.append(list);
    function select(i){
      const on=record.values.row===i;
      update("row",on?null:i);
      render();
    }
    for(let i=0;i<=n;i++){
      const end=button("",()=>select(i));
      const row=el("tr",{},el("th",{scope:"row"},i+2),el("td",{},i),el("td",{},end));
      list.append(row);rows.push({row,end});
    }
    function render(){
      const result=record.values.book,index=record.values.row;
      for(const [i,{row,end}] of rows.entries()){
        const value=result?.rows[i]?.value??(i?null:initial);
        const text=value===null?"—":display(value);
        end.textContent=text;
        end.setAttribute("aria-label",mark+" · "+period+" "+i+" · "+text);
        end.setAttribute("aria-pressed",String(index===i));
        end.disabled=!i||value===null;
        row.classList.toggle("marked",index===i);
      }
      report.textContent=index&&result?"B"+(index+2)+"   "+result.rows[index].formula:"";
    }
    function copy(){
      let result;
      try{result=fill(input.value,initial,n,"B2",parse);}
      catch(error){
        update("book",null);update("row",null);render();
        note.textContent=error.message;input.focus();return;
      }
      update("book",result);
      note.textContent="In B3 bis B"+(n+2)+" übernommen. "+mark+".";
      render();
    }
    const apply=button("Nach unten ausfüllen",copy,"next");
    input.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();copy();}};
    input.oninput=()=>{
      update("formula",input.value);update("book",null);update("row",null);
      note.replaceChildren();render();
    };
    area.append(el("label",{},label,input),apply,note,table,report);
    container.append(area);
    render();
    return {request:render};
  };
  function validate(v){
    if(!v.book)return "Gib die Formel in B3 ein und fülle die weiteren Zeilen aus.";
    if(!v.book.rule.matches(expected))return typeof wrong==="function"?wrong(v.book):wrong;
    if(v.row==null)return mark+".";
    if(!marked(v.row,v.book.rows))return typeof wrongRow==="function"?wrongRow(v.row,v.book.rows):wrongRow??"Überprüfe die markierte Zeile.";
    return null;
  }
  return {widget,validate};
}
