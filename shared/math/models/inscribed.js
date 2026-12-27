import { corner,deg } from "./geometry.js";
import { distance } from "./plane.js";

// The observer is C and D its antipode. Each signed component is
// measured twice independently, once at C and once at O. A ray through
// the centre contributes zero, without forming a degenerate triangle.
export function splitSight(route,position){
  const v=route.at(position);
  if(v.endpoint)throw RangeError("Kein Sichtwinkel am Endpunkt");
  const {C,O,A,B,r}=v;
  const candidate=route.point(position+180);
  const hits=distance(candidate,A)<r*1e-10?"A":distance(candidate,B)<r*1e-10?"B":null;
  const D=hits?v[hits]:candidate;
  function part(E,name){
    if(hits===name)return {E,name,zero:true,alpha:0,central:0,sign:0};
    const c=corner(D,C,E),o=corner(D,O,E);
    return {E,name,zero:false,alpha:deg(c.size),central:deg(o.size),sign:Math.sign(c.sweep)};
  }
  const a=part(A,"A"),b=part(B,"B");
  const kind=hits?"edge":a.sign===b.sign?"outside":"inside";
  return {...v,D,hits,a,b,kind,position,opposite:v.short?360-v.angle:v.angle};
}
