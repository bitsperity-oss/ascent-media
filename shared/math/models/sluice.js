// A top view with constant depth and piecewise linear half-width.
// Parametrise paths by the swept area, so the same volume per time
// gives higher speed in the throat than at either wide end.
export function sluice(points){
  if(points.length<2||points.some(([x,r],i)=>!Number.isFinite(x)||!(r>0&&Number.isFinite(r))||i&&points[i-1][0]>=x))
    throw RangeError("Aufsteigende Stellen und positive Halbbreiten angeben");
  let area=0;
  const pieces=points.slice(1).map(([b,v],i)=>{
    const [a,u]=points[i],start=area;
    area+=(b-a)*(u+v);
    return {start,end:area,a,b,u,v,m:(v-u)/(b-a)};
  });
  const first=pieces[0],last=pieces.at(-1);
  function swept(x){
    if(!Number.isFinite(x)||x<first.a||x>last.b)throw RangeError("Stelle außerhalb der Schleuse");
    const s=pieces.find(q=>q.b>=x),d=x-s.a;
    return s.start+d*(2*s.u+s.m*d);
  }
  function at(amount,lane=0){
    if(!Number.isFinite(amount)||!Number.isFinite(lane)||lane< -1||lane>1)throw RangeError("Spur oder Volumen prüfen");
    const q=amount<0?{start:0,a:first.a,u:first.u,m:0}:
      pieces.find(s=>s.end>=amount)??{start:area,a:last.b,u:last.v,m:0};
    const delta=amount-q.start;
    const r=Math.sqrt(Math.max(0,q.u*q.u+q.m*delta));
    return [q.a+delta/(q.u+r),lane*r];
  }
  return {area,swept,at};
}
