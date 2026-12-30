// Logos and type stay off the pictures Ascent crops into a circular lens.
// The wider social covers have room for the name and the story.
import { group, world, setSize, expose, canvas, shoot, renderer } from "../../shared/light/scene.js";
import { gold, ice, blue, milk, printRoom, readMarks } from "../../shared/light/ink.js";
import { films } from "../../shared/light/catalogue.js";
import { library } from "../../shared/light/library.js";
import { saturnSet } from "../../shared/light/saturn.js";
import { opalSet } from "../../src/first-key/opal.js";
import { coastline } from "../../src/first-beacon/cape.js";
import { swell } from "../../src/first-wave/swell.js";
import { horizonSet } from "../../shared/light/drive.js";
import { crystal } from "../../shared/light/crystal.js";

const scenes=[saturnSet,opalSet,coastline,swell,horizonSet,crystal,library];
const times=[.39,25.17,10.05,11.632,40.873,22.435,44.871];
const texts=[
  ["First","Light"],["Which","Maya?"],["Four","Words"],["Gone in","Four Seconds"],
  ["The Missing","Gear"],["Throw","a Moon"],["The Next","Roof"],
];
const colours=[gold,blue,ice,ice,"#ffa65d",blue,gold];
const panel=document.querySelector("#ink");
const paper=document.createElement("canvas");
const ctx=paper.getContext("2d",{alpha:false});
const ids=["bitsperity",...films.slice(1,-1).map(f=>f.app)];
const marks=await readMarks(Object.fromEntries(ids.map(n=>[n,n==="bitsperity"?"star.webp":n.toLowerCase()+".png"])));
const p=printRoom(panel,marks);
await Promise.all(["490 100px Fraunces","500 24px Plex","400 24px Mono"].map(s=>document.fonts.load(s)));
const rooms=Array.from({length:7},()=>null);

function setup(i,wide){
  const t=times[i];
  const x=wide?.718:.5;
  switch(i){
    case 0:return [{x:wide?.751:.5,y:.48,r:wide?.272:.336,tilt:.35,phase:.34,roll:.32,frost:1.393,drift:.38},
      {light:.942,bloom:.313}];
    case 1:return [{x,y:.486,t,r:wide?.292:.354,tokenSize:.462,twist:.16,yaw:-.287,
      shown:1,tokenAngle:.639,tokenYaw:-.109,lit:.948},{light:.891,bloom:.347}];
    case 2:return [{
      pos:[3.18,3.54,10.269],aim:[5.48,4.087,-.61],x,y:.518,lights:[0,1,0],
      t:11.81,dark:.958,angle:40,roll:-.031},{light:.911,bloom:.394}];
    case 3:return [{
      pos:[5.381,2.52,10.354],aim:[-.117,2.38,0],x:wide?.672:.461,y:.513,
      roll:.021,rise:1},{light:.796,bloom:.243}];
    case 4:return [{x:wide?.699:.49,y:.515,r:wide?.274:.319,t,tilt:.218,angle:.223,power:.413},
      {light:.938,bloom:.112,radius:.337}];
    case 5:return [{x,y:.514,wave:1.61,top:1,zoom:1.112,yaw:.246,sun:.851,alt:2.759},
      {light:.793,bloom:.318}];
    case 6:return [{x:wide?.67:.5,y:.506,pos:[-4.24,5.027,12.681],target:[0,3.577,0],
      angle:36,dark:.996,open:1,filled:true,yaw:.036,alt:.438,
      sparks:.711,rise:1,lamp:.3},{light:.937,bloom:.392}];
  }
}

function title(i){
  const text=texts[i],tone=colours[i];
  const {app}=films[i];
  p.gradient([[0,.917],[.223,.754],[.383,.576],[.679,0]],false);
  p.gradient([[0,.07],[.61,0],[1,.49]]);
  const x=.071;
  p.emblem(app,x+.029,.247,.053,1,app!=="bitsperity");
  p.type(x+.076,.247,app,.072,{align:"left",weight:520,max:.413,color:milk});
  const m=Math.max(...text.map(l=>l.length));
  const size=m>11?.136:m>9?.148:.18;
  for(let j=0;j<2;j++){
    p.type(x,.516+(j-.492)*size*1.042,text[j],size,{color:j?tone:milk,align:"left",weight:512,max:.498});
  }
  p.line([[x,.787],[x+.038,.787]],tone,.0026,.883);
  p.label(x+.055,.787,i===0?"Five apps, one neighborhood":i===6?"What will you build?":"bitsperity  /  First Light",
    {color:milk,align:"left",size:.032,max:.412});
}

globalThis.plate=(i,wide)=>{
  const w=wide?1920:1600,h=wide?1080:1000;
  setSize(w,h,1,true);p.scale(w,h,1);
  paper.width=w;paper.height=h;
  p.clear();
  for(const entry of rooms)if(entry)entry.root.visible=false;
  if(!rooms[i]){
    const root=group();rooms[i]={root,draw:scenes[i](root)};
  }
  world.time.value=times[i];
  shoot([0,0,6],[0,0,0]);
  const {root,draw}=rooms[i];
  root.visible=true;
  const [pose,lens]=setup(i,wide);
  draw(pose);expose(lens);
  if(wide)title(i);
  if(renderer.getContext().isContextLost())throw Error("Lost WebGL on "+films[i].name);
  ctx.drawImage(canvas,0,0);ctx.drawImage(panel,0,0);
  return paper.toDataURL(wide?"image/jpeg":"image/webp",wide?.954:.89).split(",")[1];
};
