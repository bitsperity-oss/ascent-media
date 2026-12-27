import { gradient,layer,ellipse } from "../view/surface.js";
import { group,dot,line } from "../view/draw.js";
import { random } from "../core/numbers.js";

// The ground is drawn in plan. Paths and measuring lines can use one
// linear scale in both axes. Cache all of the forest except the tracks.
export function snowfield(seed=78,w=760,h=400){
  const rand=random(seed);
  const surface=layer(w,h,c=>{
    c.fillStyle=gradient(c.createLinearGradient(0,0,w,h),"#a7c7d7","#e9f4f3","#fff5d9");
    c.fillRect(0,0,w,h);
    for(let i=0;i<4300;i++)dot(c,rand()*w,rand()*h,rand()*1.7,i%4?"#faffff7c":"#7095a524");
    for(let i=0;i<54;i++){
      const side=i%2,r=23+rand()*74,x=side?w+(1-rand())*52:-rand()*52,y=rand()*h;
      const boughs=Array.from({length:42},(_,j)=>{
        const a=j*2.39,l=r*(1-j/60)*(.77+.23*rand());
        return [l*Math.cos(a),l*Math.sin(a),l*.155+3];
      });
      for(const shade of [true,false])group(c,{x:x-(shade?r*.49:0),y:y+(shade?r*.76:0)},()=>{
        for(const [u,v,b] of boughs){
          const pts=[[0,0],[u,v]];
          line(c,pts,shade?"#3b5f7c22":"#153c3e",b*1.41);
          if(shade)continue;
          line(c,pts,"#32615b",b);
          line(c,[[u*.31+1,v*.31-3],[u*1.04+1,v*1.04-3]],"#afd2d9",b*.87);
          line(c,[[u*.44+1,v*.44-4],[u*.99+1,v*.99-4]],"#f5fbf4",b*.58);
        }
      });
    }
  },1.6);
  return ctx=>ctx.drawImage(surface,0,0,w,h);
}
export function paw(ctx,x,y,r=12,angle=0){
  group(ctx,{x,y,angle,sx:r/12},()=>{
    for(const [a,b,u,v,t] of [[0,4,7,5,0],[-8,-2,2.4,4,-.54],[-3,-7,2.7,4.2,-.18],[3,-7,2.7,4.2,.17],[8,-2,2.4,4,.54]]){
      ellipse(ctx,a,b+1.6,u+1,v+1,t);ctx.fillStyle="#ffffffdd";ctx.fill();
      ellipse(ctx,a,b,u,v,t);ctx.fillStyle=gradient(ctx.createLinearGradient(a,b-v,a,b+v),"#355772","#618a9e","#a7c8d6");ctx.fill();
    }
  });
}
