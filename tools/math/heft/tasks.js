import { clean,svg,rect,mist,paperGrid,lineOne,axes,routeMap,triangle } from "./art.js";
import { packBoard,cutSheet,matchSheet,strip,ticks,bars } from "./figures.js";
import { page,fig,lead,aside,question,lines,scale,table,text } from "./layout.js";

const grid=rows=>fig(paperGrid(rows));
const box=h=>fig(svg(156,h,"Freies Zeichenfeld.",rect(1,1,154,h-2,mist,.3,"none",1.3)));
const row=(s,n)=>[s,...Array(n).fill("")];
const write=(label,heads,rows)=>table(label,heads,rows.map(s=>row(s,heads.length-1)),true);
const days=["Mo","Di","Mi","Do","Fr","Sa","So"];
export const weather=[13,14,10,9,13,16,16];
export const travel=[[12,11,14,11],[16,11,13,16]];
const week=table("Übungsbericht für die Talstation · Tageshöchstwerte in °C",["Tag",...days],[["°C",...weather]]);
const walks=table("Beispiel für vier gleich gewählte Schultage · Zeit in Minuten",
  ["Schulweg",...days.slice(0,4)],travel.map((a,i)=>["Woche "+(i+1),...a]));
const measurements=write("Eine leere Dose und ein Messbecher",["Größe","Werkzeug","Messwert mit Einheit"],
  ["Länge","Bodenfläche","Fassungsvermögen","Leermasse","Füllzeit"]);

// The tasks themselves belong to paper.js, which also supplies the player.
// Each entry below chooses only its drawing room, materials and placement.
export function practice(topics){
  const sheets=[],index=new Map();
  let topic,number,part;
  function open(id){
    if(topic&&number!==topic.tasks.length)throw Error(topic.id+" · Aufgaben fehlen");
    topic=topics.find(t=>t.id===id);
    number=part=0;
  }
  function task(space,note=""){
    const id=topic.id+"-"+(++number);
    const questionText=topic.tasks[number-1]?.task;
    if(!questionText)throw Error("Keine Aufgabe für "+id);
    index.set(id,sheets.length+2); // the table of contents is page 1
    return question(number,questionText,space,note,"a-"+id);
  }
  function add(title,body){
    const id=part++?topic.id+"-"+part:topic.id;
    sheets.push(page(id,topic.id+" · "+topic.title,title,body));
  }

  open("6A");
  add("Die Null auf dem Packzettel",
    task(fig(packBoard())+lines(2))+
    task(grid(6))+
    task(lines(4),"Frag jemanden nach einer Zahl zum Aufschreiben. Zeige danach auf die Stellen, die man beim Vorlesen leicht überhört."));
  add("Was verrät die letzte Ziffer?",
    task(write("Kreuze passende Teiler an und lass Platz für deine Begründung.",["Zahl",2,3,5,6,9,10],[29,270])+lines(3))+
    task(grid(9))+
    task(grid(6)));
  add("Eine Reihe aus Stäben",
    task(grid(6))+
    task(lines(4))+
    task(grid(6))+
    task(lines(3),"Nimm für den Vergleich eine normale Zimmertür."));
  open("6B");
  add("Gleich viel mit anderen Teilen",
    task(grid(13))+
    task(box(60)+lines(3)));
  add("Was liegt zwischen den Strichen?",
    task(fig(lineOne())+lines(4),"Beschrifte deine Punkte. Du darfst einen kleinen Teil der Strecke vergrößert darunter zeichnen.")+
    aside("Eine Lupe aus Papier","Wähle zwei Nachbarpunkte aus deiner Zeichnung. Ziehe sie auf dem Kästchenfeld weiter auseinander. Was hat sich an den Zahlen verändert?")+
    grid(13)+lines(2));
  open("6C");
  add("Wie weit ist es noch?",
    task(grid(7))+
    task(fig(strip(2))+lines(2))+
    task(grid(8)));
  open("6D");
  add("Ein Drittel wovon?",
    task(fig(strip())+lines(4))+
    task(grid(12)+lines(3),"Zeige in deinem Bild, wie lang eine ganze Schleife ist."));
  add("Wie viel bekommt jeder?",
    task(box(31)+fig(strip(1))+lines(3))+
    task(grid(12)+lines(3)));
  open("6E");
  add("Kann die Anzeige irren?",
    task(grid(7))+
    task(grid(6)+lines(2))+
    task(grid(7)+lines(2)));
  add("Warum wandert das Komma?",
    task(grid(21),"Markiere deine Überschläge. Vergleiche nach dem Rechnen die Größe deiner Ergebnisse damit.")+
    task(grid(8)+lines(3)));
  add("Was ist genau genug?",
    task(grid(8)+lines(2),"Runde bei einer halben Einheit auf.")+
    task(lines(5))+
    task(grid(7)));
  open("6F");
  add("Unter und über der Oberfläche",
    task(box(38)+lines(2))+
    task(grid(6))+
    task(fig(ticks())+lines(3),"Wähle auf der leeren Skala die Null und eine Schrittweite."));
  add("Welche Richtung zählt?",
    task(fig(ticks(28))+lines(3))+
    task(grid(11))+
    task(grid(6)));
  open("6G");
  add("Hin und wieder zurück",
    task(grid(8))+
    task(grid(7))+
    task(fig(strip(2))+lines(3),"Erinnerst du dich an die Gläser? Schreibe diesmal zuerst das Verhältnis auf. Prüfe danach mit dem Bild."));
  add("Wo wächst ein Muster?",
    task(write("Ergänze die drei Schreibweisen.",["Ausgangswert","Bruch","Dezimalzahl","Prozent"],["3/8","2/3","0,45","12 %"]))+
    task(grid(7))+
    task(grid(11),"Beginne mit Tag 0. Nutze bei Bedarf ein zweites Blatt für das Bild."));
  add("Ein Teich auf dem Tisch",
    task(grid(12)+lines(3))+
    task(grid(11),"Falte ein A4-Blatt einmal zur Hälfte. Verwende eine Hälfte für den Plan. Auf dieser Seite ist Platz für deine Rechnung."));
  open("6H");
  add("Der Baum am anderen Weg",
    task(box(109),"Nimm Geodreieck und Zirkel. Lass die Konstruktionslinien sichtbar und kennzeichne alle passenden Orte.")+
    task(grid(6)+lines(3)));
  add("An der Weggabelung",
    task(lines(3),"Lass die geöffnete Schere flach auf dem Tisch liegen. Benutze die beiden geraden Schneiden als Richtungen.")+
    task(fig(routeMap())+lines(5),"Miss jeweils auf der dunklen Mittellinie. Untersuche besonders die drei Richtungen bei B. Skizziere Winkelarten, die im Plan fehlen, darunter.")+
    grid(6));
  add("Gedreht und doch dieselbe Form",
    task(grid(8))+
    task(grid(6))+
    task(lines(6),"Eine Figur darf zu mehreren Familien gehören. Beim Trapez genügt ein Paar paralleler Gegenseiten."));
  add("Die andere Seite der Achse",
    task(box(75))+
    task(fig(axes())+lines(2),"Beginne beide Male beim ursprünglichen Dreieck. Unterscheide die beiden Bilder durch verschiedene Stricharten."));
  open("6I");
  add("Was ändert sich am Rand?",
    task(grid(7)+lines(3),"Benutze zum Ausschneiden ein separates Stück Papier. Markiere im Rest, wo der neue Rand verläuft.")+
    task(box(52)+lines(4)));
  add("Eine Schnur um den Deckel",
    task(write("Nimm drei Deckel, eine Schnur und ein Lineal.",["Deckel","Umfang","Durchmesser","Quotient"],[1,2,3])+lines(4))+
    task(grid(13)+lines(2),"Zeichne, welche Stücke du verschiebst und welche du verdoppelst. Ein zweites Blatt darfst du zerschneiden."));
  add("Wie viel Platz für die Beete?",
    task(grid(12)+lines(4),"Lege fest, welcher Länge eine Kästchenseite entspricht. Trage die Maße am Plan ein.")+
    task(fig(triangle())+lines(2)));
  open("6J");
  add("Was bleibt beim Kippen gleich?",
    task(grid(11)+lines(3))+
    task(grid(9)+lines(3),"Markiere die Berührstellen zwischen den Würfeln. Beschreibe, welche Flächen beim Umlegen verschwinden."));
  add("Die Dose unter der Lupe",
    task(measurements+lines(4),"Wähle vor dem Messen einen Füllstrich. Markiere, was du direkt gemessen und was du ausgerechnet hast.")+
    task(grid(11)+lines(2)));
  add("Ein Dorf aus Körpern",
    task(grid(12)+lines(2),"Der Quader steht auf der Fläche von 4 cm mal 3 cm.")+
    task(box(52)+lines(3),"Nutze Schachteln, Bausteine und Dinge aus der Küche. Lass jemanden das Dorf umbauen. Beschreibe, woran du jedes Haus erkennst."));
  add("Aus dem Blatt in die Höhe",
    task("","Zeichne beide Netze in Originalgröße. Nimm für die Ansichten ein zweites Blatt.")+
    fig(paperGrid(36,33))+scale());
  add("Was lässt sich falten?",
    task(fig(matchSheet())+fig(matchSheet(true))+fig(bars()),"Trage die Paare ein. Die Bilder sind verschieden stark verkleinert.")+
    task(lines(2)));
  open("6K");
  add("Kein Käfer ist auch ein Ergebnis",
    task(grid(11)+lines(3))+
    task(lines(4),"Probiere es mit selbst beschrifteten Zetteln. Die Zettel sollen von hinten gleich aussehen.")+
    write("Wenn du selbst ziehst, trage die Bilder ein.",["Runde","1. Zug","2. Zug","3. Zug","4. Zug"],[1,2,3]));
  add("Wie viel Wiese zählt?",
    task(write("Lege vor dem Zählen fest, wie du mit Pflanzen am Rand umgehst.",["Feld","Ort","Anzahl","Bemerkung"],[1,2,3,4,5])+grid(7))+
    task(grid(8),"Beginne mit einer Skizze. Welche Zeichnung zeigt besonders gut, wie groß der rote Teil des Ganzen ist?"));
  add("Welche Mitte passt?",
    task(grid(6))+
    task(week+lines(4),"Falls du keinen Wetterbericht zur Hand hast, nutze die erfundenen Daten der Talstation.")+
    task(walks+lines(3),"Vergleiche die mittlere Dauer. Verwende die Zeiten unten oder deine eigenen für dieselben Wochentage."));
  open("6L");
  add("Wenn die Tonne überläuft",
    task(grid(12)+lines(3),"Skizziere die Wasserschicht, bevor du den Eimer betrachtest.")+
    task(write("Halte nach jedem Schritt fest, wie viel in der Tonne ist.",["Ablauf","Start","Nach Schritt 1","Nach Schritt 2","Übergelaufen"],["Regen zuerst","Gießen zuerst"])+lines(3)));
  add("Ein Vorrat für den Garten",
    task(measurements+lines(3),"Wähle eine andere Dose als beim ersten Versuch. Sage vor dem Messen voraus, wie viel Wasser hineinpasst. Überprüfe deine Schätzung.")+
    task(grid(10)+lines(2),"Erkläre mit einem Bild, an welchem Tag das Wasser für eine weitere volle Portion zu knapp wird."));
  if(index.size!==topics.reduce((s,t)=>s+t.tasks.length,0))throw Error("Unvollständiges Werkheft");
  return {sheets,index};
}
export function contents(start,topics,index,last){
  const entries=topics.map(t=>[t.id,t.title,index.get(t.id+"-1")]);
  entries.push(["Ziel","Dein Literbeweis und ein Blick aufs Dach",last],["Bau","Zwei Netze zum Falten",last+2]);
  const list=entries.map(([key,title,n])=>`<li><a href="#${clean(key)}"><b>${text(key)}</b><span>${text(title)}</span><em>${n}</em></a></li>`);
  return page("start","Werkheft · Mathematik 6",start.title,
    lead(start.intro)+aside("Für den Anfang",start.entry)+
    `<ol class="index">${list.join("")}</ol>`+
    aside("Ein kleiner Anfang","Wähle eine Frage. Zeige deinen Weg mit einer Zeichnung oder einer Rechnung. Markiere, wo du deine erste Idee geändert hast.")+
    scale());
}
export function finalTask(end){
  return page("Ziel","6L · Die Frage des Jahres","Ein Liter aus einem Millimeter",
    lead(end.proof)+
    question(1,"Zeige im Bild, was mit einem einzelnen Stück Wasser passiert. Was muss beim Stapeln gleich bleiben?",grid(11)+lines(2))+
    question(2,"Schreibe zu jeder Zahl die passende Einheit. Woran erkennst du, dass du dieselbe Menge wie im Bild erhalten hast?",grid(8)+lines(2))+
    aside("Ein Blick nach vorn","Stell dir das Quadrat als Dach eines kleinen Gewächshauses vor. Es regnet senkrecht. Was müsstest du wissen, um die Wassermenge in der Regentonne vorherzusagen?"));
}
export function roof(){
  return page("Dach","6L · Auf dem Weg in Klasse 7","Was verrät eine volle Tonne?",
    lead("Am Morgen sind 7 l Wasser in einer Tonne. Nach einem Schauer ist sie randvoll. Was ist mit dem Regen passiert?")+
    aside("Das wissen wir","Die Tonne fasst 10 l. Auf das waagerechte Dach von 2 m² fallen 3 mm Regen. Nur die Dachrinne führt Wasser in die Tonne. Sie kann überlaufen. Niemand entnimmt etwas, die Tonne ist dicht und wir rechnen ohne Verdunstung.")+
    question(1,"Wie viel Wasser fällt auf das Dach? Wie viel ist nach dem Schauer zusätzlich in der Tonne?",grid(6))+
    question(2,"„Nur die Hälfte des Regens hat es durch die Rinne geschafft.“ Muss das stimmen? Erfinde zwei Geschichten, bei denen der Wasserstand am Ende genau gleich ist.",
      write("Alle Mengen in Litern",["Mein Fall","Vom Dach","Durch die Rinne","Übergelaufen","Am Ende"],[1,2])+lines(3))+
    question(3,"Beim nächsten Schauer möchtest du wissen, wie viel Wasser wirklich aus der Rinne kam. Was könntest du vorher ändern oder zusätzlich messen?",lines(3)));
}
export function cutouts(){
  const net=(title,w,d,h)=>`<section class="fold"><h3>${text(title)}</h3>${cutSheet(w,d,h)}</section>`;
  return page("Bau","6J · Nach der eigenen Zeichnung","Zwei Netze zum Falten",
    `<div>Markiere vor dem Falten zwei Kanten, die sich treffen sollen. Schneide nur außen entlang der durchgezogenen Linie. Falte an den gestrichelten Linien und prüfe deine Markierung.</div>`+
    net("Würfel · 3 cm Kantenlänge",30,30,30)+net("Schachtel · 5 cm mal 3 cm mal 2 cm",50,30,20)+scale());
}
