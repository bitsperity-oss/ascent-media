import "./row-lab.css";
import { augmented,rowStep,profile } from "../models/gauss.js";
import { rowName,rowText,rowBoard } from "../view/gauss.js";
import { label } from "../view/draw.js";
import { picture } from "../view/picture.js";
import { button,el } from "../stage/dom.js";

// The learner chooses an operation, not a prescribed route. Preserve the
// exact transcript across visits and expose the last matrix to later tasks.
export function rowLab(input,{paper="linen",names=["x","y","z"],right="rechts",test}={}){
  const first=augmented(input),stack=[],later=[];
  const side=Array.isArray(right)?right:[right],count=side.length;
  const titles=Array.from({length:first[0].length-count},(_,j)=>names[j]??"x"+(j+1));
  const read=()=>stack.at(-1)?.rows??first;
  const evaluate=()=>test?test(read(),profile(read(),count),stack):profile(read(),count).echelon?null:
    "Die erste Zahl ungleich null soll in jeder weiteren nichtleeren Zeile weiter rechts stehen. Schiebe Nullzeilen ganz nach unten.";
  const widget=({container,record,update,ui})=>{
    const canvas=el("canvas",{role:"img"});
    const pane=el("div",{class:"row-lab"});
    const select=(title,choices,value)=>{
      const s=el("select",{"aria-label":title},...choices.map(([v,name])=>el("option",{value:v},name)));
      s.value=String(value);return s;
    };
    const ids=first.map((_,i)=>[i,rowName(i)]);
    const type=select("Umformung",[["add","Vielfaches addieren"],["swap","Zeilen tauschen"],["scale","Zeile mal Faktor"]],"add");
    const to=select("Zielzeile",ids,1),from=select("Quellzeile",ids,0);
    const factor=el("input",{type:"text",maxlength:34,placeholder:"z. B. −2","aria-label":"Faktor",spellcheck:"false"});
    const field=(title,control)=>el("label",{},title,control);
    const source=field("Quelle",from),amount=field("Faktor",factor);
    const note=el("p",{role:"status"}),history=el("ol",{});
    const summary=el("summary",{}),log=el("details",{},summary,history);
    const undo=button("Letzten Schritt zurück",()=>back(),"undo","round");
    const redo=button("Schritt wiederholen",()=>again(),"redo","round");
    const apply=button("Anwenden",()=>change(),null,"primary");
    pane.append(type,el("div",{class:"row-inputs"},field("Ziel",to),source,amount),
      el("div",{class:"row-actions"},apply,undo,redo),note,log);
    container.append(canvas,pane);
    let start,animation;
    const view=picture(canvas,t=>{
      const age=!animation||record.done||ui.calm.matches?1:Math.min(1,(t-(start??=t))/650);
      const step=animation;
      return {paper,t:age,playing:age<1,paint:({ctx,p,m})=>{
        if(age>=1)animation=undefined;
        const rows=read();
        rowBoard(ctx,p,rows,{names,right,step:age<1?step:null,progress:m.range(0,1),
          leading:record.done?profile(rows,count).leads:[],view:[35,9,687,324]});
        const op=step?.action??stack.at(-1)?.action;
        if(op)label(ctx,rowText(op),380,364,{size:30,max:694,color:p.ink});
      }};
    });
    function mode(){
      source.hidden=type.value==="scale";
      amount.hidden=type.value==="swap";
      note.textContent="";
    }
    function sync(step){
      start=undefined;animation=step;
      undo.disabled=!stack.length;redo.disabled=!later.length;
      summary.textContent="Protokoll ("+stack.length+")";
      history.replaceChildren(...stack.map(s=>el("li",{},rowText(s.action))));
      const desc=read().map((r,i)=>rowName(i)+"   "+r.slice(0,-count).join(", ")+", rechts "+r.slice(-count).join(", ")).join(". ");
      canvas.setAttribute("aria-label","Spalten "+[...titles,...side].join(", ")+". "+desc);
      if(step){
        update("operations",stack.length);
        note.textContent=rowText(step.action)+". "+desc;
        note.className="sr";
      }
      view.request();
    }
    function change(){
      try{
        const s=rowStep(read(),{type:type.value,to:Number(to.value),from:Number(from.value),factor:factor.value});
        if(s.rows.some(r=>r.some(q=>String(q.n).length>8||String(q.d).length>7)))
          throw RangeError("Diese Zahlen passen nicht mehr in die Tafel. Versuche einen kleineren Faktor.");
        if(s.rows.every((r,i)=>r.every((q,j)=>q.equals(s.before[i][j]))))
          throw RangeError("So bleibt die Matrix gleich. Wähle eine Änderung, die dich weiterbringt.");
        stack.push(s);later.length=0;sync(s);
      }catch(e){note.className="issue";note.textContent=e.message;}
    }
    function back(){
      if(stack.length){const step=stack.pop();later.push(step);sync(rowStep(step.rows,step.inverse));}
    }
    function again(){
      if(later.length){const step=later.pop();stack.push(step);sync(step);}
    }
    factor.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();change();}};
    type.onchange=mode;
    mode();sync();
    ui.calm.addEventListener("change",view.request);
    return {request:view.request,destroy(){view.destroy();ui.calm.removeEventListener("change",view.request);}};
  };
  return {widget,validate:evaluate,read};
}
