import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";
export default nextCase(ctx=>worksheet(ctx,[{mistake:{ways:12,one:"1/4",total:"3/4",why:"all"},answer:{ways:6,one:"1/16",total:"3/8",why:"same"}}]),
  {mistake:{single:"1/8",sum:"3/8",proposal:"yes"},answer:{single:"4/27",sum:"4/9",proposal:"no"}});
