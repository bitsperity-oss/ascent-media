import { sequence } from "../../shared/math/stage/sequence.js";
import { group,label,line,box,polygon } from "../../shared/math/view/draw.js";
import { duckweed } from "../../shared/math/material/duckweed.js";
import { dragonfly } from "../../shared/math/material/dragonfly.js";
import { pool } from "../../shared/math/models/shore.js";
import { filling,orbitOfRule } from "../../shared/math/models/iteration.js";
import { track } from "../../shared/math/core/motion.js";
import { mix } from "../../shared/math/core/numbers.js";
import { decimal } from "../../shared/math/view/plot.js";

const pond=duckweed(391),wing=dragonfly(),water=pool();
const rule=filling(100,.65,{logistic:true});
const levels=orbitOfRule(rule.next,3,14);
const camera=track([0,[509,168,2.1]],[3,[502,167,1.93]],[11,[380,200,1]]);
const glide=track([0,[501,164,-2.8,.89]],[3,[502,174,-2.53,.84]],[6,[350,129,-2.97,.58]],[9,[225,191,1.66,.47]],
  [13,[271,251,-.45,.42]],[18,[544,207,-.34,.4]],[21,[587,146,-2.51,.39]],[24,[506,97,-2.87,.39]],
  [26,[489,95,-3,.39]],[30,[-80,-25,-2.83,.33]]);
const dayTrack=track([0,0],[12,0],...Array.from({length:12},(_,i)=>[[14+3.46*i,i+1],[15.42+3.46*i,i+1]]).flat(),
  [57,12],[62,6],[67,6],[68.8,7],[76,7],[83,10]);
function tag(ctx,text,x,w,ink="#fbf8dc"){
  box(ctx,x,13,w,47,"#0b2f30ed",17);
  label(ctx,text,x+w/2,36,{size:25,color:ink,max:w-13});
}
function pondView({ctx,m}){
  const n=m.at(dayTrack),i=Math.floor(n),u=n-i,q=m.reduced?0:m.t;
  const level=mix(levels[i],levels[i+1],u),f=level/100;
  const [a,b,z]=m.at(camera);
  group(ctx,{x:380-z*a,y:200-z*b,sx:z},()=>{
    pond(ctx,f,q);
    if(i>0)group(ctx,{opacity:m.range(16,18)*(1-m.range(53,56))},()=>{
      const last=mix(levels[i-1],levels[i],u)/100;
      polygon(ctx,water.band(last,f),"#ffeb778b");
      line(ctx,water.edge(last),"#fff5bc",2.4,[7,6]);
      line(ctx,water.edge(f),"#fffad1",2.1);
    });
    if(m.t<31){
      const [x,y,angle,scale]=m.at(glide);
      wing(ctx,x,y,{angle,scale,t:q,shadow:[12,16]});
    }
    if(!m.reduced&&m.t<55){
      box(ctx,0,0,760,400,"rgba(11,28,58,"+.23*Math.sin(Math.PI*n)**2+")");
    }
  });
  group(ctx,{opacity:m.range(9,12)},()=>{
    tag(ctx,Number.isInteger(n)?"Tag "+i:"…",12,114);
    if(Number.isInteger(n)){
      tag(ctx,"grün   "+decimal(level,1)+" m²",285,220,"#e1f096");
      tag(ctx,"frei   "+decimal(100-level,1)+" m²",523,218,"#a4f5ff");
    }
  });
  group(ctx,{opacity:m.range(54,58)},()=>{
    box(ctx,46,242,668,142,"#07202dec",16);
    label(ctx,"Zuwachs in m²",166,274,{size:26,color:"#fff2d5",face:"Fraunces"});
    for(let k=0;k<12;k++){
      const left=79+51*k,gain=levels[k+1]-levels[k];
      const active=i===k+1;
      const h=gain*5.58;
      box(ctx,left,353-h,35,h,active?"#ffe182":"#99c566",3);
      label(ctx,k+1,left+17,369,{color:active?"#ffe182":"#f1f3df",size:21});
    }
    line(ctx,[[67,353],[692,353]],"#f9efcc99",1.3);
  });
}
sequence([{paper:"night",paint:pondView,lines:[
 [0,"Im Licht über dem Weiher steht eine Libelle fast still. Folge ihrem Schatten zum linken Ufer."],
 [8,"Der Waldweiher misst im Modell hundert Quadratmeter. Davon sind drei grün. Der Rest spiegelt den Himmel."],
 [16,"Wir schauen jeden Tag zur gleichen Zeit von oben auf den Weiher. Der helle Streifen zeigt, was seit gestern dazugekommen ist."],
 [25,"Zuerst ist der Streifen schmal. Blätter gibt es wenige. Dafür ist rundherum Platz."],
 [34,"Jetzt schiebt sich die Grenze in einem einzigen Tag um ein breites Stück weiter."],
 [43,"Immer mehr Grün. Und doch werden die neuen Streifen wieder schmaler."],
 [52,"Am zwölften Tag bleibt kaum ein Quadratmeter frei. Halten wir die zwölf Zuwächse nebeneinander."],
 [61,"Gehen wir zurück. Unter welcher Tagesnummer ist der Balken am höchsten?"],
 [69,"Am siebten Tag kommen rund sechzehn Quadratmeter dazu. Zu Beginn dieses Schritts war knapp die Hälfte grün."],
 [78,"Was zählt also für das nächste Stück Grün? Die Fläche, die schon wächst? Oder der Platz, der ihr noch bleibt?"]
]}],{cover:36});
