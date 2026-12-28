import { sequence } from "../../shared/math/stage/sequence.js";
import { clearing } from "../../shared/math/material/clearing.js";
import { ringPaths,ringLoupe } from "../../shared/math/view/circle-bounds.js";
import { group,dot,line,label,box } from "../../shared/math/view/draw.js";
import { circleBounds } from "../../shared/math/models/circle-bounds.js";

const meadow=clearing();
const ink={circleInk:"#fffde8",outerInk:"#194543",innerInk:"#95361d",pinInk:"#ffedbc",fill:"#ffe97c70"};
function opening({ctx,p,m}){
  const n=m.t<27?6:m.t<33?12:24;
  const scale=1.28-.28*m.range(0,7);
  const x=380,y=200,r=133;
  group(ctx,{x:x*(1-scale),y:y*(1-scale),sx:scale},()=>{
    meadow(ctx,m.reduced?0:m.t);
    const inner=m.range(7,12),outer=m.range(14,20),circle=m.range(1,6);
    const width=n===24?2.35:3.7;
    const past=n===12?27:33;
    if(n>6)group(ctx,{opacity:1-m.range(past,past+1.4)},()=>{
      ringPaths(ctx,p,[x,y],r,n/2,{...ink,width,pins:false,fill:null});
    });
    ringPaths(ctx,p,[x,y],r,n,{...ink,width,inner,outer,circle});
    dot(ctx,x,y,4.6,"#603b20","#fcf7db",1.9);
  });
  group(ctx,{opacity:m.range(19,22)},()=>{
    for(const [x,ink,title] of [[100,"#95361d","innen"],[660,"#194543","außen"]]){
      box(ctx,x-69,165,138,70,"#fff9e6f4",9);
      line(ctx,[[x-42,182],[x+42,182]],ink,4.8);
      label(ctx,title,x,215,{size:26,color:ink,weight:600});
    }
    label(ctx,n+" Seiten",380,256,{size:29,color:"#163019",halo:"#e8e3a288",face:"Fraunces"});
  });
}
function inspect({ctx,p,m}){
  const n=m.t<9?12:24;
  const r=144,half=Math.PI/n;
  const {inner}=ringPaths(ctx,p,[198,205],r,n,{start:-Math.PI/2-half,width:n===12?3.5:2.4,fill:p.glow+"40"});
  const [u,v]=circleBounds(n).points([198,205],r,-Math.PI/2-half).outer[0];
  const origin=[u,(v+inner[0][1])/2];
  line(ctx,[origin,[375,44],[482,89]],p.ink,1.9,[6,6]);
  dot(ctx,...origin,14,null,p.ink,2.4);
  label(ctx,n+" Seiten",198,208,{size:29,color:p.ink});
  const zoom=10+16*m.range(10,15);
  ringLoupe(ctx,p,[566,174],149,r,n,zoom,{fill:p.glow+"51"});
  label(ctx,"Lupe  × "+Math.round(zoom),566,367,{size:28,color:p.other});
}
sequence([
 {paint:opening,paper:"meadow",lines:[
  [0,"Hoch über dem Wald sehen wir eine Lichtung. Wir legen einen vollkommen runden Weg hinein."],
  [7,"Wie lang ist der Weg? Wir haben nur gerade Zaunstücke. Sechs davon verbinden gleichmäßig verteilte Punkte."],
  [14,"Ein zweiter Zaun berührt den Kreis von außen. Jede seiner Seiten berührt ihn genau einmal."],
  [21,"Der innere Zaun spart an jedem Bogen ein Stück Weg. Der äußere macht einen Umweg."],
  [27,"Zwischen je zwei alten Punkten markieren wir die Bogenmitte. Aus sechs Ecken werden zwölf."],
  [33,"Noch einmal verdoppeln. Schon bei 24 Ecken verschwimmt der Abstand aus der Ferne."]]},
 {paint:inspect,paper:"linen",lines:[
  [39,"Zoomen wir auf eine Seite des Zwölfecks. Die dunkle Kreislinie liegt zwischen der inneren Sehne und dem äußeren Eck."],
  [48,"Jetzt 24 Seiten bei derselben Vergrößerung. Wir müssen schon genauer hinsehen."],
  [54,"Wie nah kommen wir dem Kreis, wenn wir die Zahl der Ecken immer weiter verdoppeln?"]]}
],{cover:24});
