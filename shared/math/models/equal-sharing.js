import { equalParts } from "./equal-parts.js";

// Cut each of m whole loaves once into n pieces. Each piece keeps an
// address when read by owner or by original loaf. Transposing this
// rectangle is the inverse visual check on the division m : n.
export function equalSharing(m,n){
  if(![m,n].every(Number.isSafeInteger)||m<1||n<1||m*n>400)
    throw RangeError("Anzahl der Laibe und der Kinder prüfen");
  const byLoaf=Array.from({length:m},(_,i)=>Array.from({length:n},(_,j)=>
    ({loaf:i,owner:j,index:i*n+j,from:j/n,to:(j+1)/n})));
  const byOwner=Array.from({length:n},(_,j)=>byLoaf.map(row=>row[j]));
  return {byLoaf,byOwner,pieces:byLoaf.flat(),share:equalParts(m,n)};
}
