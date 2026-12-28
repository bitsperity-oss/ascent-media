import { lineCircle } from "../models/loci.js";
import { rightMark } from "../view/angles.js";
import { layer } from "../view/surface.js";
import { group,label,line,box,dot } from "../view/draw.js";
import { arc } from "../view/geometry.js";
import { meadowFloor,grove } from "../material/terrain.js";
import { gravel } from "../material/plan-view.js";
import { random } from "../core/numbers.js";

export function benchLine(){
  const ink="#0c3534",cream="#fff7cf",gold="#ffc95c",blue="#a7fff5";
  const O=[380,195],unit=30,path=285,x=v=>O[0]+unit*v;
  const F=[380,path],L=[22,path],R=[738,path];
  const grass=meadowFloor(76),trees=grove(314),rng=random(181);
  const scene=layer(760,400,g=>{
    group(g,{x:380,y:195,sx:unit},()=>{
      grass(g,{halfWidth:13,halfHeight:7});
      gravel(g,[[[[-14,3],[14,3]],1.5]]);
      trees(g,Array.from({length:112},(_,id)=>({
        x:(id%2?1:-1)*(6.6+rng()*7),y:-8+rng()*15,id,r:.7+1.23*rng(),kind:id%5
      })).filter(t=>t.y<.8||t.y>5.6));
      trees(g,[{x:0,y:0,id:8,r:1.75,kind:1}]);
    });
    box(g,0,0,760,400,"#061e2060");
  },1.65);
  const hits=r=>lineCircle(L,R,O,r*unit);
  const offsets=r=>hits(r).map(([v])=>(v-O[0])/unit);
  function seat(ctx,u){
    group(ctx,{x:u,y:path},()=>{
      box(ctx,-32,-11,75,31,"#351e1899",3);
      for(const d of [-22,22])box(ctx,d-4,-23,8,42,ink,2);
      for(const dy of [-16,-4,8]){
        box(ctx,-32,dy,64,11,dy===-16?"#864018":"#eeab54",2,ink);
        line(ctx,[[-31,dy+1],[31,dy+1]],"#fff2ac",2);
      }
    });
  }
  function draw(ctx,p,r,{t=1,scale=false,markers=[],show=0,tape=false}={}){
    ctx.drawImage(scene,0,0,760,400);
    line(ctx,[L,R],ink,10);
    line(ctx,[L,R],cream,4,[12,6]);
    for(let i=-9;i<=9;i++)line(ctx,[[x(i),path-11],[x(i),path+11]],ink,3.8);
    line(ctx,[O,F],ink,9.3);
    line(ctx,[O,F],cream,4);
    rightMark(ctx,p,O,F,R,{size:19,ink:cream,weight:3.7});
    const radius=unit*r;
    for(const [color,w] of [[ink,10],[gold,5]])arc(ctx,O,radius,0,Math.PI*2*t,color,w);
    if(scale){
      line(ctx,[O,[x(r),O[1]]],ink,7.4);
      line(ctx,[O,[x(r),O[1]]],gold,4);
      for(let j=1;j<=6;j++)line(ctx,[[x(j),184],[x(j),206]],cream,3.4);
      dot(ctx,x(r),195,12,gold,ink,4.7);
    }
    box(ctx,23,106,157,58,ink,8,cream);
    label(ctx,"Lot 3 m",102,135,{size:30,color:cream});
    label(ctx,"F",380,r>=5?316:350,{size:30,color:cream,halo:ink,haloWidth:6});
    dot(ctx,...O,9,cream,ink,4);
    dot(ctx,...F,8,ink,cream,3);
    box(ctx,23,29,157,63,ink,8,cream);
    label(ctx,t?"r = "+r+" m":"r = ?",102,61,{size:31,color:gold,max:145});
    if(tape)for(const d of [-1,1])for(let n=2;n<=8;n+=2)
      label(ctx,n,x(d*n),366,{size:28,color:cream,halo:ink,haloWidth:6});
    for(const [i,n] of markers.entries()){
      const y=path+(i?18:-18);
      const color=i?blue:gold;
      line(ctx,[[x(n),path],[x(n),y]],ink,8);
      dot(ctx,x(n),y,18,color,ink,3);
      label(ctx,i?"B":"A",x(n),y+1,{color:ink,size:25,weight:600});
    }
    group(ctx,{opacity:show},()=>{
      for(const [u] of hits(r)){
        seat(ctx,u);
        dot(ctx,u,path,8,gold,ink,3.2);
      }
    });
  }
  return {x,offsets,draw};
}
