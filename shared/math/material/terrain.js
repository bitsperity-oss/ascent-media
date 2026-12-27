// Plan-view terrain. Sample every patch in world space so the soil, shade
// and water keep the same pattern while a camera changes resolution.
import { random,clamp,mix,ease } from "../core/numbers.js";
import { gradient } from "../view/surface.js";
import { raster } from "../view/raster.js";
import { dot,polygon,line,group } from "../view/draw.js";

const tau=Math.PI*2;
function field(seed){
  const r=random(seed),table=Float32Array.from({length:65536},()=>r()-.5);
  const cell=(x,y)=>table[256*(y&255)+(x&255)];
  return (x,y)=>{
    const i=Math.floor(x),j=Math.floor(y),u=ease(x-i),v=ease(y-j);
    return mix(mix(cell(i,j),cell(i+1,j),u),mix(cell(i,j+1),cell(i+1,j+1),u),v);
  };
}

export function meadowFloor(seed=38){
  const noise=field(seed);
  return (ctx,{halfWidth:w,halfHeight:h})=>{
    const pw=360,ph=200;
    const texture=raster(pw,ph,c=>{
      const pixels=c.createImageData(pw,ph),p=pixels.data;
      for(let j=0;j<ph;j++)for(let i=0;i<pw;i++){
        const x=((2*i+1)/pw-1)*w,y=((2*j+1)/ph-1)*h;
        const hill=noise(x/42+71,y/42-86),k=noise(x/9+7,y/9+4),m=noise(x/2,y/2);
        const t=13*noise(x/.08,y/.08)+16*noise(x/.38,y/.38)+20*m+32*k+34*hill;
        const ridge=ease(Math.max(Math.abs(x)/165,Math.abs(y)/103)+hill*.6-.19);
        const yard=ease((Math.max(Math.abs(x)/4.3,Math.abs(y)/2.21)-.93+.052*m)*9);
        const scattering=clamp(.53+1.24*k+.48*hill+.31*m);
        const off=(j*pw+i)*4;
        p[off]=mix(181,mix(139,203,scattering)-ridge*83,yard)+t;
        p[off+1]=mix(158,mix(154,178,scattering)-ridge*56,yard)+t*.91;
        p[off+2]=mix(109,mix(81,103,scattering)-ridge*21,yard)+t*.57;
        p[off+3]=255;
      }
      c.putImageData(pixels,0,0);
    });
    ctx.drawImage(texture,-w,-h,2*w,2*h);
    const rand=random(seed+2);
    ctx.beginPath();
    for(let i=0;i<11000;i++){
      const x=w*(rand()*2-1),y=h*(rand()*2-1);
      const n=(rand()+.14)*w*.009;
      ctx.moveTo(x,y);ctx.lineTo(x+n,y-n*.37);
      if(i%550===549){
        ctx.strokeStyle=Math.floor(i/550)%2?"#fff1c344":"#443d1640";
        ctx.lineWidth=w*.0013;ctx.stroke();ctx.beginPath();
      }
    }
  };
}

const greens=[
  ["#172e24","#294c31","#52703a","#8e9942","#c4bd67"],
  ["#233520","#44652b","#84943a","#afaf4c","#efcf6a"],
  ["#282c1f","#674725","#a76c2b","#d39337","#f3bd55"],
  ["#132f29","#24513f","#36624c","#4f804f","#91a75e"]
];

function crown(seed,type){
  const r=random(seed),shades=greens[type];
  const size=196;
  return raster(size,size,g=>{
    g.translate(98,98);
    const clouds=[];
    for(let i=0;i<56;i++){
      const u=Math.sqrt(r())*68,a=r()*tau,x=Math.cos(a)*u,y=Math.sin(a)*u;
      clouds.push([x,y,r()*11+10,100-u-.68*x-.94*y]);
    }
    const forms=clouds.sort((a,b)=>a[3]-b[3]);
    dot(g,0,0,69,shades[0]);
    for(const [x,y,t,score] of forms){
      const k=Math.round(clamp(score/42,0,2));
      dot(g,x+3,y+4,t*1.1,shades[0]+"7d");
      dot(g,x,y,t,gradient(g.createLinearGradient(x-t,y-t,x+t,y+t),shades[k+2],shades[k+1],shades[k]));
      for(let j=0;j<31;j++){
        const radius=t*Math.sqrt(r()),a=tau*r(),u=radius*Math.cos(a),v=radius*Math.sin(a);
        dot(g,x+u,y+v,r()**2*4.1+.77,shades[k+(u+v+9*r()<0?2:0)]+"c2");
      }
    }
  });
}

function spruce(seed) {
  const rand=random(seed);
  return raster(196,196,g=>{
    g.translate(98,98);
    for(let i=0;i<76;i++){
      const angle=rand()*.16+i*2.3999,light=Math.cos(angle)+Math.sin(angle)<-.25;
      const length=(95-i*.93)*(.72+rand()*.28);
      group(g,{angle},()=>{
        const outline=[[0,0],[.15,-.31],[.22,-.23]];
        for(let j=0;j<8;j++){
          const x=.27+j*.088,w=(1.03-x)*.31;
          outline.push([x,-w],[x-.03,-w*1.46]);
        }
        polygon(g,[...outline,[1,0],...outline.toReversed().map(([x,y])=>[x,-y])]
          .map(([x,y])=>[x*length,y*length]),
          gradient(g.createLinearGradient(0,0,length,0),"#102d26",light?"#2d5a41":"#164431",light?"#67854f":"#305737"));
        line(g,[[2,0],[length,0]],light?"#b4bd713f":"#8ca46639",1);
      });
    }
  });
}

// Reuse a small deterministic collection of detailed canopies. Painting
// shadows separately keeps neighbouring tree tops above one another's shade.
export function grove(seed=372){
  const images=[];
  const shadow=raster(128,128,g=>dot(g,64,64,64,
    gradient(g.createRadialGradient(64,64,25,64,64,64),"#172216a6","#20251176","#23210e00")));
  return (ctx,trees)=>{
    for(const {x,y,r} of trees)ctx.drawImage(shadow,x-r*.71,y-r*.56,r*2.76,r*2.41);
    for(const {x,y,r,kind=0,id=0} of trees){
      const k=kind*2+(id&1);
      images[k]??=kind===4?spruce(seed+k):crown(seed+k,kind);
      ctx.drawImage(images[k],x-r*1.16,y-r*1.16,r*2.32,r*2.32);
    }
  };
}

// A shaded watercourse, parameterised by its centre at each northing and
// by the width along the horizontal cross-section. The stroke widths are
// in the same units as bridges, banks and adjacent fields.
export function watercourse(ctx,at,width,from,to,seed=51){
  const r=random(seed);
  const n=Math.ceil((to-from)*3);
  const points=Array.from({length:n+1},(_,i)=>{
    const y=mix(from,to,i/n);
    return [at(y),y,width(y)*.5*(1+(r()-.5)*.11)];
  });
  const bank=(f,color)=>{
    const west=points.map(([x,y,w])=>[x-w*f,y]);
    const east=points.map(([x,y,w])=>[x+w*f,y]);
    polygon(ctx,[...west,...east.reverse()],color);
  };
  for(const [k,c] of [[1.75,"#6b874e"],[1.47,"#405e40"],[1.28,"#847b48"],[1.12,"#c7b477"],
    [1,"#86b4a1"],[.92,"#4f9385"],[.78,"#286969"],[.58,"#24595a"]])bank(k,c);
  for(let i=0;i<points.length-2;i++){
    const [x,y,w]=points[i],x2=points[i+1][0],q=r()*1.9-.95;
    const px=x+w*q;
    line(ctx,[[px,y],[px+x2-x,y+.32]],i%2?"#fbeaa698":"#d2eee657",.02+r()*.05);
    const u=q<0?-1:1;
    dot(ctx,x+u*w*(.99+.42*r()),y,r()**2*.21+.05,i%3?"#d1bf83":"#393e28");
    if(i%4===0)dot(ctx,px,y,.06,"#fff9cead");
  }
}
