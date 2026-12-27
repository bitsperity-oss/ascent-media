import { unit3 } from "../models/space-frame.js";
import { cross } from "../models/plane.js";
import { dot,line,polygon } from "../view/draw.js";
import { ellipse,gradient } from "../view/surface.js";

// World-space body frame. The hand trails the elbow through the stroke.
// A vertical shadow and the reflected silhouette share every joint.
export function tern(ctx,c,point,heading,{phase=0,span=1.95,dark=false,shadow=false,mirror=false}={}){
  const front=unit3(heading),side=unit3([-front[1],front[0],0]),up=cross(front,side);
  const local=(x,y,z)=>point.map((v,i)=>v+span*.5*(front[i]*x+side[i]*y+up[i]*z));
  const map=q=>shadow?[q[0],q[1],0]:mirror?[q[0],q[1],-q[2]]:q;
  const P=(...a)=>c.project(map(local(...a)));
  const ink=shadow?"#071f29":dark?"#1b2433":"#183a52";
  const breast=shadow?ink:dark?"#b7602f":"#fff7dd";
  const mantle=shadow?ink:dark?"#7d3e28":"#dce4df";
  const tip=shadow?ink:dark?"#333140":"#647988";
  const feather=shadow?ink:dark?"#ce8351":"#f6edd7";
  const size=span*c.unit*.5;
  for(const d of [-1,1]){
    polygon(ctx,[P(-.18,0,0),P(-.6,.19*d,.04),P(-.22,.09*d,.04)],mantle,ink,.68);
  }
  const flex=.16+.64*Math.sin(phase),turn=.72*Math.sin(phase-.65);
  const wing=d=>{
    const f=Math.cos(flex),g=Math.sin(flex);
    const wrist=(x,t)=>P(x,d*(.47*f+t*Math.cos(turn)),.47*g+t*Math.sin(turn));
    const elbow=(x,t)=>P(x,d*f*t,g*t);
    const top=wrist(.16,0),end=wrist(-.19,.53);
    polygon(ctx,[elbow(.15,.06),top,end,wrist(-.18,0),elbow(-.23,.06)],mantle,ink,.84);
    for(let i=8;i>=0;i--){
      const r=i/8;
      polygon(ctx,[top,wrist(-.19-.26*r,.53*(1-r*r)),wrist(-.17,.23*(1-r)),wrist(-.06,0)],i%2?tip:ink);
    }
    polygon(ctx,[elbow(.13,.04),top,wrist(-.13,.34),wrist(-.1,0),elbow(-.21,.06)],feather);
    for(let i=0;i<6;i++)line(ctx,[elbow(.01,.13+.06*i),elbow(-.21,.12+.059*i)],tip,.62);
    line(ctx,[elbow(.13,.03),top,end],ink,.85);
  };
  const away=c.depth(side)>0?-1:1;
  wing(away);
  const [a,b]=P(.36,0,0),[x,y]=P(0,0,0);
  const fill=shadow?ink:gradient(ctx.createLinearGradient(x,y-.1*size,x,y+.095*size),mantle,breast,tip);
  ellipse(ctx,x,y,Math.max(.115*size,Math.hypot(a-x,b-y)),size*.121,Math.atan2(b-y,a-x));
  ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle=ink;ctx.lineWidth=.85;ctx.stroke();
  const head=P(.305,0,.053);
  polygon(ctx,[P(.33,-.055,.02),P(.55,0,.002),P(.33,.055,.085)],shadow?ink:"#ee8234",ink,.7);
  dot(ctx,...head,.105*size,breast,ink,.65);
  dot(ctx,...P(.3,0,.105),.085*size,ink);
  if(!shadow)dot(ctx,...P(.345,-.062*away,.075),.024*size,"#f7ac45");
  wing(-away);
}
