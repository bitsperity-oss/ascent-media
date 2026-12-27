import { bark } from "../material/bark.js";
import { group,polygon,line,dot,label,trace } from "../view/draw.js";
import { gradient } from "../view/surface.js";

// The same fibres remain attached to the three vertices while an affine
// drawing slides, scales or shears. Outlines and pins keep screen size.
export function birchTriangle(seed=961){
  const sheet=bark("birch",seed);
  return (ctx,p,vertices,{opacity=1,fade=.16,thickness=7,edge="#573019"}={})=>{
    const [[x,y],[u,v],[a,b]]=vertices;
    group(ctx,{opacity},()=>{
      const down=thickness;
      if(down){
        group(ctx,{y:down},()=>{
          ctx.shadowColor="#48290988";ctx.shadowOffsetY=3;ctx.shadowBlur=12;
          polygon(ctx,vertices,"#533015");
        });
        for(let i=down;i>0;i-=1)
          group(ctx,{y:i},()=>polygon(ctx,vertices,i%3?"#9b542b":"#724322",edge,.8));
      }
      group(ctx,{},()=>{
        polygon(ctx,vertices,"#ffdda0");
        ctx.clip();
        // Map (0,1), (1,1), (0,0) to A, B and C respectively.
        ctx.transform(u-x,v-y,x-a,y-b,a,b);
        ctx.drawImage(sheet,0,0,1,1);
        ctx.fillStyle=gradient(ctx.createLinearGradient(0,0,.72,1),"#fff0c467","#ffefac0a","#75351635");
        ctx.fillRect(0,0,1,1);
      });
      polygon(ctx,vertices,null,edge,2.4);
      if(fade)group(ctx,{opacity:fade},()=>polygon(ctx,vertices,p.paper));
    });
  };
}

export function tack(ctx,x,y,{r=9,ink="#472b17",name,offset=[0,24],color=ink}={}){
  dot(ctx,x+1,y+3,r+1,"#42200763");
  dot(ctx,x,y,r,gradient(ctx.createRadialGradient(x-.32*r,y-.38*r,r*.12,x,y,r),
    "#fff9c6","#f9c566","#a96222","#703817"),ink,1.7);
  if(name)label(ctx,name,x+offset[0],y+offset[1],{color,size:25,weight:600,face:"Fraunces"});
}
export function thread(ctx,a,b,ink,{progress=1,width=4.2,dash=[]}={}){
  const points=trace([a,b],progress);
  line(ctx,points,"#fff8dfde",width+3.3,dash);
  line(ctx,points,ink,width,dash);
}
