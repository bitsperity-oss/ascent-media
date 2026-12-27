import { worksheet } from "../../tools/math/worksheet.js";
export default ctx=>worksheet(ctx,[
 {mistake:{a:"6*2^(3*t)",b:"48*2^(t/2)",gain:12,loss:24},
  answer:{a:"6*2^(t/3)",b:ctx.size==="phone"?"48*0,5^(t/2)":"48*2^(-t/2)",gain:6}},
 {mistake:{e:"t/3-t/2",r:8,t:4},answer:{e:"t/3+t/2",r:3,t:"18/5"}},
 {mistake:{area:12,why:"sample"},answer:{area:ctx.size==="phone"?"13,78":"48*2^(-1,8)",why:"strict"}},
 {mistake:{day:3,claim:"none"},answer:{day:4,claim:"miss"}}
]);
