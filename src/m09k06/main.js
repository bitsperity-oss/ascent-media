import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { chord } from "../../shared/math/models/chord.js";
import { line,group,dot,label } from "../../shared/math/view/draw.js";
import { wedge } from "../../shared/math/view/angles.js";
import { arc } from "../../shared/math/view/geometry.js";
import { polar,rad } from "../../shared/math/models/geometry.js";
import { decimal } from "../../shared/math/view/plot.js";

const route=chord([214,200],150,116);
const back=chord([222,202],146,112);
const blunt=reveal({paper:"meadow",duration:3.6,alt:"Eine Beobachterin auf dem kürzeren Bogen sieht die Sehne AB unter 124°.",
  explain:({done})=>done?"Gegenbogen 248°, eigener Bogen 112°, gegenüber 56°.":"Der Blickwinkel gehört zum Bogen auf der anderen Seite der Sehne.",
  paint({ctx,p,m,model}){
    const {A,B,O,r,start,angle}=back,here=back.at(50),other=back.at(236),u=model.show?m.range(0,1.8):0;
    dot(ctx,...O,r,null,p.ink,2.4);
    line(ctx,[A,B],p.ink,3.2);
    if(u)arc(ctx,O,r,-rad(start+angle),-rad(start+angle+(360-angle)*u),p.other,7);
    for(const [i,t] of [0,angle].entries()){
      label(ctx,i?"B":"A",...polar(O,r+27,-rad(start+t)),{size:26,color:p.ink});
      dot(ctx,...back.point(t),6,p.ink);
    }
    line(ctx,[A,here.C,B],p.mark,3.4);
    dot(ctx,...here.C,8,p.mark,p.ink,2);
    wedge(ctx,p,A,here.C,B,{r:32,ink:p.mark});
    if(model.done)group(ctx,{opacity:m.range(1.8,2.8)},()=>{
      line(ctx,[A,other.C,B],p.other,3,[10,6]);
      dot(ctx,...other.C,7,p.other,p.ink,2);
      wedge(ctx,p,A,other.C,B,{r:44,ink:p.other});
    });
    label(ctx,"Blick   124°",575,78,{size:32,color:p.mark});
    label(ctx,"Gegenbogen   "+(model.done?"248°":"?"),575,158,{size:29,color:p.other});
    label(ctx,"eigener Bogen   "+(model.done?"112°":"?"),575,232,{size:29,color:p.ink});
    label(ctx,"gegenüber   "+(model.done?"56°":"?"),575,306,{size:29,color:p.other});
  }});
shortTest({decoration:false,lead:"„Alle Punkte der Kreislinie außer A und B sehen die feste Sehne AB unter demselben Winkel.“ Prüfe die Aussage.",
 steps:[{title:"Zwei Punkte unten, einer oben",question:"Der kleine Bogen AB misst 116°. P und Q liegen auf dem großen Bogen, R auf dem kleinen. Berechne die drei Blickwinkel und entscheide, wann die Behauptung gilt.",
   widget:reveal({paper:"tide",duration:4.6,alt:"P und Q sehen den kleinen Bogen gegenüber, R den großen.",
    explain:"P und Q messen je 58°, bei R sind es 122°. Gleichheit auf beiden Bögen verlangt einen Durchmesser.",
    paint({ctx,p,m,model}){
      const {A,B,O,r,start,angle}=route;
      dot(ctx,...O,r,null,p.ink,2.4);
      line(ctx,[A,B],p.ink,3.2);
      arc(ctx,O,r,-rad(start),-rad(start+angle),p.mark,6);
      for(const [i,t] of [0,angle].entries()){
        label(ctx,i?"B":"A",...polar(O,r+26,-rad(start+t)),{size:25,color:p.ink});
        dot(ctx,...route.point(t),6,p.ink);
      }
      for(const [i,t] of [194,287,58].entries()){
        const v=route.at(t),ink=i===2?p.mark:p.other,s="PQR"[i];
        line(ctx,[A,v.C,B],ink,3,i===1?[10,6]:[]);
        dot(ctx,...v.C,6,ink,p.ink,1.8);
        label(ctx,s,...polar(O,r+24,-rad(start+t)),{color:ink,size:26});
        wedge(ctx,p,A,v.C,B,{r:39,ink,t:model.show?m.stagger(i,1,0,1.2):0});
        const text=model.show?decimal(v.sight,1)+"°":"?";
        group(ctx,{opacity:model.show?m.stagger(i,1,0,.8):1},()=>label(ctx,s+"     "+text,575,131+90*i,{size:35,color:ink}));
      }
      label(ctx,"Bogen AB   116°",573,50,{color:p.ink,size:29});
    }}),
   fields:[number("p","Blickwinkel bei P",58,{unit:"°",wrong:"Halbiere das Maß des Gegenbogens."}),
    number("q","Blickwinkel bei Q",58,{unit:"°",wrong:"Q liegt auf demselben offenen Bogen wie P."}),
    number("r","Blickwinkel bei R",122,{unit:"°",wrong:"R liegt auf dem anderen Bogen. Halbiere 360° − 116°."}),
    choice("claim","Gilt die Behauptung für jede Sehne?",{all:"Ja. Die Länge der Sehne allein legt den Winkel fest.",some:"Nein. Auf einem offenen Bogen sind die Winkel gleich. Auf verschiedenen ergänzen sie sich zu 180°.",never:"Nein. Schon P und Q haben verschiedene Winkel."},"some",{wrong:"Prüfe, welcher der beiden Bögen den Beobachter nicht enthält."}),
    number("same","Gemeinsamer Winkel im einzigen Sonderfall",90,{unit:"°",wrong:"Zwei gleiche Winkel ergänzen sich zu 180°. Wie groß ist jeder?"})],
   hint:"Vergleiche P und Q. Wechsle dann zu R. Zwei gleiche Gegenbögen sind zwei Halbkreise.",
   solution:"P und Q sehen AB unter 58°. R sieht sie unter 244°/2 = 122°. Gleich groß sind die beiden Ergänzungswinkel nur bei je 90°. AB ist dann ein Durchmesser."}]},
 {title:"Vom stumpfen Blick zurück",widget:blunt,question:"Auf einem neuen Kreis misst eine Beobachterin einen Blickwinkel von 124°. Wie groß ist der Bogen gegenüber, wie groß der Bogen mit ihrem Standort und welchen Blickwinkel misst man auf der anderen Seite der Sehne?",
    fields:[number("far","Gegenbogen",248,{unit:"°",wrong:"Verdopple den gemessenen Winkel. Ein Bogen darf mehr als 180° umfassen."}),
      number("here","Bogen mit Beobachterin",112,{unit:"°",wrong:"Beide Bögen zusammen umfassen den Vollkreis."}),
      number("other","Blick von der anderen Seite",56,{unit:"°",wrong:"Beide Blickwinkel ergeben zusammen 180°."})],
    hint:"124° ist stumpf. Die Beobachterin steht auf dem kürzeren Bogen.",
    solution:"Der Bogen ohne die Beobachterin misst 2 · 124° = 248°. Ihr eigener Bogen misst 360° − 248° = 112°. Von der anderen Seite der Sehne ergibt sich ein Winkel von 56°."});
