import {equalDistance} from "../../shared/math/models/equal-distance.js";
import {distance} from "../../shared/math/models/plane.js";
import {polar,rad} from "../../shared/math/models/geometry.js";

// Landscape, drawing on paper, and path fork use three different scales.
const map=(u,v)=>[380+38*(.96*u+.28*v),200+38*(-.28*u+.96*v)];
export const trees=[map(-4,0),map(4,0)];
export const trail=equalDistance(...trees);
export const seats={U:map(0,-3),M:map(0,0),V:map(0,3),X:map(-4,-3),Y:map(4,3)};
export const closeTo=(point,center)=>distance(point,center)/38;
export const matches=p=>Math.abs(closeTo(p,trees[0])-closeTo(p,trees[1]))<1e-8;

export const unit=26,A=[380-4*unit,211],B=[380+4*unit,211];
export const bisector=equalDistance(A,B);
const [P,Q]=bisector.cuts(5*unit);
export const marks={A,B,P,Q};
export const S=[198,200],half=35;
const onPath=(sign,r)=>polar(S,r,sign*rad(half));
export const arms={C:onPath(-1,126),D:onPath(-1,260),E:onPath(1,126),F:onPath(1,260)};
export const paths=[onPath(-1,302),onPath(1,302)];
export const gaps=([a,b])=>[a,b].map(id=>distance(S,arms[id]));

export function checkSeats({pins=[]}){
  if(!pins.length)return "Tippe im Bild die Plätze an, die du wählen würdest.";
  if(pins.some(id=>!matches(seats[id])))return "Vergleiche bei "+pins.find(id=>!matches(seats[id]))+" die beiden Schnüre. Eine ist kürzer. Tippe den Platz erneut an, um ihn freizugeben.";
  if(!pins.includes("M"))return "Welche Stelle genau zwischen den beiden Stämmen ist noch möglich?";
  if(pins.length<3)return "Auch abseits der Verbindung zwischen den Stämmen gibt es passende Plätze. Prüfe beide Seiten.";
}
export function checkRadius({position=3}){
  const n=bisector.cuts(position*unit).length;
  if(n===0)return "Zwei solche Radien reichen zusammen noch nicht von A bis B.";
  if(n===1)return "Jetzt berühren sich die Kreise. Für eine Gerade brauchst du zwei verschiedene Punkte.";
  if(bisector.cuts((position-1)*unit).length===2)return "Es gibt schon zwei Schnittpunkte. Geht es auch mit einem Zentimeter weniger?";
}
export function checkCrease({pins=[]}){
  if(pins.length!==2)return "Wähle die beiden Punkte, durch die deine Falte gehen soll.";
  if(!bisector.matches(...pins.map(id=>marks[id])))return "Ein Baum liegt auf deiner Falte. Er bleibt dort beim Falten stehen. Wie könnte er auf den anderen fallen?";
}
export function checkFork({pins=[]}){
  if(pins.length!==2)return "Wähle auf jedem Schenkel eine Marke.";
  const [a,b]=pins.map(id=>arms[id]);
  if((a[1]-S[1])*(b[1]-S[1])>0)return "Beide Marken liegen auf demselben Weg. Nimm auf jedem Weg eine.";
  const [r,t]=gaps(pins);
  if(Math.abs(r-t)>1e-8)return "Die beiden Marken sind unterschiedlich weit von S entfernt. Könnten sie bei derselben Zirkelöffnung entstehen?";
}
