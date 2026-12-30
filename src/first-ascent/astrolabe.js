import { clamp, tau, pi } from "../../shared/light/scene.js";

// The inscription sits in the brass, outside the orbit. A reflection travels
// across it once, as the third launch goes from falling to flying.
export function astrolabe(p,x,y,r,sweep,alpha=1){
  const c=p.c,M=p.M;
  p.layer(alpha,()=>{
    c.translate(x*p.W,y*p.H);
    const radius=r*M;
    const gradient=c.createLinearGradient(-radius,-radius*.68,radius,radius*.67);
    for(const [u,col] of [[0,"#432518"],[.12,"#8c5c37"],[.21,"#efb85b"],[.24,"#a36a39"],
      [.33,"#49321f"],[.48,"#82563c"],[.61,"#674826"],[.77,"#dfb974"],[1,"#493d2d"]])
      gradient.addColorStop(u,col);
    const stroke=(scale,width,color,opacity,start=0,end=tau)=>{
      c.save();c.globalAlpha*=opacity;c.beginPath();c.arc(0,0,radius*scale,start,end);
      c.lineWidth=width*radius;c.strokeStyle=color;c.stroke();c.restore();
    };
    stroke(1,.011,gradient,.76);
    stroke(1.025,.0025,"#f7d191",.59);
    stroke(.941,.0025,"#ddf1ff",.52);
    stroke(.911,.0037,"#ffdfaa",.34);
    for(let i=0;i<144;i++){
      const a=i/144*tau;
      const main=i%12===0,mid=i%3===0;
      const t=main?.944:mid?.96:.979;
      c.beginPath();c.moveTo(radius*Math.cos(a)*t,radius*Math.sin(a)*t);
      c.lineTo(radius*Math.cos(a)*.998,radius*Math.sin(a)*.998);
      c.strokeStyle=main?"#fbe3ab":"#b58d57";c.lineWidth=(main?.005:.003)*radius;c.stroke();
    }
    const a=pi*.5-.426,b=pi*.5+.426;
    stroke(.982,.091,"#55361d",1,a,b);
    stroke(.982,.083,gradient,1,a,b);
    stroke(.982,.078,"#38281b",.34,a,b);
    stroke(1.024,.0023,"#f4cf90",.66,a,b);
    const text="per aspera ad astra";
    const size=.054*radius;
    c.font="470 "+size+"px Fraunces";c.textAlign="center";c.textBaseline="middle";
    const widths=Array.from(text,g=>c.measureText(g).width+.137*size);
    const len=widths.reduce((a,b)=>a+b,0);
    let at=-len*.5;
    for(const [i,letter] of Array.from(text).entries()){
      const extent=widths[i];
      const angle=(at+extent*.5)/(radius*.982);
      c.save();c.rotate(-angle);c.translate(0,radius*.984);
      c.fillStyle="#e9b86b88";c.fillText(letter,.00063*M,.00123*M);
      c.fillStyle="#1d100d";c.fillText(letter,0,0);
      const glint=Math.exp(-((angle-sweep)**2)*72.);
      c.fillStyle="rgba(255,230,167,"+glint*.93+")";c.fillText(letter,0,0);
      c.restore();at+=extent;
    }
    if(Math.abs(sweep)<.62){
      c.save();c.rotate(-sweep);
      const reflection=c.createRadialGradient(0,.976*radius,0,0,.976*radius,.117*radius);
      reflection.addColorStop(0,"#ffdd9b50");reflection.addColorStop(1,"#ffdb9500");
      c.fillStyle=reflection;c.fillRect(-radius*.13,radius*.85,radius*.26,radius*.27);c.restore();
    }
    for(const d of [a+.036,b-.036]){
      c.beginPath();c.arc(.981*radius*Math.cos(d),.981*radius*Math.sin(d),.011*radius,0,tau);
      c.fillStyle="#b38855";c.fill();c.strokeStyle="#422715";c.lineWidth=.004*radius;c.stroke();
    }
  });
}
