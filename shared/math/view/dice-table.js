import { pairGrid } from "./pair-grid.js";
import { faces } from "../models/outcomes.js";
import { die } from "../material/die.js";
import { label,dot,box } from "./draw.js";

export function diceTable({x=90,y=61,cell=53}={}){
  const grid=pairGrid({rows:faces,x,y,cell,gap:3});
  const at=(a,b)=>grid.center(a-1,b-1);
  function paint(ctx,p,{mode="sum",focus,fade,select=()=>false,side=()=>null,write}={}){
    grid.paint(ctx,p,{
      head:(n,row)=>die(ctx,n,0,0,cell*.385,{tone:row?"red":"blue"}),
      focus,fade,
      fill:(a,b)=>select(a,b)?p.glow:p.soft,
      outline:(a,b)=>select(a,b)?p.mark:null,
      content:(a,b)=>{
        const highlighted=select(a,b);
        const ink=highlighted?"#30271d":p.ink;
        if(write)return write(a,b,ink);
        if(mode==="pair"){
          label(ctx,a,-cell*.18,-cell*.13,{size:cell*.41,color:highlighted?ink:p.mark});
          label(ctx,b,cell*.18,cell*.16,{size:cell*.41,color:highlighted?ink:p.other});
          return;
        }
        const team=side(a,b);
        if(team){
          const color=team==="A"?p.other:p.mark;
          if(team==="A")dot(ctx,0,0,cell*.39,color);
          else box(ctx,-cell*.38,-cell*.38,cell*.76,cell*.76,color,3);
          label(ctx,team,0,0,{color:p.paper,size:cell*.52});
        }else if(mode!=="empty"||highlighted)label(ctx,a+b,0,0,{color:ink,size:cell*.47});
      }
    });
  }
  return {at,paint,index:grid.index};
}
