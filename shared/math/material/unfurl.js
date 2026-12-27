import { crozier } from "../models/crozier.js";
import { group,dot,line } from "../view/draw.js";
import { gradient } from "../view/surface.js";
import { clamp,ease,random } from "../core/numbers.js";

// The blade has serrated pinnules and a midrib. Curl the leaflets
// against the moving rachis until the corresponding section opens.
function blade(ctx,L,tint,sign){
  const w=L*.114;
  ctx.beginPath();
  ctx.moveTo(0,0);
  for(const d of [1,-1]){
    for(let j=0;j<=36;j++){
      const t=d>0?j/36:1-j/36;
      const b=(.65+Math.max(0,Math.sin(t*56))*.48)*(Math.sin(t*Math.PI)**.62)*(1.55-t);
      ctx.lineTo(L*t,w*(d*b+sign*.49*t*t));
    }
  }
  ctx.closePath();
  const colors=tint===2?["#67691d","#aec43e","#f4e980"]:tint===1?
    ["#225638","#619543","#b9d951"]:["#0c3d32","#2f7148","#8eae46"];
  ctx.fillStyle=gradient(ctx.createLinearGradient(0,w*sign,0,-w*sign),...colors);
  ctx.fill();ctx.strokeStyle="#11291766";ctx.lineWidth=.6;ctx.stroke();
  line(ctx,[[0,0],[L*.55,w*.14*sign],[L*.97,w*.44*sign]],"#fcf495b0",.7);
  for(let i=1;i<=6;i++){
    const t=i*.125;
    line(ctx,[[L*t,w*.45*t*t*sign],[L*(t+.088),w*sign*.95]],"#eafb8e52",.53);
  }
}
export function unfurl(ctx,{x,y,length,lean,bend,stage,seed,tint=1}){
  const {points,joints}=crozier(length,lean,bend,stage);
  const rng=random(seed);
  group(ctx,{x,y},()=>{
    line(ctx,points,"#203524",4.9);
    line(ctx,points,tint===2?"#efb958":"#8ca441",3.3);
    group(ctx,{x:-.55},()=>line(ctx,points,"#fafda4",.9));
    for(let j=13;j<=93;j+=2){
      const {x,y,u,angle}=joints[j];
      const side=j%4===1?-1:1;
      const f=ease(clamp((stage-u+.025)*6));
      const size=.248*length*Math.sin((u-.1)/.9*Math.PI)**.74*(1.34-u)*(.87+.25*rng());
      if(f>.015){
        group(ctx,{x,y,angle:angle+side*(.14+f*(1.25-.77*u))},()=>{
          blade(ctx,size*(.21+.79*f),u>stage-.18?2:tint,side);
        });
      }else dot(ctx,x,y,2.4,"#d4c661");
    }
    const [tx,ty]=points.at(-1);
    dot(ctx,tx,ty,3.8-2.7*stage,"#fcea85");
  });
}
