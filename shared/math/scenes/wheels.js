import { group,line,polygon,dot,box,label } from "../view/draw.js";
import { layer,gradient,ellipse } from "../view/surface.js";
import { landscape,pine } from "../material/valley.js";
import { grain } from "../material/fibre.js";
import { random } from "../core/numbers.js";
import { hits } from "../models/groups.js";

const tau=Math.PI*2;
const amber="#ffb553",mint="#a0f4e3";
const rotors=new Map();
function wheel(ctx,x,y,r,n,t,ink,reduced){
  const turn=-tau*(t%n)/n;
  const age=t%n;
  const strike=age<.48&&t>0;
  if(!rotors.has(n)) rotors.set(n,layer(264,264,c=>{
    c.translate(132,132);
    const wooden=gradient(c.createLinearGradient(-110,4,110,18),"#62351f","#dd9651","#8d4e2f","#e3aa65");
    for(let i=0;i<2*n;i++) group(c,{angle:i*tau/(2*n)},()=>{
      box(c,-6,-105,12,107,wooden,3,"#4f2e21");
      box(c,-17,-121,34,32,wooden,3,"#422615");
      line(c,[[-14,-116],[13,-116]],"#ffe6ac",2);
      dot(c,0,-108,2.4,"#573f2e");
    });
    for(const [radius,color,size] of [[91,"#412715",18],[91,wooden,14],[97,"#ffd690",2],[82,"#ffd292",2]]) dot(c,0,0,radius,null,color,size);
    for(let i=0;i<2*n;i++)group(c,{angle:i*tau/(2*n)},()=>dot(c,0,-91,3,"#e3ce9e","#58381f"));
    dot(c,0,0,24,wooden,"#452716",3);
    dot(c,0,0,15,"#895330","#f7c88d");
    grain(c,8,n*23);
  },1.8));
  group(ctx,{x,y,sx:r/122},()=>{
    box(ctx,-14,-12,28,155,"#59321d",3,"#30271d");
    line(ctx,[[0,11],[-53,141]],"#472d1f",12);
    line(ctx,[[0,11],[53,141]],"#472d1f",12);
    group(ctx,{angle:turn},()=>{
      ctx.drawImage(rotors.get(n),-132,-132,264,264);
      for(let j=0;j<n;j++){
        group(ctx,{angle:j*tau/n},()=>{
          dot(ctx,0,-91,9,j===0?ink:"#fad79e","#512f1a",2);
          if(!j) {
            line(ctx,[[0,-28],[0,-78]],ink,4);
            polygon(ctx,[[-10,-115],[10,-115],[0,-139]],ink,"#49321c",2);
          }
        });
      }
    });
    dot(ctx,0,0,9,"#f7cd8b","#512915",2);
    // The striker passes the fixed bell once per turn.
    group(ctx,{y:-152,angle:reduced?0:strike?.32*Math.sin(age*28)*Math.exp(-age*5):0},()=>{
      const brass=gradient(ctx.createLinearGradient(-21,0,21,0),"#9c5529","#ffeab0","#d28843","#965228");
      line(ctx,[[0,-9],[0,-36]],"#624328",4);
      polygon(ctx,[[-8,-24],[8,-24],[14,-12],[21,-1],[-21,-1],[-14,-12]],brass,"#4e2d1f",2);
      dot(ctx,0,1,6,"#efbe78","#57321b");
      if(strike) for(const side of [-1,1])for(let i=-1;i<=1;i++){
        line(ctx,[[side*29,i*12-9],[side*(40+5*(reduced?1:age)),i*21-9]],"#fff2be",4);
      }
    });
    const rng=random(85);
    for(let j=0;j<20;j++){
      const a=(rng()+t*1.35)%1;
      const dx=85*rng(),dy=(50+90*rng())*4*a*(1-a);
      dot(ctx,40+a*dx,118-.44*dy+8*rng(),.9+2.7*rng(),"#ffffe1bd");
    }
  });
}
function stream(ctx,w,level,h,t){
  ctx.fillStyle=gradient(ctx.createLinearGradient(0,level,0,h),"#79b9a2","#266a62","#18474a");
  ctx.fillRect(0,level,w,h-level);
  const rng=random(33);
  for(let i=0;i<94;i++){
    const x=(rng()*(w+140)+t*58)%(w+140)-70,y=level+(h-level)*rng();
    line(ctx,[[x,y],[x+10+rng()*69,y]],i%2?"#ffeeca88":"#c7e9d47a",rng()*2.2+.65);
  }
  for(const [x,r] of [[9,56],[68,23],[374,34],[430,19],[825,24],[874,43]]){
    ellipse(ctx,x,h-5,r,r*.49);
    ctx.fillStyle="#153934";ctx.fill();
    line(ctx,[[x-r*.66,h-5-r*.24],[x-r*.2,h-5-r*.4],[x+r*.5,h-5-r*.36]],"#7da68d",2);
  }
}

// Ticks share the wheel's exact phase. Negative or future strokes are never displayed as observations.
export function trail(ctx,p,a,b,t,{to=36,future=0,top=320,light=false,texture}={}){
  const x=n=>71+n*782/to;
  const paper=light?"#f3d9a1":"#123c39",ink=light?"#432919":"#ffedcd";
  const l=light?"#8b3e22":amber,r=light?"#0e525a":mint;
  box(ctx,0,top,880,440-top,paper);
  if(texture)group(ctx,{opacity:.24},()=>ctx.drawImage(texture,0,top,880,440-top));
  for(let j=0;j<=to;j++){
    const done=j<=Math.floor(t+1e-8);
    if(!done&&j>future) continue;
    group(ctx,{opacity:done?1:.48},()=>{
      if(j%a===0&&j%b===0){
        line(ctx,[[x(j),top+28],[x(j),top+72]],ink,3,done?[]:[4,4]);
      }
    });
  }
  for(const [y,n,col,letter] of [[top+28,a,l,"A"],[top+72,b,r,"B"]]){
    label(ctx,letter,32,y,{size:25,color:col});
    line(ctx,[[x(0),y],[x(to),y]],ink+"55",1.3);
    for(let j=0;j<=to;j++){
      const done=j<=Math.floor(t+1e-8);
      dot(ctx,x(j),y,2,ink+"99");
      if(j%n===0&&(done||j<=future)){
        if(letter==="A") dot(ctx,x(j),y,8,done?col:paper,col,2);
        else box(ctx,x(j)-7,y-7,14,14,done?col:paper,2,col);
      }
    }
  }
  for(let j=0;j<=to;j+=to<=24?3:6)label(ctx,j,x(j),top+103,{size:21,color:ink});
  line(ctx,[[x(t),top+5],[x(t),top+88]],ink,2.2,[4,6]);
}

export function brook(mode="lake",late){
  const sky=landscape(),twilight=late?landscape():null;
  return ({ctx,p,m,model})=>{
    const {a,b,t=m.t,water=t,to=36,future=0,light=false,texture,dusk=0}=model;
    // Blend the light over the valley once. Wheels, tracks and lettering
    // are common to both views. Never paint a faded copy over a label.
    if(!twilight||dusk<1)sky(ctx,880,302,mode,81);
    if(twilight)group(ctx,{opacity:dusk},()=>twilight(ctx,880,302,late,81));
    pine(ctx,375,271,124,"#143d34",23);
    pine(ctx,408,271,92,"#194838",55);
    stream(ctx,880,254,320,water);
    for(const [x,n,col,letter] of [[226,a,amber,"A"],[627,b,mint,"B"]]){
      wheel(ctx,x,184,100,n,t,col,m.reduced);
      box(ctx,x-67,273,134,41,"#0f332feb",18);
      label(ctx,letter+"   "+n+" s",x,294,{color:col,size:26});
    }
    const hit=hits(a,b,t);
    if(t>0&&hit.left&&hit.right&&hit.step>0){
      box(ctx,360,104,144,54,"#123732",27);
      label(ctx,hit.step+" s",432,132,{face:"Fraunces",size:32,color:"#ffedcc"});
    }
    trail(ctx,p,a,b,t,{to,future,light,texture});
  };
}
