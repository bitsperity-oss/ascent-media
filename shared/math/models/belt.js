// Two pulleys in one plane joined by an open, taut belt. Distances
// grow counterclockwise in the drawing (screen y is positive down).
// Both contacts move by the same arc length, including on the wraps.
export function openBelt(x,y,d,R,r){
  if(![x,y,d,R,r].every(Number.isFinite)||R<=0||r<=0||d<=R+r)
    throw RangeError("Getrennte Räder mit positiven Radien erwartet");
  const beta=Math.acos((R-r)/d),straight=Math.sqrt(d*d-(R-r)**2);
  const a=straight,b=a+2*R*(Math.PI-beta),c=b+straight,length=c+2*r*beta;
  const left=t=>[x+R*Math.cos(t),y+R*Math.sin(t)];
  const right=t=>[x+d+r*Math.cos(t),y+r*Math.sin(t)];
  const A=right(-beta),B=left(-beta),C=left(beta),D=right(beta);
  const lerp=(p,q,t)=>p.map((u,i)=>u+(q[i]-u)*t);
  function point(distance){
    if(!Number.isFinite(distance))throw RangeError("Endliche Bogenlänge erwartet");
    const s=(distance%length+length)%length;
    if(s<a)return lerp(A,B,s/a);
    if(s<b)return left(-beta-(s-a)/R);
    if(s<c)return lerp(C,D,(s-b)/straight);
    return right(beta-(s-c)/r);
  }
  return {x,y,d,R,r,length,breaks:[0,a,b,c,length],ratio:R/r,point,
    at:angle=>({first:angle,second:R*angle/r,travel:R*angle})};
}
