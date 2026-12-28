import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { proof } from "../../shared/math/tasks/proof.js";
import { unitYard } from "../../shared/math/scenes/unit-yard.js";
import { line,trace } from "../../shared/math/view/draw.js";

const {stage,note,guide,camera,block,bed}=unitYard(228);
const gold="#ffcf71",ink="#123b36";
const small=[3,2,1],pair=["3 × 2 × 1","6 × 4 × 2"];
function double(kind,finish,explain){
  const high=kind==="height";
  const alt="Links 3 cm lang, 2 cm breit, 1 cm hoch. Rechts "+(high?"gleicher Boden, 2 cm hoch.":"6 cm lang, 4 cm breit, 2 cm hoch.");
  return reveal({duration:5.7,alt,explain,
    paint({ctx,m,model}){
      stage(ctx);
      const t=model.show?m.range(.75,4.7):0;
      const gap=kind==="volume"?1.04*t:0;
      for(let j=0;j<2;j++){
        const big=!!j&&!high,n=big?2:1,top=j?2:1;
        const x=high?(j?542:216):j?508:138,y=183;
        const size=[3*n+gap*(n-1),2*n+gap*(n-1),top+gap*(top-1)];
        const c=camera(size,{x,y,unit:high?58:kind==="floor"?52:41,yaw:kind==="floor"?0:.55,pitch:kind==="floor"?Math.PI/2:.44});
        bed(ctx,c,...size.slice(0,2),{grid:false});
        if(kind==="floor"){
          const outline=[[0,0,0],[size[0],0,0],[size[0],size[1],0],[0,size[1],0],[0,0,0]];
          for(let a=0;a<n;a++)for(let b=0;b<n;b++)
            block(ctx,c,[a*3,b*2,-1],small,(a+b)%2?"honey":"jade");
          const path=trace(outline.map(c.project),t);
          line(ctx,path,ink,9);line(ctx,path,gold,5.6);
        }else{
          for(let k=0;k<top;k++)for(let b=n-1;b>=0;b--)for(let a=0;a<n;a++){
            const origin=[a*(3+gap),b*(2+gap),k*(1+gap)];
            const color=(a+b+k)%2?"honey":"jade";
            block(ctx,c,origin,small,color);
          }
        }
        guide(ctx,kind==="floor"?["3 × 2","6 × 4"][j]:high&&j?"3 × 2 × 2":pair[j],x,37,
          {size:29,max:227});
      }
      note(ctx,t===1?finish:kind==="floor"?"Bodenflächen · Längen in cm":"Länge × Breite × Höhe in cm");
    }});
}
exercise({decoration:false,steps:[
  {title:"Band um die Grundfläche",tag:"Boden",
    question:"Ein Quader misst 3 cm mal 2 cm am Boden und ist 1 cm hoch. Wir verdoppeln alle Kanten. Wie lang ist der Rand der großen Grundfläche? Wie groß ist ihre Fläche? Die kleine Grundfläche hat 10 cm Umfang und 6 cm² Fläche.",
    widget:double("floor","Umfang mal 2 · Fläche mal 4","Der Weg um 6 cm mal 4 cm ist 20 cm lang. Vier kleine Rechtecke zu je 6 cm² passen in den größeren Boden."),
    fields:[number("u","Großer Bodenrand",20,{unit:"cm",wrong:"Addiere 6 cm und 4 cm jeweils zweimal. Welche Länge misst die Schnur?"}),
      number("floor","Große Bodenfläche",24,{unit:"cm²",wrong:"Eine Reihe hat sechs Plätze. Vier Reihen füllen den Boden."})],
    hint:"Der Rand ist eine Strecke. Für die Fläche zählst du in zwei Richtungen.",
    solution:"Der neue Umfang ist 6 cm + 4 cm + 6 cm + 4 cm = 20 cm. Die Fläche beträgt 6 cm · 4 cm = 24 cm². Der Weg ist doppelt so lang, der Boden viermal so groß."},
  {title:"Wie viel Holz und wie viel Papier?",tag:"Ganz",
    question:"Für das Holz zählt der Raum im Inneren, für das Papier jede Außenfläche genau einmal. Wie groß ist das Volumen des großen Quaders? Um welchen Faktor wachsen Volumen und Oberfläche jeweils gegenüber dem kleinen Quader?",
    widget:double("volume","Zwei Lagen mit je vier Bausteinen","Acht kleine Quader passen in den großen. In jede Außenfläche passen vier der entsprechenden kleinen Flächen."),
    fields:[number("v","Großes Volumen",48,{unit:"cm³",wrong:"Auf die 24 Plätze der ersten Lage kommt eine zweite Lage."}),
      number("factor","Faktor für das Volumen",8,{wrong:"Teile das neue Volumen durch die ursprünglichen 6 cm³."}),
      number("surface","Faktor für die ganze Oberfläche",4,{wrong:"Zähle nur die sechs Außenflächen. Bei jeder wurden zwei Seitenlängen verdoppelt."})],
    hint:"Denke an zwei Bausteine nebeneinander, zwei hintereinander und zwei übereinander. Die Berührungsflächen innen werden nicht eingepackt.",
    solution:"Das Volumen steigt von 6 auf 48 cm³. Es wird achtmal so groß. Jede der sechs Außenflächen wird viermal so groß, also auch ihre Summe. Die Oberfläche wächst von 22 auf 88 cm²."},
  {title:"Diesmal bleibt der Boden",tag:"Höhe",
    question:"Gehe vom kleinen Quader aus. Diesmal verdoppeln wir nur seine Höhe. Wie groß sind jetzt das Volumen und die gesamte Oberfläche? Was geschieht mit den Flächen?",
    widget:double("height","Boden und Deckel bleiben gleich.","Zwei kleine Bausteine übereinander bedecken weiterhin einen Boden von sechs Quadratzentimetern. Die vier Seitenflächen werden doppelt so groß."),
    fields:[number("v","Neues Volumen",12,{unit:"cm³",wrong:"Die alte Grundfläche von 6 cm² bleibt und die neue Höhe beträgt 2 cm."}),
      number("o","Neue Oberfläche",32,{unit:"cm²",wrong:v=>v==="44"?"Bei den beiden gleichen Quadern liegen zwei Flächen innen. Jede ist 6 cm² groß.":"Zwei Rechtecke 3 mal 2 liegen waagerecht. Die vier übrigen bilden einen 10 cm langen und 2 cm hohen Mantel."}),
      choice("part","Welche Flächen verdoppeln sich?",{all:"Alle sechs.",side:"Nur die vier Seitenflächen.",lid:"Boden und Deckel."},"side",
        {wrong:"Suche die Flächen, bei denen die Höhe eine Seite ist."})],
    hint:"Rechne erst Boden und Deckel. Die übrigen Seiten kannst du als einen Streifen um den Boden auffassen.",
    solution:"Das Volumen ist 3 cm · 2 cm · 2 cm = 12 cm³. Boden und Deckel ergeben 12 cm². Der Mantel misst 10 cm · 2 cm = 20 cm². Zusammen sind das 32 cm². Nur der Mantel hat sich verdoppelt."},
  proof({title:"Gilt das für jeden Quader?",tag:"Beweis",
    question:"Erkläre die Faktoren ohne bestimmte Zentimeterangaben. Ordne die passenden Gedanken oder schreibe selbst. Vergleiche die Änderung aller Kanten mit der Änderung nur der Höhe.",
    cards:{
      finish:{text:"Nur bei doppelter Höhe bleibt es bei einem Baustein am Boden. Zwei Lagen verdoppeln das Volumen. Nur die Seitenflächen enthalten die Höhe.",needs:["area"]},
      trap:{text:"Doppelt so lange Kanten machen alle Größen doppelt so groß.",error:"Zeichne zwei gleiche Rechtecke nebeneinander. Ist damit auch die Breite schon verdoppelt?"},
      ends:{text:"Die neue doppelte Höhe schafft noch eine solche Lage. Also passen acht ursprüngliche Quader hinein.",needs:["turn"]},
      first:{text:"Wir nehmen den ursprünglichen Quader als Baustein und verdoppeln zunächst alle Kanten."},
      area:{text:"Auf jeder der sechs Außenseiten liegen vier entsprechende kleine Rechtecke. Die gesamte Oberfläche hat daher den Faktor vier.",needs:["ends"]},
      turn:{text:"Unten passen zwei Bausteine nebeneinander und zwei hintereinander. Das sind vier in einer Lage.",needs:["first"]}
    },
    criteria:["Ich habe die vier Plätze am Boden und die zwei Lagen begründet.",
      "Ich habe die vierfache Oberfläche mit den äußeren Rechtecken erklärt.",
      "Ich habe den Fall mit nur doppelter Höhe gesondert behandelt."],
    hint:"Baue den neuen Quader lückenlos aus Kopien des alten. Unterscheide die Anzahl der Bausteine und die Anzahl außen liegender Seitenflächen.",
    solution:"Bei doppelter Länge, Breite und Höhe passen 2 · 2 · 2 ursprüngliche Quader hinein. Jede Außenfläche besteht aus 2 · 2 kleinen Rechtecken. Wenn nur die Höhe wächst, passen zwei Kopien übereinander. Der Boden bleibt einfach und die Seitenflächen verdoppeln sich."})
],ending:"Frage für jede Größe, welche Längen in der Rechnung vorkommen. Eine verdoppelte Länge wirkt nur dort, wo sie wirklich mitgerechnet wird."});
