import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";
export default nextCase(ctx=>worksheet(ctx,[{
  mistake:{rate:"6h+h²",slope:6,order:"plug",line:"y=6x+9"},answer:{rate:"h+6",slope:6,order:"equal",line:"y-9=6(x-3)"}
}]),{mistake:{q:"-4-2h",limit:-4,t:"y=-4x+3",side:"left"},answer:{q:"-2*(h-2)",limit:4,t:"y+1=4*(x+1)",side:"right"}});
