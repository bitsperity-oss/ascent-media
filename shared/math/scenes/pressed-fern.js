import { frond } from "../material/botany.js";
import { forestTable } from "../material/bark.js";
import { random } from "../core/numbers.js";
import { gradient,layer } from "../view/surface.js";
import { group,dot,line,label,box,arrow } from "../view/draw.js";
import { grain } from "../material/fibre.js";

// The frond is constructed analytically from its midrib and leaflets.
// Compensate for the seeded bend of the tip, then apply both columns
// to the actual drawing paths so the tip follows T(2,1) exactly.
export function pressedFern(seed=816){
  const desk=forestTable();
  const tipBend=Math.sin(2.7)*(random(seed)()-.35)*.42;
  const angle=Math.atan2(-1,2)-Math.atan(tipBend);
  const paper=layer(614,376,g=>{
    box(g,1,1,612,374,gradient(g.createLinearGradient(0,0,631,380),"#e5c27c","#fff6d8","#f8eabd","#ffefbf"),4,"#71421e");
    box(g,14,14,586,348,null,3,"#a58144");
    for(const x of [25,589])for(const y of [26,350]){
      dot(g,x+1,y+3,7,"#754a22");
      dot(g,x,y,6,gradient(g.createLinearGradient(x-5,y-6,x+6,y+5),"#995824","#ffe29b","#b76b23"),"#784424");
    }
    grain(g,17,seed+7,2);
  },1.5);
  return function(ctx,basis,{unit=70,name="",image="",axes=1,ink="#965022",second="#245e76"}={}){
    desk(ctx);
    group(ctx,{},()=>{
      ctx.shadowOffsetY=9;ctx.shadowBlur=15;ctx.shadowColor="#230f09a6";
      ctx.drawImage(paper,73,12,614,376);
    });
    const [a,b]=basis.first,[c,d]=basis.second;
    const O=[334,333];
    const at=v=>{const [x,y]=basis.apply(v);return [O[0]+unit*x,O[1]-unit*y];};
    group(ctx,{},()=>{
      ctx.beginPath();ctx.rect(88,27,584,346);ctx.clip();
      for(let j=-5;j<=6;j++){
        line(ctx,[at([j,-7]),at([j,7])],"#64592a35",1.3);
        line(ctx,[at([-7,j]),at([7,j])],"#64592a35",1.3);
      }
      group(ctx,{x:O[0],y:O[1]},()=>{
        ctx.transform(a,-b,-c,d,0,0);
        frond(ctx,0,0,unit*Math.sqrt(5)/Math.hypot(1,tipBend),angle,seed);
      });
    });
    group(ctx,{opacity:axes},()=>{
      arrow(ctx,O,at([1,0]),ink,5.3,18);
      arrow(ctx,O,at([0,1]),second,5.3,18);
    });
    for(const pt of [O,at([2,1])]){
      dot(ctx,...pt,9,"#d8863d","#fff1cd",2.5);
      dot(ctx,...pt,4,"#643718");
    }
    if(name)label(ctx,name,119,68,{face:"Fraunces",align:"left",color:"#124936",size:28,max:204,weight:570});
    if(image)label(ctx,image,629,333,{align:"right",color:"#36351d",size:28,max:196});
  };
}
