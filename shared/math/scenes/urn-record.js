import { inventory,marble,pouch } from "../material/pouch.js";
import { label,dot,line,box } from "../view/draw.js";

// A flat piece of paper stands for the result of an earlier draw.
// Everything spherical, including an item on its way back, still
// belongs to the physical inventory.
export function urnRecord(ctx,p,track,time,{replace,names}){
  const shot=track.at(time);
  pouch(ctx,193,215,290,inventory(shot.bag));
  label(ctx,replace?"mit Zurücklegen":"ohne Zurücklegen",541,34,{color:p.mark,size:29,max:300});
  for(const [i,point] of track.places.entries()){
    dot(ctx,...point,track.slot,p.paper,p.grid,3);
    label(ctx,(i+1)+". Zug",point[0],333,{size:31,color:p.ink});
  }
  for(const {point:[x,y],colour} of shot.entries){
    box(ctx,x-46,y-32,92,64,p.glow,7,p.ink);
    line(ctx,[[x-32,y+21],[x+32,y+21]],p.ink,1.8);
    label(ctx,names[colour],x,y-4,{color:p.ink,size:26,max:84,weight:600});
  }
  for(const {colour,point,radius,lift} of shot.balls)marble(ctx,...point,radius,colour,{lift});
  return shot;
}
