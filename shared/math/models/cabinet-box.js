import { spaceFrame } from "./space-frame.js";
import { delta } from "./hinges.js";

// Use the shared school view. Local coordinates are width, depth and
// height. Receding lines run up-right at 45°, drawn at half length.
export function cabinetBox(w,d,h,{x=0,y=0,unit=1}={}){
  if(![w,d,h,unit].every(v=>Number.isFinite(v)&&v>0)||![x,y].every(Number.isFinite))
    throw RangeError("Längen und Zeichenmaßstab prüfen");
  const frame=spaceFrame({box:[[-d,0],[0,w],[0,h]],target:[0,0,0],center:[x,y],unit,oblique:true});
  const project=([u,v,s])=>frame.project([-v,u,s]);
  const front=[[0,0,0],[w,0,0],[w,0,h],[0,0,h]].map(project);
  const back=[[0,d,0],[w,d,0],[w,d,h],[0,d,h]].map(project);
  const step=delta(back[0],front[0]);
  const roof=[front[3],front[2],back[2],back[3]];
  const side=[front[1],back[1],back[2],front[2]];
  const visible=[...front,...[back[1],back[2],back[3]]];
  const hidden=[front[0],back[1],back[3]].map(end=>[back[0],end]);
  const plan=([u,v])=>[x+unit*u,y-unit*v];
  return {w,d,h,unit,front,back,step,roof,side,hidden,visible,project,plan};
}
