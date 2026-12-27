import { fold,minus } from "../models/geometry.js";

// Oblique projection of one rigid paper face. The 3D lift produces a visible
// separation at the moving corners. Both flat end poses are isometric.
export function paperFold(ctx,a,b,progress,draw,{lift=[-.06,-.34]}={}){
  const turn=fold(a,b,progress*Math.PI);
  const project=p=>{
    const [x,y,z]=turn(p);
    return [x+lift[0]*z,y+lift[1]*z];
  };
  const origin=project([0,0]),x=minus(project([1,0]),origin),y=minus(project([0,1]),origin);
  ctx.save();
  ctx.transform(...x,...y,...origin);
  try{draw();}finally{ctx.restore();}
  return project;
}
