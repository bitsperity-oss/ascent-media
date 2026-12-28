import { shortTest } from "../../shared/math/tasks/short-test.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { board } from "../../shared/math/tasks/board.js";
import { choice } from "../../shared/math/tasks/answer.js";
import { checkCenter } from "../../shared/math/models/triangle-center.js";
import { spokes } from "../../shared/math/view/loci.js";
import { cottage } from "../../shared/math/material/cottage.js";
import { line,label,box,dot,group,trace } from "../../shared/math/view/draw.js";
import { reveal } from "../../shared/math/tasks/reveal.js";

const base={A:[218,292],B:[532,278],C:[352,62]};
const map=board({base,operations:["angle","median","mid","cross","circle"],paper:"night",
  alt:"Dorfplan mit Häusern A links unten, B rechts unten und C am Hang. Sie liegen nicht auf einer Geraden.",
  offsets:{A:[-32,25],B:[32,25],C:[-29,-20]},
  underlay({ctx}){
    for(let i=0;i<19;i++)line(ctx,Array.from({length:80},(_,k)=>[k*10,i*27-28+29*Math.sin(.141*k+i*.36)+12*Math.cos(k*.29+i*.27)]),"#9ed0c325",1.3);
    for(const point of Object.values(base))cottage(ctx,point,{size:1.04});
  },
  overlay({ctx,p,record}){
    if(!record.done)return;
    const {center}=checkCenter(base,record.values.steps);
    spokes(ctx,p,center,Object.values(base),{disk:1});
  }});
const street=reveal({paper:"night",duration:3.4,alt:"Eine gerade Straße mit den Eingängen A, B und C. B liegt genau in der Mitte.",
  explain:"Auf der linken Hilfslinie ist man von A und B gleich weit entfernt, auf der rechten von B und C. Die beiden Linien laufen nebeneinander her und treffen sich nie.",
  paint({ctx,p,m,model}){
    box(ctx,0,206,760,64,"#0d2030");
    for(let x=18;x<760;x+=62)line(ctx,[[x,238],[x+30,238]],"#f4e2ad66",3);
    for(const [i,x] of [260,500].entries()){
      const grow=m.range(.4+i*.9,1.6+i*.9);
      if(grow>0){
        line(ctx,trace([[x,238],[x,18]],grow),p.mark,3,[9,7]);
        line(ctx,trace([[x,238],[x,392]],grow),p.mark,3,[9,7]);
      }
    }
    for(const [x,name] of [[140,"A"],[380,"B"],[620,"C"]]){
      cottage(ctx,[x,178],{size:1.5});
      dot(ctx,x,238,8,"#ffd98d");
      label(ctx,name,x,304,{color:p.ink,size:34});
    }
    if(model.show)group(ctx,{opacity:m.range(2.5,3.3)},()=>{
      label(ctx,"A und B gleich weit",130,366,{color:p.ink,size:23});
      label(ctx,"B und C gleich weit",630,366,{color:p.ink,size:23});
    });
  }});
shortTest({decoration:false,lead:"Wir messen die Wege in gerader Linie. Die drei Häuser liegen nicht auf einer Geraden.",
 steps:[{tag:"Lageplan",title:"Gleiche Luftlinie",widget:map,
    question:"Wähle passende Hilfslinien und bestimme ihren Schnitt. Gesucht ist ein Punkt, von dem alle drei Häuser gleich weit entfernt sind.",
    fields:[choice("model","Warum reicht dieser Plan für echte Gehzeiten noch nicht?",{
      map:"Eine Karte kann keine Längen zeigen.",
      detour:"Steile Wege oder ein Umweg um einen Bach können die Gehzeit verändern.",
      short:"Die kürzeste Strecke dauert immer am längsten."},"detour",{wrong:"Stell dir eine Brücke abseits der Luftlinie vor."})],
    validate:({steps=[]})=>checkCenter(base,steps).issue,
    hint:"Welche Punkte haben zu zwei vorgegebenen Häusern denselben Abstand? Verbinde diese Bedingung für zwei Häuserpaare.",
    solution:"Der Schnitt von zwei Mittelsenkrechten liefert den Brunnen. Die dritte wird gleich im Beweis erklärt. Für Gehzeiten bräuchte man zusätzlich das Wegenetz und die Reisegeschwindigkeiten."},
  proof({tag:"Begründung",title:"Warum reicht ein Schnitt?",question:"Nenne den Brunnen P. Begründe, warum zwei Mittelsenkrechten genügen, warum die dritte ebenfalls durch P geht und warum es nur eine Lösung gibt.",
    cards:{
      trans:{text:"Damit gilt PA = PB = PC. Also liegt P auch auf der Mittelsenkrechten von AC.",needs:["ab","bc"]},
      mix:{text:"Die Winkelhalbierenden schneiden sich immer im gesuchten Brunnen.",error:"Die Winkelhalbierenden vergleichen Abstände zu Seiten. Hier geht es um die Ecken."},
      ab:{text:"Auf der Mittelsenkrechten von AB gilt PA = PB.",needs:["start"]},
      unique:{text:"Jeder passende Punkt muss auf den ersten beiden Geraden liegen. Ihr einziger Schnitt ist P.",needs:["trans"]},
      start:{text:"AB und BC sind nicht parallel. Auch ihre Mittelsenkrechten sind nicht parallel und schneiden sich genau einmal in P."},
      bc:{text:"Auf der Mittelsenkrechten von BC gilt PB = PC.",needs:["start"]}
    },
    hint:"Schreibe die beiden Gleichheiten mit dem gemeinsamen Abstand PB auf. Benutze die Ortslinie anschließend auch in der umgekehrten Richtung.",
    solution:"Weil die Häuser nicht auf einer Geraden liegen, schneiden sich die Mittelsenkrechten von AB und BC genau einmal. Dort gilt PA = PB und PB = PC. Aus PA = PC folgt, dass auch die Mittelsenkrechte von AC durch P geht. Jede Lösung muss am ersten Schnitt liegen.",
    criteria:["Ich begründe, warum sich die Hilfsgeraden genau einmal schneiden.","Beide Abstandsgleichheiten liefern auch PA = PC.","Aus der Umkehrung folgere ich die dritte Mittelsenkrechte und schließe einen zweiten Ort aus."]})],
 ending:"Der Kreis um P mit dem Radius PA geht durch alle drei Häuser. P ist der Umkreismittelpunkt."}, {title:"Eine Straße, drei Eingänge",widget:street,
  question:"Die Eingänge A, B und C liegen auf einer Geraden. B liegt genau in der Mitte zwischen A und C. Kann ein Punkt irgendwo in der Ebene zu allen dreien denselben Abstand haben?",
  fields:[choice("place","Gibt es einen Treffpunkt?",{mid:"Ja, B selbst.",many:"Ja, jeder Punkt auf der Mittelsenkrechten von AC.",none:"Nein, es gibt keinen solchen Punkt."},"none",{wrong:"Prüfe auch den Abstand zu B. In B ist er null, die beiden anderen Abstände sind positiv."}),
    choice("reason","Welche Beobachtung entscheidet?",{parallel:"Die Mittelsenkrechten von AB und BC sind verschieden und parallel.",split:"Die Mittelsenkrechten fallen zusammen, weil die Straßenstücke gleich lang sind.",off:"Ein Treffpunkt darf nie außerhalb eines Dreiecks liegen."},"parallel",{wrong:"Die Mittelpunkte von AB und BC sind verschieden. Zeichne durch beide eine Senkrechte zur Straße."})],
  hint:"Ein gleicher Abstand zu A und B zwingt den Punkt auf die Mittelsenkrechte von AB. Wiederhole die Überlegung für B und C.",
  solution:"Es gibt keinen solchen Punkt. Die beiden Mittelsenkrechten stehen an verschiedenen Stellen senkrecht zur selben Geraden und schneiden sich nie."});
