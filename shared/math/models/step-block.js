import { voxelField } from "./voxel.js";
import { dotProduct } from "./plane.js";

// The upper cuboid sits flush with the front left corner. Rotate it
// around the shared rearward edge at x=0. Neither touching face is
// shortened. Both can now be seen from one and the same camera.
export function stepBlock(lower,upper){
  if([lower,upper].some(q=>q.length!==3||!q.every(v=>Number.isSafeInteger(v)&&v>0&&v<=12))||
    upper[0]>lower[0]||upper[1]>lower[1])throw RangeError("Zwei passende Quader mit ganzen Maßen angeben");
  const [w,d,h]=lower,[s,t,k]=upper;
  const levels=Array.from({length:w*d},(_,i)=>h+Number(i%w<s&&d-1-Math.floor(i/w)<t)*k);
  const model=voxelField(w,levels);
  const patch=[[0,0,0],[s,0,0],[s,t,0],[0,t,0]];
  function hinge(u){
    if(!(Number.isFinite(u)&&u>=0&&u<=1))throw RangeError("Höchstens eine Vierteldrehung");
    const a=u*Math.PI/2,cs=Math.cos(a),sn=Math.sin(a);
    const move=([x,y,z])=>[x*cs-z*sn,y,h+x*sn+z*cs];
    function frame(c){
      const n=c.normal;
      const normal=[[cs,0,sn],[0,1,0],[-sn,0,cs]].map(v=>dotProduct(v,n));
      return {...c,normal,project:q=>c.project(move(q)),depth:q=>c.depth(move(q))};
    }
    return {move,frame};
  }
  return {lower,upper,model,patch,contact:s*t,hinge};
}
