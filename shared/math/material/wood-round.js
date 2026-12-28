import { treeRings } from "./tree-rings.js";
import { layer,ellipse,gradient } from "../view/surface.js";
import { group,dot } from "../view/draw.js";

// A planed slice has an exact circular boundary. Its annual rings and
// ray pattern stay fixed in material coordinates during rolls and cuts.
export function woodRound(seed=173){
  const years=[1,1.66,2.4,3.8,4.35,5.1,5.9,6.3,7.46,8.44,9.12,10];
  const print=treeRings(years,seed);
  const wood=layer(304,304,c=>{
    ellipse(c,152,152,152);c.clip();
    print(c,152,152,years.length-1,15.2,{light:true});
    dot(c,152,152,151,null,"#6e391c",2);
    dot(c,152,152,147,null,"#fbd575",2.5);
    dot(c,152,152,141,null,"#572d12",4);
    dot(c,152,152,137,null,"#f9d99d",1.3);
    const brass=gradient(c.createLinearGradient(130,131,166,172),"#852e18","#ffdb76","#713821","#fff7a4","#b36727");
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4;
      dot(c,152+128*Math.cos(a),152+128*Math.sin(a),3.7,brass,"#533315");
    }
    dot(c,152,152,17,brass,"#4d290f",2);
    dot(c,152,152,8,"#204439","#ffd870",2);
  },1.9);
  return (ctx,x,y,r,angle=0)=>group(ctx,{x,y,angle},()=>{
    ctx.drawImage(wood,-r,-r,r*2,r*2);
  });
}
