import { feather } from "../material/feather.js";
import { grain } from "../material/fibre.js";
import { pebble } from "../material/stone.js";
import { sprout } from "../view/garden.js";
import { gradient,layer,ellipse } from "../view/surface.js";
import { box,line,dot,label } from "../view/draw.js";
import { random } from "../core/numbers.js";
import { decimal } from "../view/plot.js";

export function channel({maximum=16,seed=220}={}){
  const X=x=>62+x*636/maximum;
  const r=random(seed),quill=feather();
  const back=layer(760,236,ctx=>{
    box(ctx,0,0,760,236,gradient(ctx.createLinearGradient(0,0,650,223),"#6b8c5c","#bcbe62","#395d43"));
    for(let i=0;i<240;i++){
      const x=r()*760,y=r()*236;
      pebble(ctx,i,x,y,6+17*r());
    }
    box(ctx,0,29,760,169,gradient(ctx.createLinearGradient(0,29,0,198),"#0d3737e2","#318179e2","#81c8aaea","#124949d6"));
    for(let i=0;i<120;i++){
      const x=760*r(),y=i%2?7+25*r():193+33*r();
      pebble(ctx,i+19,x,y,9+16*r());
      sprout(ctx,x+9,y-2,9+22*r(),i+seed);
    }
    grain(ctx,11,seed);
  },1.7);
  const threads=Array.from({length:72},()=>[r()*840,r()*112+57,r()*33+8,Math.floor(r()*6)]);
  return (ctx,p,{time,place,marks,rate,controls=false}={})=>{
    ctx.drawImage(back,0,0,760,236);
    for(const [a,b,l,k] of threads){
      const x=(a+place*636/maximum)%840-48;
      const y=b+3*Math.sin(place+k);
      line(ctx,[[x,y],[x+l*.55,y-1.6],[x+l,y]],k%3?"#d3ffe645":"#fff7b693",1.3);
    }
    const cx=X(place),cy=113+3.6*Math.sin(place*1.9);
    for(let j=0;j<3;j++){
      ellipse(ctx,cx-7-j*9,cy+3,45+5*j,15+4*j);
      ctx.lineWidth=1.5;ctx.strokeStyle="#f2ffd785";ctx.stroke();
    }
    quill(ctx,cx,cy,99,.075*Math.sin(place*3)-.14);
    if(controls){
      box(ctx,116,7,528,45,"#113e33ed",19);
      label(ctx,"Strom",178,30,{size:23,color:"#fff2ce"});
      line(ctx,[[238,29],[505,29]],"#d4cda5",3.3);
      dot(ctx,238+rate*133.5,29,11,"#ffc065","#fff2c4",2.4);
      label(ctx,decimal(rate,2)+" m/s",572,29,{size:23,color:"#fff2ce",max:109});
    }
    box(ctx,0,224,760,176,p.paper);
    line(ctx,[[cx,cy+25],[cx,252]],"#ffda89",3,[6,6]);
    line(ctx,[[X(0),254],[X(maximum),254]],p.ink,3);
    const step=maximum>12?2:1;
    for(let i=0;i<=maximum;i+=step){
      const x=X(i);
      line(ctx,[[x,242],[x,260]],p.ink,2);
      label(ctx,i,x,281,{color:p.ink,size:22});
    }
    label(ctx,"m",727,281,{color:p.ink,size:23});
    const stacks=[];
    for(const [t,x] of marks){
      const xx=X(x);
      const n=stacks.filter(v=>Math.abs(v-xx)<17).length;
      stacks.push(xx);
      const ink=t%2?p.other:p.mark;
      dot(ctx,xx,321,7,ink,p.paper,1.6);
      if(n){
        line(ctx,[[xx-7,330+(n-1)*4],[xx+7,330+(n-1)*4]],ink,2.7);
      }
    }
    const status=decimal(time,2)+" s     ·     "+decimal(place,2)+" m";
    label(ctx,status,380,374,{color:p.ink,size:28,weight:600});
  };
}
