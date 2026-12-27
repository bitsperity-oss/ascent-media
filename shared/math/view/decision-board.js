import { label,box,line,group } from "./draw.js";
import { percent } from "./rejection.js";

// Model truth is a row, data-dependent action a column. Use a separate
// conditional law in each row. Neither row weights nor priors are assumed.
export function decisionBoard(ctx,p,{truth=["H₀ gilt","H₁ gilt"],masses,
  show=()=>1,active=null,title="Was gilt   ·   Wie entscheiden wir?"}={}){
  label(ctx,title,380,43,{size:31,color:p.ink,face:"Fraunces",max:696});
  const names=["H₀ nicht verwerfen","H₀ verwerfen"];
  for(let i=0;i<2;i++){
    const y=188+122*i;
    label(ctx,truth[i],98,y,{size:27,color:p.ink,max:145,weight:600});
    for(let j=0;j<2;j++){
      const x=312+280*j,wrong=i!==j,tone=wrong?p.mark:p.other;
      const focused=active&&active[0]===i&&active[1]===j;
      if(!i)label(ctx,names[j],x,101,{size:24,color:p.ink,max:266,weight:600});
      box(ctx,x-134,y-53,268,106,focused?tone+"33":p.grid,12,focused?tone:null);
      group(ctx,{opacity:show(i,j)},()=>{
        const text=wrong?(i?"Fehler 2. Art":"Fehler 1. Art"):"richtig";
        label(ctx,text,x,masses?y-20:y,{size:28,color:tone,weight:600,max:243});
        if(masses)label(ctx,"≈ "+percent(masses[i][j],2),x,y+20,{size:26,color:p.ink});
        if(focused)line(ctx,[[x-49,y+43],[x+49,y+43]],tone,3);
      });
    }
  }
}
