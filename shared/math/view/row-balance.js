import { balance } from "./balance.js";
import { group,label,box } from "./draw.js";
import { ribbon } from "../material/ribbon.js";
import { combineRows } from "../models/system.js";

export function rowText(values,symbols=["x","y"]){
  const c=String(values.at(-1)).replace("-","−");
  let s="";
  for(const [i,t] of symbols.entries()){
    if(!values[i].n)continue;
    const neg=values[i].n<0n;
    const v=values[i].mul(neg?-1:1);
    s+=(neg?(s?" − ":"−"):(s?" + ":""))+(v.equals(1)?"":String(v))+t;
  }
  return [s||"0",c];
}
// The cards represent equal expressions, including signed terms. They are
// not individual weights. At each instant both pans represent the same sum.
export function rowBalance(ctx,p,A,B,k,reduce=0){
  const row1=rowText(combineRows(A,B,1,0));
  const row2=rowText(combineRows(A,B,0,k));
  const result=rowText(combineRows(A,B,1,k));
  const tint=["#cff3df","#fbe0bc"],ink=["#175047","#663012"];
  const pan=j=>g=>{
    group(g,{opacity:1-reduce},()=>{
      for(const [i,term] of [row1[j],row2[j]].entries()){
        ribbon(g,0,-115+65*i,term,{w:170,h:59,pinned:false,ink:ink[i],tint:tint[i],size:31});
      }
      box(g,-136,-71,43,41,p.paper,15);
      label(g,"+",-115,-52,{size:35,color:p.ink});
    });
    group(g,{opacity:reduce},()=>{
      ribbon(g,0,-56,result[j],{w:170,h:75,size:38});
    });
  };
  balance(ctx,{x:380,y:98,arm:211,radius:151,base:350,drop:211,pointer:false});
  // Lay the formula cards on the front of the pans so straps cannot obscure a sign.
  for(const i of [0,1])group(ctx,{x:169+422*i,y:309},()=>pan(i)(ctx));
  box(ctx,288,146,184,100,"#fff8df",18,"#98643d");
  label(ctx,"=",380,194,{size:61,color:p.ink});
  label(ctx,reduce>.5?result.join(" = "):"I + ("+String(k).replace("-","−")+") · II",380,41,{size:34,color:p.ink});
}
