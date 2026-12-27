import "./profile.css";
import { observe } from "../../shared/math/stage/observe.js";
import { instrument } from "../../shared/math/tasks/instrument.js";
import { drag } from "../../shared/math/tasks/drag.js";
import { mountainside,uphillGraph,reading,atDistance } from "../../shared/math/scenes/lantern.js";
const slope=mountainside();
function caption({index=60}){
  const s=5*index;
  const note=s===200?"Der höchste Punkt ist erreicht.":s===100||s===300?
    "Wo ist die Höhe ebenfalls 40 m?":s===0||s===400?"Anfang und Ende liegen auf gleicher Höhe.":
    s<200?"Die Spur im Heft steigt beim Weitergehen.":"Die Spur im Heft fällt beim Weitergehen.";
  return reading(s)+" "+note;
}
const light=instrument({paper:"linen",height:560,ambient:true,
  controls:[{key:"index",min:0,max:80,step:1,start:60,label:"Weg",duration:.22,format:v=>5*v+" m"}],
  paint({ctx,p,m,model}){
    const s=5*model.positions.index;
    slope(ctx,s,m.reduced?0:m.t);
    uphillGraph(ctx,p,{s});
  },describe:caption});
const ui=observe({lead:"Ziehe die Laterne über den Hang oder fahre im Heft nach rechts. Die Skala zählt Meter am Hang. Im Heft ist jeder Wegmeter gleich breit.",
  widget:drag(light,{height:560,toValue:(x,y)=>atDistance(x,y)/5}),comment:caption});
ui.root.classList.add("profile");
