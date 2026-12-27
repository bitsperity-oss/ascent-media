import { rounds } from "../../shared/math/stage/rounds.js";
import { terrarium } from "../../shared/math/material/terrarium.js";
import { unfurl } from "../../shared/math/material/unfurl.js";
import { gradient } from "../../shared/math/view/surface.js";
import { random,clamp,ease } from "../../shared/math/core/numbers.js";
import { dot } from "../../shared/math/view/draw.js";

const jar=terrarium(),rng=random(192),limit=24;
const plants=Array.from({length:limit},(_,j)=>{
  const d=j%2===0?-1:1;
  return {d,seed:172+j,tint:j<2?1:j%3===0?2:j%3===1?0:1,
    size:j===0?267:j===1?244:137+rng()*114,
    place:j<2?.36:.14+rng()*.82,bend:d*(.16+rng()*.56),end:j===1?.79:.94+rng()*.06};
});
function paint({ctx,m,model}){
  const {settings:{light,space,pulse},current,last}=model;
  const n=Math.max(current-last,1);
  const spread=[.8,1.08,.41][space],pull=[-.13,.15,0][light];
  const delay=j=>[0,.93*j/n,.35*(j%2)][pulse];
  const open=j=>j<last?1:ease(clamp((m.t-delay(j-last))/1.83));
  const mist=.28+.64*Math.min(1,(last+(current-last)*open(current-1))/16);
  jar(ctx,{light,mist},()=>{
    for(let i=0;i<36;i++){
      const x=164+(103*i)%437,y=63+(47*i)%221;
      const r=1+(i%5)*1.15;
      dot(ctx,x,y,r,gradient(ctx.createRadialGradient(x,y,0,x,y,r),"#fff5b4aa","#ffe7b600"));
    }
    for(const [j,g] of plants.slice(0,current).entries()){
      const u=open(j),x=380+g.d*g.place*spread*77;
      unfurl(ctx,{...g,x,y:324-Math.cos(13*j)*3,stage:u*g.end,
        length:g.size*(.42+.58*u),lean:g.d*g.place*spread*.83+pull});
    }
  });
}
rounds({initial:2,lead:"Tippe auf das Glas. Verändere die Regel für den nächsten Austrieb. Wann wird es eng? Das ist ein Zahlenspiel mit Farnwedeln, keine Vorhersage über eine Pflanze.",
  options:[{id:"rule",label:"Zuwachs",choices:["verdoppeln","+ 2 Wedel","+ 1 Wedel"]},
    {id:"light",label:"Licht",choices:["von links","von rechts","Mondlicht"]},
    {id:"space",label:"Abstand",choices:["locker","weit","dicht"]},
    {id:"pulse",label:"Rhythmus",choices:["zugleich","als Welle","im Wechsel"]}],
  action:"Austrieb",duration:2.86,paint,paper:"night",
  advance(n,{rule}){
    const count=[n*2,n+2,n+1][rule];
    return count>limit?null:count;
  },
  describe(states,settings,full){
    const trail=states.length>8?"… → ":"";
    return trail+states.slice(-8).join(" → ")+" Wedel. "+(full?
      "Die nächste Runde würde die 24 Plätze im Glas überschreiten. Wechsle die Regel oder gehe einen Schritt zurück.":
      states.length===1?"Probier verschiedene Abstände aus.":"Zuletzt kamen "+(states.at(-1)-states.at(-2))+" hinzu. Wie viele würden es beim nächsten Mal?");
  }});
