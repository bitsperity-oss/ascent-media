import { random } from "../core/numbers.js";
import { border } from "../models/rectangle.js";
import { interpolate } from "../models/plane.js";
import { meadowFloor,grove } from "../material/terrain.js";
import { seedbed } from "../material/seedbed.js";
import { hemp } from "../material/hemp.js";
import { layer } from "../view/surface.js";
import { group,dot,box,line,label } from "../view/draw.js";
import { sprout } from "../view/garden.js";

export function gardenFloor(seed=157){
  const grass=meadowFloor(seed),trees=grove(seed+21),rng=random(seed);
  const surface=layer(760,400,g=>{
    group(g,{x:380,y:200,sx:18},()=>{
      grass(g,{halfWidth:22,halfHeight:12});
      trees(g,Array.from({length:48},(_,id)=>({
        x:(id%2?1:-1)*(18.8+3.4*rng()),y:rng()*28-14,r:1+rng()*2.15,id,kind:id%5
      })));
    });
    for(let i=0;i<544;i++){
      const x=rng()*760,y=rng()*400;
      if(i%11===0)sprout(g,x,y,8+rng()*9,i+7);
      dot(g,x,y,1+rng()*2,i%5?"#fff0aa98":"#ffe797");
    }
    box(g,0,0,760,400,"#1b372748");
  },1.65);
  return ctx=>ctx.drawImage(surface,0,0,760,400);
}
export function tiedBed(){
  const ink="#0c3833",cream="#fff7d4",gold="#ffcb64";
  const garden=gardenFloor(),beds=new Map();
  function soil(a,b){
    const key=a+"/"+b;
    if(!beds.has(key))beds.set(key,seedbed(a,b,i=>["poppy","pearl","sky","poppy","violet"][i%5]));
    return beds.get(key);
  }
  function draw(ctx,a,b,{left=113,top=60,unit=60,flowers=1,rope=1,grid=0,steps=0,
    handle=false,dim=true,inside=0,marks=false}={}){
    const bed=soil(a,b),w=a*unit,h=b*unit,x=left,y=top;
    const at=([u,v])=>[x+u*unit,y+v*unit],edges=border(a,b);
    box(ctx,x+5,y+7,w+6,h+5,"#4027118f",6);
    box(ctx,x,y,w,h,"#855233",4);
    group(ctx,{x,y,sx:unit/bed.side,opacity:flowers},()=>bed.draw(ctx));
    for(let i=0;i<a*b;i++){
      const xx=x+i%a*unit,yy=y+Math.floor(i/a)*unit;
      group(ctx,{opacity:grid},()=>box(ctx,xx,yy,unit,unit,"#11352b49",0,cream));
      const u=Math.min(1,inside-i);
      if(u>0)group(ctx,{opacity:u},()=>{
        box(ctx,xx+2,yy+2,unit-4,unit-4,"#ffeabcbf",2,ink);
        label(ctx,i+1,xx+unit/2,yy+unit/2+1,{size:31,color:ink,weight:600});
      });
    }
    group(ctx,{opacity:rope},()=>{
      const count=edges.length*9;
      hemp(ctx,t=>{
        const q=t*edges.length,i=Math.min(Math.floor(q),edges.length-1);
        return at(interpolate(edges[i].a,edges[i].b,q-i));
      },{width:10,count});
    });
    for(const [i,e] of edges.entries()){
      if(i<steps){
        const c=["oben","unten"].includes(e.name)?gold:"#9df9e5";
        const path=[at(e.a),at(interpolate(e.a,e.b,Math.min(1,steps-i)))];
        line(ctx,path,ink,13);line(ctx,path,c,8);
      }
    }
    for(const e of edges){
      const corner=e.i===0;
      if(!corner&&!marks&&!steps)continue;
      dot(ctx,...at(e.a),corner?Math.min(9,unit*.16):5.7,corner?ink:cream,corner?cream:ink,Math.min(2.4,unit*.063));
    }
    if(handle){
      dot(ctx,x+w,y,15,"#c14b29",cream,4.4);
      line(ctx,[[x+w-9,y],[x+w+9,y]],cream,2.7);
      for(const d of [-1,1])line(ctx,[[x+w+4*d,y-5],[x+w+9*d,y],[x+w+4*d,y+5]],cream,2.7);
    }
    if(dim){
      label(ctx,a+" m",x+w/2,y-31,{color:cream,size:31,halo:ink,haloWidth:8});
      label(ctx,b+" m",x-55,y+h/2,{color:cream,size:30,halo:ink,haloWidth:8});
    }
    return {edges,at};
  }
  return {draw,garden};
}
