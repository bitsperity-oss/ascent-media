import { calendar,dayPosition,weather as table,weatherScreen } from "./weather.js";
import { followPiece } from "../view/follow.js";
import { group } from "../view/draw.js";
import { fourFields } from "../view/contingency.js";
import { weatherLeaves } from "../material/weather-leaf.js";
import { gridTransit } from "../core/grid-route.js";

// Day IDs keep their original order within each of the four fields.
// The letter-sized symbols are visible before sorting and after landing.
const key=e=>2*Number(!e.rain)+Number(!e.wind);
export const weatherTable={x:12,y:14,h:93,width:736,weights:[1.1,1.8,1.8,1]};
export const weatherSlots=calendar.map(e=>{
  const k=key(e),list=calendar.filter(q=>key(q)===k);
  const columns=list.length/2,rank=list.indexOf(e);
  const col=k%2,row=Math.floor(k/2);
  return {row,col,u:rank%columns-(columns-1)/2,v:Math.floor(rank/columns)-.5};
});
const before=calendar.map((_,i)=>[i%6+2,Math.floor(i/6)]);
const after=weatherSlots.map(s=>[5*s.col+2+s.u,2*s.row+s.v+.5]);
const arrange=gridTransit(before,after,{origin:[65,68],pitch:[70,88],size:.27,times:[2,5,14,17]});
export function sortedDays(m,center){
  const pose=arrange(m);
  return calendar.map((e,i)=>{
    const {row,col,u,v}=weatherSlots[i],[x,y]=center(row,col);
    return pose(i,[...dayPosition(e),1],[x+44*u,y+35*v,.36]);
  });
}

export const weatherNames={rows:["Regen","trocken"],columns:["Wind","windstill"],unit:"Tage"};

// The workshop can keep any day marked while seeking. Positions and
// selection always refer to the unpermuted calendar, never to draw order.
export function daySortScene(){
  const screen=weatherScreen(),leaf=weatherLeaves(),names=weatherNames;
  return function draw({ctx,p,m},selected=0,pin=false){
    screen(ctx,m.reduced?0:m.t,{opacity:1-m.range(2,5),leaves:false});
    const center=fourFields(ctx,p,table,{...names,...weatherTable,opacity:m.range(16.8,17.8),
      reveal:(i,j)=>i<2&&j<2?m.range(22,24):j===2&&i<2?m.range(28,31):i===2&&j<2?m.range(34,37):m.range(41,43)});
    const fade=1-m.range(21,23);
    if(!fade)return;
    const poses=sortedDays(m,center),follow=m.range(2,4)-m.range(15,17);
    group(ctx,{opacity:fade},()=>{
      for(const [i,e] of calendar.entries()){
        const [x,y,scale]=poses[i];
        const rock=m.reduced?0:.053*Math.sin(x/93+2.7*m.t+y/94)*(1-m.range(1,3));
        group(ctx,{opacity:i!==selected?1-.48*follow:1},()=>leaf(ctx,e,x,y,{scale,angle:-.12+rock}));
        if(i===selected)followPiece(ctx,x,y,119*scale,71*scale,{oval:true,opacity:pin?1:m.range(1,2.4)});
      }
    });
    return poses;
  };
}
