import {moss} from "../../shared/math/material/mosaic.js";
import {glazed} from "../../shared/math/material/majolica.js";
import {rings} from "../../shared/math/material/ripple.js";
import {box,group,label,dot,line} from "../../shared/math/view/draw.js";
import {mix} from "../../shared/math/core/numbers.js";
import {toss} from "../../shared/math/core/motion.js";
import {tileRows} from "../../shared/math/models/tile-board.js";
import {board,square,big,groups,letters,dose,old,sunPairs,full,
  revision,sign,repaired,design,measure,counters,tips} from "./tiles.js";

export const width=760,height=480;
const side=90,ivory="#fff5ce",ink="#092e31",honey="#ffd585";
const rug=moss(394);
const type=(ctx,text,x,y,size=37,max=630,color=ivory)=>
  label(ctx,String(text),x,y,{color,size,max,weight:600});
function well(ctx,m){
  group(ctx,{sx:1,sy:height/400},()=>rug(ctx));
  for(const [x,y,t] of [[43,356,0],[708,120,.58]]){
    rings(ctx,x,y,118,m.t-t,{aspect:.9,color:"#fff5b34e"});
    dot(ctx,x,y,4.2,"#fcffbb73");
  }
}
function locations(ctx){
  // The letter-number names match the keyboard buttons and the live note.
  for(const c of board.cells){
    const [x,y]=at(c);
    if(c.y===0){
      box(ctx,x-22,5,44,37,ink,10);
      type(ctx,c.id[0],x,24,30,39);
    }
    if(c.x===0){
      dot(ctx,66,y,22,ink);
      type(ctx,c.y+1,66,y,31,37);
    }
  }
}
function frame(ctx,x,y,w,h,alpha=1){
  group(ctx,{opacity:alpha},()=>{
    box(ctx,x-13,y-8,w+28,h+30,"#031e2199",9);
    box(ctx,x-14,y-14,w+28,h+28,"#bc884a",6,"#6b381c");
    box(ctx,x-9,y-9,w+18,h+18,ink,4,"#ffe6b1");
    box(ctx,x-4,y-4,w+8,h+8,"#604735",2,"#b6844e");
  });
}
function ribbon(ctx,txt){
  box(ctx,73,407,614,57,ink,18);
  type(ctx,txt,380,435,35,584);
}
const at=c=>[155+side*c.x,105+side*c.y];
export const marker=c=>({point:at(c),id:c.id,size:side,name:sign(c)??"Fliese"});
export const blank=c=>({...marker(c),name:"leeres Feld"});

// The four colours regroup without any change in scale. Keep the
// learner's replacement marks on the two tiles throughout the flight.
function count({ctx,m,model},repair){
  well(ctx,m);
  const own=repair?revision(model):[];
  const {tiles,sizes}=repair?tileRows(board,repaired(own),letters):groups;
  const opening=model.show?m.range(.32,1.08):0;
  frame(ctx,110,60,540,360,1-opening);
  if(model.show)group(ctx,{opacity:m.range(.32,1.15)},()=>{
    for(let i=0;i<4;i++)box(ctx,40,26+i*90,dose*side,side,"#143236",3,"#e9bf80");
  });
  for(const {from,code,row,col} of tiles){
    const t=model.show?m.stagger(row,.58,.52+col*.087,1.29):0;
    const [x,y]=toss(at(from),[85+col*90,71+row*90],15,t);
    glazed(ctx,x,y,side,code,{selected:own.includes(from.id),lift:4*t*(1-t)});
  }
  if(!model.show){if(repair)locations(ctx);return;}
  group(ctx,{opacity:m.range(4.18,4.82)},()=>{
    for(const [i,n] of sizes.entries()){
      const y=71+90*i;
      dot(ctx,710,y,29,n===dose?honey:ink,ivory,2);
      type(ctx,n,710,y,36,47,n===dose?ink:ivory);
    }
    ribbon(ctx,repair?"4 · 6 = 24":"24 : 4 = 6");
  });
}
export const supplied=state=>count(state,false);
export const edited=state=>count(state,true);

export function create({ctx,m,model}){
  well(ctx,m);
  const own=design(model),show=model.show;
  const lift=show?m.range(.42,1.19):0;
  frame(ctx,110,60,540,360,1-lift);
  group(ctx,{opacity:1-.94*lift},()=>{
    for(const c of board.cells)glazed(ctx,...at(c),side,"empty");
  });
  if(!show){
    locations(ctx);
    for(const c of board.points(own))glazed(ctx,...at(c),side,"S");
    return;
  }
  const motion=board.moves(own,old);
  const offset=m.range(4.26,5.25);
  for(const [i,{from,to}] of motion.entries()){
    const t=m.stagger(i,.32,1.09,1.28);
    const [x,y]=toss(at(from),at(to),24,t);
    glazed(ctx,x+135*offset,y+90*offset,side,"S",{lift:4*t*(1-t)});
  }
  group(ctx,{opacity:m.range(5.2,5.84)},()=>ribbon(ctx,"6 von 24   =   1/4"));
}
const pieces=measure(counters),slices=measure(tips);
const middle=(c,x)=>[x+(c.x-1.5)*side,240+(c.y-1.5)*side];
function caption(ctx,x,y,txt,size=32,colour=ivory){
  type(ctx,txt,x,y,size,240,colour);
}
export function thirteen({ctx,m,model}){
  well(ctx,m);
  const x=model.show?mix(380,225,m.range(.62,1.91)):380;
  frame(ctx,x-180,60,360,360);
  for(const c of square.cells)if(!big.includes(c.id))glazed(ctx,...middle(c,x),side,"W");
  glazed(ctx,x,240,side*2,"S");
  if(!model.show)return;
  group(ctx,{opacity:m.range(1.74,2.4)},()=>{
    box(ctx,451,63,265,354,ink,16,"#ecc87a");
    caption(ctx,584,112,"Fliesen");
    caption(ctx,584,170,pieces.bright+" von "+pieces.count,41,honey);
    line(ctx,[[481,224],[686,224]],"#e6bf89",2);
  });
  for(let n=0;n<2;n++){
    const t=m.stagger(n,.83,2.44,.76);
    if(!t)continue;
    const p=mix(-90,90,t),hor=n===1;
    const a=hor?[x-90,240]:[x,150],b=hor?[x+p,240]:[x,240+p];
    line(ctx,[a,b],"#fffde6",9);
    line(ctx,[a,b],ink,4.3,[10,6]);
  }
  group(ctx,{opacity:m.range(4.23,5.02)},()=>{
    caption(ctx,584,267,"Fläche");
    caption(ctx,584,316,pieces.gold/2+" von "+pieces.area/2,36,honey);
    caption(ctx,584,370,"= 1/4",38,honey);
  });
}

// Opposite corners are complementary half squares. The four right
// triangles translate rigidly. No piece is rotated, resized or copied.
export function piecesTogether({ctx,m,model}){
  well(ctx,m);
  const x=model.show?mix(380,225,m.range(.48,1.72)):380;
  frame(ctx,x-180,60,360,360);
  const moving=[];
  for(const c of square.cells){
    const id=c.id,from=middle(c,x);
    const pair=sunPairs.findIndex(arr=>arr.includes(id));
    const whole=full.indexOf(id);
    if(pair<0&&whole<0){glazed(ctx,...from,side,"W");continue;}
    const cut=pair<0?undefined:pair+2*sunPairs[pair].indexOf(id);
    if(pair>=0)glazed(ctx,...from,side,"W",{cut:(cut+2)%4});
    moving.push({from,cut,to:[550+90*Math.max(pair,whole),pair<0?174:264],
      index:pair<0?whole:2+2*pair+sunPairs[pair].indexOf(id)});
  }
  if(model.show)group(ctx,{opacity:m.range(1.52,1.94)},()=>{
    box(ctx,468,68,254,342,ink,16,"#ecc87a");
    caption(ctx,595,102,"Goldene Teile",30);
  });
  for(const {from,to,cut,index} of moving){
    const t=model.show?m.stagger(index,.64,1.9,1.14):0;
    const [u,v]=toss(from,to,22,t);
    glazed(ctx,u,v,side,"S",{cut,lift:4*t*(1-t)});
  }
  if(model.show)group(ctx,{opacity:m.range(6.26,6.99)},()=>{
    caption(ctx,595,356,slices.gold/2+" von "+slices.area/2,38,honey);
  });
}
