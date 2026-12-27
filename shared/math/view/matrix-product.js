import { matrix,arrayMath } from "./array-math.js";
import { tint,parens,notation } from "./notation.js";
import { coefficient } from "./gauss.js";
import { decimal } from "./plot.js";
import { group,label,line } from "./draw.js";

// Render a decimal only if the rational really terminates within the
// requested number of places. A rounded sum never masquerades as exact.
export function entry(q,places=3){
  if(q.d===1n)return coefficient(q);
  if(10n**BigInt(places)%q.d===0n&&q.n<9000000000000n&&q.n> -9000000000000n)
    return decimal(q.number(),places);
  return coefficient(q);
}
export function arrayOf(A,options={}){
  return matrix(A.map(row=>row.map(q=>entry(q))),options);
}
const factor=q=>q.n<0n?parens(entry(q)):entry(q);
export function productDetail(ctx,p,calc,{i=0,j=0,show=1,count=Infinity,answers=false,caption,
  y=127,height=141,size=42}={}){
  const {A,B,result,parts}=calc;
  const left=matrix(A.map((row,k)=>row.map(q=>tint(entry(q),k===i?p.mark:p.ink))));
  const right=matrix(B.map(row=>row.map((q,k)=>tint(entry(q),k===j?p.other:p.ink))));
  const goal=matrix(result.map((row,u)=>row.map((q,v)=>{
    const hit=i===u&&j===v;
    if(answers||hit&&show>=1||u*row.length+v<i*row.length+j)
      return tint(entry(q),hit?p.mark:p.ink);
    return hit?"?":"·";
  })));
  const title=caption??"Zeile "+(i+1)+"   ×   Spalte "+(j+1);
  label(ctx,title,380,29,{size:25,color:p.ink,weight:600,max:691});
  arrayMath(ctx,p,[left,"·",right,"=",goal],380,y,{height,size,width:704});
  if(count<=0)return;
  const terms=[];
  for(const [k,q] of A[i].entries()){
    if(k>=count)break;
    if(k)terms.push("+");
    terms.push(tint(factor(q),p.mark),"·",tint(factor(B[k][j]),p.other));
  }
  if(count<parts[i][j].length)terms.push("+ …");
  line(ctx,[[63,218],[697,218]],p.grid,2);
  notation(ctx,p,terms,380,264,{size:37,width:682,height:77});
  group(ctx,{opacity:show},()=>{
    const row=[];
    for(const [k,q] of parts[i][j].entries()){
      if(k)row.push("+");
      row.push(k?factor(q):entry(q));
    }
    notation(ctx,p,[...row,"=",tint(entry(result[i][j]),p.mark)],380,349,{size:37,width:682,height:77});
  });
}
