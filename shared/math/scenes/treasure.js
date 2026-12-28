import { random } from "../core/numbers.js";
import { layer,gradient } from "../view/surface.js";
import { group,dot,line,label,box,arrow,polygon } from "../view/draw.js";
import { forestTable } from "../material/bark.js";
import { grove,meadowFloor } from "../material/terrain.js";
import { gravel,pitchedRoof,lilyPool } from "../material/plan-view.js";
import { polar } from "../models/geometry.js";
import { plane } from "../models/plane.js";

export function treasure(){
  const ink="#0e3734",gold="#ffd76e",cream="#fff7cf";
  const table=forestTable(),unit=19;
  const grid=plane([-12,12],[-8,8],[152,43,456,304],true);
  const grass=meadowFloor(543),trees=grove(),r=random(206);
  const plate=layer(456,304,c=>{
    group(c,{x:228,y:152,sx:unit},()=>{
      grass(c,{halfWidth:12.1,halfHeight:8.1});
      gravel(c,[[[[-13,3],[-7,1],[-2,1],[0,0],[6,-4],[14,-3]],.85],
        [[[0,0],[.5,4],[4,9]],.62]]);
      lilyPool(c,6.6,4,2.1);
      pitchedRoof(c,-1.7,-1.9,3.8,2.2,-.18);
      trees(c,Array.from({length:94},(_,id)=>({
        x:(id%2?1:-1)*(2.5+r()*10),y:(id%5?1:-1)*(2+r()*7),
        r:.55+r()*.91,id,kind:id%5
      })).filter(t=>t.x<2||t.y<0||Math.abs(t.x-6.6)>3.4));
    });
  },1.65);
  function card(ctx,k){
    table(ctx);
    const c=[202,200],tilt=(1-k)*Math.PI;
    dot(ctx,...c,186,ink,cream,2.6);
    dot(ctx,...c,176,gradient(ctx.createLinearGradient(51,76,331,363),"#ffeb9e","#a1561b","#ffc871"));
    dot(ctx,...c,166,ink);
    group(ctx,{x:c[0],y:c[1],angle:tilt},()=>{
      dot(ctx,0,0,133,ink,gold,2);
      ctx.clip();
      ctx.drawImage(plate,-228,-152,456,304);
      dot(ctx,0,0,134,"#092b29a6");
      for(let j=-3;j<=3;j++)for(const p of [1,-1]){
        const v=38*j;
        line(ctx,p>0?[[v,-140],[v,140]]:[[-140,v],[140,v]],"#fff2c983",1.3);
      }
      arrow(ctx,[-128,0],[128,0],cream,4,18);
      arrow(ctx,[0,128],[0,-128],gold,5,21);
      polygon(ctx,[[-10,-19],[0,-80],[10,-19]],"#ed7244",cream,1.9);
      dot(ctx,0,0,9,gold,ink,3.2);
    });
    for(const [i,t] of ["O","S","W","N"].entries()){
      label(ctx,t,...polar(c,150,i*Math.PI/2+tilt),{size:28,color:i===3?gold:cream,weight:600});
    }
    box(ctx,409,47,328,306,ink,12,cream);
    for(const [i,t] of ["Osten  +x","Norden  +y","3 Kästchen","6 Meter"].entries())
      label(ctx,t,573,[90,146,238,301][i],{size:32,color:i>1?gold:cream});
    line(ctx,[[436,192],[710,192]],cream,2);
  }
  function chart(ctx,show){
    group(ctx,{opacity:show ? .34 : .17},()=>ctx.drawImage(plate,152,43,456,304));
  }
  return {grid,card,chart};
}
