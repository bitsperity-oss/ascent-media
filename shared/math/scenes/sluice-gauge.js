import {alpineLake} from "../material/alpine-lake.js";
import {rings} from "../material/ripple.js";
import {wood} from "../material/wood.js";
import {grain} from "../material/fibre.js";
import {box,dot,group,label,line,polygon} from "../view/draw.js";
import {gradient,layer,ellipse} from "../view/surface.js";
import {random,mix} from "../core/numbers.js";
import {decimalMarks} from "../models/ten-pairs.js";

export const dark="#0b2831",cream="#fff7d9",brass="#ffcd73",sky="#93f3f5";
export const word=(ctx,s,x,y,color=cream,size=34,max=648)=>
  label(ctx,String(s),x,y,{size,color,max,weight:600});
function badge(ctx,text,x,y,w,color=cream,h=47,size=32){
  box(ctx,x-w/2,y-h/2,w,h,dark,11,"#efc37f");
  word(ctx,text,x,y+1,color,size,w-13);
}

function panel(seed,metal){
  return layer(108,410,ctx=>{
    box(ctx,3,7,100,403,"#02151380",12);
    if(!metal){
      const texture=layer(405,105,g=>wood(g,405,105,seed),1.6);
      group(ctx,{x:53,y:200,angle:Math.PI/2},()=>{
        box(ctx,-198,-46,403,92,"#482512",7);
        box(ctx,-197,-44,403,86,"#94653f",4);
        box(ctx,-194,-41,410,79,"#e2b780",4);ctx.clip();
        ctx.drawImage(texture,-197,-43,425,82);
      });
    }else{
      box(ctx,8,2,91,407,"#3d291e",8);
      box(ctx,10,3,85,402,gradient(ctx.createLinearGradient(10,0,95,0),
        "#723414","#e2a04b","#ffdc87","#fff4c2","#e9ac54","#935428"),7);
      grain(ctx,11,seed);
    }
    const a=metal?11:13,b=metal?94:92;
    line(ctx,[[a,396],[a,10],[b,10]],"#ffecad",2);
    line(ctx,[[b,397],[b,12]],"#58331e",2.4);
    for(const y of [26,372]){
      box(ctx,6,y-11,94,22,gradient(ctx.createLinearGradient(4,0,98,0),
        "#3f4035","#ab8551","#ffe89e","#c79045","#63422d"),3,"#452612");
      for(const x of [22,85]){
        dot(ctx,x,y,6,"#d18a37","#482814",1.8);
        line(ctx,[[x-3,y-3],[x+3,y+3]],"#fff2ab",1.8);
      }
    }
  },1.63);
}
function reed(ctx,x,y,side,h){
  group(ctx,{x,y,sx:side,sy:1},()=>{
    const r=random(h);
    for(let i=0;i<34;i++){
      const len=(.16+r()*.84)*h,k=(r()-.5)*122,root=r()*58-40;
      const d=(root-k)*.67;
      ctx.beginPath();
      ctx.moveTo(root-5,0);
      ctx.quadraticCurveTo(root+d,-len*.53,k,-len);
      ctx.quadraticCurveTo(root+d+13,-len*.53,root+5,0);
      ctx.fillStyle=gradient(ctx.createLinearGradient(0,-len,0,0),
        i%3?"#dbc55d":"#fff7a5","#6e923a","#204839");
      ctx.fill();
    }
    for(const [a,b] of [[-15,-16],[11,-4],[17,39]]){
      const top=-h*(b===-16?1.36:1.04);
      line(ctx,[[a,0],[b,top]],"#827944",2);
      ellipse(ctx,b,top,5.6,22,(b-a)/-top);
      ctx.fillStyle="#663719";ctx.fill();
    }
  });
}

// The left and right rulers share the same world origin. Only the
// magnifier has a second scale, derived from the exact fractional part.
export function sluiceGauge(){
  const lake=alpineLake({seed:781,horizon:238});
  const old=panel(731,false),newer=panel(643,true);
  const grass=layer(760,400,g=>{
    reed(g,17,424,1,112);reed(g,749,431,-1,134);
  },1.5);
  const y=q=>344-288*q;
  function shore(ctx,m,at=0){
    const t=m.reduced?3:m.t+at;
    lake(ctx,t);
    for(const [x,z] of [[303,0],[637,3.8],[435,1.58]])
      rings(ctx,x,302+x%89,120,(t+z)%8,{aspect:.123,color:"#f3ffdb8f",duration:4.7});
    ctx.drawImage(grass,0,0,760,400);
  }
  function staff(ctx,x,d,{metric=false,minor=0,sweep=1}={}){
    ctx.drawImage(metric?newer:old,x-53,0,108,410);
    const start=x+(metric?-34:34),dir=metric?1:-1;
    const c="#321e14";
    if(minor)group(ctx,{opacity:minor},()=>{
      for(let j=1;j<10*d;j++)if(j%10){
        const v=y(j/(10*d)),end=start+dir*(j%5===0?37:21);
        line(ctx,[[start,v],[end,v]],c,1.35);
      }
    });
    for(let i=0;i<=Math.floor(d*sweep);i++){
      const v=y(i/d),end=start+dir*(i===0||i===d?67:metric?56:44);
      line(ctx,[[start,v+1.6],[end,v+1.6]],"#fff0bb",2.7);
      line(ctx,[[start,v],[end,v]],c,3.5);
    }
    const u=x+dir*97;
    for(const k of [0,1])badge(ctx,k+" m",u,y(k),90,cream,45,31);
  }
  function mark(ctx,x,q,{color=brass,name,blue=false,show=1}={}){
    const v=y(q.number());
    group(ctx,{opacity:show},()=>{
      line(ctx,[[x-40,v],[x+40,v]],dark,9.3);
      line(ctx,[[x-40,v],[x+40,v]],color,4);
      if(blue)polygon(ctx,[[x-21,v-14],[x-8,v],[x-21,v+14],[x-34,v]],color,dark,3.5);
      else dot(ctx,x-21,v,12,color,dark,3);
      if(name)badge(ctx,name,x-113,v,130,color,44,31);
    });
  }
  function trace(ctx,x,v,b,z,color,t=1){
    if(t<=0)return;
    const right=mix(x,b,t),end=mix(v,z,t);
    line(ctx,[[x,v],[right,end]],dark,7);
    line(ctx,[[x,v],[right,end]],color,3.1,[11,6]);
    dot(ctx,right,end,6,color,dark,2);
  }
  // Bring the subinterval containing q up to fill the whole window.
  // Compute both tick endpoints exactly before moving to screen pixels.
  function window(ctx,q,k,{zoom=0,steps=1,thirds=false,close=0,display}={}){
    const here=decimalMarks(q,k),next=decimalMarks(q,k+1);
    if(here.exact)throw RangeError("Für einen Treffer ist keine Zwischenstufe nötig.");
    const top=70,bottom=331,h=bottom-top,x=436;
    const a=Number(next.lower-here.lower*10n);
    const target=mix(here.offset.number(),next.offset.number(),zoom);
    const v=bottom-h*target;
    const at=i=>bottom-h*mix(i/10,i-a,zoom);
    box(ctx,372,16,361,370,dark,21,"#efc278");
    box(ctx,x-28,42,69,316,"#ffdda0",4,"#fff3c8");
    group(ctx,{},()=>{
      box(ctx,x-36,top-5,84,h+10);ctx.clip();
      const n=thirds?3:10;
      group(ctx,{opacity:steps},()=>{
        for(let i=1;i<n;i++){
          const z=thirds?bottom-h*i/n:at(i);
          line(ctx,[[x-26,z],[x+20,z]],"#63351d",3.3);
        }
      });
      if(!thirds&&zoom>0)group(ctx,{opacity:zoom},()=>{
        for(let i=1;i<10;i++){
          const z=at(a+i/10);
          line(ctx,[[x-26,z],[x+20,z]],"#63351d",3.3);
        }
      });
    });
    for(const z of [top,bottom])line(ctx,[[x-27,z],[x+39,z]],"#341d15",5);
    const active=zoom<.5?here:next;
    const text=display??[active.left+" m",active.right+" m"];
    group(ctx,{opacity:1-4*zoom*(1-zoom)},()=>{
      word(ctx,text[0],thirds?630:593,bottom,cream,36,thirds?151:212);
      word(ctx,text[1],thirds?630:593,top,cream,36,thirds?151:212);
    });
    line(ctx,[[x-38,v],[x+41,v]],dark,9);
    line(ctx,[[x-39,v],[x+42,v]],sky,4);
    polygon(ctx,[[x+45,v],[x+68,v-13],[x+68,v+13]],sky);
    if(!thirds)word(ctx,String(q)+" m",607,v,sky,35,169);
    else{
      group(ctx,{opacity:close},()=>{
        line(ctx,[[532,top],[544,top],[544,v],[532,v]],brass,4.2);
        word(ctx,"1/3 mm",634,(top+v)/2,brass,35,155);
      });
      word(ctx,"2/3 mm",625,(bottom+v)/2,sky,35,169);
      line(ctx,[[532,v],[544,v],[544,bottom],[532,bottom]],sky,4.2);
    }
    return {v,x:x-39};
  }
  return {shore,staff,mark,y,trace,badge,window};
}
