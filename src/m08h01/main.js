import { sequence } from "../../shared/math/stage/sequence.js";
import { clearing } from "../../shared/math/scenes/shadows.js";
import { shadow } from "../../shared/math/models/similarity.js";
import { group,polygon,label } from "../../shared/math/view/draw.js";
import { mix } from "../../shared/math/core/numbers.js";
const wood=clearing();
function morning(s){
  const {ctx,p,m}=s;
  const paper=m.range(31,39)*(1-m.range(58,65));
  wood(s,{close:1-m.range(10,24),ray:m.range(1,7),other:m.range(19,26),paper,
    angles:m.range(35,39)*(1-m.range(56,60)),time:m.reduced?0:m.t});
  const u=m.range(44,53),k=1+u*5;
  group(ctx,{opacity:m.range(42,44)*(1-m.range(55,58))},()=>{
    const tri=shadow([mix(95,322,u),326],44*k,176*k/3);
    polygon(ctx,tri,"#fbd99154",p.mark,4);
  });
  group(ctx,{opacity:paper},()=>{
    label(ctx,"Stab",116,361,{color:p.mark,size:26});
    label(ctx,"Fichte",493,361,{color:p.other,size:26});
  });
}
sequence([{paint:morning,paper:"linen",lines:[
  [0,"Wo endet der Schatten dieses Stabs? Folge dem Licht über seine Spitze bis ins Gras."],
  [9,"Der Stab steht senkrecht. Den Abstand bis zur Schattenspitze können wir am Boden abgehen."],
  [18,"Am Rand der Lichtung steht eine Fichte. Auch ihre Spitze wirft einen Schatten."],
  [26,"Die Sonne ist so weit weg, dass wir die beiden Strahlen hier als parallel betrachten können."],
  [34,"Auf ebenem, waagerechtem Boden entstehen zwei rechte Winkel. An den Schattenenden ist auch die Neigung des Lichts gleich."],
  [43,"Nimm das kleine Dreieck mit. Vergrößere es in jeder Richtung im selben Maß."],
  [51,"Die Spitzen treffen sich, die Seiten decken sich. Was vom Stab bis zur Fichte erhalten bleibt, ist die Form."],
  [60,"An die Spitze der Fichte kommen wir nicht heran. Genügt ihr Schatten, wenn wir den Stab und seinen Schatten kennen?"]
]}],{cover:29});
