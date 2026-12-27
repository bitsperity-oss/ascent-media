import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";
export default nextCase(ctx=>worksheet(ctx,[{mistake:{row:"4a+2b+c=4",result:"x²-2x+1",rank:"count"},
  answer:{row:"2b=8-8a",result:"2(x-1)²-1",rank:"pivots"}}]),
  {mistake:{second:"2a+b=4",curve:"x²+2x+1"},answer:{second:"4-b=-2a",curve:"(3-x)(1+x)"}});
