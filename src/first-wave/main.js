import score from "./score.json";
import { play } from "../../shared/light/player.js";
import { clamp, mix, ease, soft, out, tau, pi } from "../../shared/light/scene.js";
import { dim, blue, gold, ice, milk, sunset, life, signature } from "../../shared/light/ink.js";
import { mark, halo, check, lineBetween } from "../../shared/light/marks.js";
import { map, marker } from "../../shared/light/map.js";
import { library } from "../../shared/light/library.js";
import { night } from "../../shared/light/sky.js";
import { admissions } from "../../shared/light/tickets.js";
import { release, seconds, claimed } from "../../shared/light/release.js";
import { swell } from "./swell.js";

function noon(f,p,show){
  const {tall,t,local:s,calm}=f;
  const elapsed=clamp(t-release,0,seconds),available=100-claimed(t);
  const x=tall?.5:.758,y=tall?.616:.412,u=tall?.041:.073;
  const clock=f.key==="clock";
  const on=clock?1:soft(4.61,5.189,t);
  const later=clock?soft(.441,1.838,s):0;
  if(!clock){
    const size=tall?.843:Math.min(1.02,.58*f.a);
    show("tickets",{t,calm,x:tall?.5:.325,y:tall?.315:.487,size,
      angle:calm?.043:.064-.094*soft(.803,4.291,s)},{light:.961,bloom:.246});
  }else show("night",{amount:.913,color:"#143861",x:tall?.5:.325,y:tall?.315:.487,glint:.117});
  p.gradient([[0,0],[tall?.409:.49,0],[tall?.62:.726,.479],[1,.646]],tall);
  p.layer(on,()=>{
    const cx=tall?.5:.313,cy=tall?.312:.448,r=tall?.251:.287;
    p.dot(cx,cy,r,"#030e25",.653);
    halo(p,cx,cy,r,1,blue,{width:.0019,alpha:.619});
    halo(p,cx,cy,r*.862,1,gold,{width:.0021,alpha:.71});
    const angle=(calm?Number(later>.5):later)*pi;
    p.point(cx,cy,r,r,0,c=>{
      for(let j=0;j<60;j++){
        c.fillStyle=j%5?"#97b5ced0":"#ffcf84";
        c.fillRect(j%5?-.004:-.009,-.971,j%5?.008:.018,j%5?.059:.111);
        c.rotate(tau/60);
      }
      c.lineCap="round";
      for(const [a,d,w,color] of [[angle/12,.49,.047,gold],[angle,.741,.027,milk]]){
        c.save();c.rotate(a);c.beginPath();c.moveTo(0,.086);c.lineTo(0,-d);
        c.strokeStyle=color;c.lineWidth=w;c.stroke();c.restore();
      }
    });
    halo(p,cx,cy,r*.83,angle/tau,ice,{width:.0131,alpha:.71});
    p.dot(cx,cy,.021,gold);p.dot(cx,cy,.011,"#0e2141");
    p.label(cx,cy+(tall?.178:.351),later>.73?"Your break  /  12:30 PM":"Noon",{size:tall?.036:.031,color:later>.73?milk:gold});
  });
  const col=available?gold:sunset;
  p.type(x,y,String(available),tall?.153:.179,{color:col});
  p.prose(x,y+u*1.831,available?"free tickets left":"tickets left",tall?.048:.043,{color:milk,max:tall?.831:.381});
  const time="12:00:0"+Math.floor(elapsed)+" PM";
  p.label(x,y+u*3.48,time,{size:tall?.043:.035,color:ice});
  if(!calm){
    const a=elapsed/seconds;
    const w=tall?.566:.252;
    p.line([[x-w/2,y+u*2.731],[x+w/2,y+u*2.731]],blue,.003,.34);
    p.line([[x-w/2,y+u*2.731],[x+w*(a-.5),y+u*2.731]],col,.004);
    p.star(x+w*(a-.5),y+u*2.731,.017,col,1-on);
  }
  if(clock&&!calm)p.veil(.44*ease(3.558,3.951,s));
}

function crest(f,p,show){
  const {tall,local:s,calm}=f;
  const advance=calm?.66:ease(-.332,3.18,s);
  const x=tall?.5:.745;
  if(s<3.521){
    const t=advance;
    show("tide",{pos:[mix(4.004,tall?3.47:5.362,t),mix(.795,2.652,t),mix(6.546,tall?10.491:10.367,t)],
      aim:[.121,2.437,0],x:mix(.51,tall?.47:.342,t),y:mix(.561,tall?.347:.507,t),
      angle:tall?43:41,roll:mix(-.143,.029,t),rise:mix(.73,1,t)},{light:.813,bloom:.262});
    p.layer(soft(.418,1.302,s),()=>{
      p.gradient([[0,0],[tall?.411:.449,.016],[tall?.617:.728,.713],[1,.869]],tall);
      p.emblem("Wave",x,tall?.564:.264,tall?.066:.072);
      p.type(x,tall?.659:.46,"Wave",.124,{max:tall?.889:.439});
      p.prose(x,tall?.742:.609,"Society",tall?.052:.047,{color:ice});
    });
    p.veil(.73*soft(3.22,3.533,s));
  }else{
    show("night",{color:"#143754"});
    const q=calm?1:ease(3.486,6.311,s);
    const y=tall?.454:.438;
    const loc=map(p,.5,y,1.022,1.135,mix(.611,1.576,q),mix(-.431,-.117,q));
    marker(p,loc,q,{r:tall?.027:.024});
    p.gradient([[0,.773],[.36,.097],[.53,.039],[.783,.651],[1,.832]]);
    mark(f,p);
    const a=soft(4.281,4.862,s);
    p.layer(a,()=>{
      p.box(.5,.639,tall?.792:.427,.168,"#07172df5","#83baa4ae");
      p.type(.5,.608,"Library roof",.063,{max:tall?.733:.391});
      p.prose(.5,.677,"Who gets to see Saturn?",tall?.042:.036,{color:ice,max:tall?.72:.399});
    });
    p.veil(.733*(1-soft(3.51,3.824,s)));
  }
}

function issue(f,p,show){
  const {tall}=f;
  show("night",{amount:.369,x:.63,y:.28,color:"#0b4855"});
  mark(f,p);
  p.label(.93,tall?.082:.083,"Library roof",{color:ice,align:"right"});
}

function language(f,p,show){
  issue(f,p,show);
  const {tall,calm}=f;
  const t=f.since("words");
  const highlight=calm?Number(t>.827):soft(.589,1.749,t);
  const y=tall?.33:.316,dy=tall?.081:.116;
  p.label(.5,y-dy*1.27,"Proposal 1",{color:gold,size:tall?.036:.029});
  const phrase=calm?1:soft(-3.304,-2.085,t);
  p.type(.5,y,"Release all tickets",tall?.087:.083,{max:tall?.855:.793,alpha:phrase});
  const width=tall?.412:.273;
  const newY=y+dy;
  p.layer(soft(.446,.784,t),()=>{
    p.box(.5-.5*width*(1-highlight),newY,width*highlight,tall?.071:.104,ice,"",.009);
  });
  p.type(.5,newY,"at noon.",tall?.087:.083,{alpha:calm?1:soft(-2.328,-1.318,t)});
  if(highlight>0){
    p.layer(1,()=>{
      p.c.beginPath();p.c.rect((.5-width/2)*p.W,(newY-.066)*p.H,width*highlight*p.W,.132*p.H);
      p.c.clip();p.type(.5,newY,"at noon.",tall?.087:.083,{color:"#082d38",glow:0});
    });
  }
  const q=soft(1.616,2.413,t);
  p.layer(q,()=>{
    const lineY=tall?.586:.609;
    lineBetween(p,[.5,newY+(tall?.034:.064)],[.5,lineY-.048],calm?1:q,ice,{arc:0});
    p.label(.5,lineY,"Objection",{size:tall?.036:.028,color:ice});
    p.type(.5,lineY+(tall?.072:.091),"I’m on shift until five.",tall?.064:.055,{max:tall?.887:.673});
  });
}

// Every ticket stays visible. During the revision exactly fifty move
// to the evening release. The support shown belongs to a version.
function ticketRows(p,x,y,n,wrap,step,tone,offset=0,alpha=1){
  const u=p.M/p.W,v=p.M/p.H;
  p.layer(alpha,()=>{
    for(let i=0;i<n;i++){
      const j=i+offset;
      const a=x+(j%wrap-(wrap-1)/2)*step*u;
      const b=y+Math.floor(j/wrap)*step*.639*v;
      p.box(a,b,step*.86*u,step*.511*v,tone,"",step*.076);
      p.line([[a+step*.174*u,b-step*.201*v],[a+step*.174*u,b+step*.201*v]],"#071936",step*.043,.773);
    }
  });
}

function versions(f,p,show){
  issue(f,p,show);
  const {tall,calm,local:s}=f;
  if(f.key==="split"){
    const q=calm?Number(s>1.349):ease(.639,2.567,s);
    const y=tall?.373:.324,step=tall?.039:Math.min(.069,f.a*.042),wrap=10;
    const dy=step*.639*p.M/p.H;
    p.type(.5,tall?.207:.193,"Two release times",tall?.07:.069,{max:.862});
    const dx=(tall?.231:.245)*(calm?q:ease(.531,1.779,s));
    ticketRows(p,.5-dx,y,50,wrap,step,gold);
    const v=y+dy*5*(1-(calm?q:ease(1.535,2.419,s)));
    ticketRows(p,.5+dx,v,50,wrap,step,gold);
    ticketRows(p,.5+dx,v,50,wrap,step,ice,0,q);
    for(let j=0;j<2;j++){
      const x=.5+(j?dx:-dx),color=j?ice:gold;
      const alpha=soft(j?3.286:1.858,j?3.979:2.601,s);
      p.layer(alpha,()=>{
        p.type(x,tall?.573:.668,"50",tall?.099:.084,{color});
        p.prose(x,tall?.652:.757,j?"8 PM":"Noon",tall?.054:.044);
      });
    }
  }else{
    const c=tall?.272:.264,step=tall?.036:Math.min(.055,f.a*.041),y=tall?.352:.316;
    const gap=step*.639*p.M/p.H;
    p.type(.5,.188,"Which version?",.069);
    for(let j=0;j<2;j++){
      const x=j?1-c:c;
      p.label(x,.275,"Proposal "+(j+1),{color:j?ice:gold,size:tall?.032:.03});
      ticketRows(p,x,y,j?50:100,10,step,gold);
      if(j)ticketRows(p,x,y+5*gap,50,10,step,ice);
      p.prose(x,y+gap*10+(tall?.044:.028),j?"Noon and 8 PM":"Noon only",tall?.048:.045,{max:tall?.415:.41});
    }
    const a=soft(1.48,2.3,s);
    p.layer(a,()=>{
      const u=tall?.692:.768;
      const x=tall?.5:1-c;
      p.box(x,u,tall?.869:.445,tall?.093:.086,"#0a403f","#57f6cdbd",.031);
      check(p,x-(tall?.346:.182),u,.021,a);
      p.prose(x+(tall?.038:.021),u,"Library volunteers back 2",tall?.0475:.038,
        {color:ice,max:tall?.676:.341});
    });
  }
}

function trial(f,p,show){
  const {tall,local:s,calm,travel}=f;
  show("roof",{pos:[14.55-6.994*travel,9.43-1.42*travel,21.884-5.67*travel],target:[0,2.613,0],
    angle:tall?43:36,x:tall?.5:.704,y:tall?.351:.47,dark:.273+.51*travel,lamp:.259,
    yaw:.33,alt:.37,open:.389+.61*travel,filled:true},{light:.91,bloom:.39});
  p.gradient([[0,tall?.57:.883],[tall?.335:.384,tall?.042:.799],[tall?.61:.718,tall?.828:.071],[1,tall?.936:0]],tall);
  mark(f,p);
  const x=tall?.5:.26,y=tall?.511:.239;
  const time=calm?Number(s>3.417):soft(2.329,4.466,s);
  const w=tall?.647:.33;
  p.label(x,y,"Library commitment",{color:ice});
  p.type(x,y+(tall?.061:.096),"One week",tall?.081:.077,{max:tall?.781:.42});
  p.prose(x,y+(tall?.124:.182),"Try both release times.",.043,{color:milk,max:tall?.827:.413});
  const v=y+(tall?.19:.293);
  p.line([[x-w/2,v],[x+w/2,v]],blue,.003,.434);
  p.line([[x-w/2,v],[x+w*(time-.5),v]],ice,.004);
  for(let i=0;i<=7;i++){
    const u=i/7,xx=x+(u-.5)*w;
    p.dot(xx,v,.0088,time>=u?ice:"#5d7387");
    if(i===7&&time>.966)check(p,xx,v,.027,1);
  }
  if(!calm)p.star(x+w*(time-.5),v,.025,ice);
  const q=soft(3.627,4.39,s);
  p.layer(q,()=>{
    p.prose(x,tall?.776:.676,"Report filed",tall?.047:.042,{color:ice});
    if(!tall)p.label(x,.748,"50 tickets at each release",{color:dim});
  });
}

function friday(f,p,show){
  const {tall,local:s,calm}=f;
  if(s<3.278){
    const entry=calm?1:ease(.417,1.773,s),through=calm?0:ease(2.667,3.376,s);
    show("tickets",{t:f.motion,calm,mode:"one",size:(tall?.746:.866)*(.27+.73*entry)+through*4.31,
      x:mix(.533,.751,through),y:mix(.471,.505,through),angle:calm?.043:.036-.396*(1-entry)},
      {light:.941,bloom:.329,white:.536*through});
    const a=1-soft(2.457,2.781,s);
    p.label(.5,tall?.217:.141,"Friday   /   8:01 PM",{color:ice,size:tall?.051:.038,alpha:a});
    p.type(.5,tall?.697:.764,"A place for you.",tall?.089:.073,{max:.861,alpha:a*soft(1.39,2.283,s)});
  }else{
    const u=calm?.52:soft(3.313,7.931,s);
    show("roof",{pos:[-5.62+u*1.241,3.32+u*.623,6.54+u*2.844],target:[-.49,3.61,0],angle:tall?49:37,
      yaw:.07,alt:.438,open:1,filled:true,dark:.99,sparks:.61,rise:1,lamp:.38,y:.466},
      {light:.967,bloom:.397,white:calm?0:.318*(1-soft(3.266,3.684,s))});
    signature(f,p,{rest:3.298});
  }
}

function direct(f,p,show){
  switch(f.key){
    case "free":case "clock":return noon(f,p,show);
    case "issue":return crest(f,p,show);
    case "draft":case "words":return language(f,p,show);
    case "split":case "agree":return versions(f,p,show);
    case "offer":return trial(f,p,show);
    case "seat":return friday(f,p,show);
  }
}

await play(score,{tickets:admissions,night,tide:swell,roof:library},direct,{
  notes:"The ticket release and the library’s decision happen outside Wave. Wave lets people discuss a public issue, compare proposals, show support for a version and follow a commitment. Support by a group is not an election. Wave is an early release. What you publish is public and carries your key.",
});
