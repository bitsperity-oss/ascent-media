import {board,plan,initial,trial,square,big,full,sunPairs} from "../../../src/m06b12/tiles.js";
import {page,lead,fig,aside,question,lines,answer,scale} from "./layout.js";
import {clay,dot,glow,group,ink,leaf,mark,many,mist,path,rect,seg,svg} from "./art.js";

const tile=18;
function motif(k){
  if(k==="S")return dot(0,0,3.55,clay,glow,.48)+many(10,i=>group(0,0,seg(4.4,0,6.1,0,clay,.51),"rotate("+36*i+")"));
  if(k==="W")return many(3,i=>group(0,i*3-3,path("M-6 0Q-3 -3.1 0 0T6 0",ink,.54)));
  if(k==="L")return path("M-5 5Q-6 -5.3 5 -5Q5.5 5.3 -5 5Z",leaf,.46,"#dbead7")+
    path("M-6 6L4 -4M-2 2L-2.2 -1.6M.6 -.6L3.2 -.5",leaf,.38);
  return many(5,i=>group(0,0,dot(0,-3.6,2.4,clay,"#fae2cf",.41),"rotate("+72*i+")"))+dot(0,0,2.05,clay,glow,.43);
}
function large(solution){
  const r=square.cells.filter(c=>!big.includes(c.id)).map(c=>
    group(c.x*tile,c.y*tile,rect(0,0,tile,tile)+group(9,9,motif("W")))).join("");
  return r+rect(18,18,36,36,clay,.48,glow)+group(36,36,motif("S"),"scale(2)")+
    (solution?seg(36,18,36,54,ink,.45,"2 1")+seg(18,36,54,36,ink,.45,"2 1"):"");
}
function corners(){
  return square.cells.map(({x,y,id})=>{
    const gold=full.includes(id);
    const half=sunPairs.flat().includes(id);
    const angle=(x===0?y===0?0:270:y===0?90:180);
    const triangle=group(9,9,path("M-9 -9H9L-9 9Z",clay,.38,glow)+dot(-4.7,-4.7,1,clay,clay),"rotate("+angle+")");
    return group(x*tile,y*tile,rect(0,0,tile,tile,ink,.3,gold?glow:"none")+
      (half?triangle:gold?dot(9,9,1,clay,clay):""));
  }).join("");
}
export function basins(){
  return svg(172,84,"Links eine Sonnenfliese in einem Rahmen aus zwölf Wellen. Rechts hat jedes Eckfeld ein goldenes Dreieck. Zwei ganze Felder sind golden. Ein Punkt kennzeichnet jedes goldene Stück.",
    group(6,1,large(false))+group(94,1,corners())+mark(42,81,"A  ·  In der Mitte eine Sonne",ink,4)+mark(130,81,"B  ·  Gold mit Punkt",ink,4));
}
export function tiles(){
  const design=board.cells.map(({x,y,i})=>group(x*tile,y*tile,
    rect(0,0,tile,tile,ink,.3)+group(tile/2,tile/2,motif(plan[i])))).join("");
  return svg(172,84,initial,group(34,9,design+many(6,j=>mark(9+18*j,-2,String.fromCharCode(65+j),ink,4.2))+
    many(4,j=>mark(-5,11+18*j,j+1,ink,4.2))));
}
function blank(){
  return svg(172,51,"Zwei leere Pläne mit je sechs Spalten und vier Zeilen.",
    many(2,i=>group(8+87*i,1,board.cells.map(({x,y})=>rect(x*12,y*12,12,12,mist,.34)).join(""))));
}
function examples(){
  const marks=board.cells.map(({x,y,id})=>rect(x*10,y*10,10,10,mist,.38,trial.includes(id)?glow:"none")+
    (trial.includes(id)?group(5+x*10,5+y*10,motif("S"),"scale(.58)"):"")).join("");
  return svg(172,52,"Ein mögliches Viertel aus sechs verbundenen Sonnen. Die große Sonnenfliese des kleinen Brunnens bedeckt vier Einheitsflächen.",
    group(16,6,marks)+group(105,2,large(true),"scale(.66)"));
}
export const mosaic={
  works:["m06b12"],label:"Fliesen für den Brunnen",edition:"Mosaik",
  first:page("brunnen","6B12 · Vier Farben am Brunnen","Ein Topf für jede Farbe",
    lead("Vier Töpfe reichen für das ganze Bild. Passt auch die Menge jeder einzelnen Farbe?")+
    question(1,"Sieh dir die 24 Fliesen auf dem nächsten Blatt an. Ein Topf reicht für ein Viertel der Fläche. Welches Muster braucht genau einen Topf? Was fehlt bei den anderen oder bleibt übrig?",lines(2))+
    question(2,"Nimm die Fliesen vom nächsten Blatt. Schneide nur den großen Plan oben auseinander. Drehe so wenige Fliesen wie möglich um und zeichne Blüten auf ihre Rückseite. Jeder Topf soll genau aufgehen. Begründe, warum es mit weniger Änderungen nicht geht.",lines(2))+
    question(3,"Lege auf dem Tisch zwei Reihen mit je drei Sonnen. Zeichne links nach. Lege eine andere Form mit derselben Fläche und zeichne sie rechts. Verbinde die Sonnen über ganze Kanten. Nur drehen zählt nicht.")+
    fig(blank())+
    question(4,"Was kannst du durch Umlegen beweisen? Zähle für beide Bilder auch die freien Außenkanten der Sonnen. Was verändert sich?",lines(2))),
  second:page("schneidefliesen","6B12 · Zum Ausschneiden","Eine einzige große Sonne",
    fig(tiles())+
    question(1,"In A ist die Sonne eine Fliese. Ihr Anteil an allen Fliesen? Ihr Anteil an der Fläche? Lege zum Prüfen kleine Fliesen darauf.")+
    question(2,"Schneide in B alle Stücke mit Punkt aus. Passt dieses Gold zusammen genau auf die große Sonne von A?")+
    fig(basins())+scale()),
  title:"Welches Ganze zählt?",
  key:lead("Zuerst das Kind die beiden Pläne beschreiben lassen. Eine gemeinsame Kante mehr oder weniger ändert die Menge der Farbe nicht.")+
    answer(1,"Ein Viertel von 24 sind sechs Fliesen. Die sechs Sonnen passen. Bei sieben Wellen und sieben Blättern fehlt je eine Portion, bei vier Blüten sind zwei Portionen übrig.","Vier Töpfe")+
    answer(2,"Zum Beispiel aus D3 und F3 Blüten machen. Jede der sieben Wellen und jedes der sieben Blätter kommt infrage, also 7 · 7 = 49 Wege. Eine Änderung reicht höchstens für die fünfte Blüte.")+
    fig(examples())+
    answer("3–4","Links ein anderer Umriss als beim Rechteck. Die sechs Sonnen entsprechen in beiden Fällen einem Viertel. Das Rechteck hat zehn freie Kanten, der gezeigte Entwurf vierzehn. Die Kanten im Inneren sind keine Außenkanten.")+
    answer(1,"A besteht aus 13 Fliesen. Eine trägt die Sonne. Anteil an der Anzahl 1/13. Auf die große passen vier kleine Fliesen. Damit belegt sie 4 von 16 gleich großen Feldern, also ein Viertel der Fläche.","Zwei kleinere Brunnen")+
    answer(2,"In B lassen sich die vier goldenen Eckdreiecke paarweise zu zwei Quadraten fügen. Mit den zwei ganzen Quadraten sind es wieder vier Felder. Sie bedecken die große Sonne genau.")+
    aside("Eine Änderung testen","Verschiebe eine Fliese in der oberen Figur so, dass sich zwei Sonnen nur noch an einer Ecke berühren. Welche der beiden Bedingungen kannst du dabei verletzen?")
};
