// Counts are exact and independent of how many examples fit in a picture.
// All objects must be distinguishable. Use IDs even when two labels match.
function integer(n){
  if(!Number.isSafeInteger(n)||n<0||n>10000)throw RangeError("Nichtnegative ganze Anzahl bis 10 000 erwartet");
}
export function ordered(n,k){
  integer(n);integer(k);
  if(k>n)return 0n;
  let m=1n;
  for(let i=0;i<k;i++)m*=BigInt(n-i);
  return m;
}
export function factorial(n){return ordered(n,n);}
export function choose(n,k){
  integer(n);integer(k);
  if(k>n)return 0n;
  k=Math.min(k,n-k);
  let result=1n;
  for(let i=1;i<=k;i++)result=result*BigInt(n-i+1)/BigInt(i);
  return result;
}
export function selections(items,k,{order=false}={}){
  const n=items.length;
  if(new Set(items).size!==n)throw Error("Eindeutige Objekte verwenden");
  if(k>32||(order?ordered:choose)(n,k)>10000n)throw RangeError("Zu viele Beispiele für ein Bild");
  const rows=[];
  const path=[],used=new Set();
  function extend(start){
    if(path.length===k){rows.push([...path]);return;}
    const end=order?n:n-(k-path.length)+1;
    for(let i=start;i<end;i++){
      if(used.has(i))continue;
      used.add(i);path.push(items[i]);extend(order?0:i+1);
      path.pop();used.delete(i);
    }
  }
  if(k<=n)extend(0);
  return rows;
}
