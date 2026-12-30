import { clamp, smooth, tau, isCalm, mix } from "./stage.js";

const ivory="#fff2d6", blue="#86dcff", pearl="#e3edff", gold="#ffcf7a", muted="#abc3da", night="#051122";

// The map, the sentence and the theatre each get the same type measure.
// No live controls are drawn in the film. Only the Ascent player takes input.
export async function lettering(){
  const logo=new Image();
  logo.src="wave.png";
  await Promise.all([logo.decode(),...['500 30px Fraunces','500 20px "Plex Sans"','14px "Plex Mono"'].map(f=>document.fonts.load(f))]);
  const paper=document.querySelector("#passage");
  const c=paper.getContext("2d");
  let w,h,scale;
  function fit({W,H,ratio}){
    w=W;h=H;scale=Math.max(1,Math.min(ratio,2));
    paper.width=Math.round(w*scale);paper.height=Math.round(h*scale);
    c.setTransform(scale,0,0,scale,0,0);
  }
  function opacity(a,fn) {
    if(a<=.001)return;
    c.save();c.globalAlpha*=clamp(a);fn();c.restore();
  }
  function line(x,y,u,v,colour,width=1) {
    c.strokeStyle=colour;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke();
  }
  function dot(x,y,r,colour) {
    c.fillStyle=colour;c.beginPath();c.arc(x,y,r,0,tau);c.fill();
  }
  function halo(x,y,r,colour){
    const glow=c.createRadialGradient(x,y,0,x,y,r);
    for(const [at,alpha] of [[0,"ff"],[.12,"84"],[.37,"27"],[1,"00"]])glow.addColorStop(at,colour+alpha);
    c.fillStyle=glow;c.fillRect(x-r,y-r,2*r,2*r);
  }
  function text(value,x,y,size,colour=pearl,kind="serif",bound=w,align="left"){
    const style=kind==="serif"?"440":kind==="mono"?"400":"500";
    const family=kind==="serif"?"Fraunces":kind==="mono"?'"Plex Mono"':'"Plex Sans"';
    c.font=style+" "+size+"px "+family;
    if(c.measureText(value).width>bound) {
      size*=bound/c.measureText(value).width;
      c.font=style+" "+size+"px "+family;
    }
    const length=c.measureText(value).width;
    c.textAlign=align;c.fillStyle=colour;c.fillText(value,x,y);
    return length;
  }
  function sign(x,y,big,tag,limit){
    const side=big*1.17;
    c.save();c.beginPath();c.roundRect(x,y-side*.82,side,side,side*.26);c.clip();c.drawImage(logo,x,y-side*.82,side,side);c.restore();
    const span=text("Wave",x+big*1.52,y,big,ivory);
    const start=x+big*2.17+span;
    line(start,y+.02*big,start,y-.69*big,"#7da5c288",1.3);
    text(tag,start+big*.62,y-.09*big,Math.max(11,big*.55),blue,"sans",limit-start+x-big*.62);
  }

  // This is a fixed point on the moving globe, not a dot stuck to the screen.
  function pin(where,title,a,time,fall=1,enter=0,display=true) {
    const strength=a*smooth((where.z+.01)/.13);
    opacity(strength,()=>{
      const u=clamp(Math.min(w,h)/671,.8,1.3);
      const x=where.x,y=where.y;
      const pulse=isCalm?.34:(time*.39)%1;
      const r=(13+20*pulse)*u;
      opacity(.58*(1-pulse),()=>{
        c.strokeStyle=gold;c.lineWidth=1.5*u;
        c.beginPath();c.arc(x,y,r,0,tau);c.stroke();
      });
      if(!isCalm && enter>0 && enter<1){
        const q=Math.sin(enter*Math.PI)*.82,far=enter*(2-enter);
        opacity(q,()=>{
          for(let i=0;i<36;i++){
            const angle=tau*i/36+.45,ray=(17+i*27%35)*u;
            const tx=Math.cos(angle)*ray,ty=Math.sin(angle)*ray;
            line(x+tx*far*.7,y+ty*far*.7,x+tx*far,y+ty*far,ivory,1.05*u);
            dot(x+tx*far,y+ty*far,1.38*u,gold);
          }
        });
      }
      halo(x,y,35*u,"#ffab40");dot(x,y,4.4*u,gold);dot(x,y,2.4*u,"#ffffff");
      if(!display)return;
      const font=clamp(u*15.3,14,24);
      const dy=fall*u*32;
      c.font='500 '+font+'px "Plex Sans"';
      const width=c.measureText(title).width+font*1.45;
      const tx=clamp(x,width/2+9,w-width/2-9);
      line(x,y+fall*6,tx,y+dy,"#ffdb98c9",1.1*u);
      c.fillStyle="#041124e8";c.lineWidth=.8;c.strokeStyle="#fada9175";c.beginPath();
      c.roundRect(tx-width/2,y+dy-font*.92,width,font*1.84,font*.93);c.fill();c.stroke();
      text(title,tx,y+dy+font*.33,font,ivory,"sans",width,"center");
    });
  }
  function draw({key,k,t,language,alpha=1,planet,select,crew,travel,image,map,replies}){
    c.clearRect(0,0,w,h);
    if(alpha<=.001)return;
    const de=language==="de", say=(g,e)=>de?g:e;
    const tall=w<h*.95, short=h<510, s=Math.min(w,h);
    const x=tall?w*.082:w*.067;
    const max=tall?w-2*x:Math.min(w*.411,h*.847);
    const size=Math.min(max/10.25,h*(tall?.044:.0605),75);
    const base=clamp(size*.44,short?10.3:12.5,26);
    const signSize=clamp(size*.78,short?16:21,51);
    const step=size*1.17;
    const ramp=(a,b)=>smooth((k-a)/(b-a));
    const phrase=say("alle Außenlichter","all outdoor lights");
    const title=say("Eine Nacht für die Sterne","A Night for the Stars");
    const theatre=say("Theater Orion","Orion Theatre");
    const neighbours=say("Nachbarschaft","Neighbours");
    c.save();
    c.globalAlpha=clamp(alpha);
    // Keep the text board below the globe on a phone. Keep its tail above
    // both lines of the optional captions and the permanent Ascent transport.
    const bottom=h-Math.max(58,h*.08)-(short?61:Math.max(91,h*.148));
    const total=5.64*size;
    const top=tall?Math.max(h*.31,Math.min(h*.515,bottom-total)):Math.max(h*.095,Math.min(h*.246,bottom-total));
    const heading=top+size*.7;
    const y=heading+1.29*size;
    function shade(amount=1){
      opacity(amount,()=>{
        const g=tall?c.createLinearGradient(0,top-size*2.85,0,top+size):c.createLinearGradient(0,0,w*.68,0);
        const stops=tall?[[0,"00"],[.39,"58"],[.69,"d4"],[1,"fb"]]:[[0,"ff"],[.39,"f7"],[.59,"ea"],[.714,"90"],[.81,"28"],[1,"00"]];
        for(const [at,a] of stops)g.addColorStop(at,night+a);
        c.fillStyle=g;c.fillRect(0,0,w,h);
      });
    }
    function brand(label){sign(x,heading,signSize,label,max)}
    const front=(v,dy,s=1,colour=ivory)=>text(v,x,y+dy*step,size*s,colour,"serif",max);
    const body=(v,dy,colour=pearl)=>text(v,x,y+dy*step,size*.575,colour,"sans",max);
    const eyebrow=(v,dy=0)=>text(v,x,y+dy*step,base,blue,"mono",max);
    function tag(v,a) {
      opacity(a,()=>{
        const u=Math.min(1.45,Math.max(.88,s/780));
        // The brass above the entrance can pass behind the hour.
        c.save();c.translate(x+93*u,h*.117-5*u);c.scale(1,.26);
        const shade=c.createRadialGradient(0,0,0,0,0,175*u);
        shade.addColorStop(0,night+"da");shade.addColorStop(.54,night+"bb");shade.addColorStop(1,night+"00");
        c.fillStyle=shade;c.fillRect(-175*u,-175*u,350*u,350*u);
        c.restore();
        c.shadowBlur=14*u;c.shadowColor="#020416";
        text(v,x,h*.117,16*u,ivory,"mono",w-x*2);
      });
    }
    function check(at,dy,name) {
      opacity(at,()=>{
        const left=x+.06*size, yy=y+dy*step-size*.18;
        const r=size*.35, a=smooth(at*1.75),b=smooth((at-.25)*1.45);
        line(left,yy,left+.46*r*a,yy+.49*r*a,blue,Math.max(1.6,size*.073));
        line(left+.46*r,yy+.49*r,left+.46*r+.97*r*b,yy+.49*r-1.11*r*b,blue,Math.max(1.6,size*.073));
        text(name,x+size*.86,yy+size*.19,size*.565,pearl,"sans",max-size);
      });
    }
    if(key==="up")tag("NEW YORK   /   MANHATTAN",ramp(.15,.3)*(1-ramp(.75,.93)));
    if(key==="midnight"){
      const a=smooth(t/.45)*(1-smooth((t-3.54)/1.07));
      tag(say("FREITAG   /   00:00","FRIDAY   /   00:00"),a);
    }
    if(planet) {
      const {ny,london,sydney}=planet.points;
      if(["plan","wave","first","door"].includes(key)){
        const a=key==="plan"?ramp(.71,.95):key==="door"?1-ramp(0,.27):1;
        const pick=key==="plan"?ramp(.67,1):key==="wave"?ramp(map-.07,map+.17):0;
        pin(ny,"New York",a,t,1,pick);
      }else if(key==="midnight"){
        pin(ny,"New York",smooth((t-15)/1.7),t,1,smooth((t-15.5)/2.4),t>16.5);
      }else if(key==="report"||key==="elsewhere"||key==="choice"){
        pin(ny,"New York",key==="choice"?1-ramp(.16,.35):1,t,1);
        if(key!=="report")pin(london,"London",key==="choice"?1-ramp(.25,.49):ramp(.025,.19),t,-1,key==="elsewhere"?ramp(.03,.25):0);
        if(key==="choice"){
          pin(sydney,"Sydney",smooth((k-travel+.14)/.18),t,1,smooth((k-travel+.1)/.32));
        }
      }
    }
    if(key==="plan"||key==="wave") {
      const a=key==="plan"?ramp(.51,.84):1;
      opacity(a,()=>{
        shade();
        brand("Manhattan");
        front(say("Eine Nacht","A Night"),.37,1.15);
        front(say("für die Sterne","for the Stars"),1.50,1.15);
        opacity(key==="wave"?ramp(.44,.67):0,()=>{
          line(x,y+2.16*step,x+size*1.12,y+2.16*step,gold,1.5);
          body(say("Ein Vorschlag aus dem Viertel","A proposal from the neighbourhood"),2.96,blue);
        });
      });
    }else if(["first","door","steps","anchor"].includes(key)){
      const quote=key==="first"?0:key==="door"?smooth((k-select+.062)/.23):1;
      const asked=key==="steps"?ramp(.08,.38):key==="anchor"?1:0;
      const show=key==="anchor"?1-ramp(.86,1):1;
      opacity(show,()=>{
        shade();
        brand(say("Erster Vorschlag","First proposal"));
        opacity(key==="first"?ramp(0,.12):1,()=>{
          eyebrow(say("FREITAG   00:00 – 01:00","FRIDAY   00:00 – 01:00"));
          const yy=y+1.035*step;
          const extent=text(phrase,x,yy,size,mixInk(quote),"serif",max);
          opacity(quote,()=>{
            line(x,yy+.182*size,x+extent*quote,yy+.182*size,gold,Math.max(1.55,size*.066));
          });
          opacity(1-asked,()=>body(say("für eine Stunde ausschalten","off for one hour"),1.941,pearl));
          opacity(asked,()=>{
            const mx=x+size*.18;
            const link=y+2.76*step;
            c.beginPath();c.moveTo(mx,yy+.22*size);c.lineTo(mx,link-size*.29);
            c.quadraticCurveTo(mx,link,mx+.38*size,link);c.lineTo(x+.91*size,link);
            c.strokeStyle=gold;c.lineWidth=1.6;c.stroke();
            if(key==="anchor"){
              // The conversation grows behind this reply. The words it
              // refers to, the connector and the question all stay still.
              const a=ramp(replies-.09,replies+.10);
              const b=ramp(replies+.23,replies+.41);
              opacity(a*(1-b),()=>{
                const yy=y+1.947*step;
                for(let j=0;j<3;j++){
                  const q=isCalm?1:ramp(replies-.13+j*.055,replies+.011+j*.055);
                  line(mx,yy+size*(.018-.182*j),mx+size*q*(.435+j*.111),yy+size*(.018-.182*j),muted,1.3);
                }
                text(say("100 Antworten","100 replies"),x+size*1.18,yy,base,muted,"sans",max-1.3*size);
              });
            }
            dot(x+.91*size,link,size*.066,gold);
            text(theatre,x+1.18*size,link+.14*size,base*1.08,blue,"sans",max-size*1.3);
            body(say("Wie sieht man dann die Stufen?","How will people see the steps?"),3.59);
          });
        });
      });
    }else if(key==="edit"||key==="agree"){
      const change=key==="agree"?1:ramp(.15,.42);
      const right=key==="agree"?1:ramp(.62,.85);
      const backed=key==="agree"?ramp(.07,.38):0;
      opacity(key==="agree"?1-ramp(.75,1):1,()=>{
        shade();brand(say("Neue Fassung","New version"));
        opacity(1-change,()=>{
          const len=front(phrase,.98,1,gold);
          line(x,y+step*.73,x+len*ramp(0,.22),y+step*.73,ivory,2);
        });
        opacity(change,()=>{
          eyebrow(say("LICHT AUS","OFF"),-.01);
          front(say("Reklame, Fassaden","Signs, façades"),.962,.88);
        });
        opacity(right,()=>{
          eyebrow(say("BLEIBT HELL","STAY LIT"),1.82);
          front(say("Wege, Eingänge","Paths, entrances"),2.78,.88);
        });
        opacity(backed,()=>{
          check(backed,3.8,theatre+"   ·   "+neighbours);
        });
      });
    }else if(key==="hands"){
      opacity(ramp(.012,.13)*(1-ramp(.86,1)),()=>{
        shade();brand(say("Zusagen","Commitments"));
        opacity(ramp(.16,.36),()=>{
          eyebrow(say("GESCHÄFTE","SHOPS"),0);
          front(say("Reklame aus","Signs off"),1,.91);
        });
        opacity(smooth((k-crew+.08)/.19),()=>{
          eyebrow(theatre.toUpperCase(),2.13);
          front(say("Schriftzug aus","Marquee off"),3.1,.91,gold);
        });
      });
    }else if(key==="report"){
      opacity(ramp(.015,.16)*(1-ramp(.87,1)),()=>{
        shade();
        brand(say("Bericht vom Theater","Theatre report"));
        const width=Math.min(max,5.82*size),height=width*.51,yy=heading+size*.43;
        c.save();c.translate(x+width/2,yy+height*.5);c.rotate(-.021);
        c.shadowColor="#01050c";c.shadowBlur=size*.62;
        c.fillStyle="#efe5cf";c.fillRect(-width/2-4,-height/2-4,width+8,height+8);
        c.shadowBlur=0;
        c.drawImage(image,-width/2,-height/2,width,height);c.restore();
        opacity(ramp(.22,.46),()=>{
          text(say("Schrift aus. Stufen hell.","Sign off. Steps lit."),x,yy+height+size*.99,size*.72,ivory,"serif",max);
        });
      });
    }else if(key==="elsewhere"){
      opacity(ramp(.22,.36)*(1-ramp(.8,1)),()=>{
        shade();brand("New York");
        text(title,x,y+.15*step,size*.77,ivory,"serif",max);
        const stages=de?["Vorschlag","Einwand zur Treppe","Neue Fassung","Bericht vom Theater"]:["Proposal","Question about the steps","Revised proposal","Theatre report"];
        for(let i=0;i<4;i++){
          const a=ramp(.23+i*.11,.35+i*.11);
          const cy=y+step*(.97+i*.765);
          opacity(a,()=>{
            if(i)line(x+.13*size,cy-.757*step,x+.13*size,cy,blue,1.35);
            dot(x+.13*size,cy,.08*size,i===1?gold:blue);
            text(stages[i],x+.6*size,cy+.18*size,size*.52,i===1?gold:pearl,"sans",max-size*.7);
          });
        }
      });
    }else if(key==="choice"){
      const sydney=k>=travel;
      const gone=smooth(Math.abs(k-travel)/.14);
      opacity(ramp(.01,.12)*gone*(1-ramp(.8,1)),()=>{
        shade();brand(sydney?"Sydney":"London");
        front(sydney?say("Eine Straße","One street"):say("Am Fluss","Along the river"),.48);
        body(say("Eigener Vorschlag","Local proposal"),1.47,muted);
      });
    }
    c.restore();
  }
  function mixInk(a){return "rgb(255,"+Math.round(mix(242,207,a))+","+Math.round(mix(214,122,a))+")"}
  return {fit,draw};
}
