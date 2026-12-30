import score from "./score.json";
import { play } from "../../shared/light/player.js";
import { mix, clamp, ease, soft, out, tau, pi } from "../../shared/light/scene.js";
import { gold, ice, blue, dim, milk, sunset, life, signature } from "../../shared/light/ink.js";
import { lineBetween, check, halo, mark, sign } from "../../shared/light/marks.js";
import { night } from "../../shared/light/sky.js";
import { library } from "../../shared/light/library.js";
import { map, marker } from "../../shared/light/map.js";
import { coastline, shorePoint } from "./cape.js";

const message="The roof is open.";

// The same four words, the same pen stroke and the same two towers
// throughout. A transmitter going dark does not change the other copy.
function onTheRoof(f,p,show){
  const closing=f.key==="echo",u=f.travel;
  const advance=closing?1-u:u;
  const pos=closing?[-6+3*advance,4.417-1.11*advance,12-5.3*advance]:
    [8-2.6*u,5.51-.69*u,17.4-5.7*u];
  show("roof",{pos,target:[0,3.717,0],angle:f.tall?44:34,yaw:.07,alt:.438,
    open:1,filled:true,dark:.977,sparks:.61,rise:1,lamp:.38,y:f.tall?.57:.61},{bloom:.42});
  p.gradient([[0,.87],[.26,.558],[.53,0],[.8,0],[1,.68]]);
  if(!closing){
    const base=message.split(" ");
    p.label(.5,f.tall?.19:.132,"Public observatory  /  Tonight",{color:gold});
    p.c.font="490 "+p.M*.099+"px Fraunces";
    const full=p.c.measureText(message).width;
    const size=.099*Math.min(1,p.W*.87/full);
    p.c.font="490 "+p.M*size+"px Fraunces";
    let x=.5-p.c.measureText(message).width/p.W*.5;
    for(const [i,word] of base.entries()){
      const q=soft(-.195,.106,f.word(i));
      p.type(x,(f.tall?.268:.252)+.018*(1-q),word,size,{align:"left",alpha:q});
      x+=p.c.measureText(word+" ").width/p.W;
    }
    sign(p,.5,f.tall?.349:.375,.246,f.calm?1:out(1,2.067,f.local));
  }else signature(f,p,{rest:3.446});
}

function outage(f,p,show){
  const {tall,local:s,calm,travel}=f;
  const off=soft(3.627,4.206,s);
  const x=tall?.5:.266,y=tall?.408:.511;
  show("coast",{pos:[-1.735-3.431*travel,3.116+travel*1.117,12.67-1.06*travel],
    aim:[-5.48,3.65,-.61],x,y,angle:tall?45:37,lights:[1-off,0,0],t:f.motion,
    dark:.742+off*.246},{light:1-off*.56,bloom:.416});
  const xx=tall?.5:.691,yy=tall?.642:.388;
  p.gradient([[0,0],[tall?.501:.426,.03],[tall?.677:.579,.79],[1,.86]],tall);
  p.layer(1-.84*off,()=>{
    p.type(xx,yy,message,tall?.078:.073,{max:tall?.862:.49});
    sign(p,xx,yy+(tall?.063:.097),.226,1);
  });
  const a=soft(.824,1.42,s);
  p.layer(a,()=>{
    const first="1 server",second="Offline";
    p.label(xx,yy+(tall?.119:.222),off>.66?second:first,{size:tall?.043:.034,color:off>.66?sunset:ice});
  });
  p.veil(.53*soft(4.544,5.29,s));
}

function beacon(f,p,show){
  const {tall,local:s,calm,travel}=f;
  const q=calm?1:ease(-.288,2.784,s),b=soft(.08,.589,s);
  const x=tall?.5:.723,y=tall?.383:.473;
  show("coast",{pos:[2.84+q*4.38+travel*1.27,5.969-3.665*q,3.381+9.933*q],
    aim:[5.48,5.99-2.234*q,-.61],angle:tall?49:38,x:mix(.5,x,q),y:mix(.487,y,q),
    lights:[0,b,0],dark:.941-.23*q,t:f.motion},{light:mix(.7,1,b),bloom:.502});
  p.layer(soft(.79,1.854,s),()=>{
    p.gradient([[0,tall?0:.81],[tall?.51:.32,tall?.02:.56],[tall?.655:.65,tall?.762:0],[1,tall?.93:0]],tall);
    const mid=tall?.5:.285;
    p.emblem("Beacon",mid,tall?.586:.279,tall?.069:.074);
    p.type(mid,tall?.678:.477,"Beacon",tall?.112:.121,{color:milk,max:tall?.789:.451});
    p.prose(mid,tall?.755:.62,"Your own Nostr relay",tall?.049:.044,{color:gold,max:tall?.808:.443});
  });
}

function relay(f,p,show){
  const {tall,local:s,travel,calm}=f;
  const center=tall?.402:.46;
  show("coast",{pos:[3.11+travel*2,4.464,18.733+travel*.87],aim:[5.48,3.379,-.61],
    lights:[0,1,0],t:f.motion,dark:.911,x:.5,y:center,angle:tall?52:39},{light:.723,bloom:.313});
  p.veil(.111);
  const a=[tall?.127:.213,center],b=[.5,center-.061],c=[1-a[0],center];
  const send=soft(1.158,2.087,s),read=soft(2.069,3.14,s);
  const size=tall?.079:.071;
  for(const [j,point] of [a,c].entries()){
    const k=j?read:send;
    const start=j?b:a,end=j?c:b;
    lineBetween(p,start,end,calm?Number(k>.47):k,j?ice:gold,{arc:.057,alpha:.815,width:.0028});
    p.dot(...point,size,"#08182b");
    halo(p,...point,size,1,j?ice:gold);
    p.prose(...point,"App",tall?.047:.039);
    p.prose(point[0],center+(tall?.09:.133),j?"Read":"Send",tall?.042:.036,{color:j?ice:gold,alpha:soft(.04,.62,k)});
  }
  p.type(.5,tall?.221:.137,"Relay",.071,{color:milk});
  p.layer(soft(2.348,3.238,s),()=>{
    p.gradient([[0,0],[.535,0],[.675,.836],[1,.882]]);
    p.type(.5,.663,message,tall?.068:.061);
    sign(p,.5,.75,.202,calm?1:out(2.872,3.611,s));
  });
}

function find(f,p,show){
  const {tall,local:s,calm}=f;
  show("night",{amount:.753,x:.513,y:.448,color:"#0a514f"});
  mark(f,p);
  const mid=tall?.259:.24;
  p.label(.5,mid-.086,"Find a signed post",{color:ice});
  p.box(.5,mid,tall?.868:.483,tall?.098:.117,"#051528de","#76eaccad",.063);
  const w=tall?.178:.303,v=p.M/p.W;
  p.dot(w,mid-.004,.021,ice,1,.0032);
  p.line([[w+.016*v,mid+.011*p.M/p.H],[w+.03*v,mid+.024*p.M/p.H]],ice,.005);
  p.type(.517,mid,message,tall?.062:.052,{max:tall?.655:.347});
  for(const [j,l] of ["Library relay","City relay","Your Beacon"].entries()){
    const x=tall?.171:p.spacious?.314:.248,y=(tall?.425:.398)+j*(tall?.132:.149),far=1-x;
    const appear=calm?1:out(-.016+j*.129,.667+j*.156,s);
    const got=soft(1.896+j*.289,2.489+j*.324,s);
    const col=j===0?ice:dim;
    p.layer(appear,()=>{
      p.line([[x-.049*v,y+.059],[far+.049*v,y+.059]],blue,.0012,.373);
      halo(p,x,y,.029,1,col,{alpha:.547});
      p.dot(x,y,.012,col);
      p.prose(x+.072*v,y,l,tall?.0475:.042,{align:"left",max:tall?.443:.231});
      const xx=far-.05*v;
      if(got<.74)halo(p,xx,y,.021,.63,ice,{angle:calm?.43:s*6+j,width:.004});
      else{
        p.label(far,y,j?"No copy":"Found",{align:"right",color:col,size:tall?.035:.028});
        if(!j)check(p,far-(tall?.163:.084),y,.023,got);
      }
    });
  }
}

function thread(f,p,show){
  const {tall,calm}=f;
  const t=f.since("canvas"),arr=f.since("route");
  show("night",{amount:.56,x:.699,y:.561,color:"#244f71"});
  p.veil(.216);mark(f,p);
  p.label(.928,tall?.081:.084,"Canvas",{align:"right",color:ice});
  const gap=calm?Number(t>=1.43):ease(1.045,2.697,t);
  const a=[mix(.5,tall?.444:.283,gap),mix(.423,tall?.223:.295,gap)];
  const b=tall?[.566,.425]:[.691,.338],c=tall?[.463,.666]:[.55,.65];
  const q=soft(1.311,2.489,t),q2=soft(-.279,1.083,arr);
  const moveOn=soft(1.19,1.962,arr);
  const soften=1-.311*moveOn;
  lineBetween(p,a,b,calm?Number(q>.5):q,gold,{arc:tall?0:.092,bend:tall?.11:0,width:.0029,alpha:soften});
  lineBetween(p,b,c,calm?Number(q2>.41):q2,ice,{arc:0,bend:.083,width:.0029});
  p.layer(soften,()=>{
    p.box(...a,tall?.725:.373,tall?.146:.189,"#071522f9","#ffd384bd");
    p.type(a[0],a[1]-(tall?.023:.033),message,tall?.063:.054,{max:tall?.683:.313});
    sign(p,a[0],a[1]+(tall?.035:.04),.171,gap>.99?1:clamp(t*2.589));
  });
  p.layer(soft(.51,.91,q),()=>{
    p.box(...b,tall?.718:.377,tall?.122:.161,"#071b2efc","#a2d0e7e1");
    p.label(b[0],b[1]-.028,"Reply from Eli",{color:blue,size:tall?.031:.026});
    p.prose(b[0],b[1]+.023,"Use the east entrance.",tall?.047:.042,{max:tall?.633:.317});
  });
  p.layer(soft(.326,.793,q2),()=>{
    p.box(...c,tall?.699:.405,tall?.274:.303,"#061524","#a4f6e8aa");
    const u=calm?1:soft(1.454,2.766,arr);
    const pos=map(p,...c,tall?.671:.388,tall?.249:.281,1.261,-.128,Math.max(.001,u));
    marker(p,pos,u,{r:.0176});
    p.box(c[0],c[1]+(tall?.091:.1),tall?.358:.179,.051,"#081324ed","");
    p.label(c[0],c[1]+(tall?.091:.1),"East entrance",{color:gold,size:tall?.03:.024});
  });
}

function copy(f,p,show){
  const {tall,calm}=f;
  const t=f.since("copy"),n=f.since("night");
  const motion=calm?.47:clamp(t/7.65);
  const fire=soft(2.612,3.239,t),black=soft(1.816,2.296,n);
  const width=tall?22.773:17.832;
  show("coast",{pos:[-1.144+2.641*motion,2.497+1.837*motion,width-motion*.814],
    aim:[0,3.896,0],angle:tall?41:39,x:.5,y:tall?.463:.469,
    t:f.motion,dark:.734+black*.208,lights:[1-black,.032+.968*fire,0]},{light:.963,bloom:.381});
  const points=[shorePoint(0),shorePoint(1)];
  const [a,b]=points.map(v=>[v.x,v.y]);
  const link=calm?Number(t>2.066):soft(.907,2.987,t);
  const faded=1-soft(3.69,4.499,t);
  p.layer(faded,()=>{
    lineBetween(p,a,b,link,ice,{arc:tall?.137:.151,width:.003,trail:.628});
    if(link>0&&link<1){
      const xy=[mix(a[0],b[0],link),mix(a[1],b[1],link)-Math.sin(pi*link)*(tall?.137:.151)];
      p.light(...xy,.178,ice,.631);
      p.star(...xy,.056,gold);
    }
    p.type(.5,tall?.143:.113,message,tall?.076:.058);
    halo(p,...a,.087,soft(.04,.881,t),gold,{width:.003,alpha:.705});
    if(fire>.32)halo(p,...b,.087,fire,ice,{width:.003});
  });
  p.gradient([[0,0],[.568,0],[.673,.7],[1,.791]]);
  for(let j=0;j<2;j++){
    const [x]=j?b:a;
    const state=j?(fire>.432?"Copied":"No copy"):(black>.687?"Offline":"Original");
    const ok=j?fire>.432:black<=.687;
    p.prose(x,.669,j?"Your Beacon":"Library relay",tall?.046:.043,{max:tall?.434:.36});
    p.label(x,.747,state,{color:ok?ice:(j?dim:sunset),size:tall?.037:.029});
  }
}

function dawn(f,p,show){
  const {tall,travel,calm,local:s}=f;
  const x=tall?.5:.741;
  show("coast",{pos:[3.92+2.643*travel,3.486+1.546*travel,14.334-3.18*travel],
    aim:[5.48,3.66,-.61],x,y:tall?.366:.509,angle:tall?49:41,
    t:f.motion,dark:.914-.413*travel,lights:[0,1,0]},{bloom:.44});
  p.gradient([[0,tall?.16:.888],[tall?.463:.368,tall?.03:.659],[tall?.586:.686,tall?.72:0],[1,tall?.91:0]],tall);
  const xx=tall?.5:.293,y=tall?.595:.397;
  p.label(xx,y-(tall?.067:.126),"Reading from your Beacon",{color:ice});
  p.layer(soft(.833,1.631,s),()=>{
    p.type(xx,y,message,tall?.088:.078,{max:tall?.894:.481});
    sign(p,xx,y+(tall?.061:.099),.226,calm?1:out(1.621,2.666,s));
  });
  const confirm=soft(2.811,3.567,s);
  p.layer(confirm,()=>{
    const yy=y+(tall?.134:.229);
    check(p,xx-(tall?.241:.126),yy,.023,confirm);
    p.prose(xx+.022,yy,"Original signature",tall?.046:.038,{color:ice});
    p.label(xx,yy+(tall?.049:.072),"Maya  /  7a42 … c9b1",{size:tall?.031:.026,color:dim});
  });
}

function direct(f,p,show){
  switch(f.key){
    case "four":case "echo":return onTheRoof(f,p,show);
    case "only":return outage(f,p,show);
    case "host":return beacon(f,p,show);
    case "relay":return relay(f,p,show);
    case "find":return find(f,p,show);
    case "canvas":case "route":return thread(f,p,show);
    case "copy":case "night":return copy(f,p,show);
    case "dawn":return dawn(f,p,show);
  }
}

await play(score,{roof:library,night,coast:coastline},direct,{
  notes:"The lighthouses stand for independent servers. A relay stores and serves signed Nostr messages according to its own rules. A copy stays readable while that relay retains it and the reader can reach the relay. The map, names, handwritten mark and key fragment are illustrations.",
});
