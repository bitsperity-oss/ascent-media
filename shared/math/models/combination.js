import { triple,translate,mult,inner,crossProduct } from "./triple.js";
import { residual,solvePair } from "./system.js";
export const combine=(u,v,a,b)=>translate(mult(u,a),v,b);

// Three coordinate equations, two unknowns. Keep rank independent of
// consistency, even with zero directions. A solution of a projection may
// be a useful witness of failure in the third component.
export function coefficients(u,v,w){
  const U=triple(u),V=triple(v),W=triple(w);
  const rows=U.map((x,i)=>[x,V[i],W[i]]);
  const normal=crossProduct(U,V),rank=normal.some(x=>x.n)?2:U.concat(V).some(x=>x.n)?1:0;
  let incompatible=false;
  for(const [i,j] of [[0,1],[0,2],[1,2]]){
    const solved=solvePair(rows[i],rows[j]);
    if(solved.kind==="empty")incompatible=true;
    if(solved.kind!=="point")continue;
    const {x:a,y:b}=solved,errors=rows.map(row=>residual(row,a,b));
    const k=errors.findIndex(x=>x.n);
    return k<0?{rank,kind:"point",a,b,rows,axes:[i,j]}:
      {rank,kind:"empty",rows,witness:{a,b,axes:[i,j],axis:k,error:errors[k],
        offset:inner(normal,W)}};
  }
  if(incompatible)return {rank,kind:"empty",rows};
  if(!rank)return {rank,kind:"plane",rows};
  return {rank,kind:"line",rows,line:rows.find(([a,b])=>a.n||b.n)};
}
