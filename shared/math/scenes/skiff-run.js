import { lineChart } from "../models/line-chart.js";
import { journey } from "../models/rates.js";
import { boards,lilyPond } from "../material/jetty.js";
import { skiff } from "../material/skiff.js";
import { label,box,line,arrow } from "../view/draw.js";
import { decimal } from "../view/plot.js";

export const trip=[[0,0],[3,6],[5,6],[8,0]];
export const totals=journey(trip);
const places=lineChart(trip);
export function landing(){
  const pond=lilyPond(851),dock=boards(121,142,{planks:6});
  const X=x=>125+85*x;
  return (ctx,t,{count=false}={})=>{
    pond(ctx,t);
    dock(ctx,574,-10);
    const pos=places.at(t);
    const x=X(pos);
    const points=places.until(t);
    const covered=t?journey(points).distance:0;
    for(const [a,caption] of [[0,"0 m"],[6,"6 m"]]){
      line(ctx,[[X(a),142],[X(a),267]],"#fff2c6",2.5,[5,6]);
      box(ctx,X(a)-45,266,90,42,"#163f35",9);
      label(ctx,caption,X(a),286,{size:24,color:"#fff2d6"});
    }
    arrow(ctx,[X(0),143],[X(6),143],"#fff4c9",3.3,14);
    if(count){
      line(ctx,[[X(0),166],[X(Math.max(...points.map(q=>q[1]))),166]],"#ffc372",6);
      if(t>5)line(ctx,[[X(6),242],[x,242]],"#d7ffce",6);
    }
    skiff(ctx,[x,204],{t:t<3?t:t<5?3:8-t,scale:1.55});
    box(ctx,166,19,376,65,"#163f35eb",17);
    label(ctx,"t = "+decimal(t,1)+" s     ·     s = "+decimal(pos,1)+" m",354,52,{color:"#fff2cd",size:28,max:349});
    if(count){
      box(ctx,171,327,419,50,"#163f35eb",15);
      label(ctx,"Strecke   "+decimal(covered,1)+" m",380,351,{size:26,color:"#fff6d8"});
    }
  };
}
