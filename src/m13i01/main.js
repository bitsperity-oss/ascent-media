import { sequence } from "../../shared/math/stage/sequence.js";
import { pavilion } from "../../shared/math/scenes/pavilion.js";
import { track } from "../../shared/math/core/motion.js";
import { group,dot,line,label } from "../../shared/math/view/draw.js";
import { haloLabel } from "../../shared/math/view/halo.js";
import { decimal } from "../../shared/math/view/plot.js";

const house=pavilion();
const pitch=track([0,.66],[9,.5],[21,.44],[39,.44],[51,Math.PI/2],[57,Math.PI/2],[64,.45]);
const turn=track([0,-.8],[11,-.3],[21,.32],[39,.32],[51,0],[56,0],[65,-.27]);
const close=track([0,0],[12,0],[23,1],[39,1],[50,0],[56,0],[65,1]);
const low=track([0,.68],[15,.68],[21,.85],[26,1.31],[34,.5],[39,1],[59,1],[65,.5]);
const high=track([0,2.1],[18,2.1],[23,1.77],[29,2.34],[37,2],[60,2],[65,2.38]);
function paint({ctx,p,m}){
  const u=m.at(close);
  const a=m.at(low),b=m.at(high);
  const remove=m.range(16,23)-m.range(38,46)+m.range(57,62);
  const {c,foot,beads}=house(ctx,{yaw:m.at(turn),pitch:m.at(pitch),unit:59+49*u+13*(m.range(41,49)-m.range(56,63)),
    low:a,high:b,close:u,light:m.range(10,14),shell:1-remove,fade:m.range(48,52)-m.range(56,61),
    beams:m.range(5,8)-m.range(14,18),guides:m.range(57,62)});
  const show=m.range(22,25)-m.range(36,39)+m.range(61,65);
  if(!show)return;
  group(ctx,{opacity:show},()=>{
    for(const [j,z] of beads.entries()){
      const [x,y]=c.project(z),color=j?"#074442":"#8c2c14";
      const dx=j?-1:1;
      const str=m.t<56?"h ≈ "+decimal(z[2],1):"(2 | 1 | "+decimal(z[2],2)+")";
      const w=m.t<56?100:139;
      line(ctx,[[x+dx*21,y],[x+dx*37,y]],color,2.1);
      haloLabel(ctx,p,str,x+dx*w,y,{color,size:27,halo:"#ffe3a7",width:6});
    }
    const [x,y]=foot;
    dot(ctx,x,y,10,"#472616","#fff6bd",2.4);
    line(ctx,[[x+34,y],[x+65,y]],"#5b371d",2.1);
    label(ctx,m.t<56?"ein Schattenpunkt":"(2 | 1)",x+75,y,{color:"#402a18",size:25,align:"left",weight:600});
  });
}
sequence([{paint,paper:"clay",lines:[
  [0,"Ein Pavillon aus Draht auf dem Zeichentisch. Unter dem Dach hängt ein dünner Faden mit zwei Perlen."],
  [7,"Das Licht fällt in parallelen Strahlen senkrecht auf den Tisch. Beobachte den Schatten der beiden Perlen."],
  [15,"Wir blenden das Dach und die Wände aus. Der Faden bleibt stehen. Es zählt jeweils die Mitte der Perle."],
  [23,"Beide Perlen steigen. Dann sinkt die rote wieder ab. Auf dem Papier bleibt derselbe Punkt."],
  [31,"Wir könnten auf dem Faden beliebig viele Höhen markieren. Unter dem senkrechten Licht hätten alle Markierungen dasselbe Bild."],
  [40,"Jetzt fahren wir mit dem Blick nach oben, bis wir genau in Richtung der Lichtstrahlen schauen."],
  [49,"Das Dach zeichnet einen Stern. Die Entfernung der Perlen voneinander fehlt in dieser Zeichnung vollständig."],
  [57,"Der Schatten kennt zwei Koordinaten. Welche Bewegungen kann er zeigen, welche verschluckt er?","(x, y, z) ↦ (x, y)"]
]}],{cover:8});
