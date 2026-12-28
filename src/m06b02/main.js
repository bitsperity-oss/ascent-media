import { sequence } from "../../shared/math/stage/sequence.js";
import { loaf,breadBoard } from "../../shared/math/material/loaf.js";
import { group,box,line,label } from "../../shared/math/view/draw.js";
import { spanMark,fractionMark } from "../../shared/math/view/marks.js";
import { mix } from "../../shared/math/core/numbers.js";
import { recoverWhole } from "../../shared/math/models/equal-parts.js";

const table=breadBoard(),bread=loaf();
const part=recoverWhole(6,1,4),unit=part.unit.number()*18,w=unit/part.parts;
function piece({ctx,p,m}){
  table(ctx);
  const x=mix(326,92,m.range(23.8,28.2)),y=159;
  const count=[1,m.range(40.6,41.9),m.range(42,43.3),m.range(43.4,44.7)];
  const together=m.range(51.8,54.1);
  const gap=10*(1-together);
  const show=m.range(94.7,97);
  for(let i=0;i<5;i++){
    const u=i<4?count[i]:show,px=x+i*(w+gap);
    if(i&&i<4&&m.t>=29&&u<1)box(ctx,px,y,w,93,"#d9b4693a",3,"#9f7542");
    if(!u)continue;
    const top=y-48*(1-u)**2;
    bread(ctx,px,top,unit,91,{from:i===4?0:i/4,to:i===4?.25:(i+1)/4,opacity:u,edge:!together||i===4});
    if(i===4)line(ctx,[[px,144],[px,275]],p.mark,4,[6,6]);
    if(m.t>=38&&m.t<51&&u===1)label(ctx,"6 cm",px+w/2,126,{size:31,color:p.ink});
    if(m.t>=57&&m.t<90)line(ctx,[[px,156],[px,257]],"#704421",2);
  }
  if(m.t>=8&&m.t<38)spanMark(ctx,p,x,x+w,146,"6 cm",{above:true});
  if(m.t>=16&&m.t<38){
    fractionMark(ctx,p,1,4,516,97,{size:40});
    if(m.t>=31)label(ctx,"Zähler",570,72,{size:29,align:"left",color:p.mark});
    if(m.t>=23)label(ctx,"Nenner",570,122,{size:29,align:"left",color:p.ink});
  }
  if(m.t>=30&&m.t<39)spanMark(ctx,p,x,x+unit+3*gap,270,"ein ganzes Brot",{max:450});
  if(m.t>=51){
    spanMark(ctx,p,x,x+unit+3*gap,146,"24 cm",{above:true});
    const copy=m.range(69.7,74.5);
    if(m.t<66)fractionMark(ctx,p,4,4,621,198,{size:48});
    if(m.t>=66&&m.t<91){
      const ticks=Math.min(4,1+Math.floor(copy*3.999));
      spanMark(ctx,p,x,x+ticks*w,272,ticks+" von 4",{size:30});
      fractionMark(ctx,p,ticks,4,627,199,{size:49});
    }
    if(show===1){
      spanMark(ctx,p,x+unit,x+unit+w,146,"6 cm",{above:true,color:p.mark});
      spanMark(ctx,p,x,x+5*w,271,"30 cm",{color:p.ink});
      fractionMark(ctx,p,5,4,690,201,{size:38,width:54});
    }
  }
}

sequence([{paint:piece,paper:"linen",lines:[
  [0,"Was lag vor dem Frühstück hier auf dem Brett? Von einem Kastenbrot findest du nur noch ein Stück."],
  [8,"Du misst sechs Zentimeter. Das Stück könnte die Hälfte eines kurzen Brotes sein. Oder nur das Ende eines sehr langen."],
  [16,"Jetzt kommt der fehlende Hinweis. Dieses Stück war genau ein Viertel. Das Brot war überall gleich breit und dick."],
  [23,"Ein Bruch erzählt zwei Dinge. Unten steht, in wie viele gleich große Teile wir ein Ganzes zerlegen."],
  [31,"Die 4 heißt Nenner. Die 1 über dem Strich heißt Zähler. Sie sagt, wie viele solche Teile du vor dir hast."],
  [39,"Lege in Gedanken drei weitere Stücke dazu. Jedes ist genau so lang wie das erste. Erst mit allen vier ist das Brot vollständig."],
  [49,"Viermal sechs Zentimeter. Wenn die Lücken verschwinden, reicht das Brot genau 24 Zentimeter weit.","4 · 6 cm = 24 cm"],
  [57,"Vier Viertel sind ein ganzes Brot. Zähler und Nenner sind hier gleich.","4/4 = 1"],
  [66,"Behalte die Länge eines Viertels bei. Zähle nun am unteren Rand mit. Ein Viertel, zwei Viertel, drei Viertel, vier Viertel."],
  [76,"Der Zähler wird größer. Der Nenner bleibt gleich, weil jede einzelne Portion ein Viertel desselben Ganzen bleibt."],
  [84,"Was bedeutet dann fünf Viertel? Die vier Stücke sind schon das ganze Brot. Wir brauchen noch ein Stück."],
  [93,"Vom zweiten, gleich großen Brot nehmen wir ein Viertel dazu. Auch dieses Stück ist sechs Zentimeter lang.","24 cm + 6 cm = 30 cm"],
  [103,"Fünf Viertel sind ein Ganzes und ein Viertel. Der Nenner gibt die Einteilung an. Der Zähler darf größer sein.","5/4 = 1 + 1/4"],
  [113,"Wäre ein Stück von 6 cm genau ein Fünftel, müsste das ganze Brot 30 cm lang sein. Unser Brot misst aber 24 cm."]
]}],{cover:44});
