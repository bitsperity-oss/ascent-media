import { beech } from "../material/rain.js";
import { group,dot,line,box,arrow,polygon } from "../view/draw.js";
import { gradient } from "../view/surface.js";
import { waterCase } from "./water-case.js";
import { waterBench } from "./water-bench.js";
import { rainGauge } from "../models/rain-gauge.js";
import { drop } from "../material/ripple.js";

export function rainScale(){
  const {stage,word,ink,mint,gold,cream}=waterBench("lake",563);
  const woods=beech([[260,115],[387,118]],165),gauge=rainGauge([10,10]);
  const base=331,tick=24,at=v=>base-v*tick;
  function location({ctx,m}){
    woods(ctx);
    box(ctx,0,0,760,400,"#10303944");
    for(let i=0;i<13;i++){
      const x=-17+i*65;
      polygon(ctx,[[x,380],[x,282],[x+24,269],[x+48,282],[x+48,380]],"#473a2f","#c49359",2);
      line(ctx,[[x+9,363],[x+14,280]],"#ecc38d58",3.1);
    }
    box(ctx,0,317,760,21,"#926442",0,"#dcb881");
    for(const [x,name,angle] of [[152,"A",0],[424,"B",.19],[650,"C",0]]){
      group(ctx,{x,y:242,angle},()=>{
        box(ctx,-13,36,26,154,"#935c2e",2,cream);
        box(ctx,-77,28,154,15,"#895936",3,"#ffcf91");
        waterCase(ctx,{width:10,depth:10,height:6,wall:.21},
          {x:0,y:-16,yaw:0,pitch:.16,unit:12});
      });
      dot(ctx,x,345,29,x===650&&m.t>=2?gold:ink,cream,2.2);
      word(ctx,name,x,345,cream,36);
    }
    const u=m.range(.1,2.24);
    if(u)line(ctx,[[572,180],[572+156*u,180]],gold,4);
    if(m.t>.38)for(const x of [605,654,694])drop(ctx,x,56+94*m.range(.39,2.14),9);
  }
  function mark({ctx,m,model},amount,initial=0){
    stage(ctx);
    const y=at(model.pos);
    const v=gauge.height(amount).number(),start=gauge.height(initial).number();
    const water=at(start+(v-start)*m.range(.18,2.55));
    box(ctx,44,68,337,278,"#dcf7ee51",5,cream);
    box(ctx,47,water,319,base-water,gradient(ctx.createLinearGradient(51,water,50,base+1),
      "#73e3da","#399cae","#0c576d"));
    if(water<base)line(ctx,[[46,water],[366,water]],mint,4.6);
    box(ctx,366,68,15,278,"#e8fff688",3,cream);
    box(ctx,44,base,337,15,"#ebfef7ad",2,cream);
    for(const b of [99,74,64])line(ctx,[[b,89],[b-17,316]],"#ffffea59",b===64?1.75:6);
    word(ctx,"Am Innenboden",211,33,cream,32,325);
    word(ctx,"mm",574,34,cream,32);
    for(let n=0;n<=10;n++){
      line(ctx,[[382,at(n)],[n%2?439:498,at(n)]],cream,n%2?2:3.4);
      if(n%2===0)word(ctx,n,535,at(n),cream,30,58);
    }
    if(initial>0){
      line(ctx,[[68,at(start)],[375,at(start)]],cream,2.7,[5,6]);
      word(ctx,initial+" ml",197,at(start)+27);
    }
    if(m.t>2.65)word(ctx,amount+" ml",197,water+27,gold);
    word(ctx,"Vorderseite vergrößert",385,374,cream,29);
    line(ctx,[[350,y],[489,y]],ink,8);
    line(ctx,[[351,y],[489,y]],gold,4);
    line(ctx,[[573,y],[622,y]],gold,4);
    dot(ctx,655,y,35,ink,gold,4.2);
    word(ctx,model.pos,655,y,gold,36);
  }
  function funnel({ctx,m}){
    stage(ctx);
    word(ctx,"Öffnung von oben",380,36);
    const open=m.range(.19,2.41);
    for(const x of [434,568])box(ctx,x,76,134,134,x===434?"#409eae":"#41899d",1,mint);
    box(ctx,163,76,134,134,"#9be5ca",0,cream);
    box(ctx,163,76,134,134,null,1,gold);
    line(ctx,[[568,77],[568,210]],gold,4.1);
    word(ctx,"Glas",230,142,cream,34,124);
    word(ctx,"Trichter",568,142,cream,34,230);
    word(ctx,"10 cm × 10 cm",230,250,cream,32);
    word(ctx,"20 cm × 10 cm",568,250,cream,32);
    if(open>0)group(ctx,{opacity:open},()=>{
      arrow(ctx,[314,142],[410,142],gold,4,14);
      word(ctx,"1 Portion",230,309,gold,33);
      word(ctx,"2 Portionen",568,309,gold,33);
    });
    if(m.t>2.65)word(ctx,"4 mm Regen   →   8 mm im Glas",380,366,mint,34);
  }
  return {location,mark,funnel,pick:(x,y)=>(base-y)/tick};
}
