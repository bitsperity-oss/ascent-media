import { clamp, mix, soft, out, tau, pi } from "./scene.js";
import { gold, blue, dim, milk, ice } from "./ink.js";

export function wordmark(p,app,x,y,r=.028,opt={}){
  const {color=milk,alpha=1,scale=1,align="left"}=opt;
  const u=p.M/p.W;
  const v=align==="center"?-r*(app.length*.4+1)*u:0;
  p.layer(alpha,()=>{
    p.emblem(app,x+v,y,r,1,app!=="bitsperity");
    p.type(x+v+r*1.52*u,y,app,r*1.24*scale,{align:"left",color,max:.57,weight:530});
  });
}

// Establish an app without interrupting the shot or the spoken line.
export function mark(f,p,name=f.film.app,opacity=1){
  const r=f.tall?.041:.031;
  wordmark(p,name,f.tall?.104:.061+r*p.M/p.W,f.tall?.08:.083,r,{alpha:opacity});
}

export function halo(p,x,y,r,part=1,colour=gold,opt={}){
  const {angle=-pi/2,width=.0022,alpha=1}=opt;
  if(r<=0||part<=0)return;
  p.layer(alpha,()=>{
    const c=p.c;c.beginPath();c.arc(x*p.W,y*p.H,r*p.M,angle,angle+tau*clamp(part));
    c.strokeStyle=colour;c.lineCap="round";c.lineWidth=width*p.M;c.stroke();
  });
}

export function check(p,x,y,r,k=1,colour=ice){
  p.dot(x,y,r,colour,.126);
  halo(p,x,y,r,k*1.33,colour,{width:r*.078,alpha:.91});
  p.point(x,y,r,r,0,c=>{
    c.lineWidth=.117;c.lineCap="round";c.lineJoin="round";
    c.strokeStyle=colour;c.beginPath();c.moveTo(-.45,-.04);
    const v=clamp(k/.49),u=clamp((k-.49)/.51);
    c.lineTo(mix(-.45,-.13,v),mix(-.04,.31,v));
    if(u)c.lineTo(mix(-.13,.478,u),mix(.31,-.341,u));
    c.stroke();
  });
}

export function arrow(p,x,y,X,Y,colour=gold,alpha=1,w=.0029){
  const angle=Math.atan2((Y-y)*p.H,(X-x)*p.W);
  p.line([[x,y],[X,Y]],colour,w,alpha);
  p.layer(alpha,()=>p.point(X,Y,w*5,w*5,angle,c=>{
    c.strokeStyle=colour;c.lineWidth=.204;c.lineCap="round";c.lineJoin="round";
    c.beginPath();c.moveTo(-.88,-.61);c.lineTo(0,0);c.lineTo(-.88,.61);c.stroke();
  }));
}

// A single, continuous fountain pen stroke, drawn by arc length.
const autograph=[
  [0,.9],[.036,.63],[.11,.24],[.201,.072],[.218,.16],[.208,.42],[.18,.78],[.164,.95],
  [.201,.58],[.254,.41],[.305,.371],[.288,.644],[.266,.928],[.324,.748],[.379,.45],[.408,.433],
  [.415,.532],[.392,.788],[.396,.906],[.421,.92],[.483,.69],[.536,.657],[.482,.73],[.463,.9],
  [.476,.957],[.526,.834],[.556,.68],[.537,.857],[.558,.905],[.596,.831],[.623,.682],
  [.618,.89],[.641,.843],[.7,.632],[.647,1.201],[.58,1.332],[.562,1.29],[.621,1.104],[.724,.821],
  [.778,.675],[.801,.71],[.766,.65],[.731,.776],[.728,.922],[.754,.921],[.814,.681],
  [.795,.86],[.829,.929],[.878,.767],[.945,.703],[1,.769]
];
export function sign(p,x,y,width,k,color=gold){
  const N=autograph.length-1;
  p.point(x,y,width,width,0,c=>{
    c.translate(-.5,-.137);
    c.scale(1,.22);
    c.strokeStyle=color;c.lineWidth=.016;c.lineCap="round";c.lineJoin="round";c.beginPath();c.moveTo(...autograph[0]);
    for(let i=1;i<=N*k;i++){
      const a=autograph[i],b=autograph[Math.min(N,i+1)];
      c.quadraticCurveTo(...a,(a[0]+b[0])/2,(a[1]+b[1])/2);
    }
    c.stroke();
  });
  const a=autograph[Math.floor(clamp(k)*N)];
  if(k<1)p.star(x+(a[0]-.5)*width*p.M/p.W,y+(a[1]*.22-.137)*width*p.M/p.H,.016,gold,k*4);
}

export function lineBetween(p,a,b,u,color=gold,opt={}){
  const {arc=.08,bend=0,width=.002,alpha=1,head=true,trail=1}=opt;
  const pts=[];
  const point=t=>[mix(a[0],b[0],t)+Math.sin(pi*t)*bend,mix(a[1],b[1],t)-Math.sin(pi*t)*arc];
  const end=clamp(u),start=clamp(u-trail);
  for(let i=0;i<42;i++)pts.push(point(mix(start,end,i/41)));
  p.line(pts,color,width*3.3,alpha*.179);p.line(pts,color,width,alpha*.88);
  if(head&&u>0&&u<1)p.star(...point(end),.024,color,alpha);
}

export function action(p,x,y,txt,colour=gold,opacity=1,max=.31,sz=.033){
  p.layer(opacity,()=>{
    const M=p.M,W=p.W,H=p.H;
    p.c.font="580 "+M*sz+"px Plex";
    const w=Math.min(W*max,p.c.measureText(txt).width+M*.087)/W;
    p.box(x,y,w,M*sz*1.915/H,colour,"",sz*1.1);
    p.prose(x,y,txt,sz,{color:"#081129",weight:580,max:w*.86,glow:0});
  });
}
