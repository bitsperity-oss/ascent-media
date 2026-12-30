import { tau, mix, clamp, ease, soft, out, pi } from "./scene.js";
import { blue, gold, dim, milk, ice } from "./ink.js";
import { lineBetween, check, halo, sign } from "./marks.js";

const apps=["Ascent","Wave","Beacon","Moonstone","Horizon"];
export function family(f,p,show,s,opts={}){
  const {tall,calm}=f;
  const {x=.5,y=tall?.366:.333,title="bitsperity",sub="",expand=true}=opts;
  const q=calm?1:ease(-.02,1.22,s);
  const a=calm?1:soft(.647,1.19,s);
  const flourish=calm?0:Math.sin(q*pi);
  const r=mix(.156,.158,q);
  show("star",{x,y,r:mix(.416,r,q),t:f.motion*1.27,light:.443,
    strength:.68+flourish*.87,yaw:(1-q)*1.458,spin:-.78*(1-q),twist:flourish*.25,
    sparks:.56+flourish*1.07,form:q*.793,ring:q*1.311},
    {light:.941,bloom:.348,white:.181*flourish});
  p.layer(a,()=>{
    p.type(x,tall?.509:.572,title,tall?.112:.121,{weight:510,max:.893});
    if(sub)p.prose(x,tall?.593:.703,sub,tall?.042:.036,{color:gold,max:.86});
  });
  if(expand){
    const labels=["Moonstone","Beacon","Wave","Horizon","Ascent"];
    const step=tall?.159:.109;
    for(const [i,name] of labels.entries()){
      const progress=calm?1:out(1.158+i*.136,2.025+i*.136,s);
      const xx=x+step*(i-2)*progress,yy=mix(y,tall?.669:.73,progress);
      const swing=(-.057+.026*i)*Math.sin(progress*pi);
      p.layer(soft(.01,.83,progress),()=>{
        p.emblem(name,xx+swing,yy,(tall?.057:.048)*progress);
      });
    }
  }
}

export function relayNetwork(f,p,show,{last=false}={}){
  const {tall,calm,local:s,word}=f;
  const spread=tall?.331:.307,center=tall?.45:.428;
  const radius=tall?Math.min(.245,.264/f.a):.283;
  const dots=apps.map((app,i)=>{
    const a= i/5*tau-pi/2;
    const small=calm?0:.011*Math.sin(f.motion*.916+i*.682);
    return {app,x:.5+spread*Math.cos(a)+small,y:center+Math.sin(a)*radius+small*.571};
  });
  const start=last?0:1.04;
  const echo=soft(start-.27,start+.45,s);
  const glint=calm?.0:Math.exp(-((s-(last?2.36:2.705))**2)*4.76);
  show("star",{x:.5,y:center,r:0,t:f.motion*.69,sparks:.27+.76*glint,form:.09,light:.193},
    {bloom:.28,light:.72});
  const handover=last?soft(3.21,4.027,s):0;
  p.layer(1-handover,()=>{
    const motion=calm?1:soft(0,.84,s);
    for(let i=0;i<5;i++){
      const origin=dots[i];
      for(const delta of (i===1||i===4?[1,2]:[1])){
        const to=dots[(i+delta)%5];
        const phase=calm?.5:((s*.44+i*.432+delta*.22)%1.21);
        const a=[origin.x,origin.y],b=[to.x,to.y],arc=-.075*Math.sin(i+delta);
        lineBetween(p,a,b,1,blue,{width:.00137,alpha:.594*motion*echo,arc,head:false});
        lineBetween(p,a,b,phase,gold,{arc,width:.003,alpha:.847*echo,trail:.17});
      }
    }
    for(const [j,{app,x,y}] of dots.entries()){
      const q=calm?1:out(.04*j,.697+.077*j,s);
      p.emblem(app,mix(.5,x,q),mix(center,y,q),(tall?.071:.065)*q,q);
    }
    p.light(.5,center,tall?.246:.239,blue,.143+.06*glint);
    p.dot(.5,center,tall?.161:.15,"#071128",.78*echo);
    if(!last)p.type(.5,center-.003,"?",.12,{color:gold,alpha:1-echo});
    p.type(.5,center-.006,"Nostr",tall?.079:.081,{alpha:echo});
    p.label(.5,tall?.773:.779,"Open protocol",{color:ice,alpha:echo});
  });
  if(last&&handover>0){
    p.layer(handover,()=>{
      const y=tall?.397:.406;
      p.type(.5,y-.163,"The roof is open.",tall?.078:.087);
      sign(p,.5,y,.319,calm?1:out(3.296,4.263,s));
      p.label(.5,y+.105,"Maya  ·  7a42 … c9b1",{color:dim});
      const q=soft(4.23,4.77,s);
      check(p,.5,y+.215,.04,q);
      p.prose(.5,y+.312,"Signature verified",tall?.043:.038,{alpha:q,color:ice});
    });
  }
}

export function toolsAtHome(f,p,show){
  const {word,local:s,tall,calm}=f;
  const arrive=calm?1:out(-.07,.62,s);
  const beam=soft(-.195,.35,word(7));
  const map=tall?[[.5,.247],[.5,.568]]:[[.268,.372],[.732,.372]];
  const distance=tall?.103:.156;
  show("star",{x:.5,y:.451,r:0,t:f.motion*.73,sparks:.118,form:.05,light:.274},{light:.73,bloom:.38});
  p.layer(arrive,()=>{
    const [x,y]=map[0];
    p.emblem("Moonstone",x,y,(tall?.104:.114)*arrive);
    p.type(x,y+distance,"Moonstone",tall?.065:.071);
    p.prose(x,y+distance+(tall?.057:.09),"Keep your signing key.",tall?.043:.036,{color:gold,max:tall?.82:.421});
  });
  p.layer(beam,()=>{
    const [x,y]=map[1];
    if(!tall)lineBetween(p,[.38,.372],[.634,.372],out(-.18,1.086,word(7)),ice,{arc:.039,trail:.381});
    p.emblem("Beacon",x,y,(tall?.104:.114)*(.85+.15*beam));
    p.type(x,y+distance,"Beacon",tall?.065:.071);
    p.prose(x,y+distance+(tall?.057:.09),"Keep signed messages.",tall?.043:.036,{color:ice,max:tall?.82:.421});
  });
  if(!tall){
    const a=1-soft(-.45,.086,word(7));
    p.layer(a,()=>{
      sign(p,.731,.38,.323,clamp((s-.46)/1.411));
      p.label(.731,.548,"Signature only",{color:gold});
    });
  }
}
