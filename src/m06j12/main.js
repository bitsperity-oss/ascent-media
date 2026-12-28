import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,writing } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { stepBlock } from "../../shared/math/models/step-block.js";
import { unitYard } from "../../shared/math/scenes/unit-yard.js";
import { polygon } from "../../shared/math/view/draw.js";

const {stage,guide,note,camera,block,bed}=unitYard(112);
const base=[4,3,2],house=stepBlock(base,[2,2,2]),long=stepBlock(base,[4,2,1]);
const sizes="Der grüne Quader misst 4 cm mal 3 cm und ist 2 cm hoch. Der gelbe Würfel hat Kanten von 2 cm.";
function pieces(area){
  return reveal({duration:5.2,alt:sizes+" Beide Klötze liegen getrennt. Jedes kleine Quadrat misst einen Quadratzentimeter.",
    explain:area?"Der Quader hat drei Paare zu 12, 8 und 6 Quadratzentimetern. Am Würfel sind alle sechs Flächen gleich groß.":
      "Unten liegen zweimal zwölf Einheitswürfel, oben zweimal vier.",
    paint({ctx,m,model}){
      stage(ctx);
      const t=model.show?m.range(.42,4.35):0;
      for(const [x,size,key] of [[207,base,"jade"],[562,house.upper,"honey"]]){
        const [w,d,h]=size;
        const c=camera(size,{x,y:146,yaw:.61+(area?Math.PI*t:0),pitch:.46,unit:54,target:[w/2,d/2,h/2+(area?0:.32*t)]});
        bed(ctx,c,w,d,{grid:false});
        if(area)block(ctx,c,[0,0,0],size,key);
        else for(let j=0;j<h;j++)block(ctx,c,[0,0,j*(1+.64*t)],[w,d,1],key);
        guide(ctx,key==="jade"?"4 cm × 3 cm × 2 cm":"2 cm × 2 cm × 2 cm",x,289,{max:321,size:31});
      }
      note(ctx,t===1?(area?"52 cm²  +  24 cm²  =  76 cm²":"24 cm³  +  8 cm³  =  32 cm³"):
        area?"Die Klötze vor dem Verleimen":"Ein kleiner Würfel misst 1 cm³");
    }});
}
function glue(b,fold,finish,explain){
  const flat=b===long;
  return reveal({duration:5.2,
    alt:(flat?"Auf den 4 cm mal 3 cm mal 2 cm großen Quader kommt eine Platte von 4 cm mal 2 cm und 1 cm Höhe.":sizes)+
      (fold?" Der Würfel ist nach links aufgeklappt. Die beiden Leimstellen sind rot markiert.":" Der gelbe Klotz steht bündig an der vorderen linken Ecke auf dem grünen."),
    explain,
    paint({ctx,m,model}){
      stage(ctx);
      const f=model.show?m.range(.48,4.48):0,t=fold?1-f:f;
      const c=camera([4,3,4],{x:380,y:flat?169+5*t:170,yaw:.83,pitch:.43,unit:flat?51-14*t:51,
        target:[2-t,1.5,flat?1.6+1.02*t:2.08]});
      bed(ctx,c,4,3,{grid:false});
      block(ctx,c,[0,0,0],b.lower,"jade");
      const mark=points=>polygon(ctx,points,"#c13d21bd","#fff7d4",3.7);
      if(t>0)mark(b.patch.map(([x,y])=>c.project([x,y,2])));
      const upper=b.hinge(t).frame(c);
      block(ctx,upper,[0,0,0],b.upper,"honey");
      if(upper.normal[2]<0)mark(b.patch.map(upper.project));
      note(ctx,f===1?finish:flat?"Oben  4 cm × 2 cm × 1 cm":fold?"Zwei Seiten bekommen Leim":"Jedes kleine Quadrat misst 1 cm²");
    }});
}
exercise({decoration:false,steps:[
  {title:"Wie viel Holz steckt im Haus?",tag:"Holz",
    question:"Unten ein Quader mit 4 cm Länge, 3 cm Breite und 2 cm Höhe, oben ein Würfel mit 2 cm Kantenlänge. Beide sind aus massivem Holz. Bestimme das Volumen der Klötze und des ganzen Hauses. Den dünnen Leim lassen wir weg.",
    widget:pieces(false),fields:[
      number("base","Untergeschoss",24,{unit:"cm³",wrong:"Wie viele Würfel passen in eine Lage mit vier Reihen zu je drei? Wie viele Lagen gibt es?"}),
      number("top","Obergeschoss",8,{unit:"cm³",wrong:"Jede Lage hat vier Würfel. Zähle alle Lagen."}),
      number("house","Ganzes Haus",house.model.volume,{unit:"cm³",wrong:"Beide Klötze bleiben vollständig erhalten. Wie viel Holz haben sie zusammen?"})],
    hint:"Zähle die kleinen Würfel erst in einer Lage, dann in allen Lagen.",
    solution:"Der untere Quader hat 4 · 3 · 2 = 24, der Würfel 2 · 2 · 2 = 8 kleine Würfel. Sie füllen zusammen 32 cm³. An der Naht berühren sie sich, ohne dass Holz doppelt gezählt wird."},
  {title:"Erst malen, dann kleben?",tag:"Farbe",
    question:"Stell dir vor, du würdest jeden Klotz einzeln rundum anmalen. Wie viele Quadratzentimeter wären es jeweils, auch auf der Rückseite und unten?",
    widget:pieces(true),fields:[
      number("base","Oberfläche des Quaders",52,{unit:"cm²",wrong:"Vorne und hinten sind es je 4 mal 2, rechts und links je 3 mal 2. Denke auch an oben und unten."}),
      number("top","Oberfläche des Würfels",24,{unit:"cm²",wrong:"Wie viele gleich große Seitenflächen hat der Würfel? Jede enthält vier Quadrate."})],
    hint:"Suche jeweils die Fläche auf der gegenüberliegenden Seite. Am Quader ergeben sich drei Paare.",
    solution:"Am Quader zählen wir 2 · (4 · 3 + 4 · 2 + 3 · 2) = 52 Quadrate, am Würfel 6 · 2 · 2 = 24. Vor dem Kleben wären zusammen 76 cm² zu bemalen."},
  {title:"Wo kommt der Leim hin?",tag:"Naht",
    question:"Jetzt wird zuerst geklebt. Der Würfel steht ganz auf dem unteren Klotz. Wie groß ist sein Abdruck? Wie viele zuvor freie Flächen dieser Größe liegen anschließend an der Naht verborgen?",
    widget:glue(house,false,"Zwei Leimstellen von je 4 cm²","Die rote Unterseite des Würfels und ihr roter Abdruck auf dem Quader passen genau aufeinander."),
    fields:[number("one","Abdruck auf dem Quader",house.contact,{unit:"cm²",wrong:"Der Abdruck ist ein Quadrat von 2 cm mal 2 cm. Gefragt ist nur der Abdruck."}),
      choice("faces","Verborgen sind",{a:"eine Fläche.",b:"zwei Flächen.",c:"vier Flächen."},"b",
        {wrong:"Trenne die Teile gedanklich. Wo bliebe auf jedem Teil ein Leimfleck?"})],
    hint:"Stemple mit der Unterseite des Würfels auf den Quader. Wo findest du nachher die Farbe des Stempels?",
    solution:"Der Abdruck misst 2 cm · 2 cm = 4 cm². Die Unterseite des Würfels liegt genau darauf. An der einen Naht verschwinden zwei Flächen von je 4 cm²."},
  {title:"Die Außenhaut des Hauses",tag:"Anstrich",
    question:"Zusammen hatten die getrennten Klötze 76 cm² Oberfläche. Wie viel davon liegt nach dem Zuklappen innen? Wie viel bleibt für den Anstrich außen? Hebe das Haus dafür an, auch der Boden bekommt Farbe.",
    widget:glue(house,true,"76 cm²  −  2 · 4 cm²  =  68 cm²","Zwei rote Quadrate verschwinden beim Zuklappen im Inneren. Alle anderen kleinen Quadrate bleiben außen."),
    fields:[
      number("hidden","Verdeckte Fläche insgesamt",2*house.contact,{unit:"cm²",wrong:"An der Naht fällt auf jedem Klotz ein Quadrat von 4 cm² weg."}),
      number("outside","Zu bemalen",house.model.area,{unit:"cm²",wrong:v=>v==="72"?"Damit wäre nur ein Leimfleck abgezogen. Was geschieht mit dem anderen?":"Ziehe alle innen liegenden Stellen von den ursprünglichen 76 cm² ab."})],
    hint:"Decke die roten Stellen mit den Fingerspitzen ab. Nach dem Zusammenfügen erreicht dein Pinsel keine von beiden.",
    solution:"Auf jedem Klotz fallen 4 cm² weg. Innen liegen also 8 cm² der früheren Oberfläche. 76 cm² − 8 cm² = 68 cm² bleiben außen."},
  {title:"Ein zweiter Entwurf",tag:"Entwurf",
    question:"Das Untergeschoss bleibt gleich. Oben liegt jetzt eine 4 cm lange, 2 cm breite und 1 cm hohe Platte. Welches Haus braucht bei gleichem Anstrich weniger Farbe? Erkläre dem Dorfteam, wie das bei gleicher Holzmenge möglich ist.",
    widget:glue(long,false,"Zwei Leimstellen von je 8 cm²","Die Platte liegt mit der großen Seite auf. Der Abdruck und ihre Unterseite messen jeweils acht Quadratzentimeter."),
    fields:[
      number("wood","Holz im neuen Haus",long.model.volume,{unit:"cm³",wrong:"Vergleiche das Produkt 4 · 2 · 1 mit dem Produkt 2 · 2 · 2. Das Untergeschoss bleibt."}),
      number("surface","Neue Außenfläche",long.model.area,{unit:"cm²",wrong:"Die drei verschiedenen Rechtecke der Platte messen 8, 4 und 2 cm². Berechne die Oberfläche beider Klötze und ziehe die beiden Leimstellen ab."}),
      writing("letter","Meine Empfehlung und mein Rechenweg")],
    criteria:["Ich habe die Holzmenge beider Obergeschosse verglichen.","Ich habe die Oberfläche der Platte und die beiden verdeckten Stellen berechnet.","Ich nenne den sparsameren Entwurf und die Größe der eingesparten Fläche."],
    hint:"Die Platte hat dieselbe Holzmenge wie der Würfel, aber eine andere Oberfläche und einen größeren Abdruck. Rechne beides neu.",
    solution:"Ich würde die Platte wählen. Sie hat wie der Würfel 8 cm³, das ganze Haus also wieder 32 cm³. Die Platte hat 2 · (8 + 4 + 2) = 28 cm² Oberfläche. Davon und vom Quader verschwinden je 8 cm². Außen bleiben 52 + 28 − 16 = 64 cm². Das spart gegenüber dem ersten Haus 4 cm² Anstrich."}
],ending:"Holz zählt in Kubikzentimetern, Anstrich in Quadratzentimetern. An jeder Naht treffen sich zwei Flächen. Dieselbe Menge Holz kann ganz verschieden viel Außenhaut haben."});
