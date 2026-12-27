import { gradient,layer,ellipse } from "../view/surface.js";
import { group,line,dot } from "../view/draw.js";
import { wood } from "./wood.js";

// Turned counters all carry the same model mass. Only silhouette
// and stain change. Keep the end grain with the local body.
const paints=[
  ["#f3d16b","#d34123","#631b20"],["#ffe778","#a5aa30","#4e6029"],["#d8b8dc","#614887","#271e45"]
];
export function turnedFruit(){
  const fruit=paints.map((colors,i)=>layer(116,142,c=>{
    c.translate(58,85);
    c.beginPath();
    if(i===0){
      c.moveTo(0,-39);c.bezierCurveTo(-62,-63,-65,39,-10,47);
      c.bezierCurveTo(19,54,49,32,49,-2);c.bezierCurveTo(49,-32,31,-53,0,-39);
    }else if(i===1){
      c.moveTo(0,-53);c.bezierCurveTo(-22,-55,-16,-36,-34,-16);
      c.bezierCurveTo(-59,18,-35,46,0,46);c.bezierCurveTo(32,46,61,24,34,-15);
      c.bezierCurveTo(17,-32,27,-53,0,-53);
    }else c.ellipse(0,0,43,50,-.18,0,2*Math.PI);
    c.closePath();
    group(c,{},()=>{
      c.clip();
      group(c,{x:-58,y:-85},()=>wood(c,116,142,821+i));
      c.fillStyle=gradient(c.createRadialGradient(-23,-26,5,0,0,54),colors[0]+"b9",colors[1]+"df",colors[2]+"f2");
      c.fillRect(-57,-64,118,123);
      for(let j=0;j<23;j++){
        const y=-52+j*4.7;
        c.beginPath();c.moveTo(-56,y);
        c.quadraticCurveTo(-3,y+8+Math.cos(j*2.7)*7,59,y-4);
        c.strokeStyle=j%3?"#ffdb972d":"#50282a33";c.lineWidth=1.7;c.stroke();
      }
      ellipse(c,-22,-18,12,18,.49);c.fillStyle="#fff6cb38";c.fill();
      dot(c,-25,-22,5,"#fffecc73");
    });
    const base=i===1?-48:-35;
    line(c,[[0,base],[2,base-12],[-4,base-23]],"#4b2d1f",6);
    line(c,[[-1,base],[0,base-12],[-5,base-22]],"#d29957",1.3);
    ellipse(c,14,base-17,17,7,-.31);
    c.fillStyle=gradient(c.createLinearGradient(10,base-28,18,base-7),"#b9bf5f","#264337");c.fill();
    line(c,[[0,base-12],[24,base-20]],"#f9d879",1.5);
  },1.3));
  return (ctx,index,x,y,r)=>group(ctx,{x,y,sx:r/50},()=>ctx.drawImage(fruit[index],-58,-85,116,142));
}
