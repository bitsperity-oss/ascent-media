// Real parabolas for drawing and modelling. Evaluation near the turning
// point is relative to that point. Exact answer checks use core/expression.
function model(a,b,c,h,k){
  if(![a,b,c,h,k].every(Number.isFinite)||a===0)throw RangeError("Quadratische Funktion mit a ≠ 0 erwartet");
  const value=x=>a*(x-h)**2+k;
  function intersections(level=0){
    if(!Number.isFinite(level))throw RangeError("Höhe prüfen");
    const span=(level-k)/a;
    if(span<0)return [];
    if(span===0)return [h||0];
    const radius=Math.sqrt(span);
    return [h-radius||0,h+radius||0];
  }
  function extrema(lo,hi){
    if(!(Number.isFinite(lo)&&Number.isFinite(hi)&&lo<=hi))throw RangeError("Intervall prüfen");
    const points=[...new Set([lo,hi,...(lo<h&&h<hi?[h]:[])])].sort((a,b)=>a-b).map(x=>[x,value(x)]);
    const at=v=>({value:v,locations:points.filter(q=>q[1]===v).map(q=>q[0])});
    const values=points.map(q=>q[1]);
    return {min:at(Math.min(...values)),max:at(Math.max(...values))};
  }
  const reflect=x=>2*h-x;
  const transform=([x,y])=>[x+h,a*y+k];
  return {a,b,c,h:h||0,k:k||0,value,intersections,extrema,reflect,transform};
}
export function quadratic(a,b,c){
  const h=-b/(2*a);
  return model(a,b,c,h,c+b*h/2);
}
export function vertexForm(a,h,k){
  return model(a,-2*a*h,a*h*h+k,h,k);
}
export function productForm(a,r,s){
  return model(a,-a*(r+s),a*r*s,(r+s)/2,-a*((s-r)/2)**2);
}
