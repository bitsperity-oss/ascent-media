import { el,button } from "../stage/dom.js";
import { copyShares,checkTotal } from "../models/share-formula.js";
import { decimal } from "../view/plot.js";
import "./sheet.css";

// The formula bar refers to a real cell. Editing invalidates the entire
// copied column, including any result used as evidence in the exercise.
export function shareGrid({labels,counts,copy=false}){
  if(counts.length!==3||labels.length!==3)throw RangeError("Drei Kategorien für B2 bis B4 angeben");
  const sum=counts.reduce((s,n)=>s+n,0),name=copy?"C2":"B5";
  function calculate(v){
    if(!v.applied)return {issue:copy?"Trage deine Formel ein und wähle „Nach unten ausfüllen“.":"Schreibe die Formel und wähle „Summe bilden“."};
    try{
      if(copy)return copyShares(v.applied,counts);
      if(checkTotal(v.applied))return {total:sum,issue:""};
      return {issue:"Verwende genau die drei Anzahlen aus B2, B3 und B4. B5 selbst darf nicht in der Summe stehen."};
    }catch(error){
      if(!(error instanceof SyntaxError))throw error;
      return {issue:error.message};
    }
  }
  function widget({container,record,update,ui}){
    const area=el("div",{class:"copy"});
    const input=el("input",{"aria-label":"Formel in "+name,autocomplete:"off",autocapitalize:"characters",
      type:"text",spellcheck:"false",maxlength:100,placeholder:"= …",value:record.values.edit??""});
    const note=el("div",{role:"status",class:"copy-note"});
    const report=el("output",{class:"copy-value"});
    const sheet=el("table",{"aria-label":"Blattfarben und Anteile"});
    const head=el("thead",{},el("tr",{},...["","A","B","C"].map(s=>el("th",{scope:"col"},s))));
    const body=el("tbody");
    const cells=[];
    for(const [i,row] of [["Farbe","Anzahl","Anteil"],...labels.map((s,i)=>[s,counts[i],""]),["Summe",copy?sum:"?",""]].entries()){
      const tr=el("tr",{},el("th",{scope:"row"},String(i+1)));
      const r=row.map((s,j)=>el(i===0?"th":"td",{class:"ABC"[j]+(i+1)===name?"marked":undefined},String(s)));
      tr.append(...r);body.append(tr);cells.push(r);
    }
    sheet.append(head,body);
    function render(){
      const {applied}=record.values;
      const {issue,rows,total}=applied?calculate(record.values):{};
      note.textContent=issue??"";
      input.setAttribute("aria-invalid",String(!!issue));
      report.replaceChildren();
      if(copy){
        for(let i=0;i<3;i++){
          const r=rows?.[i];
          cells[i+1][2].textContent=r?(r.value?decimal(r.value.mul(100).number(),2)+" %":"offen"):"—";
          if(r)report.append(el("div",{},"C"+(i+2)+"   "+r.formula+(r.reason?"   ·   "+r.reason:"")));
        }
        cells[4][2].textContent=rows&&!issue?"100 %":"";
      }else{
        cells[4][1].textContent=total==null?"?":String(total);
        if(total!=null)report.textContent="B5   "+applied+"   →   "+total;
      }
    }
    function apply(){
      update("applied",input.value.trim()||null);
      if(!input.value.trim()){note.textContent=calculate(record.values).issue;input.focus();return;}
      render();
      if(calculate(record.values).issue)input.focus();
      else ui.sound.act(copy?"line":"tap",{level:.46,pan:.1});
    }
    input.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();apply();}};
    input.oninput=()=>{
      update("applied",null);
      update("edit",input.value);
      render();
    };
    area.append(sheet,el("label",{},"Formel in "+name,input),
      button(copy?"Nach unten ausfüllen":"Summe bilden",apply,"next"),note,report);
    container.append(area);
    render();
    return {request:render};
  }
  return {widget,validate:v=>calculate(v).issue||null};
}
