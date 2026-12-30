import score from "./score.json";
import { play } from "../../shared/light/player.js";
import { clamp, mix, ease, soft, out, tau, pi } from "../../shared/light/scene.js";
import { mark, lineBetween, check, halo, action, sign } from "../../shared/light/marks.js";
import { blue, gold, dim, milk, ice, sunset, life, signature } from "../../shared/light/ink.js";
import { night } from "../../shared/light/sky.js";
import { library } from "../../shared/light/library.js";
import { opalSet } from "./opal.js";
import { cameo } from "./cameo.js";

// Fragments are typeset labels. They are never used as credentials.
const original="7a42 … c9b1",other="ba80 … 55da";
function twins(f,p,show){
  const {tall,key,t,word,local:s,calm}=f;
  const question=key==="trust",answer=key==="check";
  const lift=calm?Number(key!=="twins"):soft(3.41,4.693,t);
  const x0=tall?.263:.302,x1=1-x0;
  const y=mix(tall?.387:.385,tall?.311:.317,lift);
  const radius=tall?mix(.177,.133,lift):mix(.208,.142,lift);
  show("night",{amount:.644,x:.51,y:.474,color:"#18315b"});
  for(const [j,x] of [x0,x1].entries()){
    const arrive=calm?1:out(-.51+j*.939,.32+j*.996,t);
    const mid=mix(.5,x,arrive);
    const ok=answer?soft(1.079,2.411,s):0;
    p.layer(arrive*(1-(j?.526*ok:0)),()=>{
      const r=radius*(.75+.25*arrive);
      cameo(p,mid,y,r,f.motion,gold);
      p.type(mid,y+r*p.M/p.H+(tall?.053:.081),"Maya",tall?.071:.076,{max:tall?.358:.25});
      if(key!=="twins"){
        const on=key==="which"?soft(-.18,.387,word(j?6:0)):1;
        p.layer(on,()=>{
          p.prose(x,tall?.55:.643,j?"“We’re closed.”":"“Open tonight.”",tall?.046:.046,
            {max:tall?.413:.32,color:j?sunset:ice});
          if(answer){
            p.label(x,tall?.623:.729,j?other:original,{size:tall?.0315:.028,color:j?dim:ice});
            if(!j&&ok>.1)check(p,x+(tall?.174:.093),tall?.623:.729,.022,ok);
          }
        });
      }
    });
  }
  if(question){
    p.type(.5,tall?.714:.751,"Which Maya?",tall?.078:.073,{color:gold});
  }else if(answer){
    p.label(.5,tall?.172:.127,"Following  /  "+original,{color:gold,size:tall?.037:.029});
    p.prose(.5,tall?.736:.791,"Signature verified",tall?.045:.031,{color:ice,alpha:soft(2.4,2.88,s)});
  }else mark(f,p);
}

function identity(f,p,show){
  const {tall,word,local:s,calm}=f;
  const q=soft(1.336,2.669,s);
  const y=tall?.383:.409;
  show("night",{amount:.71,x:.5,y,color:"#173161",glint:f.calm?0:.18});
  const widths=tall?.299:.302;
  const points=[.5-widths,.5+widths];
  const r=tall?.112:.124;
  for(let i=0;i<2;i++){
    const name=i?"Ascent":"Wave",u=points[i];
    lineBetween(p,[.5,y],[u,y],calm?1:q,i?blue:ice,{arc:(i?.037:-.037),alpha:.71});
    p.layer(q,()=>{
      p.emblem(name,u,y,tall?.081:.073);
      p.prose(u,y+(tall?.094:.127),name,tall?.043:.036,{color:dim});
    });
  }
  cameo(p,.5,y,r,f.motion);
  p.type(.5,tall?.19:.149,"One identity on Nostr",tall?.068:.069,{max:.841});
  const k=soft(-.27,.45,word(8));
  p.layer(k,()=>{
    p.prose(.5,.628,"Maya’s public key",tall?.046:.036,{color:blue});
    p.label(.5,.72,original,{size:tall?.057:.046,color:gold,space:.003});
  });
}

function jewel(f,p,show){
  const {tall,key,word,local:s,calm,travel}=f;
  const protect=key==="opal";
  const q=protect?(calm?1:ease(-.15,1.803,s)):0;
  const x=mix(.5,tall?.5:.716,q),y=mix(tall?.369:.386,tall?.338:.454,q);
  const angle=calm?-.405:protect?mix(-.506,.556,q):mix(.3,-.506,travel);
  const yaw=protect?mix(.3,-.09,travel):mix(-.711,.317,travel);
  const r=tall?.279:.283;
  show("opal",{t:f.motion,tokenSize:mix(tall?1.433:1.55,.47,q),tokenAngle:angle,tokenYaw:yaw,shown:q,
    fade:soft(.1,.873,q),r,x,y,twist:.088+.097*travel,yaw:.335-.76*travel,lit:.798+.29*Math.sin(pi*q)},
    {light:.921,bloom:.348});
  if(!protect){
    mark(f,p);
    const signNow=soft(2.394,3.027,s);
    p.type(.5,tall?.552:.661,"Secret key",.064,{color:gold});
    sign(p,.5,tall?.663:.761,tall?.453:.357,calm?1:out(2.384,4.059,s));
    if(tall)p.label(.5,.744,"Signs your message",{color:ice,alpha:signNow});
  }else{
    p.layer(soft(.394,1.227,s),()=>{
      const xx=tall?.5:.263;
      p.type(xx,tall?.559:.385,"Moonstone",tall?.099:.1,{max:tall?.876:.416});
      p.prose(xx,tall?.652:.522,"Your identity at home.",tall?.046:.043,{color:gold,max:tall?.794:.412});
    });
  }
}

function access(f,p,show){
  const {tall,key,word,local:s,calm,travel}=f;
  if(key==="seal"){
    const pt=tall?[.5,.295]:[.241,.417];
    const dest=tall?[.5,.634]:[.764,.417];
    show("opal",{x:pt[0],y:pt[1],t:f.motion,r:tall?.152:.166,twist:-.105+.32*travel,
      yaw:mix(.632,-.37,travel),lit:.87});
    const q=calm?1:out(.114,2.016,s);
    lineBetween(p,pt,dest,q,ice,{arc:tall?0:.137,bend:tall?.22:0,trail:.471});
    p.emblem("Wave",...dest,tall?.081:.118);
    const near=soft(.98,1.617,s);
    p.layer(near,()=>{
      check(p,dest[0]+(tall?.102:.081),dest[1]+.027,.031,near);
      p.prose(dest[0],tall?.736:.658,"Signed message",.042,{color:ice,max:tall?.88:.337});
    });
    p.prose(pt[0],tall?.443:.658,"Secret key stays here",.042,{color:gold,max:tall?.821:.388,alpha:soft(1.853,2.372,s)});
    if(!tall)sign(p,.5,.372,.266,q);
    mark(f,p);
    return;
  }
  const revoked=key==="close";
  const q=revoked?1:soft(1.379,2.133,s);
  const allowed=revoked?1:soft(3.437,4.637,s);
  const cancel=revoked?soft(1.467,2.063,s):0;
  const hue=cancel>.51?sunset:ice;
  show("opal",{x:.5,y:.313,r:.51,t:f.motion,lit:.481,twist:-.156+.276*travel,yaw:.51-.49*travel,amount:.323},
    {light:.286,bloom:.18});
  p.veil(.549);mark(f,p);
  const y=tall?.289:.262;
  cameo(p,.5,y,.093,f.motion);
  p.type(.5,tall?.403:.441,"Maya",tall?.078:.066);
  p.prose(.5,tall?.474:.533,q<.43?"Create an identity":"Signing access",tall?.044:.036,{color:gold});
  p.layer(q,()=>{
    const right=tall?.719:.661,x=tall?.174:.323,lineY=tall?.583:.634;
    for(let i=0;i<2;i++){
      const app=i?"Ascent":"Wave",v=lineY+(tall?.103:.115)*i;
      p.box(.5,v,tall?.829:.473,tall?.086:.099,"#071731de","#b9cef34a");
      p.emblem(app,x,v,tall?.057:.039);
      p.prose(tall?.266:.371,v,app,tall?.043:.037,{align:"left"});
      if(i)p.label(right,v,"No access",{color:dim,size:tall?.031:.026});
      else if(allowed<.39)action(p,right,v,"Allow",gold,1,tall?.244:.113,tall?.037:.03);
      else if(revoked&&cancel<.52)action(p,right,v,"Revoke",sunset,1,tall?.244:.113,tall?.037:.03);
      else p.label(right,v,cancel>.52?"Revoked":"Allowed",{color:hue,size:tall?.032:.026});
    }
  });
}

function direct(f,p,show){
  if(["twins","which","trust","check"].includes(f.key))twins(f,p,show);
  else if(f.key==="name")identity(f,p,show);
  else if(["key","opal"].includes(f.key))jewel(f,p,show);
  else if(["choose","seal","close"].includes(f.key))access(f,p,show);
  else{
    show("roof",{pos:[-5+f.travel*2,3.31+1.46*f.travel,6.6+7.82*f.travel],
      target:[-.39,3.66,0],angle:f.tall?44:34,yaw:.07,alt:.438,open:1,filled:true,
      dark:.99,sparks:.61,rise:1,lamp:.38,y:.466},{light:.967,bloom:.397});
    signature(f,p,{rest:3.721});
  }
}

await play(score,{night,opal:opalSet,roof:library},direct,{
  notes:"The profile and abbreviated keys are illustrations. A Nostr client checks the signature with the full public key. A match links the post to the key you followed. It cannot establish the truth of a claim or a person’s legal identity. Revoking an app’s access stops future signing through that connection.",
});
