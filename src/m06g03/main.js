import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { unfold } from "../../shared/math/scenes/unfold.js";
import { sapling,soil } from "../../shared/math/material/sapling.js";
import { plane } from "../../shared/math/models/plane.js";
import { axes } from "../../shared/math/view/plot.js";
import { table } from "../../shared/math/view/table.js";
import { group,label,line,dot,box,trace } from "../../shared/math/view/draw.js";

const ground=soil(16),heights=[2,4,6,8];
const mornings=unfold({body:308,foot:83,
  alt:"Vier Morgenbilder. Die obersten Knospen liegen bei zwei, vier, sechs und acht Zentimetern.",
  explain:"Von einem Morgen zum nächsten kamen jeweils zwei Zentimeter dazu.",
  start:"Tag 1    →    Tag 4",finish:"2 cm,   4 cm,   6 cm,   8 cm",
  draw({ctx,p,progress}){
    ctx.save();ctx.beginPath();ctx.rect(84,253,676,55);ctx.clip();
    ground(ctx,253);ctx.restore();
    box(ctx,84,253,676,55,"#31160c91");
    for(const [i,h] of heights.entries()){
      const x=171+i*164;
      sapling(ctx,x,253,h*26,13);
      const u=x-82,y=253-26*h;
      group(ctx,{opacity:progress},()=>{
        line(ctx,[[u,253],[u,y],[x,y]],p.mark,3,[5,6]);
        dot(ctx,x-1,y,6,p.mark);
      });
      label(ctx,"Tag "+(i+1),x,282,{color:"#fffad8",size:30});
    }
    line(ctx,[[65,253],[65,34]],p.ink,3);
    for(let i=0;i<=8;i++){
      const y=253-i*26;
      line(ctx,[[58,y],[i%2?70:78,y]],p.ink,2.4);
      if(i%2===0)label(ctx,i,36,y,{size:29,color:p.ink});
    }
    label(ctx,"cm",65,19,{size:28,color:p.ink});
  }});
const observed=heights.map((h,i)=>[i+1,h]);
function graph({alt,explain,action}){
  return reveal({duration:5.1,requireAnswer:true,alt,explain,paint({ctx,p,model,m}){
    const show=model.show;
    const g=plane([0,5.75],[0,11],[68,47,634,action==="read"?182:284]);
    axes(ctx,g,p,{dx:1,dy:2,size:27,xTitle:"Tag",yTitle:"Höhe in cm"});
    const q=(t,h)=>g.point(t,h);
    const u=show?m.range(.18,1.9):0,v=show?m.range(2,3.54):0;
    if(action==="read"){
      table(ctx,p,[["Tag",1,2,3,4],["Höhe in cm",2,4,6,8]],{x:48,y:276,h:56,width:664,key:206,size:31,active:2});
      line(ctx,trace([q(3,0),q(3,6),q(0,6)],u),p.mark,3,[6,6]);
    }
    if(action==="next"&&show){
      for(const [h,a,c,name] of [[10,u,p.mark,"A"],[8,v,p.other,"B"]]){
        const to=q(5,h);
        line(ctx,trace([q(4,8),to],a),c,3.3,[8,6]);
        if(a===1){
          dot(ctx,...to,10,p.paper,c,4);
          label(ctx,name,to[0]+37,to[1],{size:31,color:c});
        }
      }
    }
    if(action==="between"){
      line(ctx,[q(2,4),q(3,6)],p.mark,4.2);
      line(ctx,trace([q(2.5,0),q(2.5,5),q(0,5)],u),p.mark,2.8,[7,6]);
      line(ctx,trace([q(2,4),q(2.5,4),q(3,6)],v),p.other,4,[8,5]);
      for(const [h,c,a] of [[5,p.mark,u],[4,p.other,v]])if(a===1)dot(ctx,...q(2.5,h),7,p.paper,c,3);
    }
    for(const [t,h] of observed){
      const amount=action!=="read"||t!==3?1:u>.5?1:0;
      if(amount)dot(ctx,...q(t,h),8.5,t===3&&action==="read"?p.mark:p.ink,p.paper,2.6);
    }
  }});
}
const cm=(id,title,answer,wrong)=>number(id,title,answer,{unit:"cm",wrong});
exercise({decoration:false,steps:[
  {title:"Jeden Morgen um acht",tag:"Bilder",
    question:"Die Bilder zeigen dieselbe Pflanze an vier aufeinanderfolgenden Tagen. Lies vom Boden bis zur obersten Knospe. Wie hoch ist sie am zweiten und am vierten Morgen?",
    widget:reveal({...mornings,requireAnswer:true}),
    fields:[cm("two","Tag 2",4,"Jeder kleine Strich links steht für einen Zentimeter. Peile die Spitze des zweiten Pflänzchens an."),
      cm("four","Tag 4",8,"Folge der Höhe der vierten Knospe bis zur Skala links.")],
    hint:"Halte den Rand eines Blattes waagerecht an die Spitze der Knospe. Wo trifft der Rand auf die Skala?",
    solution:"Am zweiten Tag sind es 4 cm, am vierten 8 cm. Von einem Morgen zum nächsten wurden 2 cm mehr gemessen. Wie sich die Höhe dazwischen verändert hat, zeigen die Bilder noch nicht."},
  {title:"Die Lücke im Diagramm",tag:"Punkte",
    question:"In der Tabelle gehört zu jedem Tag genau eine gemessene Höhe. Solche Paare bilden eine Zuordnung. Welcher Punkt fehlt für Tag 3? Nenne die Koordinaten in der Reihenfolge waagerecht, dann senkrecht.",
    widget:graph({action:"read",alt:"Unten stehen Tag 1 bis 4 und Höhe 2, 4, 6 und 8 Zentimeter. Oben fehlt der Punkt für den dritten Tag.",
      explain:"Drei Schritte nach rechts und sechs Zentimeter auf der Höhenachse geben das Paar drei und sechs."}),
    fields:[number("day","Waagerechte Koordinate",3,{wrong:"Lies den Tag oben in der markierten Spalte."}),
      number("height","Senkrechte Koordinate",6,{wrong:"Welche Höhe steht unter dem dritten Tag?"})],
    hint:"Beginne am Nullpunkt unten links. Geh zuerst auf der Achse mit der Aufschrift „Tag“ nach rechts.",
    solution:"Zum dritten Tag gehören 6 cm. Man schreibt den Punkt auch als (3 | 6). Die Reihenfolge ist wichtig. (6 | 3) wäre eine Höhe von 3 cm an Tag 6."},
  {title:"Zwei passende Vorhersagen",tag:"Morgen",
    question:"Regel A beginnt an Tag 1 bei 2 cm und addiert jeden Tag 2 cm. Regel B macht dasselbe, bleibt aber ab 8 cm bei 8 cm. Was sagen beide für Tag 5 voraus? Welche Regel passt zu allen vier Messungen?",
    widget:graph({action:"next",alt:"Vier ausgefüllte Messpunkte von Tag 1 bis 4 bei zwei, vier, sechs und acht Zentimetern.",
      explain:"Die offenen Kreise sind Vorhersagen. Regel A erwartet zehn Zentimeter, Regel B acht."}),
    fields:[cm("a","Regel A",10,"Gehe von acht noch einmal zwei nach oben."),
      cm("b","Regel B",8,"Die Obergrenze ist am vierten Tag erreicht."),
      choice("fits","Passt zu den bisherigen Messungen",{just:"Nur A",limit:"Nur B",both:"Beide"},"both",
        {wrong:"Unterscheiden sich die beiden Vorschriften vor dem fünften Tag irgendwo?"})],
    hint:"Rechne beide Regeln erst für die Tage 1 bis 4 durch und dann für Tag 5.",
    solution:"A sagt 10 cm voraus, B dagegen 8 cm. Beide treffen alle vier bekannten Punkte. Ein fünfter Messwert könnte eine oder sogar beide Vorhersagen widerlegen. Die Vorhersagen sind als offene Kreise markiert."},
  {title:"Zwölf Stunden später",tag:"Dazwischen",
    question:"Zwischen Tag 2 und 3 wurde eine gerade Linie eingezeichnet. Wie hoch wäre die Pflanze genau nach der Hälfte der Zeit, wenn sie gleichmäßig gewachsen wäre? Was ist daran sicher?",
    widget:graph({action:"between",alt:"Zwischen den Punkten für vier und sechs Zentimeter verläuft ein gerader Strich.",
      explain:"Auf der Geraden ergeben sich fünf Zentimeter. Ein anderer möglicher Verlauf bleibt zunächst bei vier und trifft trotzdem dieselben beiden Punkte."}),
    fields:[cm("middle","Höhe nach der Hälfte der Zeit bei gleichmäßigem Wachstum",5,"Nimm die Hälfte des Zuwachses zu den vier Zentimetern dazu."),
      choice("certain","Aussage über den Zwischenwert",{fact:"Die fünf Zentimeter wurden gemessen.",
        model:"Fünf Zentimeter folgen aus der Annahme eines gleichmäßigen Zuwachses.",
        fixed:"Zwischen zwei Tagesbildern bleibt die Höhe immer gleich."},"model",
        {wrong:"Gab es auch am Abend eine Messung oder sind nur die beiden Morgen bekannt?"})],
    hint:"Stell dir vor, die Pflanze bleibt in der ersten Hälfte bei 4 cm und wächst erst danach. Könnten die Morgenbilder dieselben sein?",
    solution:"Gleichmäßiger Zuwachs ergibt nach zwölf Stunden 4 cm + 1 cm = 5 cm. Doch nur die beiden Endpunkte wurden gemessen. Die gestrichelte Alternative trifft sie ebenfalls und läge nach zwölf Stunden noch bei 4 cm."}
],ending:"Ein Punkt kann eine Beobachtung zeigen. Ein Strich dazwischen oder ein Punkt in der Zukunft braucht eine zusätzliche Annahme. Sage dazu, welche du benutzt."});
