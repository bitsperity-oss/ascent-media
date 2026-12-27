import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";

export default nextCase(ctx=>worksheet(ctx,[{mistake:{t:6,point:"6|6|6",direction:"contained"},
  answer:{t:2,point:"2|2|2",direction:"normal"}}]),
  {mistake:{t:"3/4",point:"11/4|1|5/2",direction:"normal"},answer:{t:"−3/4",point:"5/4|1|−1/2",direction:"oblique"}});
