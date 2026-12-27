import { random } from "../core/numbers.js";
import { layer,gradient } from "../view/surface.js";
import { line,group,dot,box,polygon } from "../view/draw.js";
import { grain } from "./fibre.js";

// Rings of fractured rock. The seed fixes the facet boundaries. Dust
// motes and glints sample absolute time, including on a backwards seek.
export function quartz(seed=814){
  const rand=random(seed);
  const wall=layer(760,400,ctx=>{
    const tint=gradient(ctx.createRadialGradient(407,204,36,380,195,429),"#313556","#1c2a43","#0c1926","#101722");
    box(ctx,0,0,760,400,tint);
    const facets=["#17252c","#393540","#29343c","#152531","#382f34","#3f3d48","#252634","#252b36"];
    const n=77;
    const ring=(r,k)=>Array.from({length:n},(_,i)=>{
      const a=i*2*Math.PI/n+k*.035;
      const z=r*(.91+.14*rand()+.04*Math.sin(13*a)+.17*Math.sin(a*3));
      return [380+320*Math.cos(a)*z,200+234*Math.sin(a)*z];
    });
    let edge=ring(.88,0);
    for(let k=1;k<=6;k++){
      const outside=ring(.9+.16*k,k);
      for(const [i,a] of edge.entries()){
        const j=(i+1)%n,b=edge[j],q=outside[i],r=outside[j];
        const face=()=>facets[Math.floor(rand()*facets.length)];
        polygon(ctx,[a,b,q],face(),"#404456",1.3);
        polygon(ctx,[q,b,r],face(),"#383649",1.4);
        const shade=k%2?"#edb372":"#aad4e4";
        const lit=rand()<.37?shade+"6a":shade+"28";
        line(ctx,[q,a,b],lit,.6+rand()*2.2);
        for(let l=0;l<5;l++){
          const t=rand(),z=rand()*(1-t);
          dot(ctx,a[0]+t*(q[0]-a[0])+z*(b[0]-a[0]),a[1]+t*(q[1]-a[1])+z*(b[1]-a[1]),rand()*1.7,lit);
        }
      }
      edge=outside;
    }
    const shard=(x,y,r,a,flip)=>group(ctx,{x,y,angle:a,sx:r,sy:r*flip},()=>{
      const v=rand()*6;
      polygon(ctx,[[-10,0],[-13,-42],[0,-67],[12,-42],[8,0]],"#193e51","#80aaba",1.5);
      polygon(ctx,[[-10,0],[-13,-42],[v,-34],[v,0]],"#447482","#75a7a5",.8);
      polygon(ctx,[[-13,-42],[0,-67],[v,-34]],"#a5c9b9","#e7dcb0",1);
      polygon(ctx,[[0,-67],[12,-42],[v,-34]],"#547b88","#b1d6db",.9);
      line(ctx,[[0,-67],[v,-34],[v,0]],"#e7e0b2",1.25);
    });
    for(const s of [-1,1])for(let i=0;i<13;i++)shard(380+s*(257+rand()*135),404+rand()*12,.46+rand()*1.22,s*(rand()-.34),1);
    for(const i of [1,-1])for(let k=0;k<6;k++)shard(380+i*(306+rand()*78),-7,.23+rand()*.65,rand()-.5,-1);
    grain(ctx,10,seed+20);
  },1.65);
  const motes=Array.from({length:146},()=>[rand()*760,rand()*430,rand()*4+1,rand()*6,rand()*1.48]);
  return (ctx,t=0)=>{
    ctx.drawImage(wall,0,0,760,400);
    for(const [x,y,v,a,r] of motes){
      const u=x+9*Math.sin(t*.23+a),z=410-(y+t*v)%430;
      dot(ctx,u,z,r*(1+.44*Math.sin(t+a)),"#ffc9898a");
    }
  };
}
