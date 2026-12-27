import { group,label,line,box,polygon } from "../view/draw.js";
import { gradient } from "../view/surface.js";
import { cereal } from "./grain.js";

// Real countable seeds. A folded flap is drawn behind a rectangular window.
// No extra kernels are scattered as decoration next to a count.
export function packet(ctx,x,y,{n=3,tag="",scale=1,ink="#1b5649",tint="#b9ddc7",angle=0}={}){
  if(!Number.isInteger(n)||n<0||n>12)throw new RangeError("Null bis zwölf Samen erwartet");
  group(ctx,{x,y,sx:scale,angle},()=>{
    box(ctx,-60,-79,130,194,"#57371444",5);
    polygon(ctx,[[-65,-53],[-46,-111],[46,-111],[65,-53]],"#f9e3b4","#704326",2);
    line(ctx,[[-53,-85],[53,-85]],"#bca273",2,[4,4]);
    box(ctx,-65,-63,130,170,gradient(ctx.createLinearGradient(-65,0,65,0),tint,"#fffde4",tint),4,ink);
    box(ctx,-55,-51,110,110,"#fff9e2",8,"#a87342");
    for(const d of [-1,1])line(ctx,[[d*60,-57],[d*60,101]],ink+"97",1.3,[5,6]);
    line(ctx,[[-55,99],[55,99]],ink+"8f",1.6,[5,6]);
    if(tag)label(ctx,tag,0,79,{color:ink,size:27,max:102});
    const rows=Math.ceil(n/3),r=rows===4?12:14;
    for(let i=0;i<n;i++){
      const row=Math.floor(i/3),count=Math.min(3,n-row*3);
      cereal(ctx,(i%3-(count-1)/2)*33,4+(row-(rows-1)/2)*Math.min(32,95/rows),
        r,.56*Math.sin(3.82*i+2));
    }
  });
}
