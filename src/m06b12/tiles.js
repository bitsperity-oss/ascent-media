import {tileBoard,tileRows} from "../../shared/math/models/tile-board.js";

export const board=tileBoard(6,4);
export const rows=["SSSSWW","SSWWWW","LLLLBW","LLLBBB"];
export const colors={S:"Sonne",W:"Welle",L:"Blatt",B:"Blüte"};
export const letters=Object.keys(colors);
export const plan=rows.join("");
export const groups=tileRows(board,plan,letters);
export const dose=board.cells.length/letters.length;
export const example=["D3","F3"];
export const old=["A1","B1","C1","A2","B2","C2"];
export const trial=["B1","B2","C2","D2","D3","E2"];
export const changes=board.cells.filter(c=>plan[c.i]!=="B");
export const sign=c=>colors[plan[c.i]];
export const written=cells=>Array.from({length:board.rows},(_,i)=>
  "Zeile "+(i+1)+" · "+cells.slice(i*board.cols,(i+1)*board.cols).split("").map(k=>colors[k]).join(", ")).join(". ")+".";
export const initial=written(plan);
export const original=board.shape(old);
export function repaired(pins=[]){
  const design=plan.split("");
  for(const c of board.points(pins))design[c.i]="B";
  return design.join("");
}
export function checkRepair({pins=[]}){
  if(pins.some(id=>!changes.some(c=>c.id===id)))return "Die bisherigen vier Blüten bleiben.";
  if(!pins.length)return "Tippe im Bild auf die Fliesen, aus denen Blüten werden sollen.";
  const {sizes}=tileRows(board,repaired(pins),letters);
  const [sun,wave,leaf,flower]=sizes;
  if(sun<dose)return "Jetzt gibt es nur noch "+sun+" Sonnen. Prüfe, ob die Sonnen überhaupt etwas abgeben können.";
  if(flower>dose)return "Jetzt müssten "+flower+" Fliesen Blüten tragen. Nimm eine deiner Änderungen zurück.";
  if(wave<dose)return "Es fehlt eine Welle. Suche die zweite Fliese bei einem anderen Muster.";
  if(leaf<dose)return "Es fehlt ein Blatt. Wähle für eine der beiden Änderungen ein anderes Muster.";
  if(flower<dose)return "Es sind erst "+flower+" Blüten. Zähle noch einmal, wo ein Feld übrig ist.";
}
export function checkNew({pins=[]}){
  if(!pins.length)return "Lege dein eigenes Viertel auf dem Plan. Tippe dazu auf die freien Felder.";
  if(pins.length!==dose)return "Dein Entwurf hat "+pins.length+(pins.length===1?" Feld.":" Felder.")+" Verdopple die Anzahl zweimal. Kommst du auf genau 24?";
  if(!board.connected(pins))return "Die Fläche stimmt. Verbinde die Stücke noch über ganze Kanten. Eine gemeinsame Ecke allein reicht hier nicht.";
  if(board.shape(pins)===original)return "Die Fläche stimmt. Auch hochkant oder weiter rechts ist das aber wieder die Form aus zwei Reihen zu je drei Fliesen. Versetze eine davon.";
}
export const revision=({values,done,show=done})=>show&&checkRepair(values)?example:values.pins??[];
export const design=({values,done,show=done})=>show&&checkNew(values)?trial:values.pins??[];

// Half a small square is the common unit in the last two designs. In
// each case the picture and both reference measures come from this list.
export const square=tileBoard(4,4);
export const big=["B2","C2","B3","C3"];
export const sunPairs=[["A1","D4"],["D1","A4"]];
export const full=["B2","C3"];
export const counters=[
  {sun:true,halves:2*big.length},
  ...square.cells.filter(c=>!big.includes(c.id)).map(()=>({sun:false,halves:2}))
];
export const tips=square.cells.flatMap(({id})=>
  sunPairs.flat().includes(id)?[{sun:true,halves:1},{sun:false,halves:1}]:
  [{sun:full.includes(id),halves:2}]);
export function measure(pieces){
  const bright=pieces.filter(c=>c.sun);
  const sum=list=>list.reduce((v,c)=>v+c.halves,0);
  return {count:pieces.length,bright:bright.length,area:sum(pieces),gold:sum(bright)};
}
