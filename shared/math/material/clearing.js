import { random } from "../core/numbers.js";
import { layer,gradient,ellipse } from "../view/surface.js";
import { dot,line,group } from "../view/draw.js";

// A plan view. Moss, clumps of needles and the shadows they cast are
// baked at two resolutions. Only pollen and moving light are redrawn.
function crown(rand,hues){
  return layer(108,108,ctx=>{
    const bush=(x,y,r,k)=>{
      const shade=gradient(ctx.createRadialGradient(x-.35*r,y-.5*r,1,x,y,r),
        hues[k+2],hues[k+1],hues[k]);
      dot(ctx,x,y,r,shade);
      for(let j=0;j<68;j++){
        const a=rand()*Math.PI*2,t=Math.sqrt(rand())*r;
        const u=Math.cos(a)*t,v=Math.sin(a)*t;
        const light=rand()-.42*(u+v)/r;
        ellipse(ctx,x+u,y+v,r*(.06+.18*rand()),.09*r,a);
        ctx.fillStyle=hues[Math.min(hues.length-1,Math.max(0,k+Math.floor(light*3)))];
        ctx.fill();
      }
    };
    dot(ctx,54,54,37,hues[0]);
    for(let i=23;i>=0;i--){
      const a=i*2.39,d=Math.sqrt(i/24)*36;
      bush(54+Math.cos(a)*d,54+Math.sin(a)*d,8+rand()*8,i<8||Math.cos(a)+Math.sin(a)<-.4?1:0);
    }
    bush(50,49,14,2);
  },1.5);
}
export function clearing(seed=106){
  const rand=random(seed);
  const crowns=[
    ["#092f2b","#124738","#206447","#528044","#90aa50","#c3c75e"],
    ["#112e2c","#1a4032","#396438","#698236","#afa639","#dbb948"],
    ["#302e24","#634123","#945825","#c77c29","#e4a13b","#ffd25f"],
    ["#0b2f33","#12403e","#1a5044","#356d52","#619157","#a4b95d"]
  ].map(pal=>crown(rand,pal));
  const map=layer(760,400,ctx=>{
    ctx.fillStyle=gradient(ctx.createRadialGradient(320,144,13,380,200,248),"#edcf73","#bac769","#7e974c","#3a6641","#143830");
    ctx.fillRect(0,0,760,400);
    for(let i=0;i<20000;i++){
      const x=rand()*760,y=rand()*400;
      ctx.fillStyle=rand()<.52?"#fff0ab4d":"#27502d38";
      ctx.fillRect(x,y,rand()*3+.6,rand()*1.5+.6);
    }
    for(let i=0;i<99;i++){
      const a=rand()*Math.PI*2,d=118+rand()*80;
      for(let j=0;j<11;j++){
        const u=380+Math.cos(a)*d+(rand()-.5)*17;
        const v=200+Math.sin(a)*d+(rand()-.5)*16;
        dot(ctx,u+1,v+2,1.35,"#243e1c44");
        dot(ctx,u,v,.5+rand()*1.1,i%4?"#fff2b6":"#ed9549");
      }
    }
    const trees=[];
    for(let j=-1;j<12;j++)for(let i=-1;i<21;i++){
      const x=i*39+rand()*22,y=j*38+rand()*21,r=24+rand()*20;
      if(Math.hypot(x-380,y-200)<169+r)continue;
      trees.push({x,y,r,id:rand()<.09?2:[0,0,3,1][Math.floor(rand()*4)]});
    }
    for(const {x,y,r} of trees)for(let k=1;k<=5;k++){
      dot(ctx,x+r*k*.28,y+r*k*.33,r*(1.15-k*.07),"#09231e37");
    }
    for(const {x,y,r,id} of trees)ctx.drawImage(crowns[id],x-r,y-r,2*r,2*r);
    const vignette=gradient(ctx.createRadialGradient(380,200,120,380,200,438),"#fff5b500","#081d1b40","#041612aa");
    ctx.fillStyle=vignette;ctx.fillRect(0,0,760,400);
  },2);
  return (ctx,time=0)=>{
    ctx.drawImage(map,0,0,760,400);
    group(ctx,{opacity:.43},()=>{
      for(let i=0;i<54;i++){
        const u=i*137%760,v=i*227%400;
        const x=u+9*Math.sin(i+time*.36),y=v+6*Math.cos(i+time*.31);
        dot(ctx,x,y,1.1+Math.sin(i*1.41+time*.62),"#ffeda1");
      }
      for(let i=0;i<6;i++){
        const x=(i*173)%660+6*Math.sin(i+time*.29);
        line(ctx,[[x-142,-50],[x+192,450]],"#fff2ac15",12+i*4);
      }
    });
  };
}
