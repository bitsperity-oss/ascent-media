import { seedbed } from "./seedbed.js";
import { sprout } from "../view/garden.js";
import { layer,gradient } from "../view/surface.js";
import { group,dot,box,line,label } from "../view/draw.js";

// A place keeps its texture and plant identity across all alternatives.
// Order is left to right. A dark seed coat and a leaf rosette differ by
// shape as well as color, including in the smallest grouped view.
export function seedTray(n,{seed=821}={}){
  if(!Number.isInteger(n)||n<1||n>12)throw RangeError("Ein bis zwölf Plätze zeichnen");
  const w=n*58,h=58;
  const bed=seedbed(n,1,()=>"empty",{side:58,seed});
  const base=layer(w+20,h+20,g=>{
    box(g,1,1,w+18,h+18,gradient(g.createLinearGradient(0,0,w,h),"#f9d496","#c97845","#9a5732","#e4a866"),9,"#542a18");
    line(g,[[6,h+9],[6,5],[w+11,5]],"#fff2ac",1.3);
    group(g,{x:10,y:10},()=>bed.draw(g));
    for(const x of [6,w+14])for(const y of [6,h+14])dot(g,x,y,1.9,"#60371f");
    for(let i=0;i<n;i++)group(g,{x:39+58*i,y:38,angle:i*.57-.35},()=>{
      box(g,-16,-6,32,18,"#3d281b8a",9);
      box(g,-16,-9,32,18,gradient(g.createLinearGradient(0,-9,0,9),"#fff5b9","#ffd47b","#c38036"),9,"#5d321c");
      line(g,[[-14,2],[4,0],[12,1]],"#76401d",2.4);
    });
  },2);
  const plants=Array.from({length:n},(_,i)=>layer(78,78,g=>{
    dot(g,41,43,24,"#1d200f75");
    dot(g,39,39,19,"#425425");
    sprout(g,39,39,36,seed+7*i);
    dot(g,39,39,4,"#d1d771");
  },2));
  function draw(ctx,x,y,width,bits,{active=false,numbers=false,known=n}={}){
    if(bits.length!==n)throw RangeError("Muster und Beet stimmen nicht überein");
    const scale=width/(w+20);
    group(ctx,{x,y,sx:scale},()=>{
      if(active)box(ctx,-w/2-13,-42,w+26,84,"#ffe489",9,"#ffd576");
      box(ctx,-w/2-10,-33,w+20,79,"#30190d5d",9);
      ctx.drawImage(base,-w/2-10,-39,w+20,78);
      bits.forEach((v,i)=>{
        const X=(i+.5-n/2)*58;
        if(i>=known){
          dot(ctx,X,0,24,"#392a1b");
          label(ctx,"?",X,0,{color:"#fff4cc",size:32,face:"Fraunces"});
          return;
        }
        if(v>0)group(ctx,{x:X,sx:v},()=>ctx.drawImage(plants[i],-39,-39,78,78));
        if(numbers)label(ctx,i+1,X,57,{color:"#fffad8",size:21,weight:600});
      });
    });
  }
  return draw;
}
