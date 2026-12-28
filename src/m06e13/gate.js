import {sluiceGauge,sky,brass,dark} from "../../shared/math/scenes/sluice-gauge.js";
import {mix} from "../../shared/math/core/numbers.js";
import {group,dot,line} from "../../shared/math/view/draw.js";
import {tenPairs,decimalMarks} from "../../shared/math/models/ten-pairs.js";

const {staff,shore,mark,badge,y,trace,window:detail}=sluiceGauge();
const low=tenPairs(3,12),high=tenPairs(5,12),a=y(low.q.number()),b=y(high.q.number());
function original(ctx,x,start=1,end=1){
  staff(ctx,x,12);
  mark(ctx,x,low.q,{name:"3/12 m",show:start});
  mark(ctx,x,high.q,{name:"5/12 m",blue:true,color:sky,show:end});
}
export function banks({ctx,m}){
  shore(ctx,m);
  const x=mix(371,227,m.range(9.4,11.74)),u=519;
  original(ctx,x,m.range(3.2,4.52),m.range(5.43,6.69));
  group(ctx,{opacity:m.range(10.65,11.75)},()=>{
    staff(ctx,u,10,{metric:true,minor:m.range(14.03,16.12),sweep:m.range(11.72,13.4)});
  });
  const t=m.range(19.76,22.08);
  trace(ctx,x+37,a,u-27,a,brass,t);
  group(ctx,{opacity:m.range(22.09,23.2)},()=>{
    mark(ctx,u,low.q);
    badge(ctx,low.end.text+" m",u+123,a,145,brass);
  });
  const q=m.range(29.76,32.33);
  trace(ctx,x+37,b,u-38,b,sky,q);
  group(ctx,{opacity:m.range(32.4,33.13)},()=>{
    dot(ctx,u-35,b,24,null,dark,7);
    dot(ctx,u-35,b,24,null,sky,3.8);
    line(ctx,[[u-18,b+19],[u+14,b+46]],dark,9);
    line(ctx,[[u-18,b+19],[u+14,b+46]],sky,3);
  });
}
function inset(ctx,m,opt,offset){
  shore(ctx,m,offset);
  const x=213;
  original(ctx,x);
  const {v,x:z}=detail(ctx,high.q,opt.k,opt);
  trace(ctx,x+39,b,z-5,v,sky);
}
export function closer({ctx,m}){
  const first=m.t<15;
  inset(ctx,m,{k:first?2:3,steps:m.range(1.34,3.09),zoom:first?m.range(5.73,7.99):m.range(15.47,18.43)},35);
}
export function finish({ctx,m}){
  const unit=decimalMarks(high.q,3);
  inset(ctx,m,{k:3,thirds:true,steps:m.range(.52,3.1),close:m.range(10.4,12.76),
    display:[unit.lower+" mm",unit.upper+" mm"]},170);
}
