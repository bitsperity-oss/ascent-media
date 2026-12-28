import { random } from "../../shared/math/core/numbers.js";

// One unit is one step of the light grid. The whale faces left, y points up.
const back=[[-3.3,.02],[-3.02,.62],[-2.2,1.02],[-1.1,1.1],[.1,.93],[1.25,.56],[2.2,.31],[2.72,.42],[3.12,.86],[3.72,1.16]];
const front=[[3.36,.5],[3.02,.17],[3.3,-.12],[3.66,-.52],[2.98,-.34],[2.46,-.04],[1.6,-.24],[.5,-.68],[-.7,-.98],[-1.9,-.96],[-2.85,-.6]];
export const outline=smooth([...back,...front]);
export const flipper=smooth([[-1.55,-.66],[-1.12,-1.18],[-.42,-1.62],[.12,-1.72],[-.2,-1.2],[-.62,-.74]]);
export const jaw=[[-3.24,-.1],[-2.86,-.2],[-2.4,-.16],[-1.98,.1]];
export const folds=[0,1,2,3].map(i=>[[-2.72+.1*i,-.4-.1*i],[-2.1,-.52-.1*i],[-1.3,-.5-.115*i],[-.55+.08*i,-.4-.12*i]]);
export const eye=[-1.86,.16];

function smooth(points,steps=9){
  const n=points.length,out=[];
  for(let i=0;i<n;i++){
    const [a,b,c,d]=[-1,0,1,2].map(k=>points[(i+k+n)%n]);
    for(let j=0;j<steps;j++){
      const t=j/steps;
      out.push([0,1].map(k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t**3)));
    }
  }
  return out;
}
function inside([x,y],path){
  let odd=false;
  for(let i=0,j=path.length-1;i<path.length;j=i++){
    const [a,b]=path[i],[c,d]=path[j];
    if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)odd=!odd;
  }
  return odd;
}
const rng=random(8128);
const rim=[...outline.filter((_,i)=>i%5===0).map(([x,y])=>[x,y,1.7+1.5*rng()**2]),
  ...flipper.filter((_,i)=>i%8===3).map(([x,y])=>[x,y,1.7])];
const heart=[];
while(heart.length<74){
  const p=[-3.2+6.8*rng(),-1+2.1*rng()];
  if(inside(p,outline))heart.push([...p,.55+1.2*rng()**3]);
}
// Sorted from snout to fluke, so the figure appears in one breath.
export const stars=[...rim,...heart].sort((a,b)=>a[0]-b[0]);
