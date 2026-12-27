import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";
export default nextCase(ctx=>worksheet(ctx,[{mistake:{n:4,before:"1/8",at:"1/16"},answer:{n:5,before:"1/16",at:"1/32"}}]),
  {mistake:{count:4,miss:"0,0256",less:"0,936",bound:"no"},answer:{count:3,miss:"0,4^3",less:"0,84",bound:"yes"}});
