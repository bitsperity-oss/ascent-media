import score from "./score.json";
import { play } from "../../shared/light/player.js";
import { mix, clamp, ease, soft, out, tau, pi } from "../../shared/light/scene.js";
import { crystal } from "../../shared/light/crystal.js";
import { flight, orbitSet, launchRoom } from "../../shared/light/orbit.js";
import { mark, wordmark, arrow, check, halo, action, lineBetween } from "../../shared/light/marks.js";
import { blue, gold, dim, milk, ice, sunset, life, signature } from "../../shared/light/ink.js";
import { astrolabe } from "./astrolabe.js";

function throwScene(f,p,show){
  const {key,calm,tall,word,local:s,rest,travel,t}=f;
  const intro=key==="thrower",slow=key==="drop",fast=key==="escape",catching=key==="hold";
  const target=tall?.355:.649;
  const x=tall?.5:target;
  const y=tall?.425:.447;
  const R=tall?.333:.279;
  const zoom=intro&&!calm?1-ease(.04,2.83,t):0;
  const speed=slow?.51:fast?1.67:1;
  let elapsed=0;
  if(slow)elapsed=s+.29;
  if(fast)elapsed=s*1.065;
  if(catching)elapsed=(s+.13)*1.27;
  if(key==="learn")elapsed=(f.since("hold")+.13)*1.27;
  let move=fast?soft(.22,1.52,s):0;
  if(calm)move=fast?1:0;
  const rise=key==="learn"?soft(1.43,2.57,s):0;
  const px=mix(x,.55,zoom)-move*(tall?.219:.115);
  const py=y+.218*zoom;
  const r=mix(R,1.41,zoom)*(1-.48*move);
  if(rise<.55){
    const q=flight(f,p,show,speed,elapsed,{x:px,y:py,r,trace:!intro,sun:.428+.49*zoom});
    const opacity=(1-zoom)*(1-move)*.88;
    astrolabe(p,px,py,1.245*r,catching&&!calm?mix(-.65,.65,soft(1.14,3.54,s)):-1,opacity);
    if(catching){
      const on=life(s,1.12,4.41,.4);
      const a=q.pair[0],b=q.pair[1];
      arrow(p,q.x+.84*q.rx*a,q.y-.84*q.ry*b,q.x+.463*q.rx*a,q.y-.463*q.ry*b,gold,on,.0035);
      arrow(p,q.u+.09*q.rx*b,q.v+.09*q.ry*a,q.u+.436*q.rx*b,q.v+.436*q.ry*a,ice,on,.0031);
    }
    const tx=tall?.5:.216,ty=tall?.711:.455;
    const max=tall?.839:.35;
    if(intro){
      const a=calm?1:soft(.41,1.05,s);
      p.layer(a,()=>{
        if(!tall)p.gradient([[0,.53],[.363,.11],[.54,0]],false);
        if(tall)p.type(tx,ty,"Throw a Moon",.078,{max});
        else p.headline(tx,ty,["Throw","a Moon"],{size:.098,max});
      });
    }else{
      const text=slow?"Too slow.":fast?"Too fast.":catching?"In orbit.":"Still falling.";
      const hue=slow?sunset:fast?gold:ice;
      const brightness=calm?1:soft(.0,.32,s);
      p.layer(brightness,()=>{
        p.type(tx,ty,text,tall?.072:.078,{max,color:milk});
        const below=tall?ty+.053:ty+.098;
        p.label(tx,below,key==="learn"?"Gravity pulls inward":speed.toFixed(2)+" × circular speed",
          {color:hue,size:tall?.0315:.025,max});
      });
    }
    mark(f,p);
    if(slow&&q.hit&&q.age<.52)p.star(q.u,q.v,.044,gold,1-soft(.13,.5,q.age));
    if(rise>0&&!calm)p.veil(.581*soft(0,.57,rise),"#d8f4ff");
  }else mountain(f,p,show);
}

function mountain(f,p,show){
  const {tall,calm,word}=f;
  const t=f.since("world"),k=calm?1:soft(-2.01,-.34,t);
  const phase=calm?.5:clamp((t+2.35)/8.34);
  show("peak",{top:k,sun:.79+.135*Math.sin(phase*4),yaw:mix(-.38,.387,phase),
    wave:calm?1.27:mix(-.19,1.87,phase),zoom:mix(1.136,.801,phase),y:tall?.412:.493},
    {light:.82,bloom:.297,white:calm?0:.513*(1-soft(-2.13,-1.34,t))});
  p.gradient([[.33,0],[.65,.397],[.79,.93],[1,1]]);
  const a=soft(-.77,.16,t);
  p.layer(a,()=>{
    p.type(.5,tall?.538:.51,"Ascent",tall?.14:.143,{weight:510});
    p.prose(.5,tall?.611:.637,"Education + entertainment",tall?.044:.045,{color:gold,max:.83});
  });
  if(t>0){
    const things=[["Films",3],["Games",5],["Instruments",6],["Simulations",8]];
    for(let i=0;i<4;i++){
      const [thing,at]=things[i],v=soft(-.25,.285,word(at));
      const x=tall?.289+i%2*.421:.227+i*.182;
      const y=tall?.688+.049*Math.floor(i/2):.737;
      p.layer(v,()=>{
        p.star(x-(tall?.136:.066),y,.0089,gold,.82);
        p.prose(x,y,thing,tall?.039:.034,{color:milk,max:tall?.286:.133});
      });
    }
  }
}

function change(f,p,show){
  const {tall,word,local:s}=f;
  const again=word(3)>=0,speed=again?.824:1;
  const x=tall?.5:.683,y=tall?.43:.452,r=tall?.334:.306;
  const elapsed=again?Math.max(0,word(3))*2.312:s*3.93;
  const q=flight(f,p,show,speed,elapsed,{x,y,r});
  const tx=tall?.5:.244,ty=tall?.694:.399;
  p.type(tx,ty,again?"An ellipse.":"A circle.",.071,{max:tall?.82:.37});
  const k=soft(-.09,.238,word(3));
  const below=tall?.751:.544;
  p.label(tx,below,"Speed  "+mix(1,.824,k).toFixed(2)+" ×",{color:ice,max:tall?.62:.35});
  const width=(tall?.494:.383)*p.M/p.W;
  const v=below+.044*p.M/p.H;
  p.line([[tx-width/2,v],[tx+width/2,v]],blue,.0037,.48);
  p.line([[tx-width/2,v],[tx+width*(.33-.42*k),v]],gold,.0051,1);
  p.dot(tx+width*(.33-.42*k),v,.011,gold);
  mark(f,p);
}

function works(f,p,show){
  const {tall,key,local:s,word,calm}=f;
  const create=key==="create";
  show("peak",{top:1,sun:.7,yaw:.37+.048*(calm?0:f.since("share")),zoom:.933,y:.511},{light:.34,bloom:.21});
  p.gradient([[0,.56],[.46,.65],[.74,.94],[1,1]]);
  mark(f,p);
  if(!create){
    p.label(.5,tall?.213:.185,"New playlist",{color:gold});
    p.type(.5,tall?.282:.284,"Pocket astronomy",tall?.071:.076,{max:.844});
    const rows=["Throw a Moon","The rings of Saturn","First light"];
    for(let i=0;i<3;i++){
      const k=calm?1:out(i*.157,.66+i*.157,s);
      const y=(tall?.401:.427)+i*(tall?.112:.126);
      const width=tall?.83:.497;
      const x=.5+.117*(1-k);
      p.layer(k,()=>{
        p.box(x,y,width,tall?.097:.109,"#0a1a33df","#a9d8ff64",.023);
        const mid=x-width*.395;
        p.dot(mid,y,.044,["#1c5497","#643e23","#194856"][i]);
        if(i===1){
          p.point(mid,y,1,1,-.34,c=>{
            c.strokeStyle=gold;c.lineWidth=.004;c.beginPath();c.ellipse(0,0,.053,.015,0,0,tau);c.stroke();
          });
          p.dot(mid,y,.023,gold);
        }else if(!i){halo(p,mid,y,.029,1,ice,{width:.002});p.dot(mid,y,.012,blue);p.dot(mid,y-.029*p.M/p.H,.006,gold)}
        else p.star(mid,y,.033,gold,.94);
        p.prose(x-width*.268,y,rows[i],tall?.042:.036,{align:"left",max:width*.626});
        const selected=soft(.06,.45,word(4)-i*.146);
        if(selected>0)check(p,x+width*.409,y,.021,selected);
      });
    }
  }else{
    const paper=tall?.803:.476;
    p.label(.5,tall?.207:.177,"Publish a work",{color:gold});
    p.type(.5,tall?.276:.275,"Throw a Moon",.078);
    const results=[["Public source",4],["Sign the files",7],["Publish on Ascent",11]];
    for(let i=0;i<results.length;i++){
      const [label,j]=results[i];
      const y=(tall?.401:.413)+i*(tall?.112:.139);
      const pct=soft(-.069,.526,word(j));
      p.box(.5,y,paper,tall?.095:.114,pct>.1?"#104064ea":"#0a183199",pct>.1?"#98deebcb":"#aacdee61",.017);
      const left=.5-paper*.411;
      p.prose(left,y,label,tall?.046:.038,{align:"left",max:paper*.731,color:pct>.19?milk:dim});
      const x=.5+.398*paper;
      if(pct>0)check(p,x,y,.027,pct);else halo(p,x,y,.024,.98,dim,{width:.00143,alpha:.6});
      if(i<2)p.line([[left,y+(tall?.049:.058)],[left,y+(tall?.065:.081)]],gold,.002,.59);
    }
  }
}

function direct(f,p,show){
  if(["thrower","drop","escape","hold","learn"].includes(f.key))throwScene(f,p,show);
  else if(f.key==="world")mountain(f,p,show);
  else if(f.key==="pick")change(f,p,show);
  else if(f.key==="share"||f.key==="create")works(f,p,show);
  else{
    flight(f,p,show,1,f.local*1.36,{y:.438,r:f.tall?.402:.346});
    signature(f,p,{title:"Ascent",desc:"Learn by playing.",rest:4.25,
      extra(){p.label(.5,.701,"bitsperity on Umbrel",{color:dim})}});
    if(f.left>4.25)mark(f,p);
  }
}

await play(score,{orbit:orbitSet,peak:crystal},direct,{
  experiment:launchRoom,
  notes:"The model uses one planet, a sideways launch, no atmosphere and a moon of negligible mass. Gravity bends its path. Speeds are relative to circular speed at the launch point. The examples of a work and a playlist are illustrative.",
});
