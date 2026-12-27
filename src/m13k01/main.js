import { sequence } from "../../shared/math/stage/sequence.js";
import { track,toss } from "../../shared/math/core/motion.js";
import { gaugeCrossing } from "../../shared/math/scenes/gauge-crossing.js";
import { fieldBook } from "../../shared/math/material/field-book.js";
import { pencil } from "../../shared/math/material/pencil.js";
import { chart } from "../../shared/math/view/chart.js";
import { curve,decimal } from "../../shared/math/view/plot.js";
import { plane } from "../../shared/math/models/plane.js";
import { dot,group,label } from "../../shared/math/view/draw.js";

const crossing=gaugeCrossing(),book=fieldBook();
const g=plane([0,2],[1.5,3.3],[211,100,426,205]);
const flat=()=>2,flood=t=>3-(t-1)**2;
const hours=track([0,0],[5.3,1],[9.6,1],[15,2]);
function river({ctx,m,data}){
  const t=m.at(hours),h=data==="B"?flood(t):2;
  const stamp=t===0||t===2||t===1?(8+t)+" Uhr":"zwischen den Punkten";
  const height=h===2||h===3?h+" m":"≈ "+decimal(h,2)+" m";
  const badge=data?data+"  ·  "+stamp+"  ·  "+height:"8 Uhr   ·   2 m";
  crossing.draw(ctx,h,{time:m.reduced?0:m.t,badge,mark:h===3});
}
function log({ctx,p,m,data}){
  book(ctx);
  chart(ctx,p,g,{yTitle:"Pegel in m  ·  Ausschnitt",dx:1,dy:.5,xLabel:t=>(8+t)+" Uhr",size:24});
  label(ctx,data==="both"?"Zwei mögliche Verläufe":data?"Vermutung "+data:"Am Holzsteg",150,46,
    {face:"Fraunces",align:"left",size:29,color:p.ink});
  const present=data?1:m.range(6.6,7.2);
  if(data){
    const t=2*m.range(.7,6.6);
    const fading=data==="both",alpha=fading?1-m.range(5,9):1;
    group(ctx,{opacity:alpha},()=>{
      if(data!=="B")curve(ctx,g,flat,p.other,{end:fading?2:t,width:5,dash:[14,8]});
      if(data!=="A")curve(ctx,g,flood,p.mark,{end:fading?2:t,width:4,dash:[5,7]});
      if(!fading&&!m.reduced&&m.t<8.6){
        const h=data==="B"?flood(t):2;
        group(ctx,{opacity:1-m.range(7,8.5)},()=>pencil(ctx,g.point(t,h),{
          angle:-1.07,ink:data==="B"?p.mark:p.other,lift:34*m.range(6.6,8.3)}));
      }
    });
  }
  const a=g.point(0,2),b=g.point(2,2);
  for(const [point,r] of [[a,data?1:m.range(1.2,1.8)],[b,present]])dot(ctx,...point,r*8,"#263438","#fff4d6",1.9);
  if(!data&&!m.reduced){
    const u=m.range(2,6.6);
    group(ctx,{opacity:1-m.range(8,10)},()=>pencil(ctx,toss(a,b,85,u),
      {lift:45*(1-m.range(.1,1.2)+m.range(7.5,10)),angle:-.81-.35*u}));
  }
}
sequence([
  {paint:river,lines:[[0,"Acht Uhr. Das Wasser steht bei zwei Metern. Ein Meter Luft bleibt bis unter die Brücke.","Am Holzsteg  ·  erfundene Messreihe"]]},
  {paint:log,lines:[[8,"Ein Punkt im Heft. Dann setzt der Stift für zwei Stunden aus."],
    [14,"Zehn Uhr. Wieder zwei Meter. Was ist in der Zwischenzeit passiert?"]]},
  {paint:log,lines:[[22,"Versuch es mit der kürzesten Verbindung zwischen den Punkten.","A  ·  gleichbleibender Pegel","A"]]},
  {paint:river,lines:[[31,"Der Abstand zum Holz bliebe die ganze Zeit gleich. Beide Einträge würden passen.","A  ·  möglich","A"]]},
  {paint:log,lines:[[40,"Und wenn der Fluss erst angeschwollen und dann wieder gesunken wäre?","B  ·  ein Bogen","B"]]},
  {paint:river,lines:[[50,"Spule dieselben zwei Stunden noch einmal ab. Diesmal folgt das Wasser dem Bogen.","B  ·  möglich","B"],
    [56,"Um neun Uhr berührt es das Holz. Nur in dieser zweiten Geschichte.","B  ·  möglich","B"],
    [61,"Um zehn Uhr bleibt davon im Messbuch keine Spur.","B  ·  möglich","B"]]},
  {paint:log,lines:[[66,"Eine Brücke. Zwei sehr verschiedene Geschichten. Was davon ist gemessen?","","both"],
    [72,"Und welche zusätzliche Beobachtung könnte eine der Geschichten widerlegen?","","both"]]}
],{cover:2.4});
