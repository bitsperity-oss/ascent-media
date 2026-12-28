import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { coordinates,point } from "../../shared/math/tasks/coordinates.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { treasure } from "../../shared/math/scenes/treasure.js";
import { line,polygon,arrow } from "../../shared/math/view/draw.js";

const {card,grid,chart}=treasure();
const pin=q=>grid.point(...q),A=[-8,4],B=[6,4],C=[6,-6],D=[-8,-6];
function map(ids,alt,paths=[],fixed=[]){
  return coordinates({grid,targets:ids.map(id=>({id})),step:2,axes:{dx:4,dy:2,size:26},alt,
    landmarks:fixed.map((at,i)=>({at,id:"ABC"[i]})),paths,
    underlay({ctx,p,model}){
      // Keep every two-metre grid line, label only alternate columns.
      for(let x=-10;x<=10;x+=4){
        line(ctx,[pin([x,-8]),pin([x,8])],p.grid,1.4);
        line(ctx,[pin([x,-.21]),pin([x,.21])],p.ink,1.8);
      }
      chart(ctx,model.done);
      for(const path of paths)line(ctx,path.map(pin),p.other,4.4);
      if(!model.done)return;
      if(fixed.length){
        polygon(ctx,[A,B,C,D].map(pin),p.mark+"22",p.mark,4);
      }else if(ids[0]==="A"){
        const x=pin([A[0],0]);
        arrow(ctx,pin([0,0]),x,p.mark,5,17);
        arrow(ctx,x,pin(A),p.mark,5,17);
      }
    }});
}
const at=(id,q,wrong)=>point(id,"Punkt "+id,q,{wrong});
exercise({decoration:false,steps:[
  {title:"Wohin zeigt Norden?",tag:"Einnorden",
    question:"Oben auf der Karte steht jetzt S für Süden. Du möchtest Norden oben und Osten rechts haben. Welche Drehung brauchst du? Drei Kästchen stehen für sechs Meter. Wie lang ist jedes Kästchen?",
    widget:reveal({duration:2.9,requireAnswer:true,
      alt:"Kreisförmige Karte mit Norden unten, Osten links, Süden oben und Westen rechts. Drei Kästchen entsprechen sechs Metern.",
      explain:"Die Karte dreht sich um 180°. Norden zeigt nach oben, Osten nach rechts.",
      paint({ctx,m,model}){card(ctx,model.show?m.range(0,2.1):0);}}),
    fields:[choice("turn","Kürzeste Drehung",{a:"90°",b:"180°",c:"360°"},"b",{wrong:"Norden muss von unten ganz nach oben wandern."}),
      number("scale","Ein Kästchen",2,{unit:"m",wrong:"Teile die sechs Meter gleichmäßig auf die drei Kästchen auf."})],
    hint:"Zwei gegenüberliegende Richtungen tauschen bei einer halben Drehung die Plätze.",
    solution:"Nach 180° zeigt Norden nach oben. Der positive x-Pfeil zeigt nach Osten, der positive y-Pfeil nach Norden. Auf beiden Achsen steht ein Kästchen für 6 m : 3 = 2 m."},
  {title:"Vom Ursprung aus",tag:"Drei Steine",
    question:"Starte immer wieder im Ursprung (0 | 0), wo sich die Achsen kreuzen. Zuerst x nach rechts oder links, dann y nach oben oder unten. Jedes Kästchen zählt 2 m. A liegt 8 m westlich und 4 m nördlich. B liegt bei (6 | 4), C bei (6 | −6). Setze A, B und C oder tippe x | y ein.",
    widget:map(["A","B","C"],"Eingenordetes Gitter in Schritten zu zwei Metern. x nach rechts, y nach oben. Der Bereich reicht von −12 bis 12 und von −8 bis 8."),
    fields:[at("A",A,"Westen heißt nach links, also x negativ. Norden macht y positiv. Gib Meter ein, keine Kästchen."),
      at("B",B,"Für x und y zählen die Meter an den Skalen. Drei Kästchen nach rechts und zwei nach oben."),
      at("C",C,"Beginne erneut bei (0 | 0). Ein negatives y führt nach unten.")],
    hint:"Wähle den Punkt unter der Karte. Mit der Lupe kannst du schrittweise setzen. Für A gehst du vier Kästchen nach links und zwei nach oben.",
    solution:"A ist (−8 | 4) links oben. B ist rechts oben, C rechts unten. Das sind drei der vier Felder, die Quadranten heißen. Die Reihenfolge ist immer x vor y."},
  {title:"Genau auf der Achse",tag:"Nullen",
    question:"Der Wegweiser W steht vom Ursprung aus 8 m genau nach Osten. Die Quelle Q liegt vom Ursprung aus drei Kästchen nach Süden. Trage beide ein. Welche Koordinate ist auf der ganzen y-Achse null?",
    widget:map(["W","Q"],"Koordinatengitter wie zuvor. Jedes Kästchen entspricht zwei Metern."),
    fields:[at("W",[8,0],"Von der waagerechten Achse gehst du keinen Schritt nach oben oder unten."),
      at("Q",[0,-6],"Kein Weg nach links oder rechts. Drei Kästchen nach unten bedeuten sechs Meter in negativer Richtung."),
      choice("zero","Null auf der y-Achse",{x:"Die x-Koordinate",y:"Die y-Koordinate"},"x",{wrong:"Wenn du dich nur nach oben und unten bewegst, welcher Wert verändert sich nie?"})],
    hint:"Die Zahl 0 kann auch nur für eine der beiden Richtungen gelten.",
    solution:"W ist (8 | 0), Q ist (0 | −6). Auf der x-Achse ist y null, auf der y-Achse ist x null. Am Ursprung sind beide null. Kein Achsenpunkt liegt in einem der vier Quadranten."},
  {title:"Der vierte Stein",tag:"Schatz",
    question:"A(−8 | 4), B(6 | 4) und C(6 | −6) sind drei aufeinanderfolgende Ecken eines Rechtecks. Der Schatz liegt an der vierten Ecke D. Wo liegt D? Wie lang ist der Weg von D gerade nach oben zu A?",
    widget:map(["D"],"A und B liegen auf einer Waagerechten. Von B aus geht es senkrecht zu C hinunter.",[[A,B,C]],[A,B,C]),
    fields:[at("D",D,"Gleiche x-Koordinate wie A und gleiche y-Koordinate wie C."),
      number("distance","Weg von D zu A",10,{unit:"m",wrong:"Gehe von D erst bis zur waagerechten Achse. Wie viel fehlt dann noch bis zu A?"})],
    hint:"Die senkrechte Linie unter A trifft die waagerechte Linie links von C.",
    solution:"D liegt links unten bei (−8 | −6). Beide Koordinaten sind negativ. Von −6 bis 0 sind es sechs Meter, weiter bis 4 noch vier. Fünf Kästchen ergeben also zehn Meter."}
],ending:"Eine Stelle auf der Karte braucht zwei Zahlen, den Ursprung, die Richtungen und die Skala. Auf einer senkrechten Linie bleibt x gleich, auf einer waagerechten y."});
