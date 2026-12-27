import { observe } from "../../shared/math/stage/observe.js";
import { islandBoard } from "../../shared/math/tasks/islands.js";
import { distanceText } from "../../shared/math/scenes/islands.js";
import { archipelago } from "../../shared/math/models/archipelago.js";

observe({
  lead:"Tippe auf den See. Jede neue Insel liegt rechts von der letzten. Wähle jeweils einen Bruchteil des vorigen Abstands. Nur die Lichter markieren die Orte. Wie nah kommst du ihnen mit dem Zoom?",
  widget:islandBoard(),
  comment({islands=archipelago(),islandsZoom=0}){
    const {x,gap,q}=islands.at(-1);
    if(!q)return "100 m trennen die beiden Lichter. Wenn du immer halbierst, wie weit kommst du vom ersten Licht weg?";
    const half=islands.slice(2).every(a=>a.q.equals(q))&&q.mul(2).equals(1);
    const info=islands.length+" Lichter. Letzter Abstand "+distanceText(gap)+". ";
    if(islandsZoom===1)return info+"Behalte den Zoom am Anschlag und setze noch eine Insel. Die letzten beiden Lichter bleiben im Bild gleich weit auseinander. Und in Metern?";
    if(gap.number()<.5)return info+"In der Übersicht scheinen die Punkte zu verschmelzen. Zoome ganz nach rechts. Ändert sich der Abstand in Metern?";
    return info+"Vom ersten Licht aus "+distanceText(x)+". "+(half?"Wirst du beim weiteren Halbieren je 200 m erreichen?":"Probiere beim nächsten Schritt einen anderen Bruchteil.");
  }
});
