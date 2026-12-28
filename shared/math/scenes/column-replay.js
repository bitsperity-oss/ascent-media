import { columnTrades } from "./column-trades.js";
import { sharingTiles } from "./sharing-tiles.js";
import { writtenDivision } from "../view/written-division.js";
import { longDivision } from "../models/long-division.js";
import { columnWork } from "../models/column-work.js";

// Mirror the two exchanges over a zero seen in the film. The learner
// can pause between exchanges and revisit each written digit.
export function throughZero(a,b){
  const work=columnWork(a,"−",b);
  const [one,ten,hundred]=work.steps;
  if(work.width!==3||one.changes.length!==2||ten.changes.length||hundred.changes.length||
    work.left[2]>4||work.left[0]>3)throw RangeError("Dieser Vorrat braucht ein anderes Brett");
  return {alt:a+" minus "+b+". Die Zehnerstelle der ersten Zahl ist leer.",
    explain:"Aus einer Hunderterplatte werden zehn Stäbe, aus einem Stab zehn Einer. Übrig bleiben "+work.answer+".",
    duration:7.7,paper:"meadow",requireAnswer:true,
    paint({ctx,p,m}){
      const first=m.range(.1,1.52),second=m.range(1.7,3.2);
      const notes=second===1?one.ready:first===1?[null,10,work.left[2]-1]:[];
      const drop=work.steps.map((s,i)=>m.range(3.62+i*1.03,4.22+i*1.03));
      const written=drop.filter(v=>v===1).length;
      const counts=written?work.steps[written-1].after:
        second===1?one.ready:first===1?one.changes[0].after:work.start;
      columnTrades(ctx,p,work,{counts,active:m.t<.1?-1:first<1?1:written<3?written:-1,
        notes,cross:notes.map(n=>n!==null),written,trade:one.changes[second?1:0],
        u:second||first,remove:drop.find(v=>v>0&&v<1)??0});
    }};
}

export function shareAgain(n){
  const work=longDivision(n,24);
  if(work.steps.length!==3||work.input.length!==4)throw RangeError("Drei Stellen nötig");
  return {duration:9.6,requireAnswer:true,paper:"linen",
    alt:n+" geteilt durch 24. Eine volle Schale reicht für eine Runde.",
    explain:"Oben im Ergebnis steht "+work.answer+". Unter dem letzten Strich bleibt "+work.rest+".",
    paint({ctx,p,m}){
      const stages=[];
      for(let i=0;i<work.steps.length;i++){
        const start=i*2.7;
        if(m.t<start)break;
        const u=m.after(start);
        stages.push({open:i?u.range(0,.63):1,down:i?u.range(.72,1.2):1,
          take:u.range(1.35,1.65),rest:u.range(2,2.44)});
      }
      writtenDivision(ctx,p,work,stages);
      sharingTiles(ctx,p,work,stages.length-1,stages.at(-1));
    }};
}
