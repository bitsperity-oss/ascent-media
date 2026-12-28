import { orbit } from "../view/solid.js";
import { group,dot,box,label,polygon,line } from "../view/draw.js";
import { layer,gradient } from "../view/surface.js";
import { wood } from "../material/wood.js";
import { bench,shadow } from "../material/bench.js";

const ink="#123b36",cream="#fff7d4",gold="#ffcb64",mint="#aaf3e4";
const tint={jade:"#25897ae1",honey:"#feaf39af",clay:"#c55529c5",sky:"#447e88ce"};
function finish(color){
  return layer(92,92,c=>{
    wood(c,92,92,97);
    box(c,0,0,92,92,color);
    box(c,0,0,92,92,gradient(c.createLinearGradient(0,0,40,89),"#fffea241","#ffcb4500","#230b0b33"));
    line(c,[[2,89],[2,2],[89,2]],"#fff2dcbc",3.3);
    line(c,[[91,2],[91,91],[2,91]],"#391f2699",3.8);
    box(c,10,10,72,72,null,4,"#522b1877");
  });
}

// Render only the three visible tiled faces of each rectangular block.
// No per-frame work on hidden interior cubes, even for the litre model.
// Draw separated pieces from back to front and from bottom to top.
export function unitYard(seed=219){
  const desk=bench("lake",seed,{foreground:false});
  const material=Object.fromEntries(Object.entries(tint).map(([k,v])=>[k,finish(v)]));
  const atlas=new Map();
  function stage(ctx){
    desk(ctx,()=>box(ctx,0,0,760,400,gradient(ctx.createLinearGradient(0,0,0,400),
      "#2e29192b","#233e31a5","#271b15a9")));
  }
  function guide(ctx,text,x,y,{color=cream,size=32,max=628}={}){
    label(ctx,text,x,y,{size,color,max,halo:ink,haloWidth:7});
  }
  function note(ctx,text){
    box(ctx,60,327,640,58,ink,11,cream);
    guide(ctx,text,380,356,{color:gold,max:612});
  }
  function field(key,w,h){
    const id=key+"-"+w+"-"+h;
    if(!atlas.has(id)){
      if(!(material[key]&&[w,h].every(n=>Number.isSafeInteger(n)&&n>=1&&n<=16)))
        throw RangeError("Farbe und ganzzahlige Schichtgrößen prüfen");
      const side=Math.min(92,Math.floor(560/Math.max(w,h)));
      atlas.set(id,layer(side*w,side*h,c=>{
        for(let i=0;i<w;i++)for(let j=0;j<h;j++)c.drawImage(material[key],i*side,j*side,side,side);
      }));
    }
    return atlas.get(id);
  }
  function block(ctx,c,origin,size,color="jade",{edge=ink,weight=2.2,opacity=1}={}){
    const at=v=>c.project(origin.map((n,i)=>n+v[i]*size[i]));
    group(ctx,{opacity},()=>{
      for(let axis=0;axis<3;axis++){
        const d=c.normal[axis];if(Math.abs(d)<1e-8)continue;
        const u=axis===0?1:0,v=axis===2?1:2;
        const bits=(a,b)=>{
          const q=[0,0,0];q[axis]=Number(d>0);q[u]=a;q[v]=b;return q;
        };
        const points=[at(bits(0,1)),at(bits(1,1)),at(bits(1,0)),at(bits(0,0))];
        const [o,a,,b]=points;
        group(ctx,{},()=>{
          ctx.transform(a[0]-o[0],a[1]-o[1],b[0]-o[0],b[1]-o[1],...o);
          ctx.drawImage(field(color,size[u],size[v]),0,0,1,1);
        });
        polygon(ctx,points,["#3b1e1999","#31121528","#fffac336"][axis],edge,weight);
      }
    });
    return at;
  }
  function camera(size,{x=380,y=165,yaw=.55,pitch=.46,unit=64,target}={}){
    return orbit({yaw,pitch,scale:unit,target:target??size.map(n=>n/2),center:[x,y]});
  }
  function bed(ctx,c,w,d,{grid=true}={}){
    const path=[[0,0,0],[w,0,0],[w,d,0],[0,d,0]].map(c.project);
    const [x,y]=c.project([w/2,d/2,0]);
    shadow(ctx,x+6,y+7,Math.max(...path.map(q=>Math.abs(q[0]-x)))*1.58,
      Math.max(12,...path.map(q=>Math.abs(q[1]-y)))*1.7);
    if(!grid)return;
    polygon(ctx,path,"#143c36cc",cream,3);
    for(let i=1;i<w;i++)line(ctx,[[i,0,0],[i,d,0]].map(c.project),mint,1.9);
    for(let j=1;j<d;j++)line(ctx,[[0,j,0],[w,j,0]].map(c.project),mint,1.9);
  }
  function dimension(ctx,a,b,text,{dx=0,dy=0,color=gold}={}){
    line(ctx,[a,b],ink,9);line(ctx,[a,b],color,4.7);
    for(const point of [a,b])dot(ctx,...point,5.2,color,ink,1.8);
    guide(ctx,text,(a[0]+b[0])/2+dx,(a[1]+b[1])/2+dy,{color,size:30});
  }
  return {stage,note,guide,camera,block,bed,dimension};
}
