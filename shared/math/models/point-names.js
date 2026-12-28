// Fit short point names into a plot without cutting through its data. The
// order of candidates is fixed so a seek always gives the same layout.
// A return value with clear=false tells the author to choose another layout.
import { meetsLine } from "../core/footprints.js";

const directions=[[26,-24],[-26,-24],[26,24],[-26,24],
  [17,-36],[-17,-36],[17,36],[-17,36],[37,-18],[-37,-18],[37,18],[-37,18],
  [0,-36],[0,36],[34,0],[-34,0],
  [16,-44],[-16,-44],[16,44],[-16,44],[45,-17],[-45,-17],[45,17],[-45,17],
  [34,-9],[-34,-9],[34,9],[-34,9]];

export function pointNames(centres,{bounds,edges=[],avoid=[],radius=15,extent=[22,26],offsets=directions,preferred=[],visible=()=>true}={}){
  const [l,t,r,b]=bounds;
  const [w,h]=extent;
  const used=avoid.slice();
  const touches=([x,y],a,d)=>Math.abs(x-a)<w/2+radius&&Math.abs(y-d)<h/2+radius;
  const overlap=([x,y,u,v],a,d)=>2*Math.abs(x-a)<w+u+4&&2*Math.abs(y-d)<h+v+4;
  return centres.map(([x,y],i)=>{
    if(!visible(i))return null;
    let best,score=Infinity;
    for(let k=preferred[i]?-1:0;k<offsets.length;k++){
      const [dx,dy]=k===-1?preferred[i]:offsets[k];
      const a=x+dx,d=y+dy,box=[a,d,w,h];
      const out=a-w/2<l||a+w/2>r||d-h/2<t||d+h/2>b;
      const weight=(out?40:0)+(used.some(v=>overlap(v,a,d))?20:0)+
        (centres.some(v=>touches(v,a,d))?10:0)+(edges.some(([p,q,width=4])=>meetsLine(box,p,q,width))?1:0);
      if(weight<score){
        best={box,clear:weight===0};score=weight;
        if(!score)break;
      }
    }
    used.push(best.box);
    return best;
  });
}

// A learner may deliberately place an image on its original or type
// several copies of the same point. Both labels still belong in the
// drawing. Reserve the ticks, the two axis titles and all given points
// before assigning the names. The author's offset is the first choice.
// At a corner with five coincident student entries, even four
// quadrants are insufficient. Search successively wider rings as needed.
let room;
function widerOffsets(){
  if(room)return room;
  room=[...directions,[0,-53],[0,53],[53,0],[-53,0]];
  for(let r=3;r<=9;r++)for(let i=-r;i<=r;i++){
    room.push([i*15,-r*15],[i*15,r*15]);
    if(Math.abs(i)<r)room.push([-r*15,i*15],[r*15,i*15]);
  }
  return room;
}
export function coordinateNames(grid,pins,{edges=[],avoid=[]}={}){
  const {x,y,x0,x1,y0,y1}=grid;
  const right=Math.min(754,x(x1)+24);
  const bounds=[x(x0),Math.max(4,y(y1)-22),right,y(y0)+4];
  return pointNames(pins.map(pin=>grid.point(...pin.at)),{
    bounds,edges,radius:8.5,extent:[25,25],offsets:widerOffsets(),
    preferred:pins.map(pin=>pin.offset),
    avoid:[[x(x1)+31,y(0),25,25],[x(0)+46,y(y1)-17,66,26],...avoid]
  });
}

// Keep a little space above and to the right of the grid. The labels of
// the two chart axes live immediately to its left and below it.
export function graphNames(grid,positions,{names,connect=true,references=[],headroom=5}){
  const {x,y,x0,x1,y0,y1}=grid;
  const bounds=[x(x0)+3,y(y1)-headroom,x(x1)+54,y(y0)-3];
  const edges=[];
  for(const path of references){
    const points=path.map(p=>grid.point(...p));
    for(let i=1;i<points.length;i++)edges.push([points[i-1],points[i]]);
  }
  if(connect)for(let i=1;i<positions.length;i++)edges.push([positions[i-1],positions[i]]);
  return pointNames(positions,{bounds,edges,visible:i=>!!names[i]});
}
