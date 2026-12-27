import { worksheet } from "../../tools/math/worksheet.js";
export default ctx=>worksheet(ctx,[
 {mistake:{left:1,deg:3,bound:"same"},answer:{left:2,deg:5,bound:"product"}},
 {mistake:{rule:"(x-1)^2(x-3)^3",sample:27},answer:{rule:ctx.size==="phone"?"(x+1)²(x-3)³":"x^5-7x^4+10x^3+18x^2-27x-27",sample:-27}},
 {mistake:{l:"22,78125",m:9,r:-25,unique:"many"},answer:{l:"(-0,5)^2*(-4,5)^3",m:-9,r:25,unique:"monic"}},
 {mistake:{changed:"(x+1)^2(x-3)^3",height:25},answer:{changed:"g(x)=2(x+1)^2(x-3)^3",height:50}}
]);
