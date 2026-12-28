import { random } from "../core/numbers.js";
import { meadowFloor,grove,watercourse } from "../material/terrain.js";
import { footbridge,gravel,pitchedRoof,lilyPool } from "../material/plan-view.js";
import { brassRule } from "../material/brass-rule.js";
import { group,line,box,label,dot } from "../view/draw.js";
import { layer } from "../view/surface.js";
import { drawingScale } from "../models/drawing-scale.js";

export function forestRoute(){
  const scale=drawingScale(2000),left=100,right=660;
  const unit=(right-left)/scale.metres(7).number();
  const x=m=>left+m*unit,y=151;
  const rule=brassRule(0,7,{width:right-left,minor:2});
  const trees=grove(),grass=meadowFloor(215),rand=random(515);
  const plate=layer(760,400,g=>{
    group(g,{x:left,y,sx:unit},()=>{
      group(g,{x:70,y:12},()=>grass(g,{halfWidth:97,halfHeight:54}));
      watercourse(g,u=>60+3.1*Math.sin(u/11)+2.5*Math.sin(u/6),()=>5,-45,72);
      gravel(g,[[[[-33,-18],[0,0],[110,0],[120,-9],[171,-12]],2.8],
        [[[16,0],[18,10],[14,38]],2.2]]);
      footbridge(g,60,0,14,4.2);
      pitchedRoof(g,-10,2,12,10);
      pitchedRoof(g,-4,14,9,6,.45,{stone:true});
      pitchedRoof(g,19,-13,15,8,-.4,{stone:true});
      lilyPool(g,35,18,6);
      trees(g,Array.from({length:262},(_,id)=>{
        const forest=id<185,x=forest?111+rand()*61:rand()*131-25;
        const y=forest?rand()*109-46:(rand()>.5?-1:1)*(18+rand()*43);
        return {x,y,id,kind:id%5,r:2.9+rand()*4.6};
      }).filter(t=>t.x>116||Math.abs(t.y)>8&&Math.abs(t.x-60)>10));
    });
  },1.8);
  const ink="#0e3735",cream="#fff1c7";
  function background(ctx,stop=110){
    ctx.drawImage(plate,0,0,760,400);
    line(ctx,[[left,y],[x(stop),y]],"#522e19",6);
    line(ctx,[[left,y],[x(stop),y]],cream,3,[9,8]);
    for(const [m,title,w] of [[0,"Hof",117],[60,"Steg",118],[110,"Waldtor",162]]){
      if(m>stop)continue;
      const u=x(m);
      box(ctx,u-w/2,58,w,52,ink,9,cream);
      label(ctx,title,u,85,{color:cream,size:32});
      line(ctx,[[u,111],[u,y-12]],ink,3.8);
      dot(ctx,u,y,10,ink,cream,3);
    }
  }
  function map(ctx,n,{target,progress=0}={}){
    background(ctx);
    const a=380+rule.x(n/2);
    line(ctx,[[a,y+4],[a,220]],ink,5);
    line(ctx,[[a,y+4],[a,220]],cream,2.5,[6,6]);
    rule.paint(ctx,380,311,n/2);
    if(target&&progress>0){
      const u=x(target);
      line(ctx,[[left,y],[left+progress*(u-left),y]],"#f7ac39",6.2);
      if(progress===1)dot(ctx,u,y,10,"#a5351e",cream,3);
    }
    box(ctx,617,5,131,50,ink,9,cream);
    label(ctx,"1 : 2 000",682,30,{color:cream,size:29,max:114});
    box(ctx,692,298,58,51,ink,7);
    label(ctx,"cm",721,325,{size:31,color:cream});
  }
  return {scale,map,left,right,background,x,y};
}
