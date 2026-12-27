import { cross,dotProduct,interpolate } from "./plane.js";
import { delta,normalized,norm3 } from "./hinges.js";

// Refine all faces of one regular octahedron alike. Neighbouring
// triangles share their projected midpoints, without cracks. The model
// records each face height, never assuming they all equal the radius.
export function geodesic(order,r=1){
  if(!(Number.isInteger(order)&&order>=0&&order<=5&&Number.isFinite(r)&&r>0))
    throw RangeError("Stufe 0 bis 5 und positiven Radius wählen");
  let triangles=[];
  for(const x of [-r,r])for(const y of [-r,r])for(const z of [-r,r])
    triangles.push([[x,0,0],[0,y,0],[0,0,z]]);
  const mid=(a,b)=>normalized(interpolate(a,b,.5)).map(x=>r*x);
  for(let i=0;i<order;i++){
    triangles=triangles.flatMap(([a,b,c])=>{
      const d=mid(a,b),e=mid(b,c),f=mid(c,a);
      return [[a,d,f],[d,b,e],[f,e,c],[d,e,f]];
    });
  }
  let area=0,volume=0,min=r,max=0;
  const faces=triangles.map(vertices=>{
    const [a,b,c]=vertices;
    const N=cross(delta(b,a),delta(c,a));
    const normal=normalized(N).map(x=>dotProduct(a,N)<0?-x:x);
    const h=dotProduct(a,normal),A=norm3(N)/2;
    const V=A*h/3;
    area+=A;volume+=V;min=Math.min(h,min);max=Math.max(h,max);
    return {vertices,normal,h,A,V};
  });
  return {r,order,faces,area,volume,min,max};
}
