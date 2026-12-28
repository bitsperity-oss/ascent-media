import "./blocks.css";
import "./tower-plan.css";
import { el,button } from "../stage/dom.js";
import { picture } from "../view/picture.js";
import { silhouettes } from "../models/silhouettes.js";
import { placeName } from "../scenes/stack-yard.js";

// This editor compares *two* elevations without disclosing an accepted
// plan. Taps and keyboard edits change the same six heights. Unchanged
// cells in a counterexample are locked to isolate the one free column.
export function towerPlan(yard,start,goal,{only}={}){
  const key="levels";
  return ({container,record,update,ui})=>{
    const values=[...(record.values[key]??start)];
    let plan=silhouettes(goal.cols,values),selected=only??-1;
    const canvas=el("canvas",{role:"img"});
    const tray=el("div",{class:"blocks-tray tower-plan",role:"group","aria-label":"Bauplan von oben. Hintere Reihe A, vordere Reihe B."});
    tray.style.setProperty("--columns",goal.cols);
    const out=el("p",{class:"blocks-out",role:"status"});
    const buttons=values.map((_,i)=>{
      const b=button("",()=>set(i,(values[i]+1)%4));
      if(only!==undefined&&i!==only)b.disabled=true;
      b.onfocus=()=>{selected=i;view.request();};
      b.onkeydown=e=>{
        const h=values[i];
        const n={ArrowUp:h+1,ArrowDown:h-1,Home:0,End:3}[e.key];
        if(n===undefined)return;
        e.preventDefault();
        set(i,Math.max(0,Math.min(3,n)));
      };
      tray.append(b);return b;
    });
    function set(i,n){
      if(n===values[i])return;
      selected=i;
      ui.sound.act(n>values[i]?"stone":"paper",{pan:(i%goal.cols-1)*.48,speed:.9+n*.11,level:.61});
      values[i]=n;
      plan=silhouettes(goal.cols,values);
      update(key,values.slice());
      sync();
    }
    function sync(){
      for(const [i,b] of buttons.entries()){
        const place=placeName(plan,i),n=values[i];
        b.replaceChildren(el("small",{},place),String(n));
        b.setAttribute("aria-label","Feld "+place+", Höhe "+n+(b.disabled?", fest":""));
        b.dataset.filled=String(n>0);
      }
      out.textContent=plan.volume+" Würfel. Gold zeigt das Ziel.";
      const describe=v=>"Vorn "+v.front.join(", ")+". Von rechts "+v.right.join(", ")+".";
      canvas.setAttribute("aria-label","Höhen von hinten nach vorn. "+values.join(", ")+". "+describe(plan)+" Ziel. "+describe(goal));
      view.request();
    }
    container.append(canvas,el("div",{class:"blocks-editor"},tray,out));
    const view=picture(canvas,()=>({width:760,height:400,paint({ctx}){
      yard.stage(ctx);yard.model(ctx,plan,{selected});
      yard.profiles(ctx,plan,{target:goal});
    }}));
    sync();
    return view;
  };
}
