import { parabola,bezier } from "./parabola.js";
import { clipped,decimal } from "./plot.js";
import { coordinateWindow } from "./system.js";
import { dot,line,label,group } from "./draw.js";

// Liquid is clipped to the mathematical cross-section. The thin line
// continues beyond the banks, so a level below the minimum still exists.
export function waterLevel(ctx,p,g,f,c,{time=0,markers=true,project=false,axis=false,
  vertex=false,grip=false,grid={},ink=p.other,fill=true}={}){
  if(f.a<=0)throw RangeError("Das Becken muss nach oben offen sein");
  coordinateWindow(ctx,p,g,grid);
  if(c==null){parabola(ctx,p,g,f,{vertex,axis});return [];}
  const xs=f.intersections(c);
  const y=g.y(c);
  clipped(ctx,g,()=>{
    if(fill&&xs.length===2){
      const [A,B,C]=bezier(f,...xs).map(q=>g.point(...q));
      ctx.save();
      ctx.beginPath();ctx.moveTo(...A);ctx.quadraticCurveTo(...B,...C);ctx.closePath();
      const depth=g.y(f.k)-y;
      const glaze=ctx.createLinearGradient(0,y,0,y+depth);
      glaze.addColorStop(0,"#81cabc77");glaze.addColorStop(1,"#17718b99");
      ctx.fillStyle=glaze;ctx.fill();ctx.clip();
      for(let i=0;i<32;i++){
        const dy=7+i*13%Math.max(14,depth);
        const mid=A[0]+(C[0]-A[0])*((i*.618)%1)+6*Math.sin(i+time*1.25);
        line(ctx,[[mid-9-i%10,y+dy],[mid+7,y+dy]],"#fffce284",2.4);
      }
      ctx.restore();
    }
    line(ctx,[g.point(g.x0,c),g.point(g.x1,c)],ink,3.8,[11,6]);
    if(xs.length===2)line(ctx,xs.map(x=>g.point(x,c)),ink,4.2);
    if(project)for(const x of xs)line(ctx,[g.point(x,c),g.point(x,0)],p.ink,2.4,[4,5]);
  });
  parabola(ctx,p,g,f,{axis,vertex});
  if(markers)for(const x of xs){
    if(x>=g.x0&&x<=g.x1&&c>=g.y0&&c<=g.y1)dot(ctx,...g.point(x,c),8,p.glow,p.ink,3);
  }
  if(grip)group(ctx,{x:g.x(g.x1)-8,y},()=>{
    dot(ctx,0,0,17,p.paper,ink,3);
    for(const s of [-1,1])line(ctx,[[-6,s*4],[0,s*10],[6,s*4]],ink,2.8);
  });
  return xs;
}

export function levelKey(ctx,p,c,x,y,{count,size=32,ink=p.other}={}){
  label(ctx,"c = "+decimal(c,2),x,y,{color:ink,size});
  if(count!=null)label(ctx,["kein Schnitt","Berührung","zwei Schnitte"][count],x,y+size*1.75,{size:size*.85,color:p.ink});
}
