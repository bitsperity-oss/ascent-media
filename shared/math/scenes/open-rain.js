import { greenhouse,rainfallOverRoof } from "../material/greenhouse.js";
import { blade } from "../material/leaf.js";
import { catcher } from "../material/rain.js";
import { drop } from "../material/ripple.js";
import { group,line,box,polygon } from "../view/draw.js";
import { unfold } from "./unfold.js";
import { gradient } from "../view/surface.js";
import { clamp } from "../core/numbers.js";
import { linear } from "../core/motion.js";

// The same roof as in the final year. The open gauge clears BOTH the
// foliage and the downpipe. No amount is inferred from the leaf drip.
export function openRain(){
  let garden,leaf;
  return unfold({paper:"dusk",body:400,foot:93,develop:4.65,rest:1.75,size:37,
    start:"Wie viel Regen von 14 bis 15 Uhr?",finish:"Freie Fläche    ·    14 bis 15 Uhr",
    alt:"Das Glasdach, ein Messbecher im Freien und einer unter einem Blätterdach.",
    explain:"Das Dach und der freie Becher fangen während derselben Stunde Regen auf. Unter den Blättern kommen manche Tropfen abgelenkt an, andere gar nicht.",
    draw({ctx,m,progress}){
      garden??=greenhouse();leaf??=blade(786);
      garden(ctx);
      box(ctx,0,0,760,400,"#142f4473");
      const t=m.range(0,4.2,linear);
      group(ctx,{},()=>{
        ctx.beginPath();ctx.rect(0,0,588,400);ctx.rect(588,0,172,78);ctx.clip();
        rainfallOverRoof(ctx,t*2.7,.86);
      });
      polygon(ctx,[[729,322],[735,134],[709,62],[744,101],[758,44],[773,53],[764,327]],
        gradient(ctx.createLinearGradient(730,177,756,179),"#82532e","#4f3825","#30261d"));
      for(let j=0;j<4;j++)line(ctx,[[741+j*5,298],[744+j*4,195],[741+j*4,149]],"#d4894849",2.4);
      for(const [x,y,a,l] of [[789,53,3.32,193],[752,113,3.02,152],[775,118,3.55,213],
        [786,52,2.77,192],[777,114,2.72,156],[779,38,3.15,148]])leaf(ctx,{x,y,angle:a,area:(l/400)**2});
      const centres=[532,673],y=287;
      const drops=[[529,2,.08,0],[549,13,.29,0],[511,35,.41,0],
        [626,151,.22,-19],[646,166,.69,-31],[666,163,.56,7]].map(([x,top,delay,drift])=>{
        const u=(t*2-delay)/(x>580?1.19:1.51);
        const hit=centres.find(a=>Math.abs(a-x-drift)<.78*54);
        const end=hit?y:350;
        return {x:x+drift*u,z:top+(end-top)*u*u,u,hit};
      });
      // Only the traced drops contribute to these illustrative levels.
      for(const x of centres){
        const amount=drops.filter(e=>e.hit===x).reduce((sum,e)=>sum+12*clamp((e.u-1)*15),0);
        group(ctx,{x,y,sx:.78},()=>catcher(ctx,0,0,amount));
      }
      if(progress>0){
        for(const {x,z,u} of drops){
          if(u>=0&&u<1)drop(ctx,x,z,6.2,{stretch:1.3});
        }
        group(ctx,{opacity:m.range(2.46,3.72)},()=>{
          line(ctx,[[141,65],[279,32],[406,111],[270,147],[141,65]],"#ffda7c",4.4);
          box(ctx,476,258,112,112,null,21,"#fff4bf");
          line(ctx,[[482,371],[582,371]],"#fddb85",5.5);
        });
      }
    }});
}
