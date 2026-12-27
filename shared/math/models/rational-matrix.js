import { rational } from "./triple.js";
import { gauss } from "./gauss.js";

const one=rational(1),zero=rational(0);
export function entries(rows){
  if(!Array.isArray(rows)||!rows.length||!rows[0]?.length||
    !rows.every(row=>Array.isArray(row)&&row.length===rows[0].length))
    throw RangeError("Rechteckige Matrix mit mindestens einem Eintrag erwartet");
  return rows.map(row=>row.map(rational));
}
export function transposed(rows){
  const A=entries(rows);
  return A[0].map((_,j)=>A.map(row=>row[j]));
}
export function identity(n){
  if(!Number.isSafeInteger(n)||n<1||n>256)throw RangeError("Dimension prüfen");
  return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?one:zero));
}
const sum=row=>row.reduce((s,v)=>s.add(v),zero);
// Return the individual products too, so explanations can trace any
// entry of the result back to its row and its column.
export function multiplication(left,right){
  const A=entries(left),B=entries(right);
  if(A[0].length!==B.length)throw RangeError("Innere Dimensionen stimmen nicht überein");
  const parts=A.map(row=>B[0].map((_,j)=>row.map((a,k)=>a.mul(B[k][j]))));
  const result=parts.map(row=>row.map(sum));
  return {A,B,parts,result};
}
export const matrixProduct=(A,B)=>multiplication(A,B).result;
export const imageOf=(A,v)=>matrixProduct(A,v.map(x=>[x])).map(([x])=>x);
function squareMatrix(rows){
  const A=entries(rows);
  if(A.length!==A[0].length)throw RangeError("Quadratische Matrix benötigt");
  return A;
}
export function matrixPower(rows,n){
  if(!Number.isSafeInteger(n)||n<0||n>4096)throw RangeError("Nichtnegative ganze Potenz bis 4096 wählen");
  let a=squareMatrix(rows),M=identity(a.length);
  for(;n>0;n=Math.floor(n/2)){
    if(n%2)M=matrixProduct(M,a);
    if(n>1)a=matrixProduct(a,a);
  }
  return M;
}
export function determinant2(rows){
  const A=squareMatrix(rows);
  if(A.length!==2)throw RangeError("Zwei Zeilen erwartet");
  const [[a,b],[c,d]]=A;
  return a.mul(d).sub(b.mul(c));
}
// Solve A x_j = e_j with the exact row operations from year 11.
// Each solution is a COLUMN of the inverse. Singular systems stay explicit.
export function inversion(rows){
  const A=squareMatrix(rows);
  const columns=identity(A.length).map(b=>gauss(A.map((row,i)=>[...row,b[i]])));
  const inverse=columns.every(c=>c.kind==="point")?transposed(columns.map(c=>c.origin)):null;
  return {A,columns,inverse};
}
