import { oakTank,supplyPipe } from "../material/oak-tank.js";
import { landscape } from "../material/valley.js";
import { box,line,label,dot } from "../view/draw.js";
import { readout } from "../view/readout.js";
import { gradient } from "../view/surface.js";

// Both flows remain visible at equilibrium. The sight glass uses the
// physical capacity as its scale, which need not equal the target S.
export function balancedTank(law,capacity,{seed=604}={}){
  if(law.kind!=="limited"||!(capacity>law.S))throw RangeError("Ziel und Gefäß prüfen");
  const sky=landscape(),r=125,h=233,y=323,x=190,port=x-.23*r;
  const tank=oakTank(r,h,seed),u=h/capacity,stock=B=>y-B*u;
  const ticks=Array.from({length:7},(_,i)=>[i*h/6,capacity*i/6]);
  const flow=law.k*law.S;
  return (ctx,p,B,time,{clock}={})=>{
    if(!(B>=0&&B<=capacity))throw RangeError("Bestand außerhalb des Behälters");
    sky(ctx,760,400,"lake",seed);
    box(ctx,0,0,760,400,gradient(ctx.createLinearGradient(0,0,0,400),"#fce2a408","#0c392a3d","#092723c4"));
    const staffWidth=66;
    tank(ctx,{x,y,ticks,staffWidth,fill:B/capacity,stream:1,time});
    supplyPipe(ctx,[[-10,27],[port-20,27],[port,38],[port,49]]);
    supplyPipe(ctx,[[x+r-16,y-34],[351,y-34],[363,y-26],[363,y-3]]);
    const out=B*law.k;
    if(out>0){
      const w=9*out/flow;
      line(ctx,[[363,y-1],[363,408]],"#319ba8",w);
      for(let i=0;i<5;i++){
        const s=(time*2+i/5)%1;
        line(ctx,[[363-w*.2,y+80*s],[363-w*.2,y+80*s+8]],"#dcffef",w*.23);
      }
    }
    // Keep the target visible on both sides of the numbered inlay.
    const level=stock(law.S),scale=x+.38*r;
    for(const [a,b] of [[36,scale-staffWidth/2],[scale+staffWidth/2,319]]){
      line(ctx,[[a,level],[b,level]],"#132b27",6,[8,6]);
      line(ctx,[[a,level],[b,level]],"#ffdf80",3,[8,6]);
    }
    dot(ctx,port,stock(B),6.2,"#b6fff1","#112d2b",2);
    box(ctx,406,30,329,339,"#0d302efa",24,"#fce3a573");
    const cx=570;
    label(ctx,clock===undefined?"Wasserbilanz":readout(clock,2,{unit:"min"}),cx,66,{size:30,color:p.ink,face:"Fraunces"});
    for(const [i,[name,v]] of [["Zufluss",flow],["Abfluss",out],["Bilanz",law.rate(B)]].entries()){
      const y=125+i*47;
      label(ctx,name,430,y,{size:25,color:p.ink,align:"left"});
      label(ctx,readout(v,2,{unit:"l/min"}),710,y,{size:24,color:i===2?p.mark:p.other,align:"right"});
    }
    line(ctx,[[428,252],[713,252]],p.grid,2);
    label(ctx,"Bestand    "+readout(B,2,{unit:"l"}),cx,287,{size:26,color:p.ink});
    label(ctx,"Ziel    "+law.S+" l",cx,333,{size:25,color:p.mark});
  };
}
