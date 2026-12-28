// Least valuable place first. A temporary row may contain a full base
// or more. It describes actual inventory, not necessarily written digits.
const natural=n=>Number.isSafeInteger(n)&&n>=0;
function check(base){
  if(!Number.isInteger(base)||base<2||base>10)throw RangeError("Basis von 2 bis 10 angeben");
}
export function places(n,base=10,min=1){
  check(base);
  if(!natural(n)||!natural(min)||min>64)throw RangeError("Zahl und Mindestbreite prüfen");
  const row=[];
  do{
    row.push(n%base);n=Math.floor(n/base);
  }while(n>0||row.length<min);
  return row;
}
export function stock(counts,base=10){
  check(base);
  if(!Array.isArray(counts)||counts.length<1)throw RangeError("Stellen fehlen");
  let n=0;
  for(let i=counts.length-1;i>=0;i--){
    if(!natural(counts[i])||!natural(n=n*base+counts[i]))throw RangeError("Vorrat prüfen");
  }
  return n;
}
export function exchange(counts,level,base=10,open=false){
  const before=stock(counts,base);
  if(!natural(level)||level>=counts.length)throw RangeError("Stelle prüfen");
  const row=counts.slice();
  row[level]+=open?base:-base;
  row[level+1]=(row[level+1]??0)+(open?-1:1);
  if(stock(row,base)!==before)throw RangeError("Ungültiger Tausch");
  return row;
}

// Expand the next occupied place, cascading across empty places.
// The list contains all the visible intermediate forms for the film.
export function borrow(counts,level,base=10){
  stock(counts,base);
  if(!natural(level)||level>=counts.length)throw RangeError("Stelle prüfen");
  const donor=counts.findIndex((n,i)=>i>level&&n>0);
  if(donor<0)throw RangeError("Es gibt kein größeres Bündel");
  const steps=[counts.slice()];
  for(let i=donor-1;i>=level;i--)steps.push(exchange(steps.at(-1),i,base,true));
  return steps;
}
