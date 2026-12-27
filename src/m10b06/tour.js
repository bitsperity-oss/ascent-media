import { worksheet } from "../../tools/math/worksheet.js";
export default ctx=>worksheet(ctx,[
 {mistake:{method:"factor",t:"ln(1,3)/ln(2,5)"},answer:{method:"power",t:ctx.size==="phone"?"3,49":"ln(10/4)/ln(1,3)"}},
 {mistake:{method:"power",a:28},answer:{method:"factor",a:"56/2^3"}},
 {mistake:{method:"base",q:"-0,75",r:75},answer:{q:ctx.size==="phone"?"0,75":"sqrt(45/80)",r:25}}
]);
