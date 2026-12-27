import { rad,deg } from "./geometry.js";

// Conventional labels: a opposite A, b opposite B, c on the baseline.
// The perpendicular foot is allowed to fall outside the segment AB.
// atan2 uses both projections, so B stays correct even for an obtuse B.
export function included(b,c,alpha){
  if(![b,c,alpha].every(Number.isFinite)||!(b>0&&c>0&&alpha>0&&alpha<180))throw RangeError("Zwei positive Längen und ein Winkel zwischen 0° und 180° erforderlich");
  const x=alpha===90?0:b*Math.cos(rad(alpha)),h=b*Math.sin(rad(alpha));
  const a=Math.hypot(c-x,h),beta=deg(Math.atan2(h,c-x));
  const gamma=deg(Math.atan2(c*h,b*b-c*x));
  return {a,b,c,x,h,alpha,beta,gamma,area:c*h/2,
    project:([u,v],s)=>({A:[u,v],B:[u+c*s,v],C:[u+x*s,v-h*s],F:[u+x*s,v]})};
}
