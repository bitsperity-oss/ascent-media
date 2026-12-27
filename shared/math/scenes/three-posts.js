import { landscape } from "../material/valley.js";
import { spaceFrame,delta3,shadow3,move3 } from "../models/space-frame.js";
import { gradient } from "../view/surface.js";
import { line,group,dot,polygon,label } from "../view/draw.js";
import { affineNet } from "../view/affine-net.js";
import { random } from "../core/numbers.js";

export function threePosts(){
  const sky=landscape();
  return function(ctx,p,[A,B,C],{turn=0,sheet=0,labels=1,ropes=1}={}){
    const rand=random(941),u=delta3(A,B),v=delta3(A,C);
    const c=spaceFrame({target:[3,2,1.52],center:[373,213],pitch:.28+.25*turn,yaw:.38+.23*turn,unit:67});
    const pins=[A,B,C],bases=pins.map(P=>shadow3(P,2));
    sky(ctx,760,400,"dawn",135);
    polygon(ctx,[[0,230],[156,221],[547,215],[760,186],[760,400],[0,400]],
      gradient(ctx.createLinearGradient(0,218,0,410),"#9caa74","#8c9452","#455639"));
    for(let i=0;i<1200;i++){
      const x=760*rand(),y=233+169*rand(),s=.5+(y-230)/125;
      line(ctx,[[x,y],[x+(rand()-.5)*8*s,y-(.7+6*rand())*s]],i%2?"#2735224a":"#f6d88456",1.3*s);
      if(i%36===0)dot(ctx,x,y-4*s,1.9*s,"#ffe7a4cd");
    }
    for(const [i,Q] of pins.entries()){
      const P=c.project(bases[i]);
      const tip=c.project(move3(bases[i],[-.63,.24,0],Q[2]));
      line(ctx,[P,tip],"#192d2c75",11);
    }
    for(const i of [2,0,1]){
      const [x,y]=c.project(pins[i]),[,b]=c.project(bases[i]);
      const grain=gradient(ctx.createLinearGradient(x-8,0,x+8,0),"#322520","#975835","#ca874e","#f8bd73");
      line(ctx,[[x,y],[x,b]],"#392723",18);
      line(ctx,[[x,y],[x,b]],grain,15);
      for(let j=7;j<18;j+=5)line(ctx,[[x-7,y+j],[x+7,y+j-2]],"#ffe5ab",2.4);
      dot(ctx,x,y,7.9,"#f4cb82","#53302a",2);
    }
    group(ctx,{opacity:sheet},()=>affineNet(ctx,p,c,A,u,v,{fill:"#ffeab989",ink:"#ffffff86",edge:"#fff8e4",width:1.55}));
    group(ctx,{opacity:ropes},()=>line(ctx,[A,B,C,A].map(c.project),"#fce5a4",2.7));
    group(ctx,{opacity:labels},()=>{
      for(const [i,Q] of pins.entries()){
        const [x,y]=c.project(Q);
        dot(ctx,x,y,6,"#ffe6a3","#613822",2);
        const dx=[-30,31,-31][i];
        dot(ctx,x+dx,y,18,"#163e36");
        label(ctx,"ABC"[i],x+dx,y,{color:"#fff4d1",size:22});
      }
    });
  };
}
