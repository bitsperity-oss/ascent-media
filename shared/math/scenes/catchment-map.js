// A single small river valley, always viewed from directly above. This
// is a scale model, not an aerial photograph or a survey of a real place.
import { random,mix } from "../core/numbers.js";
import { group,dot,line,box,polygon } from "../view/draw.js";
import { meadowFloor,grove,watercourse } from "../material/terrain.js";
import { gardenPlan } from "../material/garden-plan.js";
import { rail,footbridge,gravel,lilyPool,pitchedRoof } from "../material/plan-view.js";

const river=y=>-24+.48*y+Math.sin(.104*y+.31)*5.5+2.8*Math.sin(.165*y-1.6);
const span=y=>3.2+.65*Math.sin(y*.19-.8)+.42*Math.cos(y*.29)+
  18*Math.exp(-((y+27)**2)/116)+9*Math.exp(-((y-52)**2)/80);
const stream=x=>-55+.13*x+7*Math.sin(x*.066+1.5)+3.6*Math.cos(x*.17);
const orchard=[
  [-6.9,-3.18,1.42,1],[-6.94,.5,1.69,0],[-7.17,4.23,1.56,1],
  [-3.98,4.58,1.43,0],[3.3,4.79,1.49,1],[9.1,3.8,1.96,2],
  [5.06,5.64,1.31,0],[8.99,-4.88,1.74,0],[5.3,-5.7,1.77,3],
  [1.32,-5.91,2.1,1],[-2.15,-5.86,1.69,0],[-5.31,-7.42,1.87,2]
];
const buildings=[
  [-13.9,-3.95,8.2,6.6,-.13],[-15,-10.65,5.2,3.35,-.12,true],
  [15.16,-7.49,6.5,4.2,.39,true],[21.4,-5.13,3.9,3.45,.39],
  [-44,4,9,7,.2],[-38,14,7,5,.24,true],[-49,16,6,9,.2],
  [34,25,11,7,-.31],[44,23,5.4,6.5,-.35,true]
];
const village=[
  [68,6],[82,3],[97,1],[111,1],[127,-5],[141,-10],
  [63,-13],[76,-16],[86,-19],[101,-18],[117,-23],[129,-24],[144,-29],
  [87,24],[95,25],[114,20],[119,31],[132,31],[135,18],[103,37]
];
for(const [i,[x,y]] of village.entries())
  buildings.push([x,y,6+(7*i)%5,5+(i%3)*.84,-.3+.04*(i%4),i%4===0]);

const crops=[
  [18.5,10,16,11,-.26,"#bc8f3e"],[36.4,5.05,16,11,-.26,"#a4a345"],
  [6,-22,22,11,.4,"#9e9943"],[37.1,-11.6,24,10,.16,"#b49c3b"],
  [-20.9,-27.5,12,23,.21,"#a18a39"],[-25.2,32,14,23,.21,"#d4ac4f"],
  [-47.75,36,22,17,.21,"#80913a"],[-62.6,8,12,29,.19,"#cc9f3f"],
  [19.25,34,13,22,-.32,"#9a9137"],[48.1,42,30,18,-.34,"#c89046"],
  [91,-31,22,9,-.08,"#beaa4c"],[81,55,26,23,-.25,"#929242"],
  [-68.5,-31,17,29,-.29,"#ae823c"],[-89,-25,19,30,-.3,"#dcb652"],
  [-82,4,20,19,.18,"#a78d36"],[-20,65,21,34,.2,"#b08634"]
];

function harvest(ctx,[x,y,w,h,angle,fill],seed){
  const rand=random(seed);
  group(ctx,{x,y,angle},()=>{
    box(ctx,-w/2,-h/2,w,h,"#64572778",.79);
    box(ctx,-w/2+.24,-h/2+.31,w-.45,h-.67,fill,.5);
    for(let i=0;i<Math.floor((w-1.1)/.61);i++){
      const u=-w/2+.81+i*.61;
      const v=-h/2+.6+rand()*.22;
      line(ctx,[[u,v],[u,-v]],"#242e0d47",.22);
      line(ctx,[[u+.19,v+.03],[u+.21,-v]],i%15?"#fff1918b":"#ffe792c7",.19);
    }
    for(let i=0;i<w*h*.4;i++)
      dot(ctx,(rand()-.5)*(w-.8),(rand()-.5)*(h-.8),.025+rand()*.14,"#fff8a64d");
  });
}

function trail(points){
  const route=[];
  for(let i=0;i<points.length-1;i++){
    const a=points[Math.max(0,i-1)],b=points[i],c=points[i+1],d=points[Math.min(points.length-1,i+2)];
    for(let j=0;j<10;j++){
      const t=j/10;
      route.push(b.map((v,k)=>mix(v,c[k],t*t*(3-2*t))+
        .5*((c[k]-a[k])*t*(1-t)**2-(d[k]-v)*t*t*(1-t))));
    }
  }
  return [...route,points.at(-1)];
}
const gate=trail([[0,2.34],[.04,3.07],[-.18,4.8],[-1.42,6.34],[-4.94,6.79],[-9.4,6.04],[-14.64,3.1],[-18.6,2.09],[-23.2,2.09],
  [-29.04,1.52],[-33.8,-1.62],[-51.95,-5.43],[-66,-10.7],[-88.67,-6.61],[-118,4.29],[-171,-14.9]]);
const lane=trail([[-.055,3.16],[2.5,2.98],[6.79,1.41],[12.52,-2.16],[19.59,-1.35],[24.57,1.7],[29.21,.17],[44.61,-3.76],[62.12,-4.73],
  [78,-6.72],[101.7,-8.56],[130,-15.99],[181,-29.68]]);
const bankPath=trail([[-14.58,3.02],[-10.6,1.1],[-6.5,2.92],[-3.61,2.81],[-.21,3.18]]);
const villageRoad=trail([[84,-7.13],[87,9.21],[101,15.87],[124,8.03],[143,4.56],[173,-4.98]]);
const spur=trail([[107,13.2],[109,23.1],[107,49.05],[120,92.9]]);
const farmRoad=trail([[12.31,-2.13],[9.39,-5.69],[11.28,-10.88],[20.7,-13.25],[39,-24.12],[60.13,-32.74],[70.7,-36.95],[74,stream(74)],[78,-49.7],[70,-59.4],[67,-96]]);
const tracks=[
  ...village.slice(0,13).map(([x,y])=>[[x,y],[x,-6.43-.072*(x-76)-.22*Math.max(x-99,0)]]),
  ...village.slice(13).map(([x,y])=>[[x,y],[x,15.2-(x-100)*.29]]),
  [[-49,16],[-43.5,12.3],[-44,4],[-44,-4]], [[-38,14],[-43.5,12.3]],
  [[44,23],[31,27],[24.25,18.42],[12.93,19],[9.35,16.3],[6.79,1.41]]
];

function woods(){
  const rand=random(7198),result=[];
  const pathpoints=[gate,lane,villageRoad,spur,farmRoad,...tracks].flat();
  function tree(x,y,r,kind){
    result.push({x,y,r,kind,id:result.length});
  }
  for(const entry of orchard)tree(...entry);
  for(let i=0;i<4200;i++){
    const x=(rand()-.5)*353,y=(rand()-.5)*199;
    const r=1.1+rand()**.59*3.86;
    const d=Math.hypot(x*.7,y);
    if((Math.abs(x)<20+r&&Math.abs(y)<10+r)||Math.abs(x-river(y))<span(y)*.63+.32*r)continue;
    if(x>-62&&Math.abs(y-stream(x))<1.6+.5*r)continue;
    if(Math.abs(x+46)<7+r&&Math.abs(y+13)<4+r)continue;
    const canopy=Math.max(Math.abs(x)/158,Math.abs(y)/79)+.13*Math.sin(.19*x+y*.052)+.14*Math.sin(.14*y-.051*x);
    if(canopy<.75&&rand()>.047||d<33&&rand()>.32)continue;
    const overlaps=([cx,cy,w,h,angle])=>{
      const dx=x-cx,dy=y-cy,c=Math.cos(angle),s=Math.sin(angle);
      return Math.abs(dx*c+dy*s)<w*.5+r*.93&&Math.abs(-dx*s+dy*c)<h*.5+r*.93;
    };
    if(crops.some(overlaps)||buildings.some(overlaps))continue;
    if(pathpoints.some(([u,v])=>(x-u)**2+(y-v)**2<(r+1.4)**2))continue;
    const a=rand(),type=canopy>1&&a<.45?4:a>.94?2:a<.19?1:a>.7?0:3;
    tree(x,y,r,type);
  }
  // Light scrub on both riverbanks, leaving the footbridge clear.
  for(let i=0;i<232;i++){
    const y=rand()*185-92;
    if(Math.abs(y-2)<2.79||Math.abs(y+18)<1.9||Math.abs(y+49)<3.15)continue;
    const x=river(y)+(i%2?1:-1)*(.78*span(y)+rand()*.97);
    if(x>-10&&y<9)continue;
    tree(x,y,.33+rand()**2*1.78,i%11?i%2?0:3:1);
  }
  for(const t of [[7.52,-4.8,.74,2],[9.18,-2.41,1.36,0],[-8.75,5.53,.61,3],
    [6,-.52,.38,1],[7.89,-1.3,.51,3],[8,-2.23,.52,3],
    [-4.7,-3.21,.56,3],[-3.4,-3.69,.67,0],[2.12,-3.96,.79,0],[3.17,-3.63,.65,2]])tree(...t);
  return result.sort((a,b)=>a.r-b.r);
}

function flock(ctx,x,y){
  const rand=random(51);
  for(let i=0;i<19;i++){
    const px=x+(rand()-.5)*13,py=y+(rand()-.5)*8;
    group(ctx,{x:px,y:py,angle:rand()*1.9-.76},()=>{
      box(ctx,-.31,-.07,1.14,.6,"#29130673",.27);
      for(const dy of [-.14,.14])dot(ctx,.47,dy,.127,"#3d291b");
      dot(ctx,.54,0,.19,"#523a26");
      box(ctx,-.53,-.285,1,.57,"#e3cf9f",.28);
      box(ctx,-.45,-.23,.84,.41,"#fff4d7",.19);
    });
  }
}

export function catchmentMap(){
  const ground=meadowFloor(),plant=grove(),trees=woods(),garden=gardenPlan();
  return (ctx,frame)=>{
    const {halfWidth:w,halfHeight:h,meters}=frame;
    const near=(x,y,r)=>Math.abs(x)<w+r&&Math.abs(y)<h+r;
    ground(ctx,frame);
    if(w>12){
      for(const [i,crop] of crops.entries()){
        const [x,y,a,b]=crop;
        if(near(x,y,(a+b)*.5))harvest(ctx,crop,41+i);
      }
      if(w>37)group(ctx,{angle:-Math.PI/2},()=>watercourse(ctx,x=>-stream(x),x=>1.35+.37*Math.sin(x*.19),-61.15,175,272));
      watercourse(ctx,river,span,-116,116);
      if(w>37)flock(ctx,-46,-13);
    }
    if(w>3){
      const roads=[[lane,1.05],[bankPath,.68],[gate,1.02]];
      if(w>12)roads.push([farmRoad,1.4],[gate.slice(51),1.84],[lane.slice(50),2.37],
        [villageRoad,2.36],[spur,1.89],...tracks.map(path=>[path,.85]));
      gravel(ctx,roads);
      if(w>12){
        if(w>71)footbridge(ctx,74,stream(74),6.2,2.1,-1.03);
        footbridge(ctx,river(2.07),2.07,12.7,2.44,0);
        for(const [i,[x,y,a,b,t,stone]] of buildings.entries()){
          if(near(x,y,a+b))pitchedRoof(ctx,x,y,a,b,t,{seed:42+i,stone,tiles:meters<.091});
        }
      }
      lilyPool(ctx,6.6,-2.27,1.19);
      rail(ctx,[-4.31,-2.2],[4.31,-2.2]);
      for(const a of [-1,1]){
        rail(ctx,[a*4.31,-2.2],[a*4.31,2.2]);
        rail(ctx,[a*.52,2.2],[a*4.31,2.2]);
      }
    }
    garden(ctx,2);
    plant(ctx,trees.filter(({x,y,r})=>near(x,y,2.33*r)));
  };
}
