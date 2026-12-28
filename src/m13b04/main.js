import { sequence } from "../../shared/math/stage/sequence.js";
import { stills } from "../../shared/math/core/stills.js";
import { track,linear } from "../../shared/math/core/motion.js";
import { hornStage } from "../../shared/math/scenes/horn.js";
import { powerHorn } from "../../shared/math/models/power-tail.js";
import { plane } from "../../shared/math/models/plane.js";
import { box,dot,label,line,group } from "../../shared/math/view/draw.js";
import { decimal } from "../../shared/math/view/plot.js";
import { gradient } from "../../shared/math/view/surface.js";

const horn=hornStage(),body=powerHorn(12),gold="#ffdb78",frost="#89ffec";
const first=track([0,1],[9,1],[18,2],[24,2],[32,4],[36,4]);
function glint(ctx,q,col,t){
  const [x,y]=q,r=22+4*Math.sin(2*t);
  dot(ctx,x,y,r,gradient(ctx.createRadialGradient(x,y,0,x,y,r),col+"9b",col+"00"));
  dot(ctx,x,y,6,col,"#fff9d8",1.9);
}
function profile({ctx,p,m}){
  const x=m.at(first),t=m.reduced?0:m.t;
  const {c}=horn(ctx,p,t,{pitch:-.61+.28*m.range(0,10),x,scale:135,radiusTrail:true});
  glint(ctx,c.at(x-1,1/x),gold,t);
  const mid=517;
  box(ctx,mid-152,272,304,109,"#081d2ada",17,"#ffe7b44d");
  label(ctx,"x "+(Number.isInteger(x)?"= ":"≈ ")+decimal(x,2),mid,301,{size:25,color:p.ink});
  label(ctx,Number.isInteger(x)?(x===1?"r = 1":"r = 1/"+x):"r ≈ "+decimal(1/x,3),
    mid,349,{size:31,face:"Fraunces",color:gold});
}
const g=plane([1,4],[0,1],[81,72,393,242]);
// Hold both exact ratios when their captions first appear.
const doubling=track([0,1],[2,1],[7,2],[12,2],[15,4],[26,4]);
function trails({ctx,p,m}){
  const x=m.at(doubling),t=m.reduced?0:m.t;
  horn(ctx,p,t,{pitch:-.42,scale:133,x:1,axis:false});
  box(ctx,0,0,760,400,"#061f2eed");
  for(const a of [1,.5,.25,0]){
    const y=g.y(a);
    line(ctx,[[81,y],[480,y]],p.grid,1.9);
    label(ctx,a===.25?"¼":a===.5?"½":String(a),49,y,{size:24,color:p.ink});
  }
  for(const v of [1,2,3,4]){
    line(ctx,[g.point(v,0),g.point(v,1)],p.grid,1.5);
    label(ctx,String(v),g.x(v),342,{size:23,color:p.ink});
  }
  label(ctx,"x",503,341,{color:p.ink,size:25});
  label(ctx,"Anteil am Startwert",266,32,{size:26,color:p.ink,face:"Fraunces"});
  const section=body.section(x-1),value=section.area/Math.PI;
  line(ctx,[g.point(x,0),g.point(x,section.r)],p.ink,1.7,[5,6]);
  for(const [f,col,dash] of [[q=>q.r,gold,[]],[q=>q.area/Math.PI,frost,[9,8]]]){
    const trail=Array.from({length:121},(_,i)=>{
      const s=body.section((x-1)*i/120);
      return g.point(s.x,f(s));
    });
    line(ctx,trail,col+"2f",11,dash);line(ctx,trail,col,3.8,dash);
    glint(ctx,trail.at(-1),col,t);
  }
  // Keep the first doubling visible while the glints trace the second.
  if(x>2.2){
    line(ctx,[g.point(2,.5),g.point(2,.25)],p.ink,1.4,[4,5]);
    for(const [ratio,ink] of [[.5,gold],[.25,frost]])
      dot(ctx,...g.point(2,ratio),5.4,ink,p.paper,2.1);
  }
  const X=618,Y=184;
  dot(ctx,X,Y,97,"#80e5ee0d","#b6fffba6",1.9);
  dot(ctx,X,Y,97*section.r,"#5ce9c897",frost,2.7);
  const tip=[X+section.r*97,Y];
  line(ctx,[[X,Y],tip],gold,4.9);
  dot(ctx,X,Y,4,p.ink);dot(ctx,...tip,4,gold);
  const display=(v,d)=>Number.isInteger(x)?(d===1?"1":"1/"+d):decimal(v,3);
  label(ctx,"Radius  "+display(section.r,x),X,43,{size:24,color:gold});
  label(ctx,"Fläche  "+display(value,x*x),X,319,{size:24,color:frost});
  line(ctx,[[554,347],[678,347]],frost,3,[9,8]);
}
const camera=stills(0,8,16);
function leave({ctx,p,m}){
  const frame=camera(m);
  const t=m.reduced?0:m.t,zoom=frame.range(0,16),x=1+frame.range(0,14,linear)*10;
  horn(ctx,p,t,{pitch:-.34,scale:135-88*zoom,x,origin:[128-56*zoom,195],radiusTrail:true});
  group(ctx,{opacity:m.range(8,12)},()=>{
    box(ctx,106,291,548,75,"#0b212dd6",22);
    label(ctx,"Unendliche Länge. Endlicher Inhalt?",380,330,{size:29,color:p.ink,face:"Fraunces"});
  });
}
sequence([
  {paint:profile,paper:"night",lines:[
    [0,"Hoch über dem Wald hängt ein Trichter aus Licht. Seine weite Öffnung liegt bei x = 1. Dort hat der Radius die Länge eins."],
    [9,"Das Profil folgt dem Kehrwert. Wir wandern auf der Achse von eins nach zwei. Die goldene Strecke wird halb so lang.","r(x) = 1/x"],
    [18,"Die Lichtscheibe ist ein Kreis. Wie viel von ihrer ursprünglichen Fläche bleibt, wenn der Radius auf die Hälfte sinkt?"],
    [25,"Noch einmal verdoppeln wir x. Bei vier erreicht der Radius nur noch ein Viertel seines Anfangswerts."]
  ]},
  {paint:trails,paper:"night",lines:[
    [36,"Zwei Spuren. Gold beschreibt den Radius, die gestrichelte Spur die Fläche. Jede Größe ist durch ihren eigenen Startwert geteilt."],
    [44,"Bei x = 2 bleibt der halbe Radius, also ein Viertel der Fläche. π kürzt sich heraus. Verdopple x erneut."],
    [51,"Bei x = 4 bleibt nur ein Sechzehntel der Kreisfläche vom Anfang. Der Radius geht als Faktor zweimal ein."],
    [58,"Beide Spuren sinken. Beide bleiben an jeder endlichen Stelle über null."]
  ]},
  {paint:leave,paper:"night",lines:[
    [62,"Das Profil setzt sich jenseits des Bildrands fort. Es gibt keinen letzten Kreis."],
    [70,"Könnte trotzdem ein endlicher Wasservorrat für den ganzen Trichter reichen?"]
  ]}
],{cover:20});
