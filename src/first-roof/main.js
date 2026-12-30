import score from "./score.json";
import { play } from "../../shared/light/player.js";
import { mix, clamp, ease, soft, out, tau, pi } from "../../shared/light/scene.js";
import { gold, ice, blue, dim, milk, life, signature } from "../../shared/light/ink.js";
import { check, lineBetween, halo } from "../../shared/light/marks.js";
import { library } from "../../shared/light/library.js";
import { flight, orbitSet } from "../../shared/light/orbit.js";
import { drive } from "../../shared/light/drive.js";
import { admissions } from "../../shared/light/tickets.js";
import { saturnSet } from "../../shared/light/saturn.js";
import { spindle } from "../../shared/light/spindle.js";
import { family, relayNetwork } from "../../shared/light/constellation.js";
import { plan, blueprint, bitcoin } from "../../shared/light/drawing.js";
import { earth } from "./earth.js";
import { ledger } from "./ledger.js";

function hour(f,p,show){
  const {tall,local:s,calm}=f;
  if(s<1.793){
    const u=calm?.379:ease(.035,1.805,s);
    show("saturn",{r:mix(.477,.069,u),roll:mix(.379,.061,u),tilt:.248+.06*u,phase:.51,
      x:mix(.531,.681,u),y:mix(.472,.337,u),frost:1.04+u*1.346,drift:.516*u},
      {light:.923,bloom:.373,white:calm?0:.277*soft(1.491,1.838,s)});
    p.label(.5,tall?.718:.772,"Saturn",{color:milk,size:tall?.043:.034,alpha:soft(.213,.647,s)});
  }else{
    const k=calm?.636:soft(1.7,4.479,s);
    show("earth",{k},{light:.96,bloom:.374,white:calm?0:.226*(1-soft(1.79,2.053,s))});
    p.gradient([[0,0],[.44,0],[.73,.42],[1,.74]]);
    p.type(.5,tall?.672:.696,"Over an hour",tall?.082:.085);
    p.label(.5,tall?.744:.781,"Saturn to Earth",{color:gold});
  }
}

function building(f,p,show){
  const {tall,local:s,calm,travel}=f;
  const u=calm?.596:ease(.097,4.467,s);
  const a=calm?Number(s>1.536):soft(.123,3.456,s);
  const w=calm?Number(s>2.88):ease(2.396,4.309,s);
  show("roof",{pos:[mix(11.44,-6.878,u),mix(12.168,4.61,u),mix(27.5,14.78,u)],target:[0,mix(.18,3.416,u),.37],
    angle:tall?47:38,dark:mix(.217,.947,u),direction:[.44,.197-.312*u,-1],
    built:a,open:w,yaw:.07,alt:.438,filled:w>.666,sparks:.859*soft(.514,1.59,s),rise:w,lamp:.349,
    y:mix(.479,.543,u)},{light:.953,bloom:.378});
  p.gradient([[0,.811],[.231,.376],[.462,0],[1,.084]]);
  const month=calm?6:1+Math.floor(clamp((s-.272)/3.223)*5);
  p.label(.5,tall?.155:.13,"The library roof",{color:milk});
  p.type(.5,tall?.221:.216,month===6?"Six months":"Month "+month,tall?.083:.071,{color:gold});
}

function made(f,p,show){
  const {tall,word,local:s,calm}=f;
  const card=word(7)<-.026,game=word(13)>=-.063;
  const x=tall?.5:.294,y=tall?.346:.451;
  let icon,tag;
  if(card){
    const q=calm?.63:soft(.04,3.213,s);
    show("tickets",{mode:"two",t:f.motion,calm,size:tall?.587:.641,angle:.062-.151*q,x,y},
      {light:.957,bloom:.241});
    icon="Wave";tag="Noon and 8 PM";
  }else if(!game){
    const q=calm?1:ease(-.37,1.924,word(7));
    show("drive",{x,y,r:tall?.207:.281,angle:mix(.19,1.469,q),tilt:.28-.21*q,yaw:.592-.578*q});
    blueprint(p,x,y,tall?.176:.212,"Gear by Lea",q);
    icon="Horizon";tag="A public drawing";
  }else{
    flight(f,p,show,1,calm?5.119:1.021+Math.max(0,word(13))*2.266,
      {x,y,r:tall?.266:.314,guide:false});
    icon="Ascent";tag="Throw a Moon";
  }
  const xx=tall?.5:.708;
  p.emblem(icon,xx,tall?.567:.293,tall?.061:.073);
  p.type(xx,tall?.663:.478,icon,tall?.081:.084,{max:tall?.862:.443});
  p.prose(xx,tall?.734:.59,tag,tall?.046:.042,{color:gold,max:tall?.861:.399});
}

function proof(f,p,show){
  const {tall,local:s,calm}=f;
  const open=calm?Number(s>2.13):ease(1.346,2.947,s);
  const win=calm?Number(s>5.116):ease(4.361,5.959,s);
  const stamp=soft(6.084,6.918,s);
  const pull=calm?.681:soft(.001,1.596,s);
  const hold=calm?0:s;
  const spread=tall?15.6:Math.max(9.625,15.713/f.a);
  const flash=calm?0:.704*Math.exp(-((s-5.341)**2)*7.3);
  const zoom=mix(mix(5.893,tall?7.71:9.11,pull),spread,open);
  show("case",{zoom:mix(zoom,tall?7.141:8.438,win),y:tall?.444:.426,
    angle:mix(.394+hold*.442,3.497,win),tilt:mix(.514,.309,win),roll:.137-.173*win,
    t:hold+2.669,chosen:1-open*(1-win),arrived:win,flash,spread:3.331},
    {light:.749,bloom:.26,white:flash*.162});
  const label=soft(.133,.827,s)*(1-soft(1.611,2.123,s));
  p.layer(label,()=>{
    bitcoin(p,.5,tall?.139:.147,tall?.057:.061);
    p.type(.5,tall?.724:.766,"Proof of work",tall?.067:.06,{color:gold});
  });
  const mining=life(s,2.123,5.286,.478);
  p.layer(mining,()=>{
    p.type(.5,tall?.228:.134,"Miners compete",tall?.07:.065);
    p.prose(.5,tall?.669:.766,"Many attempts to find a proof",tall?.048:.039,{color:gold,max:.851});
  });
  p.layer(soft(5.037,5.826,s),()=>{
    p.type(.5,tall?.17:.101,"The next block",tall?.078:.058);
    const y=tall?.724:.774;
    p.layer(stamp,()=>{
      check(p,.5-(tall?.204:.109),y,.026,stamp);
      p.prose(.5+(tall?.036:.021),y,"Proof verified",tall?.055:.043,{color:ice});
    });
  });
}

function value(f,p,show){
  const {tall,calm}=f;
  const s=f.since("judge"),hit=f.since("you");
  const x=tall?.5:.277,y=tall?.336:.457;
  const u=calm?.62:soft(.061,4.27,s);
  const wipe=calm?Number(hit>.11):ease(-.089,1.227,hit);
  const reveal=soft(-.17,.423,hit);
  show("drive",{x,y,r:tall?.241:.303,yaw:mix(-.11,.449,wipe),tilt:.21*wipe,
    angle:mix(.116,1.957,wipe),bright:.493*Math.sin(wipe*pi)},{light:.897,bloom:.38});
  p.layer(1-soft(.836,1,wipe),()=>{
    const r=tall?.19:.227;
    const edge=x+(wipe-.5)*r*3.23*p.M/p.W;
    p.c.beginPath();p.c.rect(edge*p.W,0,p.W,p.H);p.c.clip();
    blueprint(p,x,y,r,"Gear by Lea");
    if(wipe>0&&wipe<1){
      const h=1.38*r*p.M/p.H;
      p.line([[edge,y-h],[edge,y+h]],milk,.003,.98);
      p.star(edge,y+Math.sin(pi*2*wipe)*h*.911,.064,gold);
    }
  });
  const xx=tall?.5:.715;
  p.label(xx,tall?.552:.243,"The machinist’s drawing",{color:gold,max:tall?.869:.419});
  p.layer(1-soft(0,.49,reveal),()=>{
    p.headline(xx,tall?.651:.432,["What was it","worth to you?"],{size:tall?.074:.079,max:tall?.813:.4});
    if(!calm)p.star(xx,tall?.751:.624,.026,gold,u,.214*s);
  });
  p.layer(soft(.51,1,reveal),()=>{
    p.type(xx,tall?.644:.421,"You decide.",tall?.092:.088,{max:tall?.887:.434});
    p.prose(xx,tall?.739:.572,"Value for value",tall?.048:.045,{color:ice});
  });
}

// The plan leaves frame as a filament of light. Follow the point across
// the city to the place where someone else could use it.
function openPlans(f,p,show){
  const {tall,calm,local:s}=f;
  const q=calm?Number(s>1.82):ease(.866,3.567,s);
  const y=tall?.404:.441;
  show("roof",{pos:[-5.67-q*3.855,4.8+q*7.169,9.742+q*9.3],target:[0,3.26+q*3.073,0],
    angle:tall?45:37,yaw:.07,alt:.438,open:1,filled:true,dark:.99,sparks:.61+q*.711,
    rise:1,lamp:.38,y:.537+.17*q},{light:.81,bloom:.312});
  p.veil(.664*(1-q));
  const r=mix(tall?.231:.181,.018,q);
  const a=[.5,y],b=[.936,.136];
  p.layer(1-soft(.279,.698,q),()=>blueprint(p,.5,y,r,"Gear by Lea"));
  p.layer(1-soft(.3,.789,q),()=>{
    p.type(.5,tall?.664:.764,"Open plans",tall?.084:.071,{color:milk});
  });
  lineBetween(p,a,b,q,gold,{arc:.166,trail:.311,alpha:1-q*.48,width:.003});
  const x=mix(.5,b[0],q),yy=mix(y,b[1],q)-Math.sin(q*pi)*.166;
  p.star(x,yy,.097,gold,soft(.031,.643,q));
  p.light(x,yy,.381,gold,.873*q*q);
  if(!calm)p.veil(.366*soft(3.622,4.022,s));
}

function last(f,p,show){
  const {tall,calm,local:s}=f;
  const u=calm?.628:ease(-.449,5.657,s);
  const path=calm?1:ease(-.2,2.273,s);
  show("roof",{built:0,pos:[-13.517+7.61*u,11.771-3.625*u,34.69-10.764*u],
    target:[0,1.256,0],angle:tall?43:37,yaw:.057,dark:.838-.636*u,direction:[.159,.176,-1],
    y:tall?.501:.461},{light:.926,bloom:.389});
  const opacity=1-soft(2.567,3.734,s);
  p.layer(opacity,()=>{
    const y=tall?.529:.503;
    const x=mix(-.037,.501,path),yy=mix(.196,y,path)-.102*Math.sin(pi*path);
    if(!calm)lineBetween(p,[-.037,.196],[.501,y],path,gold,{arc:.102,trail:.349,alpha:.873*(1-path)});
    p.star(x,yy,.133-.051*path,gold,1);
    p.light(x,yy,.174,gold,.48);
    if(path>.78){
      const h=calm?.46:soft(1.411,3.326,s);
      halo(p,x,yy,.042+.171*h,1,gold,{alpha:.899*(1-h),width:.0027});
    }
  });
  signature(f,p,{rest:3.895});
}

function direct(f,p,show){
  switch(f.key){
    case "time":return hour(f,p,show);
    case "six":return building(f,p,show);
    case "raise":return made(f,p,show);
    case "home":return family(f,p,show,f.local);
    case "public":return relayNetwork(f,p,show,{last:true});
    case "block":return proof(f,p,show);
    case "judge":case "you":return value(f,p,show);
    case "send":return openPlans(f,p,show);
    case "far":return last(f,p,show);
  }
}

await play(score,{roof:library,saturn:saturnSet,earth,drive,tickets:admissions,orbit:orbitSet,
  star:spindle,case:ledger},direct,{
  notes:"Saturn’s distance from Earth changes. The journey of the light is compressed. The glass boxes represent competing candidate blocks. Miners try many possibilities to find a valid proof of work. Full nodes independently check the proof and the other rules, including the transactions. This technical proof does not set the price of someone’s contribution. You choose whether and how to thank a maker.",
});
