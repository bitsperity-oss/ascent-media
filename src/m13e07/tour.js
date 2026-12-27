import { worksheet } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const sphere=ctx.size==="phone"?"(x-1)^2+(y-1)^2+(z-1)^2=9":"-x²-y²-z²+2x+2y+2z=-6";
  await worksheet(ctx,[{mistake:{v:"2|1|2",r:9,s:"(x-1)²+(y-1)²+(z-1)²=3"},
    answer:{v:"2|1|2",r:3,s:sphere}},
    {mistake:{n:"1|1|1",e:"2x+y+2z=5",d:9,test:"through"},
      answer:{n:"-4|-2|-4",e:"2(x-3)+(y-2)+2(z-3)=0",d:"9/3",test:"foot"}},
    {mistake:{shift:3,gap:1,f:"3|2|3",r:1},
      answer:{shift:1,gap:2,f:"7/3|5/3|7/3",r:"sqrt(9-4)"}},
    {mistake:{k:4,u:"0|1|0",set:"edge"},answer:{k:-4,u:"-1|0|-1",set:"inner"}}]);
}
