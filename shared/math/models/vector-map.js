import { entries,transposed,imageOf,determinant2 } from "./rational-matrix.js";
import { gauss } from "./gauss.js";
import { rational } from "./triple.js";
import { mix } from "../core/numbers.js";

const read=(v,n)=>{
  if(!Array.isArray(v)||v.length!==n)throw RangeError("Dimension des Vektors prüfen");
  return v.map(rational);
};
const zero=n=>Array(n).fill(rational(0));

// Rectangular matrices act on column vectors. A basis of the image
// consists of the pivot columns of the ORIGINAL matrix. The kernel
// comes from the homogeneous system, even for an inconsistent target.
export function vectorMap(input){
  const A=entries(input),columns=transposed(A);
  const domain=columns.length,codomain=A.length;
  const apply=x=>imageOf(A,read(x,domain));
  function preimage(target){
    const y=read(target,codomain);
    return gauss(A.map((row,i)=>[...row,y[i]]));
  }
  function parts(x){
    const v=read(x,domain);
    return columns.map((col,i)=>col.map(t=>t.mul(v[i])));
  }
  const {basis:kernel,pivots,rank}=preimage(zero(codomain));
  const image=pivots.map(j=>columns[j]);
  const nullity=kernel.length;
  const injective=nullity===0,surjective=rank===codomain;
  return {A,columns,domain,codomain,apply,parts,preimage,kernel,image,rank,nullity,injective,surjective,
    invertible:injective&&surjective};
}

// Each frame is the image of the same original integer grid. Only
// use the in-between columns for drawing, never for a rank decision.
export function planarColumns(a,b){
  const map=vectorMap(transposed([read(a,2),read(b,2)]));
  const [u,v]=map.columns.map(col=>col.map(q=>q.number()));
  const det=determinant2(map.A);
  function frame(t=1){
    if(!(t>=0&&t<=1))throw RangeError("Fortschritt außerhalb des Wegs.");
    const first=u.map((x,j)=>mix(j===0?1:0,x,t)),second=v.map((x,j)=>mix(j===1?1:0,x,t));
    const apply=([x,y])=>first.map((q,j)=>x*q+y*second[j]);
    return {first,second,apply};
  }
  function coordinates(v){
    if(!map.invertible)throw RangeError("Die Spalten bilden keine Basis der Ebene");
    return map.preimage(v).origin;
  }
  return {...map,frame,det,coordinates};
}
