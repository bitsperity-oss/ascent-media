import { group,line,polygon,dot,box } from "../../shared/math/view/draw.js";
import { gradient,layer,ellipse } from "../../shared/math/view/surface.js";
import { grain } from "../../shared/math/material/fibre.js";
import { pine } from "../../shared/math/material/valley.js";
import { random,mix } from "../../shared/math/core/numbers.js";

// One cut through the Pacific and the continent. Heights are to scale,
// widths are not. Every camera position looks at the same drawing.
export const W=880,H=440,SEA=263,SCALE=.0262;
export const level=metres=>SEA-metres*SCALE;
const wobble=(x,a,b,c)=>a*Math.sin(x*.19+1)+b*Math.sin(x*.47+2)+c*Math.sin(x*1.13);
export function island(x){
  const u=Math.abs(x-330)/232;
  if(u>=1)return -6000;
  return -6000+10200*(1-u)**1.12+wobble(x,70,55,35)*Math.min(1,u*9)*Math.min(1,(1-u)*6);
}
const coast=[[560,-6000],[584,-5200],[604,-900],[614,40],[646,260],[668,1700],[690,4300],[712,5300],[728,6900],[745,8800],[763,7000],[778,6300],[796,6750],[822,5100],[850,4900],[884,4600]];
export function continent(x){
  const i=coast.findIndex(([a])=>a>x);
  if(i<=0)return i?4600:-6000;
  const [a,p]=coast[i-1],[b,q]=coast[i],u=(x-a)/(b-a);
  return mix(p,q,u)+wobble(x*1.7,120,90,60)*Math.min(1,4*u*(1-u));
}
function massif(g,height,from,to,[lit,face,shade,deep],seed,white){
  const top=[];for(let x=from;x<=to;x+=1)top.push([x,level(height(x))]);
  g.save();
  g.beginPath();g.moveTo(from,480);for(const p of top)g.lineTo(...p);g.lineTo(to,480);g.closePath();
  g.fillStyle=gradient(g.createLinearGradient(0,top.reduce((m,p)=>Math.min(m,p[1]),480),0,440),lit,face,shade,deep);g.fill();g.clip();
  const rand=random(seed);
  // Gullies run down from the edge. The side away from the light is darker.
  for(let i=0;i<260;i++){
    const x=from+rand()*(to-from),y=level(height(x))+rand()**1.6*150,slope=height(x+3)-height(x-3),d=slope>0?-1:1;
    const L=10+rand()*34,w=3+rand()*9;
    polygon(g,[[x,y],[x+d*w,y+L*.35],[x+d*w*1.7,y+L],[x+d*w*.4,y+L*.7]],d>0?deep+"40":lit+"2e");
  }
  for(let i=0;i<150;i++){
    const x=from+rand()*(to-from),y=level(height(x))+rand()*120,d=height(x+3)>height(x-3)?-1:1;
    line(g,[[x,y],[x+d*(4+rand()*9),y+7+rand()*16]],rand()<.5?deep+"66":lit+"40",.5+rand()*.9);
  }
  if(white){
    const [low,high]=white;
    for(let x=from;x<=to;x+=1){
      const h=height(x);if(h<low)continue;
      const reach=(h-low)/(high-low)*(26+12*Math.sin(x*.9)+9*Math.sin(x*2.3));
      polygon(g,[[x-.8,level(h)-1],[x+.8,level(h)-1],[x+.8+reach*.12,level(h)+reach],[x-.8,level(h)+reach*.8]],height(x+3)>=height(x-3)?"#fff9ea":"#c6d2dd");
    }
  }
  g.restore();
  line(g,top,lit+"99",.8);
}
const picture=layer(W,H+70,g=>{
  g.translate(0,40);
  g.fillStyle=gradient(g.createLinearGradient(0,-40,0,SEA),"#33466f","#8d7391","#eda67f","#ffdca0");g.fillRect(0,-40,W,SEA+45);
  dot(g,470,214,190,gradient(g.createRadialGradient(470,214,8,470,214,190),"#fff0b8b8","#ffe1a000"));
  dot(g,470,214,15,"#fff6cf");
  const rand=random(21);
  for(let i=0;i<60;i++)dot(g,rand()*W,-36+rand()**2*90,.3+rand()*.6,"#fffbe08c");
  for(let i=0;i<34;i++){
    const x=rand()*W,y=60+rand()*170,w=20+rand()*80;
    ellipse(g,x,y,w,.8+rand()*2.4);g.fillStyle=i%2?"#fff0cb2b":"#6f5a7c26";g.fill();
  }
  // Water stands against the rock and loses its light with depth.
  g.fillStyle=gradient(g.createLinearGradient(0,SEA,0,430),"#3aa0a4","#1b6786","#103a5e","#0a1c38","#060f22");g.fillRect(0,SEA,W,220);
  massif(g,island,95,565,["#c9a27c","#87635a","#4c4250","#1c2237"],5,[3500,4300]);
  for(let i=0;i<190;i++){
    const x=225+rand()*210,h=island(x);
    if(h>120&&h<2300)pine(g,x,level(h)+3+rand()*Math.max(1,level(0)-level(h))*.6,2.5+rand()*4,i%2?"#34513f":"#48664a",i);
  }
  const veil=g.createLinearGradient(0,SEA,0,425);
  veil.addColorStop(0,"#48b7b338");veil.addColorStop(.25,"#1f6f8c80");veil.addColorStop(.6,"#0e335a94");veil.addColorStop(1,"#0a1c3a94");
  g.fillStyle=veil;g.fillRect(0,SEA,612,220);
  for(let i=0;i<9;i++){
    const x=30+i*66+rand()*30;
    polygon(g,[[x,SEA],[x+16,SEA],[x+54,SEA+70],[x+18,SEA+70]],gradient(g.createLinearGradient(0,SEA,0,SEA+70),"#d8fff02e","#d8fff000"));
  }
  polygon(g,[[0,424],[60,419],[130,423],[260,421],[420,423],[575,419],[600,480],[0,480]],gradient(g.createLinearGradient(0,418,0,450),"#4a4a5c","#181c30"));
  massif(g,continent,558,884,["#d8b48c","#93776a","#5a5058","#2b2a38"],9,[5200,8800]);
  for(let i=0;i<60;i++){const x=616+rand()*52;pine(g,x,level(continent(x))+2,3+rand()*4,"#33513f",i+300);}
  grain(g,7,31);
},3);
export function world(ctx,{x,y,z},{time=0,clear=0,calm=false}={}){
  group(ctx,{x:W/2,y:H/2,sx:z},()=>group(ctx,{x:-x,y:-y},()=>{
    ctx.drawImage(picture,0,-40,W,H+70);
    // Until the dive the surface keeps its secret.
    if(clear<1)group(ctx,{opacity:1-clear},()=>{
      box(ctx,-5,SEA,619,220,gradient(ctx.createLinearGradient(0,SEA,0,SEA+90),"#d79a79","#4f7f8f","#1c4a68","#12344f"));
      const rand=random(77);
      for(let i=0;i<90;i++){
        const w=5+rand()*26,Y=SEA+2+rand()**1.7*70,X=rand()*600+(calm?0:3*Math.sin(time*.8+i));
        line(ctx,[[X,Y],[X+w,Y]],i%3?"#ffe3b04d":"#0d2f4a4d",.7+rand());
      }
    });
    line(ctx,[[0,SEA],[610,SEA]],"#fff3cf",1.1);
  }));
}
export const screen=({x,y,z},[a,b])=>[W/2+(a-x)*z,H/2+(b-y)*z];

// The lamp of a small diving bell leads the eye down the slope.
export function bell(ctx,x,y,r,a=1){
  group(ctx,{x,y,sx:r/20,opacity:a},()=>{
    polygon(ctx,[[-5,14],[5,14],[62,130],[-62,130]],gradient(ctx.createLinearGradient(0,14,0,130),"#fff0b480","#fff0b400"));
    line(ctx,[[0,-20],[0,-32]],"#ffcf78",3);
    ellipse(ctx,0,0,24,19);ctx.fillStyle=gradient(ctx.createLinearGradient(-20,-18,16,20),"#ffe19a","#e19a3c","#7b4622");ctx.fill();
    dot(ctx,4,-1,10,"#19324a","#fff0c0",3);dot(ctx,1,-4,3,"#d6f4ff");
    line(ctx,[[-17,17],[17,17]],"#5d3720",5);
  });
}
