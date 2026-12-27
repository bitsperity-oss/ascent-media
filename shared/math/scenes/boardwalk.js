import { landscape } from "../material/valley.js";
import { boards } from "../material/jetty.js";
import { hemp,stanchions } from "../material/hemp.js";
import { gradient,layer } from "../view/surface.js";
import { line,group,polygon,box } from "../view/draw.js";
import { grain } from "../material/fibre.js";
import { random } from "../core/numbers.js";
import { reciprocal } from "../models/reciprocal.js";

// Side elevation with an oblique depth axis. Profile heights and the
// ultimate plot share the same projection once the camera settles.
export function boardwalk(g){
  const sky=landscape(),post=stanchions(521),deck=boards(76,22,{planks:1,seed:883});
  const rock=layer(1450,400,c=>{
    const rand=random(627);
    c.fillStyle=gradient(c.createLinearGradient(0,0,0,400),"#f5c08b","#ce8464","#442d31");
    c.fillRect(0,0,1450,400);
    for(let i=0;i<220;i++){
      const x=rand()*1490,y=rand()*500-125,k=10+rand()*74;
      polygon(c,[[x,y],[x+k,y-17],[x+k*.6,y+85],[x-11,y+145]],i%3?"#ffdfa51d":"#3715292a");
      line(c,[[x-11,y+145],[x,y+20],[x-1,y],[x+k,y-17]],"#3d282e56",1.3);
    }
    grain(c,19,232);
  },1.3);
  const domain={x0:g.model(-410,0)[0],x1:g.model(1060,0)[0],y0:g.model(0,430)[1],y1:g.model(0,-20)[1]};
  const edges=reciprocal(1).branches(domain).map(b=>b.points.map(a=>g.point(...a)));
  function cliff(ctx){
    for(const [i,pts] of edges.entries()){
      group(ctx,{},()=>{
        const x=pts[0][0];
        polygon(ctx,[...pts,[pts.at(-1)[0],440],[x,440]]);ctx.clip();
        ctx.drawImage(rock,-390,0,1450,400);
      });
      line(ctx,pts,i?"#603832":"#473038",7);
      line(ctx,pts,"#ffe2a1",3);
    }
  }
  function pier(ctx,side,y,offset){
    const first=380+side*offset,peg=i=>[first+side*(29+i*152),y-58];
    for(let j=0;j<5;j++){
      const a=peg(j),b=peg(j+1);
      post(ctx,[a[0],344],a,{w:20});
      hemp(ctx,u=>[a[0]+u*(b[0]-a[0]),a[1]+u*(1-u)*73],{width:5,count:33});
    }
    for(let i=0;i<10;i++){
      const x=first+side*76*i-(side<0?76:0);
      polygon(ctx,[[x,y],[x+76,y],[x+90,y-16],[x+14,y-16]],i%2?"#dda058":"#f2be7e","#624128",1);
      deck(ctx,x,y);
    }
  }
  return (ctx,index,{time=0,offset=0}={})=>{
    sky(ctx,760,427,["dawn","lake","autumn"][index],37+index);
    const water=gradient(ctx.createLinearGradient(0,300,0,400),"#366a69","#142f3e");
    if(index!==2)box(ctx,0,302,760,104,water);
    group(ctx,{x:offset},()=>{
      if(index===2)cliff(ctx);
      else for(const s of [-1,1])pier(ctx,s,g.y(index?s:1),index?0:38);
    });
    if(index===2)return;
    for(let i=0;i<138;i++){
      const y=302+i*29%101,x=(i*83%813)-52+6*Math.cos(time*.7+i);
      line(ctx,[[x,y],[x+32+23*Math.sin(i),y]],i%3?"#c8eadc4a":"#fbd28771",1.5);
    }
    box(ctx,0,329,760,71,gradient(ctx.createLinearGradient(0,329,0,361),"#20475300","#163b48bd"));
  };
}
