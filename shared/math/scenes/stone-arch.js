import { gradient } from "../view/surface.js";
import { group,polygon,line } from "../view/draw.js";
import { bezier } from "../view/parabola.js";
import { random } from "../core/numbers.js";
import { landscape,pine } from "../material/valley.js";
import { mirrorWater } from "../material/mirror.js";

// Carve the exact inner curve out of a stone embankment. The ring of
// voussoirs follows the outward normals, even on steep narrow openings.
function masonry(ctx,g,a){
  const [L,C,R]=bezier(a.f,a.left,a.right).map(q=>g.point(...q));
  const top=g.y(a.height)-32,base=L[1];
  const rand=random(377);
  group(ctx,{},()=>{
    ctx.beginPath();ctx.moveTo(-2,base);ctx.lineTo(...L);
    ctx.quadraticCurveTo(...C,...R);
    ctx.lineTo(762,base);ctx.lineTo(762,top);ctx.lineTo(-2,top);ctx.closePath();
    ctx.clip();
    ctx.fillStyle=gradient(ctx.createLinearGradient(0,top,0,base),"#d2ac7a","#7f7660","#394945");
    ctx.fillRect(0,top,760,base-top);
    for(let i=0;i*14<base-top;i++){
      const y=top+14*i;
      for(let x=-32*(1+i%2);x<760;){
        const w=30+26*rand();
        ctx.fillStyle=rand()<.52?"#1a262623":"#fff0c51b";
        ctx.fillRect(x,y,w,14);
        line(ctx,[[x,y+14],[x,y],[x+w,y]],"#14242a49",1.3);
        line(ctx,[[x+1,y+1],[x+w-1,y+1]],"#f3d9aa67",.8);
        x+=w;
      }
    }
    const at=(u,depth)=>{
      const x=a.left+a.width*u,[h,v]=g.point(...a.point(u===1?a.right:x));
      const angle=Math.atan(a.slope(x)*g.sy/g.sx);
      return [h-depth*Math.sin(angle),v-depth*Math.cos(angle)];
    };
    const n=2*Math.ceil((a.width*g.sx+2*a.height*g.sy)/60)+1;
    const ring=Array.from({length:n+1},(_,i)=>at(i/n,21));
    line(ctx,ring,"#29363196",5);
    for(let i=0;i<n;i++){
      const key=i===(n-1)/2;
      const stone=[at(i/n,0),at((i+.5)/n,0),at((i+1)/n,0),
        at((i+1)/n,key?27:21),at((i+.5)/n,key?27:21),at(i/n,key?27:21)];
      polygon(ctx,stone,key?"#ffeac0":["#e1ba86","#c69971","#cca676","#e4c397"][Math.floor(rand()*4)],"#60473a",1.5);
      line(ctx,stone.slice(3),"#f9dfab",1.4);
    }
    ctx.beginPath();ctx.moveTo(...L);ctx.quadraticCurveTo(...C,...R);ctx.strokeStyle="#533e32";ctx.lineWidth=7;ctx.stroke();
  });
  const rail="#4d4740";
  for(let x=8;x<760;x+=24)line(ctx,[[x,top],[x,top-16]],rail,2.4);
  for(const [dy,width,ink] of [[-16,3,rail],[1,8,rail],[-3,3,"#fbde99"],[4,2,"#f1bc86"]])
    line(ctx,[[0,top+dy],[760,top+dy]],ink,width);
}

export function stoneArch({bank=286,seed=473}={}){
  const sky=landscape(),water=mirrorWater({bank,seed});
  return (ctx,g,a,{time=0}={})=>{
    if(Math.abs(g.y(0)-bank)>.001)throw new RangeError("Fußlinie und Wasserspiegel müssen übereinstimmen");
    water(ctx,c=>{
      sky(c,760,bank*1.14,"dawn",seed);
      c.fillStyle=gradient(c.createLinearGradient(0,0,0,bank),"#ffe6b400","#f2f0db11","#fff9d794");
      c.fillRect(0,0,760,bank);
      for(let i=0;i<5;i++){
        const y=bank*(.48+i*.13)+3*Math.sin(i+.21*time);
        c.fillStyle=gradient(c.createLinearGradient(0,y-18,0,y+18),"#fdf8e700","#f3f5da48","#ebe9c900");
        c.fillRect(0,y-18,760,36);
      }
      masonry(c,g,a);
      for(const [x,h] of [[4,166],[22,104],[50,66],[706,42],[720,73],[753,164],[738,91]])
        pine(c,x,bank+4,h,"#1d3933",x);
    },{time,tint:"#195453",wave:.45,opacity:.75});
  };
}
