import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { foldingBox } from "../../shared/math/models/folding-box.js";
import { boxStudio } from "../../shared/math/scenes/box-studio.js";

const {stage,paint,pin,note}=boxStudio();
const cube=foldingBox(2,2,2),carton=foldingBox(4,2,3),trap=foldingBox(2,2,2,{overlap:true});
function paper(net,{source,target,alt,explain,start,finish,yaw=-.73,pitch=.47,wrong=false}){
  return reveal({duration:7.6,alt,explain,requireAnswer:true,
    paint({ctx,m,model}){
      stage(ctx);
      const u=model.show?m.range(.52,3.8):0;
      const b=model.show?m.range(3.9,5.1):0,l=model.show?m.range(5.15,6.52):0;
      const box=net.at(u,b,l);
      const side=yaw*u,up=pitch*u-(wrong?1.12*m.range(6.6,7.5):0);
      const flat=u===0,done=l===1;
      const marked=target?.[model.values.joint];
      const c=paint(ctx,box,{yaw:side,pitch:up,
        letters:flat?true:done?(wrong?[0,3]:side>1.8?[1,2,5]:[0,3,5]):false,
        hot:wrong?[4,5]:[],opacity:flat?1:m.range(6.6,7.45)});
      if(source&&flat){
        pin(ctx,c,box,source);
        if(marked)pin(ctx,c,box,marked,1);
      }
      if(source&&done)pin(ctx,c,box,source,2);
      note(ctx,done?finish:flat?marked?"Rot vorgegeben · gestrichelt deine Wahl":start:
        l>0?"Die letzte Fläche klappt zu.":b>0?"Nun klappt E um.":"A, B, C und D bilden den Mantel.");
    }});
}
const strip="A, B, C und D liegen von links nach rechts in einer Reihe. Unter A liegt E, über A liegt F.";
exercise({decoration:false,steps:[
  {title:"Den Streifen zum Ring schließen",tag:"Würfel",
    question:"Ein Netz zeigt alle Flächen eines Körpers flach ausgebreitet. Falte die sechs Quadrate in Gedanken. Welche freie Kante trifft die rote linke Kante von A? Wähle die Kante und bestimme die Fläche gegenüber von A.",
    widget:paper(cube,{source:"Al",target:{b:"Bt",d:"Dr",f:"Fl"},
      alt:"Würfelnetz. "+strip+" Rot ist A links.",
      explain:"Die rechte Kante von D und die linke von A treffen sich in derselben senkrechten Würfelkante.",
      start:"Vorgegeben · A links",finish:"A links trifft D rechts."}),
    fields:[choice("joint","Meine zweite Kante",{b:"Oben an B",d:"Rechts an D",f:"Links an F"},"d",
      {wrong:v=>v==="f"?"F klappt als Deckel auf die Öffnung. Kann seine Kante dann senkrecht stehen?":"Aus dem Streifen wird ein Ring. Wo sind seine beiden Enden?"}),
      choice("back","Rückseite zu A",{b:"B",c:"C",d:"D",e:"E"},"c",
        {wrong:"B und D grenzen an A. E hängt unten. Welche der vier Wände ist zwei Faltungen von A entfernt?"})],
    hint:"Halte A fest. B wird die rechte Wand. C dreht sich hinter A und D bildet die linke Wand.",
    solution:"Der Streifen schließt sich zwischen A links und D rechts. C ist die Rückseite zu A. B und D stehen einander gegenüber, ebenso E und F."},
  {title:"Die kurze Kante am Deckel",tag:"Quader",
    question:"Dieser Quader ist 4 cm breit, 2 cm tief und 3 cm hoch. A ist die Vorderseite. F wird zum Deckel. Welche obere Kante trifft die rote linke Kante von F? Gib auch die gemeinsame Länge an.",
    widget:paper(carton,{source:"Fl",target:{b:"Bt",c:"Ct",d:"Dt"},
      alt:"Quadernetz. "+strip+" A und C sind 4 mal 3, B und D 2 mal 3. E und F sind 4 mal 2. Rot ist F links.",
      explain:"Die linke Kante des Deckels F und die obere Kante der linken Wand D fallen aufeinander. Beide sind zwei Zentimeter lang.",
      start:"Vorgegeben · F links",finish:"F links trifft D oben · 2 cm"}),
    fields:[choice("joint","Meine zweite Kante",{b:"Oben an B",c:"Oben an C",d:"Oben an D"},"d",
      {wrong:v=>v==="b"?"Die Länge passt. B wird aber die rechte Wand. Wo liegt die linke Wand?":"Die Oberkante von C ist so lang wie die Vorderseite breit ist. Passt das zur kurzen Deckelkante?"}),
      number("length","Gemeinsame Länge",2,{unit:"cm",wrong:"Gehe am Deckel von vorn nach hinten. Diese Strecke misst die Tiefe."})],
    hint:"B und D passen beide zur Länge. Entscheide anhand der Lage, welche davon links an A grenzt.",
    solution:"F links trifft D oben. Die Tiefe misst 2 cm. Auch B oben ist 2 cm lang, trifft aber die rechte Seite des Deckels. Gleiche Länge allein entscheidet die Frage nicht."},
  {title:"Bis an die Rückwand",tag:"Deckel",
    question:"Welche Kante wird die rote freie Oberkante von F hinten berühren? Welche Fläche liegt nach dem Falten dem Deckel gegenüber?",
    widget:paper(carton,{source:"Ft",target:{a:"Al",b:"Bt",c:"Ct",d:"Dr"},yaw:2.55,
      alt:strip+" Rot ist der äußere Rand über F.",
      explain:"Der lange Rand von F trifft die Oberkante von C auf der Rückseite. Darunter liegt der Boden E.",
      start:"Vorgegeben · F oben",finish:"F oben trifft C oben · 4 cm"}),
    fields:[choice("joint","Meine zweite Kante",{a:"Links an A",b:"Oben an B",c:"Oben an C",d:"Rechts an D"},"c",
      {wrong:"Suche die zur Breite von A passende Kante auf der Rückseite."}),
      choice("opposite","Gegenüber von F",{a:"A",c:"C",e:"E"},"e",
        {wrong:"Welche Fläche schließt die Öffnung unten?"})],
    hint:"Stelle dir vor, du legst eine Hand auf den Deckel. Welche Wand stützt deine Fingerspitzen an der hinteren Kante?",
    solution:"Die obere Kante von F reicht bis zur oberen Kante der Rückwand C. Die beiden Kanten messen 4 cm. Gegenüber von F liegt der Boden E."},
  {title:"Sechs Quadrate und ein Loch",tag:"Gegenfall",
    question:"Hier hängen E und F beide oben am Streifen. Kann daraus ein Würfel werden? Erkläre die Lage der beiden Quadrate durch deine Wahl und finde eine Reparatur. F soll an A bleiben.",
    widget:paper(trap,{wrong:true,
      alt:"Vier Quadrate von links nach rechts A, B, C, D. Ein Quadrat F hängt über A. E liegt über C. Unter dem Streifen liegt kein Quadrat.",
      explain:"E und F legen sich beide oben auf dieselbe Öffnung. Der Blick von unten zeigt das fehlende Quadrat.",
      start:"E und F sitzen über dem Streifen.",finish:"Unten fehlt der Boden."}),
    fields:[choice("error","Was passiert beim Falten?",{fit:"Es passt, weil es sechs Quadrate sind.",hole:"E und F überdecken sich. Unten bleibt offen.",two:"E und F bilden zwei gegenüberliegende Wände."},"hole",
      {wrong:"Verfolge die oberen Kanten des Streifens. Welche Öffnung erreicht jedes der beiden Quadrate?"}),
      choice("repair","Wohin kann E stattdessen?",{up:"Über B",down:"Unter C",end:"Rechts an D"},"down",
        {wrong:"Der Mantel hat bereits vier Seiten. Welche Öffnung ist nach F noch frei?"})],
    hint:"Schließe zuerst A bis D zum Ring. Denke dann an den freien Rand oben und an den freien Rand unten.",
    solution:"E und F landen beide oben und überdecken sich vollständig. Unten ist kein Quadrat übrig. Setzt du E unter C, schließt es den Boden. F bleibt der Deckel."}
],ending:"Prüfe am Netz, ob jede Öffnung genau einmal geschlossen wird. Zwei Kanten treffen sich nur dann vollständig, wenn beide Enden zusammenpassen."});
