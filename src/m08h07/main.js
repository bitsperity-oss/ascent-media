import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number,multi } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { clearing } from "../../shared/math/scenes/shadows.js";
import { group,label,line } from "../../shared/math/view/draw.js";
const wood=clearing();
shortTest({decoration:false,lead:"Ein senkrechter Stab ist 1,5 m hoch. Sein Schatten misst 2 m. Zur gleichen Zeit ist der Schatten einer Fichte daneben 12 m lang.",
  steps:[{title:"Miss bis zur Spitze",question:"Vergleiche Baum mit Stab. Rechne im Modell zweier rechtwinkliger Schattendreiecke und markiere seine Voraussetzungen.",
    widget:reveal({paper:"linen",duration:3.6,
      alt:"Stab und Fichte auf der Lichtung. Der Schatten des Stabs ist 2 m lang, der Baumschatten 12 m.",
      explain:"Die Lichtwege durch die Spitzen sind parallel, der Boden ist waagerecht. Die Winkelpaare stimmen überein.",
      paint(s){
        const {ctx,p,m,model}=s;
        const u=m.range(0,2.1);
        wood(s,{paper:u,angles:m.range(1.7,2.9),ray:1,other:1});
        if(!u)return;
        group(ctx,{opacity:m.range(1.7,2.6)},()=>{
          label(ctx,"2 m",128,364,{size:27,color:p.mark});
          label(ctx,"12 m",505,364,{size:27,color:p.other});
          label(ctx,"1,5 m",121,231,{size:26,color:p.mark});
          line(ctx,[[120,251],[95,280]],p.mark,2);
          label(ctx,model.done?"9 m":"?",266,174,{size:36,color:p.other});
        });
      }}),
    fields:[number("scale","Faktor der Schattenlängen",6,{wrong:"Wie oft passen 2 m in 12 m? Vergleiche in der Richtung vom Stab zum Baum."}),
      number("tree","Höhe der Fichte",9,{unit:"m",wrong:"Multipliziere die Höhe des Stabs mit dem Faktor der beiden Schattenlängen."}),
      multi("assume","Welche Annahmen braucht unsere Rechnung?",{
        flat:"Beide Schatten liegen auf waagerechtem Boden.",
        side:"Stab und Baum stehen senkrecht.",
        top:"Die Lichtstrahlen zu beiden Spitzen verlaufen parallel.",
        crown:"Die Fichte muss so breit sein wie der Stab lang ist."},["flat","side","top"],
        {wrong:"Welche Bedingungen sichern gleiche Winkel am Fuß und an der Schattenspitze? Die Breite der Krone geht nicht in die Rechnung ein."})],
    hint:"Welche Winkel stimmen in beiden Dreiecken überein? Betrachte die Lichtstrahlen und die senkrechten Strecken zum Boden.",
    solution:"Der Boden ist waagerecht und die beiden Höhen stehen senkrecht darauf. Die parallelen Sonnenstrahlen liefern ein zweites gleiches Winkelpaar. Daher ist das Baumdreieck ähnlich mit Faktor 12/2 = 6. Die Höhe ist 6 · 1,5 m = 9 m."}],
  ending:"An einem Hang müsstest du zuerst klären, wie die Schatten gemessen wurden und ob beide Dreiecke noch dieselben Winkel haben."}, {title:"Diesmal ist der Schatten gesucht",
  question:"Ein senkrechter Stab ist 2 m hoch. Sein Schatten auf waagerechtem Boden misst 3 m. Gleichzeitig misst ein senkrechter Mast daneben 5 m in der Höhe. Wie lang ist der Schatten des Masts und um welchen Faktor ist sein Dreieck größer?",
  fields:[number("scale","Faktor für die Seitenlängen","5/2",{wrong:"Vergleiche gleichartige Seiten. Teile die Höhe des Masts durch die Höhe des Stabs."}),
    number("shadow","Schattenlänge","15/2",{unit:"m",wrong:"Der Schatten wird im gleichen Verhältnis wie die Höhe verlängert. Zwei zu drei gehört zum kleinen Dreieck."})],
  hint:"Im Modell mit parallelen Sonnenstrahlen ist das Verhältnis Schattenlänge zu Höhe in beiden Dreiecken gleich.",
  solution:"Der Mast ist 5/2 = 2,5 Mal so hoch wie der Stab. Bei gleichem Sonnenstand und waagerechtem Boden ergibt sich eine Schattenlänge von 2,5 · 3 m = 7,5 m."});
