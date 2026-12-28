import { beech } from "../material/rain.js";
import { group,dot,box,label,line,arrow } from "../view/draw.js";
import { gradient,ellipse } from "../view/surface.js";
import { decimal } from "../view/plot.js";

const cream="#fff7d4",mint="#aaf3e4",gold="#ffcb64",ink="#123b36";
export function rainCups(seed=483){
  const scene=beech([[273,130],[482,92]],seed);
  const mid=i=>124+i*135,base=265,at=n=>base-n*10.4;
  function stage(ctx){
    scene(ctx);
    box(ctx,0,0,760,400,gradient(ctx.createLinearGradient(0,0,0,400),"#052b359d","#092735a8","#082b2995"));
  }
  function word(ctx,s,x,y,color=cream,size=32,max=681){
    label(ctx,s,x,y,{size,color,max,halo:ink,haloWidth:7});
  }
  function note(ctx,text){
    box(ctx,33,343,694,48,ink,12,cream);
    word(ctx,text,380,368,gold,31,676);
  }
  function glass(ctx,x,v,focus){
    const y=at(v),w=43;
    const edge=focus?gold:cream;
    box(ctx,x-w-2,66,2*w+4,base+4-66,gradient(ctx.createLinearGradient(x-w,0,x+w,0),
      "#cff9ea66","#81bdb073","#29454999","#0e4543aa","#acf4e47a"),6,edge);
    if(v>0){
      const h=base-y;
      box(ctx,x-w,y,2*w,h,gradient(ctx.createLinearGradient(x-w,0,x+w,0),
        "#23778b","#5dd4c7","#258b9c","#11758a","#27747a"),1);
      const glow=Math.min(5,h/2);
      ellipse(ctx,x,y+glow*.23,w,glow);ctx.fillStyle="#c9fff4";ctx.fill();
      line(ctx,[[x-w,y],[x+w,y]],mint,2.4);
    }
    for(let i=0;i<19;i++){
      line(ctx,[[x+w-(i%5===0?22:9),at(i)],[x+w-1,at(i)]],cream,i%5===0?3:1.55);
    }
    line(ctx,[[x-w+8,78],[x-w+8,base-9]],"#fffce6a0",4.1);
    ellipse(ctx,x,66,w+2,6);ctx.fillStyle="#0d3f43a3";ctx.fill();
    ctx.strokeStyle=edge;ctx.lineWidth=focus?4:2.5;ctx.stroke();
    if(focus)line(ctx,[[x-w,270],[x+w,270]],gold,4.7);
  }
  function row(ctx,levels,days,{focus=[],reference,move,progress,show=true}={}){
    stage(ctx);word(ctx,"mm",37,33,cream,28);
    for(const n of [0,5,10,15]){
      word(ctx,String(n),37,at(n),cream,30);
      line(ctx,[[67,at(n)],[728,at(n)]],"#fffae3aa",1.9,[6,6]);
    }
    for(const [i,v] of levels.entries()){
      const x=mid(i);
      glass(ctx,x,v,focus.includes(i));
      if(show&&(!move||![move.from,move.to].includes(i)))
        word(ctx,decimal(v,2),x,31,focus.includes(i)?gold:cream,36,117);
      word(ctx,days[i],x,316,focus.includes(i)?gold:cream);
    }
    if(reference!=null){
      const pts=[[68,at(reference)],[727,at(reference)]];
      line(ctx,pts,ink,7);line(ctx,pts,gold,4.1,[12,6]);
    }
    if(move){
      const a=mid(move.from),b=mid(move.to);
      const path=[[a,265],[a,285],[b,285],[b,266]];
      line(ctx,path,ink,14);line(ctx,path,mint,7);
      arrow(ctx,[a,285],[b,285],ink,2.3,12);
      dot(ctx,a+(b-a)*progress,285,7.8,gold,ink,2.7);
    }
  }
  return {scene,stage,word,note,mid,at,row};
}
