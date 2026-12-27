// g(x)=a f(b(x-h))+k. The point map *undoes* the inner function
// horizontally. Apply the same rule to endpoints, poles and asymptotes.
export function graphMap({a=1,b=1,h=0,k=0}={}){
  if(![a,b,h,k].every(Number.isFinite)||!a||!b)throw RangeError("Nichtverschwindende Faktoren und endliche Verschiebungen erwartet");
  const clean=v=>v===0?0:v;
  const input=x=>clean(b*(x-h));
  const x=u=>clean(u/b+h),y=v=>clean(a*v+k);
  const point=([u,v])=>[x(u),y(v)];
  const preimage=([s,t])=>[input(s),clean((t-k)/a)];
  const value=(f,s)=>{
    const v=f(input(s));
    return Number.isFinite(v)?y(v):undefined;
  };
  return {a,b,h,k,input,x,y,point,preimage,value};
}
