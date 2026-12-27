// The symbol x on the measuring scale is the axial distance from the
// *inside* bottom. The renderer uses z as its upright coordinate.
// The mouth and mid-height radii are genuine points of r(x)=R(x/H)^p.
export function powerCup(h=4,r=2,p=.5){
  if(![h,r,p].every(n=>Number.isFinite(n)&&n>0))throw RangeError("Höhe, Öffnung und Potenz müssen positiv sein");
  const check=x=>{
    if(!(Number.isFinite(x)&&x>=0&&x<=h))throw RangeError("Schnitt außerhalb des Innenraums");
    return x/h;
  };
  const radius=x=>r*check(x)**p;
  const volume=x=>Math.PI*r*r*h*check(x)**(2*p+1)/(2*p+1);
  function section(x){
    const R=radius(x);
    return {x,r:R,area:Math.PI*R*R,volume:volume(x)};
  }
  function point(x,a){
    const R=radius(x);
    return [R*Math.cos(a),R*Math.sin(a),x];
  }
  function normal(x,a){
    const u=check(x);
    if(u===0&&p<1)return [0,0,-1];
    const t=u===0&&p>1?0:p*r/h*u**(p-1);
    const k=1/Math.hypot(1,t);
    return [Math.cos(a)*k,Math.sin(a)*k,-t*k];
  }
  function level(t){
    if(!(t>=0&&t<=1))throw RangeError("Anteil außerhalb des Profils");
    return h*t**(p<1?1/p:1);
  }
  // Matched lower and upper sums of circular disks, not frusta.
  function disks(n,side=0){
    if(!Number.isSafeInteger(n)||n<1||n>2048||![0,.5,1].includes(side))throw RangeError("Teilung prüfen");
    const dx=h/n;
    const slices=Array.from({length:n},(_,i)=>{
      const a=i*h/n,b=(i+1)*h/n,x=side===1?b:side===0?a:(a+b)/2;
      const s=section(x);
      return {i,a,b,x,r:s.r,area:s.area,volume:s.area*dx};
    });
    return {n,dx,slices,total:slices.reduce((sum,z)=>sum+z.volume,0)};
  }
  return {h,r,p,radius,point,normal,section,volume,V:volume(h),level,disks};
}
export function midPower(radius,mid){
  if(![radius,mid].every(Number.isFinite)||!(0<mid&&mid<radius))throw RangeError("Radius an halber Höhe prüfen");
  return Math.log2(radius/mid);
}
