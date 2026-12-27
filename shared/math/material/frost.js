import { layer,gradient } from "../view/surface.js";
import { group,dot,line } from "../view/draw.js";
import { landscape } from "./valley.js";
import { grain } from "./fibre.js";
import { random } from "../core/numbers.js";

function crystal(ctx,x,y,r,a,depth,rand){
  const u=Math.cos(a),v=Math.sin(a);
  line(ctx,[[x,y],[x+r*u,y+r*v]],depth>1?"#c5f7ffcc":"#f5feff96",Math.max(.7,r*.043));
  if(depth===0||r<4)return;
  for(const t of [.22,.42,.68,.84])for(const s of [-1,1]){
    const length=r*(1-t)*(.26+.52*rand());
    crystal(ctx,x+t*r*u,y+t*r*v,length,a+s*1.04,depth-1,rand);
  }
}
export function icedPane(seed=159){
  const sky=landscape(),rand=random(seed);
  const surface=layer(760,600,ctx=>{
    sky(ctx,760,600,"night",seed);
    const ice=gradient(ctx.createRadialGradient(375,278,70,380,300,450),"#103852bf","#194257cd","#6d9dabd8","#111f36db");
    ctx.fillStyle=ice;ctx.fillRect(0,0,760,600);
    for(let i=0;i<6200;i++){
      const x=rand()*760,y=rand()*600;
      const d=Math.hypot(x-380,y-300);
      if(d<255&&rand()<.87)continue;
      dot(ctx,x,y,.25+rand()**3*1.6,"#d1faef60");
    }
    for(let i=0;i<94;i++){
      const a=i*2.39,x=380+334*Math.cos(a),y=300+332*Math.sin(a);
      crystal(ctx,x,y,39+rand()*55,a+(rand()<.53?0:Math.PI),2,rand);
    }
    const edge=(r,w,...colors)=>{
      ctx.lineWidth=w;ctx.beginPath();ctx.arc(380,300,r,0,2*Math.PI);
      ctx.strokeStyle=gradient(ctx.createLinearGradient(80,34,692,588),...colors);ctx.stroke();
    };
    edge(288,15,"#263e4d","#0c2731");
    edge(288,10,"#fbf2cc","#95613b","#edc476","#744129","#bf9854");
    edge(281,2,"#fdf7d4","#a6e5e9");
    for(let i=0;i<80;i++)group(ctx,{x:380,y:300,angle:i*Math.PI/40},()=>{
      line(ctx,[[0,280],[0,i%5?275:268]],"#d8f8ffe3",i%5?1.2:3);
    });
    grain(ctx,13,367);
  },1.8);
  return ctx=>ctx.drawImage(surface,0,0,760,600);
}

// Place needles by travelled distance, independently of event density.
// Draw an untransformed master once for each stroke, then reflect its
// entire set of branches. No random calls depend on the copy number.
export function frostStroke(ctx,stroke,seed){
  const rand=random(seed);
  line(ctx,stroke,"#8cddec58",9);
  line(ctx,stroke,"#e8ffffed",3.9);
  let left=11;
  for(let i=1;i<stroke.length;i++){
    const [x,y]=stroke[i-1],[u,v]=stroke[i],len=Math.hypot(u-x,v-y);
    const a=Math.atan2(v-y,u-x);
    if(!len)continue;
    while(left<len){
      for(const sign of [-1,1])crystal(ctx,x+(u-x)*left/len,y+(v-y)*left/len,10+19*rand(),a+.97*sign,1,rand);
      left+=12;
    }
    left-=len;
  }
  const [x,y]=stroke.at(-1);
  dot(ctx,x,y,5,"#f7ffff","#9af7ff",1.3);
}
