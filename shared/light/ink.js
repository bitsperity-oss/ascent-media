import { clamp, soft, mix, tau } from "./scene.js";

export const gold="#ffda91",milk="#fff8e9",blue="#94d4ff",ice="#91ffe7",dim="#c4d5ef",sunset="#ffae72";
export const cut = (t,a=0,b=.32)=>soft(a,b,t);
export const vanish = (t,a,b=.33)=>1-soft(a-b,a,t);
export const life = (t,a,b,fade=.25)=>soft(a,a+fade,t)*vanish(t,b,fade);

export async function readMarks(files){
  const marks={};
  await Promise.all(Object.entries(files).map(async ([name,path])=>{
    const img=new Image();
    img.src=path;await img.decode();
    marks[name]=img;
  }));
  return marks;
}

export function printRoom(stage,marks){
  const c=stage.getContext("2d");
  let W,H,M,tall,spacious,pixel;
  const measures=[];
  function scale(w,h,dpr){
    W=w;H=h;pixel=dpr;
    tall=W/H<1.12;spacious=W/H>=1.32;
    // Leave room for the second half of a vertical composition on a
    // square screen. The star map and city still use the full aperture.
    M=tall?Math.min(W,.681*H):Math.min(H,W/1.46);
    stage.width=Math.round(W*dpr);stage.height=Math.round(H*dpr);
    c.setTransform(stage.width/W,0,0,stage.height/H,0,0);
    c.imageSmoothingQuality="high";
  }
  function clear(){
    c.clearRect(0,0,W,H);measures.length=0;
  }
  function layer(opacity,fn){
    if(opacity<.003)return;
    c.save();c.globalAlpha*=clamp(opacity);fn();c.restore();
  }
  function point(x,y,w,h,angle,fn){
    c.save();c.translate(x*W,y*H);
    c.rotate(angle);c.scale(w*M,h*M);fn(c);c.restore();
  }
  function light(x,y,size,color=gold,alpha=1){
    const r=M*size;
    if(r<=0||alpha<=.002)return;
    layer(alpha,()=>{
      const halo=c.createRadialGradient(x*W,y*H,0,x*W,y*H,r);
      halo.addColorStop(0,color);halo.addColorStop(.25,color+"77");halo.addColorStop(1,color+"00");
      c.fillStyle=halo;c.globalCompositeOperation="screen";
      c.fillRect(x*W-r,y*H-r,r*2,r*2);
    });
  }
  function star(x,y,r,colour=gold,opacity=1,angle=0){
    layer(opacity,()=>{
      light(x,y,r*1.83,colour,.56);
      point(x,y,1,1,angle,()=>{
        c.beginPath();c.moveTo(0,-r);
        for(let i=0;i<4;i++){
          c.bezierCurveTo(.075*r,-.14*r,.14*r,-.075*r,r,0);
          c.rotate(Math.PI/2);
        }
        c.closePath();c.fillStyle="#fffbe7";c.fill();
      });
    });
  }
  function veil(opacity,color="#020716"){
    layer(opacity,()=>{c.fillStyle=color;c.fillRect(0,0,W,H)});
  }
  function gradient(stops,vertical=true){
    const fill=c.createLinearGradient(0,0,vertical?0:W,vertical?H:0);
    for(const [x,a,color="#020718"] of stops)fill.addColorStop(x,color+Math.round(clamp(a)*255).toString(16).padStart(2,"0"));
    c.fillStyle=fill;c.fillRect(0,0,W,H);
  }
  function line(points,color,width=.002,opacity=1,pattern=[]){
    layer(opacity,()=>{
      c.beginPath();c.lineCap="round";c.lineJoin="round";
      for(let i=0;i<points.length;i++){
        const [x,y]=points[i];
        if(!i)c.moveTo(x*W,y*H);else c.lineTo(x*W,y*H);
      }
      c.strokeStyle=color;c.lineWidth=Math.max(.56/pixel,width*M);
      c.setLineDash(pattern.map(p=>p*M));c.stroke();
    });
  }
  function dot(x,y,r,color=gold,alpha=1,stroke=0){
    if(r<=0)return;
    layer(alpha,()=>{
      c.beginPath();c.arc(x*W,y*H,r*M,0,tau);
      if(stroke){c.lineWidth=stroke*M;c.strokeStyle=color;c.stroke()}
      else{c.fillStyle=color;c.fill()}
    });
  }
  function box(x,y,w,h,fill="#0b1831",edge="",r=.021,lw=.0014){
    c.beginPath();c.roundRect((x-w*.5)*W,(y-h*.5)*H,w*W,h*H,r*M);
    if(fill){c.fillStyle=fill;c.fill()}
    if(edge){c.strokeStyle=edge;c.lineWidth=Math.max(.7/pixel,lw*M);c.stroke()}
  }
  function emblem(name,x,y,r,opacity=1,frame=true){
    const image=marks[name];if(!image||r<=0)return;
    layer(opacity,()=>{
      if(frame){
        light(x,y,r*1.97,name==="Horizon"?sunset:blue,.16);
        dot(x,y,r*1.04,"#031021");
        dot(x,y,r*1.02,"#afc9f4",.54,.0015);
      }
      c.beginPath();c.arc(x*W,y*H,r*M,0,tau);c.clip();
      if(!frame)c.globalCompositeOperation="screen";
      c.drawImage(image,x*W-r*M,y*H-r*M,r*M*2,r*M*2);
    });
  }
  function type(x,y,text,size=.06,opts={}){
    const {font="Fraunces",weight=font==="Mono"?400:490,color=milk,align="center",glow=1,max=.89,alpha=1,space=0,fit=1}=opts;
    if(!text||alpha<.004)return 0;
    let width=0;
    layer(alpha,()=>{
      const fontSize=size*M*fit;
      c.font=weight+" "+fontSize+"px "+font;
      c.textBaseline="middle";c.textAlign=align;
      if(space)c.letterSpacing=(space*M)+"px";
      const full=c.measureText(text).width;
      const available=max*W;
      const adjust=Math.min(1,available/Math.max(full,1));
      if(adjust<.999){
        c.font=weight+" "+(fontSize*adjust)+"px "+font;
        if(space)c.letterSpacing=space*M*adjust+"px";
      }
      width=c.measureText(text).width;
      const offset=align==="center"?.5:align==="left"?0:1;
      const left=x*W-offset*width;
      const h=fontSize*adjust;
      measures.push({text,left:left/W,right:(left+width)/W,y,h:h/H,px:h,alpha:c.globalAlpha});
      if(glow){
        c.shadowBlur=.021*M*pixel*glow;c.shadowColor="#010617f0";c.shadowOffsetY=M*.002*pixel;
      }
      c.fillStyle=color;
      c.fillText(text,x*W,y*H);
    });
    return width/W;
  }
  function prose(x,y,text,size=.043,opts={}){
    return type(x,y,text,size,{font:"Plex",weight:480,...opts});
  }
  function label(x,y,text,opts={}){
    const {size=tall?.0325:.0255,color=gold,...rest}=opts;
    return type(x,y,text,size,{font:"Mono",color,space:.0013,...rest});
  }
  function headline(x,y,lines,opts={}){
    const {size=tall?.074:.081,...opt}=opts;
    for(const [j,l] of lines.entries())type(x,y+(j-(lines.length-1)/2)*size*M/H*1.105,l,size,opt);
  }
  function caption(cue,room=0){
    if(!cue)return;
    const maxW=tall?.88:.81,px=(tall?.0475:.0388)*M;
    const base=H*(tall?.864:.888)-room;
    const words=cue.text.split(" ");
    c.save();c.font="480 "+px+"px Plex";
    let lines=[cue.text];
    if(c.measureText(cue.text).width>maxW*W){
      let loss=Infinity;
      for(let j=1;j<words.length;j++){
        const left=words.slice(0,j).join(" "),right=words.slice(j).join(" ");
        const a=c.measureText(left).width,b=c.measureText(right).width;
        const cost=Math.max(a,b)+.19*Math.abs(a-b)-(/[.!?,]$/.test(left)?.84*px:0);
        if(cost<loss){loss=cost;lines=[left,right]}
      }
    }
    const step=px*1.23;
    const start=base-(lines.length-1)*step*.5;
    const w=Math.min(W*maxW,Math.max(...lines.map(line=>c.measureText(line).width)));
    c.restore();
    box(.5,base/H,(w+px*1.11)/W,(step*lines.length+px*.35)/H,"#010712bf","",.015);
    lines.forEach((s,i)=>prose(.5,(start+step*i)/H,s,px/M,{glow:0,max:maxW,color:"#fffaf1"}));
  }
  return {c,scale,clear,layer,point,light,star,veil,gradient,line,dot,box,emblem,type,prose,label,headline,
    caption,measures,get W(){return W},get H(){return H},get M(){return M},
    get spacious(){return spacious},get tall(){return tall}};
}

// One quiet invitation at the end of every self-contained short.
export function signature(f,p,opts={}){
  const {film,left}=f,{app}=film;
  const {tall}=p;
  const rest=opts.rest??3.72;
  const fade=1-soft(rest-.68,rest,left);
  if(fade<=0)return false;
  const title=opts.title??app,desc=opts.desc??film.tagline;
  p.layer(fade,()=>{
    p.gradient([[0,.60],[.52,.83],[1,.93]]);
    const hero=tall?.137:.124;
    const y=tall?.305:.258;
    p.light(.5,y,hero*1.97,app==="Horizon"?sunset:blue,.15);
    p.emblem(app,.5,y,hero,1,app!=="bitsperity");
    p.type(.5,tall?.458:.471,title,tall?.101:.105,{max:.889,weight:510});
    p.prose(.5,tall?.543:.593,desc,tall?.0475:.043,{max:.852,color:gold});
    if(opts.extra)opts.extra();
    else{
      p.line([[.434,.7],[.566,.7]],gold,.001,.63);
      p.label(.5,tall?.754:.773,app==="bitsperity"?"bitsperity on Umbrel":"bitsperity  /  Umbrel",{color:dim});
    }
  });
  return fade>.7;
}
