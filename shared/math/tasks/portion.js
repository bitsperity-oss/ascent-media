import { el,button } from "../stage/dom.js";
import { picture } from "../view/picture.js";
import "./portion.css";

// Each change in subdivision invalidates the previously selected pieces.
// All pieces are addressable by touch, keyboard and assistive technology.
export function portion({paint,alt,paper,start=2,limit=8,unit="Teile"}){
  return ({container,record,update})=>{
    const canvas=el("canvas",{role:"img","aria-label":alt});
    let count=record.values.parts??start;
    let selected=new Set(record.values.selected??[]);
    const up=button("Feiner teilen",()=>divide(1),"plus","round");
    const down=button("Gröber teilen",()=>divide(-1),"minus","round");
    const amount=el("output",{});
    const pieces=el("div",{class:"pieces",role:"group","aria-label":"Teile auswählen"});
    const countBar=el("div",{class:"partition"},down,amount,up);
    container.append(canvas,countBar,pieces);
    const view=picture(canvas,()=>({paint,paper,model:{...record,count,selected}}));
    function reflect(){
      up.disabled=count>=limit;
      down.disabled=count<=1;
      amount.textContent=selected.size+" von "+count+" · "+unit;
      canvas.setAttribute("aria-label",alt+" "+amount.textContent);
      for(const [i,b] of [...pieces.children].entries())b.setAttribute("aria-pressed",String(selected.has(i)));
      view.request();
    }
    function choose(i) {
      if(selected.has(i))selected.delete(i);
      else selected.add(i);
      update("selected",[...selected]);
      reflect();
    }
    function make(){
      pieces.replaceChildren(...Array.from({length:count},(_,i)=>{
        const b=button(String(i+1),()=>choose(i));
        b.setAttribute("aria-label","Teil "+(i+1));
        return b;
      }));
      reflect();
    }
    function divide(k) {
      count+=k;
      selected.clear();
      update("parts",count);
      update("selected",[]);
      make();
    }
    make();
    return view;
  };
}
