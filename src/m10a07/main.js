import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { treeRings } from "../../shared/math/material/tree-rings.js";
import { forestTable } from "../../shared/math/material/bark.js";
import { dot,label,line,box } from "../../shared/math/view/draw.js";

const table=forestTable(),blank=treeRings([100,144],339),ring=treeRings([100,120,144],339);
shortTest({decoration:false,lead:"Im Modell wächst der Radius eines Baumstamms in zwei Jahren von 100 auf 144 mm. In beiden Jahren gilt derselbe positive Wachstumsfaktor q.",
 steps:[{title:"Zwei gleiche Faktoren",question:"Gib q, den jährlichen Zuwachs in Prozent und den Radius nach einem Jahr an. Warum ist es falsch, den gesamten prozentualen Zuwachs einfach zu halbieren?",
  widget:reveal({paper:"night",duration:4,alt:"Stammquerschnitt mit einem Anfangsradius von 100 und einem Endradius von 144 Millimetern. Der mittlere Ring fehlt.",
    explain:"Zwischen den Radien 100 und 144 mm liegt die Jahresmarke bei 120 mm. Die Zuwächse sind 20 und 24 mm.",
    paint({ctx,p,m,model}){
      table(ctx);
      box(ctx,0,0,760,400,"#0e201dad");
      const x=199,y=200,k=1.14;
      if(model.show)ring(ctx,x,y,2,k,{highlight:m.range(1,3.8)});
      else blank(ctx,x,y,1,k);
      for(const [i,r] of [100,120,144].entries()){
        const a=[-.75,0,.75][i],point=[x+r*k*Math.cos(a),y+r*k*Math.sin(a)];
        const Y=73+i*128;
        if(i!==1||model.show){
          line(ctx,[point,[405,Y],[439,Y]],"#fff2bd",2.5);
          dot(ctx,...point,5,"#fff7bd","#402517",2);
        }
        label(ctx,"Jahr "+i,554,Y-24,{size:23,color:p.other});
        const text=i===1&&(!model.show||m.t<1)?"?":r;
        label(ctx,text+" mm",554,Y+20,{size:37,color:p.ink});
      }
    }}),
  fields:[number("q","Faktor q","1,2",{wrong:"Der Gesamtfaktor ist 1,44. Ziehe seine positive Quadratwurzel."}),
   number("pct","Zuwachs pro Jahr",20,{unit:"%",wrong:"Ziehe vom Faktor 1 ab. Rechne den verbleibenden Anteil in Prozent um."}),
   number("mid","Radius nach Jahr 1",120,{unit:"mm",wrong:"Multipliziere den Anfangsradius mit q. Prüfe, ob ein weiterer Schritt 144 mm ergibt."}),
   choice("why","Wechsel des Grundwerts",{same:"Die Prozentzahl ist gleich, also sind beide Ringe gleich breit.",new:"Der zweite Zuwachs wird vom bereits größeren Radius berechnet.",area:"Für den Radius muss man die Zuwächse der Kreisfläche addieren."},"new",{wrong:"Prüfe, auf welche Länge sich der Prozentsatz im zweiten Jahr bezieht."})],
  hint:"Der Radius nach zwei Jahren ist 100 · q². Wäre 1,22 der gesuchte Faktor, ergäbe das 148,84 mm.",
  solution:"q² = 144/100 = 1,44. Wegen q > 0 gilt q = 1,2. Der Zuwachs beträgt jährlich 20 %. Im ersten Jahr sind das 20 mm. Im zweiten sind es 20 % von 120 mm, also 24 mm."}]},
 {title:"Eine abnehmende Menge",question:"Ein Vorrat sinkt in zwei gleich langen Intervallen von 250 g auf 160 g. Der positive Faktor ist jedes Mal derselbe. Bestimme ihn, den Verlust in Prozent pro Intervall und den Zwischenstand.",
   fields:[number("factor","Faktor pro Intervall","0,8",{wrong:"Nach zwei Schritten ist noch der Anteil 160/250 da. Welche positive Zahl ergibt beim Quadrieren diesen Anteil?"}),
    number("loss","Verlust je Intervall als positive Zahl",20,{unit:"%",wrong:"Der Anteil, der bleibt, und der Verlust ergeben zusammen 100 %."}),
    number("amount","Zwischenstand",200,{unit:"g",wrong:"Wende den Faktor erst einmal auf die 250 g an."})],
   hint:"Der Restanteil ist 0,64. Bestimme den positiven Faktor vor der Umrechnung in Prozent.",
   solution:"q = √(160/250) = √0,64 = 0,8. Es gehen jeweils 20 % verloren. Aus 250 g werden 200 g, dann 160 g. Die Verluste betragen zuerst 50 g, dann 40 g."});
