import { clamp,ease,random } from "../core/numbers.js";
import { column,row } from "../models/seed-bundles.js";
import { box,dot,group } from "../view/draw.js";
import { layer,gradient,ellipse } from "../view/surface.js";
import { bean } from "../material/bean.js";
import { frond } from "../material/botany.js";
import { wood } from "../material/wood.js";

function cloth(ctx){
  const rand=random(1783);
  wood(ctx,900,500,1186);
  group(ctx,{x:450,y:249,angle:-.014},()=>{
    box(ctx,-421,-213,862,449,"#36221356",17);
    box(ctx,-427,-222,858,449,"#5841267a",16);
    box(ctx,-430,-225,860,450,gradient(ctx.createLinearGradient(-230,-170,202,223),
      "#fff3c9","#fae8c1","#e4c299","#f6dbaa"),15,"#896e4d");
    for(let i=-222;i<=222;i+=2){
      ctx.fillStyle=i%4?"#fffdf037":"#4e270612";
      ctx.fillRect(-421-rand()*7,i,848+rand()*2,.82);
    }
    for(let i=-427;i<=426;i+=2){
      ctx.fillStyle=i%4===1?"#fffee738":"#61341012";
      ctx.fillRect(i,-220+rand()*3,.86,439+rand()*2);
    }
    ctx.lineWidth=1.5;
    for(const edge of [8,17]){
      ctx.strokeStyle=edge===8?"#9755328c":"#af7037ac";
      ctx.setLineDash(edge===8?[5,4]:[]);
      ctx.beginPath();ctx.roundRect(-430+edge,-225+edge,860-2*edge,450-2*edge,10);ctx.stroke();
    }
  });
  const a=gradient(ctx.createLinearGradient(501,0,846,250),
    "#fffef000","#fffce149","#fffcdb52","#e8e4ad00","#6c703927");
  ctx.fillStyle=a;ctx.fillRect(0,0,900,500);
  for(const [x,y,length,angle,key] of [[-55,383,218, .81,26],[-23,501,191,-.21,17],
    [937,92,181,3.98,24],[866,-37,189,2.77,70],[916,7,172,1.58,94]]){
    frond(ctx,x,y,length,angle,key);
  }
}

// The cloth and its fine weave are cached. Only the movable seed layer
// and grouping outlines change as the reader gestures.
export function packingTable(){
  const back=layer(900,500,cloth,1.7);
  function card(ctx,cx,cy,h,filled,alpha){
    group(ctx,{x:cx,y:cy,opacity:alpha},()=>{
      const y=-h/2;
      if(filled)box(ctx,-85,y+4,178,h,"#5a3b2641",16);
      box(ctx,-89,y,178,h,filled?"#deebce":"#fff8df73",15);
      ctx.strokeStyle=filled?"#35604b":"#88592c";
      ctx.lineWidth=filled?3:2.5;
      if(!filled)ctx.setLineDash([6,7]);
      ctx.beginPath();ctx.roundRect(-89,y,178,h,15);ctx.stroke();
      if(filled){
        ctx.strokeStyle="#6582639c";ctx.lineWidth=1.4;
        ctx.beginPath();ctx.roundRect(-83,y+6,166,h-12,11);ctx.stroke();
      }
    });
  }
  return ({ctx,model:{path,radius,marked,count},m:{t}})=>{
    ctx.drawImage(back,0,0,900,500);
    const pair=clamp(t-1),single=1-ease((pair-.12)/.35),double=ease((pair-.42)/.4);
    for(let j=0;j<4;j++){
      const n=count-j*10;
      if(n<=0)continue;
      if(double)card(ctx,column(j),250,332,n>=10,double);
      if(single&&t>0)for(let k=0;k<2;k++){
        if(n<=5*k)continue;
        card(ctx,column(j),row(k,pair),177,n>=5*(k+1),single*ease((t-.05)/.72));
      }
    }
    const lift=Math.sin(t*Math.PI)**2;
    for(let i=0;i<count;i++){
      const [x,y]=path.point(i,t),r=radius*(1+.04*lift);
      group(ctx,{x,y,angle:.32*lift*Math.sin(i*17),sx:r},()=>{
        group(ctx,{x:.12+.08*lift,y:.18+.12*lift,sy:.65},()=>{
          ellipse(ctx,0,0,1.13);
          ctx.fillStyle=gradient(ctx.createRadialGradient(0,0,.26,0,0,1.13),"#36151189","#42180a4f","#41160400");
          ctx.fill();
        });
        bean(ctx,0,0,1,{id:i,light:i===marked});
        if(i===marked){
          for(let k=0;k<7;k++){
            const angle=2.14*k;
            dot(ctx,.46*Math.cos(angle),-.13+.17*Math.sin(angle),.058+.017*(k%2),"#943f27");
          }
        }
      });
    }
  };
}
