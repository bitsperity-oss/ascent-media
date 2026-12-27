import { nightGrass,glow } from "../material/fireflies.js";
import { pine } from "../material/valley.js";
import { layer,gradient,ellipse } from "../view/surface.js";
import { line,label,arrow,box } from "../view/draw.js";
import { random } from "../core/numbers.js";
import { decimal } from "../view/plot.js";

const gold="#ffe37a",ice="#8af5df";
export function meadowPair(seed=967){
  const field=nightGrass(seed),rng=random(seed);
  const wood=layer(760,400,ctx=>{
    field(ctx);
    box(ctx,0,0,760,400,gradient(ctx.createLinearGradient(0,0,0,340),"#061b2b18","#08251f75","#071c2a94"));
    for(const [x,col] of [[183,"#9fba4b"],[577,"#43b9a2"]]){
      ellipse(ctx,x,227,175,112);
      ctx.fillStyle=gradient(ctx.createRadialGradient(x,231,20,x,230,174),col+"60",col+"27","#15301d00");
      ctx.fill();
      for(let i=0;i<580;i++){
        const a=6.28*rng(),r=Math.sqrt(rng());
        const u=x+165*r*Math.cos(a),v=227+102*r*Math.sin(a);
        line(ctx,[[u,v],[u-2+rng()*6,v-rng()*12]],i%2?"#415f3657":"#0e201f67",1.3);
      }
    }
    for(let i=0;i<25;i++){
      const y=120+i*9,r=18+rng()*32;
      pine(ctx,380+(rng()-.5)*95,y,2.4*r,i%3?"#0d2b2a":"#142e28",i+seed);
    }
    for(const x of [6,748])for(let i=0;i<6;i++)pine(ctx,x+rng()*19-10,230+i*23,175*rng()+67,"#0a1c24",i+31);
  },1.65);
  return (ctx,p,run,{progress=1,t=0,title,read=true,labels=true,bar=true,motion=true,display}={})=>{
    ctx.drawImage(wood,0,0,760,400);
    const data=run.sample(progress);
    if(title){
      box(ctx,265,9,230,44,"#071d2adf",17);
      label(ctx,title,380,31,{size:23,color:p.ink,max:218});
    }
    if(display)for(const [i,txt] of display.entries()){
      const y=i?286:99,l=i?437:323,h=i?323:437;
      arrow(ctx,[l,y],[h,y],i?ice:gold,2.8,12);
      label(ctx,txt,380,y+(i?25:-24),{size:24,color:i?ice:gold,max:145});
    }
    for(const s of data.spots){
      const col=[gold,ice][progress===1?s.dest:s.side],angle=s.phase+t*1.52;
      const u=s.x+(motion?1.9*Math.sin(angle):0),v=s.y+(motion?2.3*Math.cos(.67*angle):0);
      if(s.moving&&s.t>0&&s.t<1)line(ctx,[[u+(s.side?14:-14),v],[u,v]],col+"94",2.3);
      glow(ctx,u,v,Math.sqrt(s.weight)*(18+(motion?2*Math.sin(angle):0)),col,.95);
    }
    if(labels)for(const [i,col] of [gold,ice].entries()){
      const x=183+394*i;
      box(ctx,x-85,44,170,54,"#0c2332da",18);
      const number=run.step.to[i].number();
      label(ctx,["A","B"][i]+(read&&progress===1?(+number.toFixed(2)===number?"  ":" ≈ ")+decimal(number,2):""),x,71,
        {color:col,size:28,face:"Fraunces",max:154});
    }
    if(bar){
      const width=640*data.a/(data.a+data.b);
      box(ctx,53,341,654,37,"#05141dce",11);
      box(ctx,60,348,width,23,gold,3);
      box(ctx,60+width,348,640-width,23,ice,3);
      line(ctx,[[60+width,340],[60+width,378]],p.ink,3.8);
      for(let j=1;j<10;j++)line(ctx,[[60+j*64,362],[60+j*64,371]],"#1f362dcc",1.7);
    }
    return data;
  };
}
