import { daisyMeadow } from "../models/quadrats.js";
import { random } from "../core/numbers.js";
import { box,line,group,dot,label } from "../view/draw.js";
import { layer,gradient,ellipse } from "../view/surface.js";
import { bloom } from "../material/flower.js";

const ink="#123b36",cream="#fff7d4",gold="#ffcb64",mint="#aaf3e4";

// Paint the grass and the flowers just once. The square can then be
// moved over a fixed population. The inset uses the same coordinates.
export function daisySurvey(seed=433){
  const field=daisyMeadow(),left=72,top=55,unit=106;
  const rand=random(seed);
  const grass=layer(760,400,ctx=>{
    box(ctx,0,0,760,400,gradient(ctx.createLinearGradient(10,360,720,70),"#113c30","#538244","#b3994f"));
    for(let i=0;i<115;i++){
      const x=760*rand(),y=400*rand(),r=30+93*rand();
      const cloud=ctx.createRadialGradient(x,y,0,x,y,r);
      box(ctx,x-r,y-r,2*r,2*r,gradient(cloud,rand()<.52?"#1c382f91":"#a8b14d6a","#44673200"));
    }
    const leaves=["#173a2b80","#335d2fc6","#639531c7","#13342891","#9baf4bce","#a7b36a9a"];
    for(let i=0;i<5600;i++){
      const x=780*rand()-10,y=425*rand(),r=rand()*16+6;
      const a=.27*Math.sin(y*.025+x*.015)+rand()*1.8-.5;
      const u=Math.sin(a)*r,v=-Math.cos(a)*r;
      ctx.beginPath();
      ctx.moveTo(x,y);ctx.quadraticCurveTo(x+.4*u-3,y+.5*v,x+u,y+v);
      ctx.quadraticCurveTo(x+.45*u+2.7,y+.57*v,x,y);ctx.fillStyle=leaves[i%leaves.length];ctx.fill();
      if(i%11===2){
        ctx.fillStyle="#fbf4a765";ellipse(ctx,x+u,y+v,1.3,1.8,a);ctx.fill();
      }
    }
    const shade=ctx.createRadialGradient(400,200,105,400,200,439);
    box(ctx,0,0,760,400,gradient(shade,"#041e280a","#092e2494"));
  },1.65);
  const head=layer(230,230,ctx=>bloom(ctx,115,115,100,{n:12}),1.4);
  function flower(ctx,x,y,r,angle=0){
    group(ctx,{x,y,angle},()=>{
      dot(ctx,-.12*r,.13*r,.87*r,"#0a1e168b");
      ctx.drawImage(head,-1.15*r,-1.15*r,2.3*r,2.3*r);
    });
  }
  const point=(x,y)=>[left+x*unit,top+y*unit];
  const where=(x,y)=>field.locate((x-left)/unit,(y-top)/unit);
  const turf=layer(760,400,ctx=>{
    ctx.drawImage(grass,0,0,760,400);
    for(const plot of field.plots)for(const {x,y} of plot.heads){
      const [u,v]=point(x,y);
      flower(ctx,u,v,13.4+rand()*2.2,rand()*3);
    }
  },2);
  function word(ctx,text,x,y,{color=cream,size=34,max=660}={}){
    label(ctx,text,x,y,{color,size,max,halo:ink,haloWidth:7});
  }
  function frame(ctx,x,y,s=unit,{color=gold}={}){
    const points=[[x,y],[x+s,y],[x+s,y+s],[x,y+s],[x,y]];
    line(ctx,points,"#142c23e5",11);
    line(ctx,points,color,6);
    for(const [u,v] of points.slice(1))dot(ctx,u,v,5.1,cream,ink,2.2);
  }
  function fieldView(ctx,{selected=[],show=[],dim=.57,grid=1,boxes=true}={}){
    ctx.drawImage(turf,0,0,760,400);
    group(ctx,{opacity:grid},()=>{
      for(const plot of field.plots){
        const {x,y}=plot,[u,v]=point(x,y);
        if(selected.length&&!selected.includes(plot))
          group(ctx,{opacity:dim},()=>box(ctx,u,v,unit,unit,"#082921"));
        if(y===0)word(ctx,String(x+1),u+unit/2,27);
        if(x===0)word(ctx,String.fromCharCode(65+y),35,v+unit/2);
      }
      for(let x=0;x<=field.cols;x++)line(ctx,[point(x,0),point(x,3)],cream+"cc",2.4,[8,5]);
      for(let y=0;y<=field.rows;y++)line(ctx,[point(0,y),point(6,y)],cream+"cc",2.4,[8,5]);
    });
    if(boxes)for(const {x,y} of selected)frame(ctx,...point(x,y));
    // Keep the centre on the shared line visible above the rim.
    if(grid)group(ctx,{},()=>{
      const [x,y]=point(3,1.5);
      ellipse(ctx,x,y,17);ctx.clip();
      ctx.drawImage(turf,0,0,760,400);
      if(selected.length&&!selected.includes(field.locate(3,1.5)))
        group(ctx,{opacity:dim},()=>box(ctx,x-17,y-17,34,34,"#082921"));
    });
    for(const {x,y,heads} of show){
      const [u,v]=point(x+.5,y+.5);
      dot(ctx,u,v,25,ink,selected.length?gold:mint,3);
      word(ctx,String(heads.length),u,v+1);
    }
  }
  return {field,grass,point,where,unit,frame,word,flower,fieldView};
}
