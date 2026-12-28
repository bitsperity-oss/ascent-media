import { forestTable } from "../material/bark.js";
import { pouch } from "../material/pouch.js";
import { bean } from "../material/bean.js";
import { layer } from "../view/surface.js";
import { group,box,line,label } from "../view/draw.js";
import { clamp,ease,mix } from "../core/numbers.js";

const ink="#133c35",cream="#fff7d4",gold="#ffcb64";

// One physical seed is either inside the cutaway, under the cloth or
// outside. Each card is only an observation. It is never a second seed.
export function seedDraw(){
  const table=forestTable(),ids=[0,1,2,3];
  const sack=layer(366,345,c=>pouch(c,180,193,318,[]),2);
  function stage(ctx){table(ctx);box(ctx,0,0,760,400,"#241c156a");}
  function word(ctx,s,x,y,color=cream,size=34,max=660){
    label(ctx,s,x,y,{size,color,max,halo:ink,haloWidth:7});
  }
  function note(ctx,text){
    box(ctx,37,335,686,54,ink,11,cream);
    word(ctx,text,380,363,gold,32,656);
  }
  function seed(ctx,i,x,y,r){bean(ctx,x,y,r,{light:i===3,id:i});}
  function bag(ctx,{take=-1,lift=0,shake=0}={}){
    ctx.drawImage(sack,0,0,366,345);
    const order=[0,1,3,2];
    for(const i of ids){
      const theta=.25*Math.PI+order[i]*Math.PI/2+shake;
      const x=180+109*Math.cos(theta),y=224+49*Math.sin(theta);
      if(i!==take||lift<=0){seed(ctx,i,x,y,38);continue;}
      const u=ease(clamp(lift/.39));
      if(lift<.39)group(ctx,{},()=>{
        ctx.beginPath();ctx.roundRect(56,157,248,134,40);ctx.clip();
        seed(ctx,i,mix(x,180,u),mix(y,117,u),38);
      });
      if(lift>.41)group(ctx,{},()=>{
        const t=ease(clamp((lift-.41)/.59));
        ctx.beginPath();ctx.rect(50,0,316,72);ctx.rect(286,62,81,104);ctx.clip();
        seed(ctx,i,180+146*t,112-68*t-26*Math.sin(Math.PI*t),38);
      });
    }
  }
  function record(ctx,draws,n){
    word(ctx,"Zug für Zug",556,44,gold,33,349);
    for(const [i,id] of draws.entries()){
      const x=423+(i%4)*88,y=128+111*Math.floor(i/4);
      box(ctx,x-38,y-47,76,94,i<n?cream:ink,8,cream);
      label(ctx,String(i+1),x,y-22,{size:27,color:i<n?ink:cream});
      if(i<n){
        line(ctx,[[x-28,y-4],[x+28,y-4]],ink,1.8);
        label(ctx,id===3?"H":"R",x,y+21,{size:35,color:id===3?ink:"#892f1d",weight:600});
      }
    }
  }
  return {stage,seed,bag,record,note,word};
}
