import { Fraction as Q } from "../core/numbers.js";
import { rational } from "./triple.js";

const one=new Q(1),zero=new Q(0);
export function augmented(input){
  if(!input.length||input[0].length<2||input.some(row=>row.length!==input[0].length))
    throw RangeError("Rechteckige Matrix mit rechter Seite erwartet");
  return input.map(r=>r.map(rational));
}
function operation(rows,op){
  const {type,to,from}=op;
  const index=i=>Number.isSafeInteger(i)&&i>=0&&i<rows.length;
  if(!["swap","add","scale"].includes(type)||!index(to))throw RangeError("Umformung und Zielzeile prüfen");
  if(type!=="scale"&&(!index(from)||to===from))throw RangeError("Zwei verschiedene Zeilen wählen.");
  if(type==="swap")return {type,to,from};
  const factor=rational(op.factor);
  if(type==="scale"&&!factor.n)throw RangeError("Mit null geht die Bedingung verloren. Wähle einen Faktor ungleich null.");
  return type==="add"?{type,to,from,factor}:{type,to,factor};
}

// Each step contains its own inverse. A multiple is added from a distinct,
// unchanged source row. The right hand side is never treated separately.
export function rowStep(input,op){
  const before=augmented(input),action=operation(before,op);
  const {type,to,from,factor}=action;
  const rows=before.slice();
  let inverse=action;
  if(type==="swap")[rows[to],rows[from]]=[rows[from],rows[to]];
  else if(type==="scale"){
    rows[to]=rows[to].map(v=>v.mul(factor));inverse={...action,factor:one.div(factor)};
  }else{
    rows[to]=rows[to].map((v,i)=>v.add(factor.mul(rows[from][i])));
    inverse={...action,factor:factor.mul(-1)};
  }
  return {before,rows,action,inverse};
}

// Leading positions refer to the displayed array. In a block [A | B]
// a pivot in ANY column of B breaks consistency for that right hand side.
export function profile(input,rightCount=1){
  const rows=augmented(input),n=rows[0].length-rightCount;
  if(!Number.isSafeInteger(rightCount)||rightCount<1||n<1)throw RangeError("Spaltenzahl der rechten Seite prüfen");
  const leads=rows.map(r=>r.findIndex(v=>v.n!==0n));
  const echelon=leads.every((j,i)=>i===0||j===-1||(leads[i-1]!==-1&&leads[i-1]<j));
  return {leads,echelon,conflict:leads.findIndex(j=>j>=n)};
}

// Solve rectangular systems, including free columns before the first
// pivot. A pivot in the augmented column is a contradiction, never a
// new dependent variable. Keep every operation available for playback.
export function gauss(input){
  const start=augmented(input),n=start[0].length-1,steps=[];
  let rows=start;
  function apply(action){
    const step=rowStep(rows,action);
    rows=step.rows;steps.push(step);
  }
  let i=0;
  for(let j=0;j<=n&&i<rows.length;j++){
    const hit=rows.findIndex((r,k)=>k>=i&&r[j].n!==0n);
    if(hit<0)continue;
    if(hit!==i)apply({type:"swap",to:i,from:hit});
    for(let k=i+1;k<rows.length;k++){
      if(!rows[k][j].n)continue;
      apply({type:"add",to:k,from:i,factor:rows[k][j].mul(-1).div(rows[i][j])});
    }
    i++;
  }
  const {leads,conflict}=profile(rows),pivots=leads.filter(j=>j>=0&&j<n);
  const free=Array.from({length:n},(_,k)=>k).filter(k=>!pivots.includes(k));
  const rank=pivots.length,augmentedRank=rank+Number(conflict>=0);
  const report={start,rows,steps,leads,conflict,pivots,free,rank,augmentedRank};
  if(conflict>=0)return {...report,kind:"empty"};
  function back(emptyColumn=-1){
    const q=Array(n).fill(zero);
    if(emptyColumn>=0)q[emptyColumn]=one;
    for(let i=rank-1;i>=0;i--){
      const r=rows[i],j=pivots[i];
      let v=emptyColumn<0?r[n]:zero;
      for(let k=j+1;k<n;k++)v=v.sub(r[k].mul(q[k]));
      q[j]=v.div(r[j]);
    }
    return q;
  }
  return {...report,kind:free.length?"family":"point",origin:back(),basis:free.map(back)};
}
