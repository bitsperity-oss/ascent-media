import {distribute,measureCups} from "../../../shared/math/models/cup-measure.js";
import {page,lead,fig,aside,question,lines,answer} from "./layout.js";
import {clay,glow,group,ink,leaf,mark,many,mist,path,rect,seg,svg} from "./art.js";

export const apple=measureCups([3,4],[2,5]),berry=measureCups([5,6],[1,4]);
const sizes=portion=>portion===apple?14:13;
function token(d){
  return path("M0 -4C-1 -2 -3 0 -3 1A3 3 0 0 0 3 1C3 0 1 -2 0 -4Z",leaf,.34,d?glow:"none");
}
export function measures(portion,done=false){
  const n=portion.full+1,d=sizes(portion),w=d*portion.steps;
  const h=n===2?41:22;
  return svg(172,h,n+" Becher mit je "+portion.steps+" Feldern. Ein Feld steht für 1/"+portion.pair.n+" Liter.",
    many(n,i=>{
      const x=n===2?44:3+i*42,y=n===2?2+i*21:3;
      const frame=many(portion.steps,j=>{
        const wet=done&&i*portion.steps+j<portion.total;
        return rect(j*d,0,d,15,mist,.35,wet?glow:"none")+
          (wet?group(j*d+d/2,7.5,token(true),"scale(.83)"):"");
      });
      return group(x,y,frame+path("M0 -1V15H"+w+"V-1",ink,.53)+
        (n===2?mark(-5,9,"Becher "+(i+1),ink,4.2,"end"):""));
    }));
}
export function portions(portion){
  const d=sizes(portion),n=portion.total;
  const cols=portion===apple?8:10;
  return svg(172,n>cols?38:20,n+" Kärtchen mit je einem Tropfen. Jedes steht für 1/"+portion.pair.n+" Liter.",
    many(n,i=>{
      const x=(172-d*cols)/2+d*(i%cols),y=2+15*Math.floor(i/cols);
      return group(x,y,rect(0,0,d,15,leaf,.32,glow)+group(d/2,7.5,token(false)));
    }));
}
function strip(){
  return svg(172,20,"Ein Liter in vier gleich langen Teilen. Drei davon sind schraffiert.",
    many(4,i=>group(6+40*i,1,rect(0,0,40,17,ink,.38,i<3?glow:"none")+
      (i<3?many(8,j=>seg(1+5*j,14,4+5*j,3,clay,.32)):""))));
}
export const cups={
  works:["m06d04","m06d05","m06d06"],label:"Zwei Aufträge am Saftstand",edition:"Saftstand",
  first:page("saftstand","6D04 und 6D05 · Am Saftstand","Ein Rest mit zwei Namen",
    lead("Gleicher Vorrat, zwei Aufträge. Du hast 3/4 l Apfelsaft.")+
    question(1,"Teile die schraffierte Menge unter sechs Gästen gleich auf. Wie viele Liter bekommt jeder? Zeichne die Portionen ein.",lines(1))+
    fig(strip())+
    question(2,"Wie viele Becher zu je 2/5 l werden voll? Schneide die Tropfen zu je 1/20 l aus und fülle die Becher der Reihe nach.")+
    fig(measures(apple))+
    question(3,"Wie viel Saft ist im letzten Becher? Antworte als Teil eines Liters und als Teil dieses Bechers. Erkläre die beiden Nenner.",lines(2))+
    question(4,"Was fehlt für zwei volle Becher? Gib wieder beide Namen an.",lines(1))+
    fig(portions(apple))),
  second:page("beeren","6D06 · Beeren aus dem Garten","Wie viele Füllungen?",
    lead("Neuer Tag, neue Becher. Es gibt 5/6 l Beerensaft. Ein Becher fasst 1/4 l.")+
    question(1,"Schätze die Zahl voller Becher. Ein Tropfen steht hier für 1/12 l. Wie viele sind im Krug? Wie viele passen in einen Becher?",lines(1))+
    fig(measures(berry))+
    question(2,"Schneide die Tropfen unten aus und lege sie in die Becher. Wie viele volle Becher kannst du verkaufen? Wie viele Becherfüllungen ist der gesamte Saft wert?",lines(2))+
    question(3,"Teile die 5/6 l jetzt gleichmäßig auf alle vier Becher auf. Du darfst auch Tropfen halbieren. Wie viele Liter kommen in jeden Becher? Prüfe die Gesamtmenge.",lines(2))+
    question(4,"Die Bechergröße ist unsere neue Einheit. Mit welcher Zahl musst du beide Mengen in der Rechnung 5/6 : 1/4 multiplizieren, damit ein Becher die Zahl 1 bekommt? Zeige das Ergebnis am Bild.",lines(2))+
    fig(portions(berry))),
  title:"Was ist hier eine Einheit?",
  key:lead("Zeige zuerst auf das Ganze. Ein Liter, ein Becher und der gesamte Vorrat sind drei verschiedene Dinge.")+
    answer(1,"Halbiere jedes der drei Viertel. Jedes Glas bekommt "+distribute([3,4],6).serving+" l. Sechs solche Portionen ergeben wieder 6/8 l oder 3/4 l.","Apfelsaft")+
    fig(measures(apple,true))+
    answer("2–3","15 kleine Portionen sind da. In einen Becher passen acht. Nur einer wird voll. Die sieben übrigen Tropfen ergeben 7/20 l. Bezogen auf den Becher sind es 7/8 einer Füllung. Der Saft reicht für eine und sieben Achtel Füllungen.")+
    answer(4,"Ein Tropfen fehlt. Das ist 1/20 l oder 1/8 einer Becherfüllung. Die beiden Nenner verraten, mit wie vielen Tropfen der Rest verglichen wird.")+
    fig(measures(berry,true))+
    answer("1–2","5/6 l sind zehn Zwölftel. 1/4 l sind drei Zwölftel. Verkaufbar sind drei volle Becher. Ein Tropfen von 1/12 l bleibt. Er füllt den vierten Becher zu einem Drittel.","Beerensaft")+
    answer(3,"Jeder Becher bekommt zweieinhalb Tropfen, also "+distribute([5,6],4).serving+" l. Viermal 5/24 l ergibt 20/24 l = 5/6 l.")+
    answer(4,"Mit vier multiplizieren. Aus 1/4 wird 1, aus 5/6 wird 20/6 = 10/3. Das sind drei und ein Drittel Füllungen. Im Bild zählen wir dieselben zehn Tropfen in Dreiergruppen.")+
    aside("Nachfrage","Was bleibt beim Umgießen gleich?")
};
