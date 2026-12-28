import { alpineLake } from "../material/alpine-lake.js";
import { wood } from "../material/wood.js";
import { gradient,layer } from "../view/surface.js";
import { box,line,group,arrow,label,dot } from "../view/draw.js";
import { mix,random } from "../core/numbers.js";
import { decimal } from "../view/plot.js";

const ink="#133634",cream="#fff4cc";

// Rigid quarter-turn before the camera moves in. The engraved zero
// remains at the centre, all measurements retain their coordinates.
// Labels are set upright independently of the orientation of the wood.
export function turningStaff(seed=378){
  const scene=alpineLake({seed,horizon:304}),rand=random(seed);
  const gleam=Array.from({length:96},()=>[rand()*800-20,rand(),rand()*73+6]);
  const plank=layer(686,98,g=>wood(g,686,98,152),1.5);
  return (ctx,time,{turn=0,spread=0,fine=0,value=0,caption,which,compare}={})=>{
    if(spread&&turn!==1)throw RangeError("Zuerst drehen, dann vergrößern");
    const scale=mix(48,96,spread),theta=(turn-1)*Math.PI/2;
    const c=Math.cos(theta),s=Math.sin(theta);
    const pos=(n,d=0)=>[380+c*n*scale-s*d,200+s*n*scale+c*d];
    scene(ctx,time);
    const water=200-48*value;
    group(ctx,{opacity:1-turn},()=>{
      box(ctx,0,water,760,400-water,gradient(ctx.createLinearGradient(0,water,0,410),
        "#63b0a7","#216d7b","#113a50"));
      for(const [x,v,w] of gleam){
        const y=water+3+(397-water)*v,u=x+8*Math.sin(time*.7+x);
        line(ctx,[[u,y],[u+w,y]],"#fff2d458",1.9);
      }
      line(ctx,[[0,water],[760,water]],cream,4.8);
    });
    const half=scale*3+37;
    group(ctx,{x:380,y:200,angle:theta},()=>{
      box(ctx,-half+2,-65,2*half,99,"#210c0455",8);
      ctx.drawImage(plank,-half,-70,2*half,98);
      box(ctx,-half,-70,2*half,98,null,2,"#5c3014");
      box(ctx,-half+9,-63,2*half-18,44,"#fff2cd",5);
      arrow(ctx,[-half+6,0],[half-6,0],ink,3.8,16);
      for(let i=-6;i<=6;i++){
        const a=i/2*scale;
        if(i%2===0)line(ctx,[[a,-15],[a,19]],i===0?"#9d240d":ink,i===0?5:3);
        else group(ctx,{opacity:fine},()=>line(ctx,[[a,-6],[a,9]],ink,2.4));
      }
    });
    for(let i=-3;i<=3;i++){
      const opacity=turn>0&&turn<1&&i%2!==0?Math.abs(2*turn-1):1;
      group(ctx,{opacity},()=>label(ctx,decimal(i),...pos(i,-41),{size:31,color:i===0?"#8b2713":ink,weight:610}));
    }
    if(compare!==undefined)dot(ctx,...pos(compare),10,cream,ink,3.8);
    dot(ctx,...pos(value),12,"#ae381b",cream,3.2);
    if(turn===0){
      box(ctx,457,169,263,63,ink,10);
      label(ctx,caption,589,201,{size:31,max:237,weight:580,color:cream});
    }else if(turn===1){
      box(ctx,78,303,604,61,ink,9);
      label(ctx,caption,380,334,{size:34,max:575,color:cream,weight:580});
      if(which){
        box(ctx,187,39,386,56,ink,9);
        label(ctx,which,380,67,{size:31,max:358,color:cream});
      }
    }
  };
}
