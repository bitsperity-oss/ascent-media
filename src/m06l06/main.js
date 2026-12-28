import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,multi,number } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { rainCups } from "../../shared/math/scenes/rain-cups.js";
import { drop } from "../../shared/math/material/ripple.js";
import { line,group,box } from "../../shared/math/view/draw.js";
import { gradient } from "../../shared/math/view/surface.js";
import { decimal } from "../../shared/math/view/plot.js";

const {stage,word,note}=rainCups(234);
const days=["Mo","Di","Mi","Do","Fr","Sa","So"],values=[2,0,null,6,">10",0,3];
const cream="#fff7d4",mint="#aaf3e4",gold="#ffcb64",ink="#123b36";
const diary="Mo 2, Di 0, Mi kein Eintrag, Do 6, Fr übergelaufen bei 10, Sa 0 und So 3. Alle Werte in Millimetern.";
const exact=values.reduce((n,x)=>typeof x==="number"?n+x:n,0);
function series(focus,message){
  return reveal({duration:4,alt:diary,explain:diary+" "+message,requireAnswer:true,
    paint({ctx,m,model}){
      stage(ctx);
      word(ctx,"Sieben Tage  ·  Regenhöhe in mm",380,34,cream,34);
      for(const [i,n] of values.entries()){
        const x=83+99*i,unknown=n===null,full=n===">10";
        const active=focus.includes(i)&&model.show;
        const t=active?m.range(.18,.75):0;
        const color=t===1?gold:cream;
        if(t)group(ctx,{opacity:t},()=>box(ctx,x-45,66,90,265,ink,8,gold));
        word(ctx,full&&t<1?"voll":n??"–",x,93,color,32,86);
        if(unknown){
          box(ctx,x-30,132,60,130,"#142c2ccc",9);
          word(ctx,"?",x,200,cream,48);
        }else{
          const top=271-(full?10:n)*14.2;
          box(ctx,x-27,129,54,143,"#dbfff738",4,color);
          if(n){
            box(ctx,x-25,top,50,271-top,gradient(ctx.createLinearGradient(x-25,0,x+25,0),
              "#42b7bc","#82e1c4","#268994"),2);
            line(ctx,[[x-25,top],[x+25,top]],mint,3.8);
          }
          for(let k=0;k<=10;k++)line(ctx,[[x+27,271-k*14.2],[x+(k%5?21:12),271-k*14.2]],color,2);
          if(full){
            line(ctx,[[x+17,129],[x+31,129],[x+36,135]],mint,4.7);
            drop(ctx,x+37,149+89*m.range(.7,1.81),7);
          }
        }
        word(ctx,days[i],x,305,color,31,86);
      }
      note(ctx,m.t<1.92?"Am Freitag ist Wasser übergelaufen.":message);
    }});
}
function possible({ctx,m}){
  stage(ctx);
  word(ctx,"Zwei mögliche Wochen  ·  in mm",380,41,cream,35);
  for(const [i,k] of ["Fall","Mi","Fr","Rest","Summe"].entries())word(ctx,k,83+145*i,112,mint,31,137);
  line(ctx,[[35,146],[724,146]],cream,2.1);
  for(const [j,[w,f]] of [[0,10.2],[5,11.5]].entries()){
    const data=[j?"B":"A",w,f,exact,w+f+exact];
    const y=193+j*81;
    for(const [i,n] of data.entries()){
      const op=i===4?m.stagger(j,1.3,.51,.73):1;
      group(ctx,{opacity:op},()=>word(ctx,i?decimal(n,2):n,83+145*i,y,i===4?gold:cream,36,134));
    }
  }
  note(ctx,m.t<2.66?"Rest   ·   fünf genau gemessene Tage":"Beide Wochen passen zur Liste.");
}
const mm=(id,label,value,wrong)=>number(id,label,value,{unit:"mm",wrong});
exercise({decoration:false,steps:[
  {title:"Trocken oder unbekannt?",tag:"Einträge",
    question:"Jeden Morgen leeren wir den Regenmesser. Die eingetragenen Werte gelten hier als genau. Am Mittwoch wurde das Glas ohne Ablesen geleert. Am Freitag lief es über. Welche Tage waren sicher trocken? An welchem Tag fehlt die Messung vollständig?",
    widget:series([1,2,5],"Zweimal 0 mm   ·   einmal unbekannt"),
    fields:[multi("dry","Sicher 0 mm",{tu:"Dienstag",we:"Mittwoch",fr:"Freitag",sa:"Samstag"},["tu","sa"],
      {wrong:"Eine gemessene Null steht ausdrücklich im Heft. Das leere Feld könnte auch für einen Regentag stehen."}),
      choice("missing","Ohne Messwert",{tu:"Dienstag",we:"Mittwoch",fr:"Freitag"},"we",
        {wrong:"Für den Freitag reicht die Beobachtung immerhin für eine Grenze. Wo wissen wir gar nichts über die Regenhöhe?"})],
    hint:"Suche zuerst alle Ziffern 0. Der Strich in der Liste steht für eine ausgelassene Ablesung.",
    solution:"Dienstag und Samstag sind mit 0 mm gemessen. Am Mittwoch fehlt jede Ablesung. Das Wasser könnte an diesem Tag auch hoch im Glas gestanden haben."},
  {title:"Wie voll ist zu voll?",tag:"Überlauf",
    question:"Bei genau 10 mm reicht das Wasser bis zum Rand. Am Freitag ist nachweislich Wasser darübergelaufen. Welchen Regen können wir für Freitag behaupten? Addiere außerdem nur die fünf genau bekannten Tageswerte.",
    widget:series([0,1,3,5,6],"(2 + 0 + 6 + 0 + 3) mm = 11 mm"),
    fields:[choice("friday","Am Freitag fielen",{less:"weniger als 10 mm",equal:"genau 10 mm",more:"mehr als 10 mm"},"more",
      {wrong:"Am Rand wäre das Glas gerade voll. Das Wasser außerhalb kam noch dazu."}),
      mm("exact","Summe der fünf genauen Werte",exact,"Lass Mittwoch und Freitag in dieser Summe weg. Zähle beide Nullen mit.")],
    hint:"Trenne das Wasser im Glas von den Tropfen, die zusätzlich über den Rand gelaufen sind.",
    solution:"Die fünf genauen Werte ergeben (2 + 0 + 6 + 0 + 3) mm = 11 mm. Am Freitag kamen zu den 10 mm im Glas weitere Tropfen hinzu. Es waren also mehr als 10 mm."},
  {title:"Eine sichere Grenze",tag:"Grenze",
    question:"Nimm die 11 mm der fünf Tage und zähle den Inhalt des vollen Freitagsglases dazu. Wo liegt diese Grenze? Wie verhält sich die wirkliche Wochensumme dazu, auch falls der Mittwoch ganz trocken war?",
    widget:series([2,4],"11 mm + 10 mm + Überlauf + Mittwoch"),
    fields:[mm("edge","Summe bis zur Grenze",21,"Nimm die fünf genau erfassten Tage und die 10 mm bis zum Rand. Überlauf und Mittwoch sind noch offen."),
      choice("how","Die ganze Woche liegt",{atleast:"auf dieser Grenze oder darüber, beides ist möglich.",strict:"sicher über dieser Grenze.",below:"möglicherweise darunter."},"strict",
        {wrong:"Der Mittwoch kann null beitragen. Kann der beobachtete Überlauf ebenfalls null sein?"})],
    hint:"Die Regenhöhe vom Mittwoch ist mindestens null. Der verlorene Anteil vom Freitag ist größer als null.",
    solution:"11 mm + 10 mm = 21 mm. Das übergelaufene Wasser erhöht diese Summe auf jeden Fall. Für die Woche sind mehr als 21 mm sicher. Wie viel mehr, steht noch nicht fest."},
  {title:"Warum keine ganze Zahl folgt",tag:"Gegenprobe",
    question:"Ein Kind behauptet, dann müssten es mindestens 22 mm gewesen sein. Berechne die Wochensummen für zwei denkbare Ergänzungen. A hat am Mittwoch 0 mm und am Freitag 10,2 mm. B hat 5 mm und 11,5 mm. An den anderen Tagen bleiben es zusammen 11 mm.",
    widget:reveal({duration:4.2,requireAnswer:true,paint:possible,
      alt:"A mit 0 und 10,2 mm, B mit 5 und 11,5 mm, dazu in beiden Fällen 11 mm.",
      explain:"Die Wochensummen 21,2 und 27,5 mm sind unterschiedlich. Beide passen zu allen Angaben."}),
    fields:[mm("a","Woche A","21,2","Addiere 0 mm und 10,2 mm zu den übrigen 11 mm."),
      mm("b","Woche B","27,5","Rechne 5 mm und 11,5 mm zusammen. Dazu gehören die 11 mm der fünf anderen Tage."),
      choice("conclusion","Was folgt aus den Beispielen?",{whole:"Mindestens 22 mm sind sicher.",lower:"Mehr als 21 mm ist sicher. Die genaue Summe ist offen.",average:"Nimm den Mittelwert von A und B als genaue Summe."},"lower",
        {wrong:"Fall A passt zur Liste und liegt unter 22 mm. Wir wissen auch nicht, welche Ergänzung zutrifft."})],
    hint:"Ein Teil eines Millimeters reicht zum Überlaufen. Schon eine mögliche Woche mit weniger als 22 mm kann die Behauptung widerlegen.",
    solution:"Woche A ergibt 21,2 mm. Das widerlegt die Behauptung. B ergibt 27,5 mm. Beide würden denselben Eintrag im Regenheft hinterlassen. Eine genaue Summe und damit auch ein genauer Tagesmittelwert lassen sich daraus nicht berechnen."}
],ending:"Trage künftig 0 für eine gemessene Null, ein eigenes Zeichen für eine Lücke und die überschrittene Grenze bei Überlauf ein. Dann weiß die nächste Person, was sie aus deinen Messungen schließen darf."});
