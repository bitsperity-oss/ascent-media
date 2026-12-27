import { gradient,layer } from "../view/surface.js";
import { group,line,polygon } from "../view/draw.js";
import { random } from "../core/numbers.js";

// Drooping boughs, needles and a slight rim light. The terminal shoot and
// the foot of the trunk lie exactly on the model segment for measurement.
export function spruce(seed=71){
  const rand=random(seed);
  const crown=layer(256,416,g=>{
    g.translate(128,8);
    polygon(g,[[-7,400],[0,0],[8,400]],gradient(g.createLinearGradient(-7,0,7,0),"#d3964d","#875124","#44261d"));
    for(let i=0;i<80;i++){
      const t=rand(),x=(rand()-.5)*t*11;
      line(g,[[x,t*400],[x*.98,t*400-12]],"#ffe49652",1.3);
    }
    const colors=["#16342c","#204938","#285438","#406833","#788e39","#c7bc5a"];
    for(let i=40;i>0;i--){
      const v=i/41,y=350*v;
      for(const side of [-1,1]){
        const len=(8+92*v**.78)*(.66+rand()*.36),rise=-5+rand()*9;
        const path=t=>[side*len*t,y+rise*t+len*(.25*t+.15*Math.sin(t*2.9))];
        const shade=Math.min(3,Math.floor(rand()*1.8+(side<0?.85:0)));
        const hull=[path(0),path(.44),path(1)];
        for(let j=25;j>=0;j--){
          const t=j/25,[x,b]=path(t);
          hull.push([x,b+(.08+rand()*.24)*len*(1-t*t)]);
        }
        polygon(g,hull,colors[shade]);
        for(let j=0;j<52;j++){
          const t=rand(),[x,b]=path(t),height=(.09+rand()*.4)*len*(1-.82*t);
          const ink=colors[Math.max(0,shade+Math.floor(rand()*3)-1)];
          line(g,[[x,b],[x+side*height*.29,b+height*.68],[x+side*height*.42,b+height]],ink,.9+rand()*1.7);
          line(g,[[x,b],[x+side*8*v,b-7*v*rand()]],colors[Math.min(5,shade+1+Math.round(rand()))],1.3);
        }
      }
    }
  },2);
  return (ctx,x,y,h)=>group(ctx,{x,y,sy:h/400,sx:h/400},()=>ctx.drawImage(crown,-128,-408,256,416));
}
