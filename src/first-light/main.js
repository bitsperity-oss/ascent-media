import score from "./score.json";
import { play } from "../../shared/light/player.js";
import { clamp, mix, ease, out, soft, pi, tau } from "../../shared/light/scene.js";
import { blue, gold, dim, milk, ice, life } from "../../shared/light/ink.js";
import { halo, check, lineBetween } from "../../shared/light/marks.js";
import { family, relayNetwork, toolsAtHome } from "../../shared/light/constellation.js";
import { bitcoin } from "../../shared/light/drawing.js";
import { library } from "../../shared/light/library.js";
import { saturnSet } from "../../shared/light/saturn.js";
import { spindle } from "../../shared/light/spindle.js";
import { drive } from "../../shared/light/drive.js";
import { flight, orbitSet } from "../../shared/light/orbit.js";

function firstLook(f,p,show){
  const {tall,t,local:s,key,travel,calm}=f;
  if(key==="saturn"){
    const wide=ease(.03,3.54,t),glance=calm?.817:wide;
    const edge=calm?.493:mix(1.74,.436,ease(2.128,4.563,t));
    const r=mix(tall?.466:.579,.181,glance);
    const y=mix(.591,.5,glance);
    show("saturn",{r,roll:mix(.312,.21,glance),tilt:.324+.026*glance,phase:.21+.11*glance,
      x:mix(tall?.517:.601,.5,glance),y,eye:edge,frost:1.689*(1-glance),
      reticle:.245*glance,drift:.651*glance},{light:.883,bloom:.348});
    const label=life(t,.096,2.695,.326);
    p.label(tall?.5:.127,tall?.161:.15,"Saturn",{size:tall?.048:.033,color:milk,alpha:label});
    if(!calm)p.veil(.549*soft(4.637,4.919,t));
  }else if(key==="roof"){
    const u=calm?.58:soft(.024,3.42,s);
    show("roof",{built:0,pos:[mix(1.51,7.1,u),mix(-1.6,10.05,u),mix(19.68,30.77,u)],
      target:[0,mix(-1.695,.38,u),mix(8.017,.65,u)],y:tall?.452:.389,
      angle:mix(tall?57:47,tall?43:36,u),dark:mix(.276,.153,u),roll:mix(-.053,0,u)},{light:.921,bloom:.351});
    if(!calm)p.veil(.448*(1-soft(.0,.195,s)));
  }else{
    const u=calm?.39:ease(.06,4.812,s);
    const form=calm?Number(s>1.91):ease(.781,3.731,s);
    show("roof",{pos:[mix(7,-4,u),mix(10,4.24,u),mix(30.76,tall?18.88:17.751,u)],
      target:[0,mix(.38,2.47,u),mix(.65,0,u)],built:form,dark:mix(.153,.916,u),
      y:mix(tall?.452:.389,tall?.481:.476,u),angle:mix(tall?43:36,tall?38:35,u),open:0,yaw:-.847,draft:1,
      sparks:calm?.28:soft(.34,1.565,s)*(.971+.446*u),lamp:.053},
      {light:.88,bloom:.407,white:calm?0:.337*soft(4.383,4.633,s)});
    const question=soft(1.966,2.616,s)*(1-soft(4.129,4.568,s));
    if(tall)p.headline(.5,.197,["A public","observatory?"],{size:.073,alpha:question});
    else p.type(.5,.148,"A public observatory?",.065,{alpha:question});
  }
}

function brand(f,p,app,area,act,detail){
  const {tall,local:s,calm}=f;
  const x=tall?.5:.276;
  const q=calm?1:out(-.07,.493,s);
  const titleY=tall?.559:.379;
  p.layer(q,()=>{
    p.emblem(app,x,tall?.472:.222,tall?.058:.067);
    p.type(x,titleY+.029*(1-q),app,tall?.092:.119,{max:tall?.868:.46});
    p.prose(x,tall?.638:.517,area,tall?.05:.044,{color:gold,max:tall?.835:.437});
    p.prose(x,tall?.712:.647,act,tall?.044:.039,{color:milk,max:tall?.844:.432,alpha:soft(.285,.857,s)});
  });
  if(detail)detail();
}

function roles(f,p,show){
  const {tall,key,travel,local:s,calm}=f;
  const x=tall?.5:.721,y=tall?.251:.451;
  if(key==="society"){
    const q=calm?.65:ease(.026,3.47,s);
    show("roof",{pos:[mix(-7,-3.6,q),mix(58.1,36.4,q),mix(17.2,12.23,q)],target:[0,0,0],angle:tall?51:41,
      roll:.292-q*.126,x,y,built:0,dark:.922},{light:.67,bloom:.302});
    if(tall)p.gradient([[0,.1],[.239,.16],[.492,.91],[1,.977]]);
    else p.gradient([[0,.97],[.39,.866],[.68,.243],[1,.13]],false);
    brand(f,p,"Wave","Society","Decide how to share the roof.",()=>{
      p.light(x,y,.132,ice,.387);
      halo(p,x,y,.048+.067*q,1,ice,{width:.003,alpha:.7});
      p.dot(x,y,.018,ice);
      const points=[[.167,.095],[-.195,.021],[-.028,-.166],[.08,.136]];
      for(let j=0;j<4;j++){
        const [u,v]=points[j],start=[x+u,y+v],m=soft(.06+j*.126,1.686+j*.262,s);
        lineBetween(p,start,[x,y],m,ice,{arc:.042,width:.0022});
        p.dot(...start,.0093,milk);
      }
    });
  }else if(key==="economy"){
    show("drive",{x,y,r:tall?.231:.309,solo:true,angle:.093+travel*.671,tilt:.379,yaw:-.65+.74*travel,
      bright:.311},{light:1.03,bloom:.377});
    brand(f,p,"Horizon","Economy","Find and fund a maker.");
    const q=soft(1.323,2.713,s);
    if(q>0){
      const k=calm?.73:.366+q*.359;
      const back=tall?.198:.243;
      const x0=x+back*(p.M/p.W)*Math.sin(tau*k),y0=y+back*(p.M/p.H)*Math.cos(tau*k);
      bitcoin(p,x0,y0,.042+.024*q,q);
    }
  }else{
    const u=calm?1:Math.max(0,s)*1.99;
    flight(f,p,show,1,u,{x,y,r:tall?.235:.293,sun:.406,guide:false});
    brand(f,p,"Ascent","Education + entertainment","Play with an idea.");
  }
}

function payment(f,p,show){
  const {tall,local:s,word,calm}=f;
  const progress=calm?Number(s>1.53):soft(.383,2.529,s);
  const start=[tall?.195:.196,tall?.43:.463],end=[tall?.82:.791,tall?.43:.463];
  const r=tall?.104:.148;
  show("drive",{x:end[0],y:end[1],r,angle:.643*progress+.21,tilt:.23,yaw:-.31,bright:.489*progress},
    {light:1,bloom:.306});
  p.emblem("bitsperity",...start,r*.837,1,false);
  const by=tall?.539:.68;
  p.prose(start[0],by,"You",.046);
  p.prose(end[0],by,"Maker",.046);
  lineBetween(p,start,end,1,blue,{arc:.074,alpha:.364,head:false});
  lineBetween(p,start,end,progress,gold,{arc:.074,alpha:.918,width:.00286,head:false});
  const u=mix(start[0],end[0],progress),v=mix(start[1],end[1],progress)-Math.sin(progress*pi)*.074;
  bitcoin(p,u,v,mix(.089,.053,progress),soft(.02,.376,s)*(1-soft(2.598,2.951,s)));
  p.type(.5,tall?.238:.178,"Bitcoin",tall?.087:.081,{color:gold});
  if(progress>.87)check(p,end[0],end[1],.049,soft(.87,1,progress));
}

function last(f,p,show){
  const {tall,local:s,calm}=f;
  const q=calm?1:ease(-.15,1.93,s);
  const zoom=calm?.74:soft(0,3.271,s);
  show("roof",{pos:[mix(6,-2,zoom),mix(6.915,4.213,zoom),mix(20.24,10.48,zoom)],
    target:[0,3.187,0],open:.89+.11*q,dark:.974,alt:.438,yaw:.246,lamp:.416+.22*q,filled:true,
    sparks:calm?.226:.76,rise:1,y:.484,angle:tall?43:36},{light:.971,bloom:.419});
  const a=soft(2.113,2.92,s);
  p.layer(a,()=>{
    p.gradient([[0,.81],[.4,.74],[1,.95]]);
    p.emblem("bitsperity",.5,tall?.295:.244,.114,1,false);
    p.type(.5,tall?.437:.425,"bitsperity",tall?.072:.074);
    p.type(.5,tall?.531:.575,"First Light",tall?.136:.154,{color:gold});
    p.prose(.5,tall?.676:.76,"Five apps. One neighborhood.",tall?.047:.039);
  });
}

function direct(f,p,show){
  if(["saturn","roof","ask"].includes(f.key))firstLook(f,p,show);
  else if(f.key==="family")family(f,p,show,f.local);
  else if(["society","economy","learn"].includes(f.key))roles(f,p,show);
  else if(f.key==="nostr")relayNetwork(f,p,show);
  else if(f.key==="home")toolsAtHome(f,p,show);
  else if(f.key==="pay")payment(f,p,show);
  else last(f,p,show);
}
await play(score,{saturn:saturnSet,roof:library,star:spindle,drive,orbit:orbitSet},direct,{
  notes:"The observatory is an example of how five apps can fit together. An app only sees messages from relays it reads. Publishing to one does not automatically copy a message everywhere. A payment is a separate choice.",
});
