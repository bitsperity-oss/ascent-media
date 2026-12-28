import { boards,lilyPond } from "../material/jetty.js";
import { group,box,line,label,dot } from "../view/draw.js";
import { clockText } from "../view/day-clock.js";
import { mix } from "../core/numbers.js";
import { layer } from "../view/surface.js";

// The same geometric deck is used for the task, capacity check and
// complete return journey. A full-size sample on the quay stands for
// one entire kit. No people ride on the model ferry.
export function cableFerry(plan,start){
  if(plan.capacity>20||plan.count>28)throw RangeError("Steg zu klein für diese Ladung");
  const pond=lilyPond(907),dock=boards(139,191,{planks:6}),raft=boards(168,142,{planks:6});
  const cargo=layer(42,40,g=>{
    box(g,3,7,37,32,"#4f2e21a3",6);
    box(g,2,2,36,32,"#ebbc6a",5,"#5e3a18");
    line(g,[[6,18],[34,18]],"#563918",4);
    line(g,[[19,4],[19,31]],"#563918",4);
    dot(g,19,18,6,"#47744e","#163825",1.3);
  },1.7);
  function stack(ctx,x,n,cols){
    const u=cols===5?29:25;
    for(let i=0;i<n;i++){
      const left=x+(i%cols-(cols-1)/2)*u;
      const cy=210+u*(Math.floor(i/cols)-(Math.ceil(n/cols)-1)*.5);
      ctx.drawImage(cargo,left-u*.5,cy-u*.5,u,u);
    }
  }
  function card(ctx,cx,cy,w,text,size=32){
    box(ctx,cx-w/2,cy-26,w,52,"#123c31",9,"#f8db95");
    label(ctx,text,cx,cy+1,{size,max:w-14,weight:570,color:"#fff2d6"});
  }
  return (ctx,{elapsed=null,t=0,title="An der Fähre",caption}={})=>{
    const ready=elapsed!==null;
    const s=ready?plan.at(elapsed):{position:0,waiting:plan.count,delivered:0,aboard:0};
    pond(ctx,t);
    dock(ctx,-5,115);dock(ctx,626,115);
    const x=mix(222,538,s.position);
    for(const dy of [-68,68]){
      const y=210+dy;
      line(ctx,[[118,y],[642,y]],"#392c1b",6);
      line(ctx,[[118,y-1],[642,y-1]],"#fbe4b7",2.4);
    }
    group(ctx,{x,y:210},()=>{
      box(ctx,-86,-75,172,156,"#15342a9b",8);
      raft(ctx,-84,-71);
      for(const dy of [-67,67])line(ctx,[[-83,dy],[83,dy]],"#2e5e48",7.5);
    });
    stack(ctx,66,s.waiting,4);
    stack(ctx,x,s.aboard,5);
    stack(ctx,694,s.delivered,4);
    card(ctx,380,43,416,ready?clockText(start+Math.floor(elapsed))+" Uhr":title);
    if(ready){
      card(ctx,113,350,196,"Steg  "+s.waiting,30);
      card(ctx,380,350,243,"Fähre  "+s.aboard,30);
      card(ctx,647,350,196,"Garten  "+s.delivered,30);
    }else card(ctx,380,350,556,caption??plan.count+" Pakete zu je "+plan.each+" g");
  };
}
