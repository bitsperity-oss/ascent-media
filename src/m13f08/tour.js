import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";

export default nextCase(ctx=>worksheet(ctx,[
  {mistake:{hits:19,move:"line",meaning:"block"},answer:{hits:18,move:"band",meaning:"long"}}
]),{mistake:{miss:7,expected:190,six:"prior"},answer:{miss:1,expected:"200*0,05",six:"fixed"}});
