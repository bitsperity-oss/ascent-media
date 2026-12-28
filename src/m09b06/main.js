import { shortTest } from "../../shared/math/tasks/short-test.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { dock } from "../../shared/math/scenes/dock.js";
import { line,box,label } from "../../shared/math/view/draw.js";
import { interpolate } from "../../shared/math/models/plane.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { rightMark,wedge } from "../../shared/math/view/angles.js";

const bridge=dock(4,3,{sky:"lake"});
const names={height:"Senkrechter Höhenunterschied",side:"Schräge Rampe",base:"Waagerechte Strecke"};
function test({ctx,p,model}){
  const key=model.values.which;
  const {A,B,C}=bridge(ctx,p,0);
  const piece={base:[A,C],side:[A,B],height:[B,C]}[key];
  if(piece){
    const [u,v]=piece;
    line(ctx,[interpolate(u,v,.02),interpolate(u,v,.98)],"#15302c",8);
    line(ctx,[interpolate(u,v,.02),interpolate(u,v,.98)],p.ink,5,[13,8]);
  }
  box(ctx,39,35,281,71,"#11352e",12);
  label(ctx,model.done?"sin α = 3/5":"sin α = 3/4 ?",180,71,{size:35,face:"Fraunces",color:p.ink});
}
const mast=reveal({paper:"tide",alt:"Ein 12 m hoher Mast. Ein straffes Seil führt vom Mastkopf zu einem Punkt, der 5 m vom Mastfuß entfernt ist.",
  explain:({done})=>done?"Das Seil misst 13 m. Von β aus liegt die Strecke am Boden gegenüber.":"Stell dich an den Mastkopf. Welche Seite berührt den Winkel β nicht?",
  paint({ctx,p,m,model}){
    const F=[290,344],T=[290,56],S=[410,344],u=model.show?m.range(0,1):0;
    line(ctx,[[150,344],[560,344]],p.ink,2.5);
    line(ctx,[T,S],p.other,5);
    line(ctx,[F,T],"#6e4526",11);
    line(ctx,[[F[0]-2,F[1]],[T[0]-2,T[1]]],"#c28a54",3);
    rightMark(ctx,p,T,F,S,{size:18});
    wedge(ctx,p,F,T,S,{r:74,text:"β",offset:22,size:30});
    if(u)line(ctx,[F,interpolate(F,S,u)],p.mark,8);
    label(ctx,"12 m",236,200,{size:30,color:p.ink});
    label(ctx,"5 m",350,375,{size:30,color:u?p.mark:p.ink});
    label(ctx,model.done?"13 m":"?",392,190,{size:32,color:p.other});
    if(model.show)label(ctx,"Gegenkathete zu β",590,300,{size:27,color:p.mark});
    if(model.done){
      label(ctx,"sin β = 5/13",590,118,{size:32,face:"Fraunces",color:p.ink});
      label(ctx,"tan β = 5/12",590,182,{size:32,face:"Fraunces",color:p.ink});
    }
  }});
shortTest({decoration:false,lead:"„Der Steg steigt drei Meter auf vier Meter waagerechte Strecke. Dann ist der Sinus des Winkels bestimmt 3/4.“",
 steps:[{tag:"Steg",title:"Passt diese Aussage?",question:"Markiere die Seite gegenüber dem rechten Winkel. Berechne die Länge der Rampe und prüfe die Behauptung mit zwei Brüchen.",
  paper:"night",paint:test,alt:"Eine gerade Rampe über dem See. Der Winkel α liegt unten zwischen der Rampe und der vier Meter langen Waagerechten. Der Höhenunterschied beträgt drei Meter.",
  fields:[choice("which","Welche Seite ist die Hypotenuse?",names,"side",{wrong:"Das kleine Quadrat liegt an der Ecke zwischen der waagerechten und der senkrechten Seite. Welche Strecke berührt diese Ecke gar nicht?"}),
    number("path","Länge der Rampe",5,{unit:"m",wrong:"Addiere 3² und 4². Das Ergebnis ist das Quadrat der Rampenlänge."}),
    number("s","sin α","3/5",{wrong:"Für den Sinus teilst du die Höhe durch die Länge des schrägen Wegs. Verwende die eben berechnete Länge."}),
    number("t","tan α","3/4",{wrong:"Beim Tangens stehen die beiden Katheten im Verhältnis. Wie viele Höhenmeter kommen auf einen waagerechten Meter?"})],
  hint:"Der Zähler 3 stimmt für beide Brüche. Für den Nenner brauchst du bei einem Bruch die Hypotenuse, beim anderen die Ankathete.",
  solution:"Die Rampe liegt dem rechten Winkel gegenüber. Ihre Länge ist √(3² + 4²) m = 5 m. Der Sinus ist 3/5, der Tangens 3/4. Die Behauptung verwechselt die Nenner."}]}, {title:"Ein Seil am Mast",widget:mast,
  question:"Ein straffes Seil führt von einem 12 m hohen Mast zu einem Punkt am Boden, 5 m vom Mastfuß entfernt. Der Mast steht senkrecht auf ebenem Boden. Der Winkel β liegt oben zwischen Mast und Seil. Gib Seillänge, Sinus und Tangens von β an.",
  fields:[number("length","Seillänge",13,{unit:"m",wrong:"Das Seil liegt dem rechten Winkel gegenüber. Prüfe 5² + 12²."}),
    number("sin","sin β","5/13",{wrong:"Blicke vom Mastkopf zur gegenüberliegenden Seite. Teile deren Länge durch die Länge des Seils."}),
    number("tan","tan β","5/12",{wrong:"Beim Winkel oben ist der Mast die anliegende Kathete."})],
  hint:"Zeichne β am Mastkopf ein. Die Strecke am Boden ist die Gegenkathete zu diesem Winkel.",
  solution:"Das Seil misst √(5² + 12²) m = 13 m. Von oben gesehen liegt die 5-m-Strecke gegenüber und der 12-m-Mast an. Daher sin β = 5/13 und tan β = 5/12."});
