import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";

export default nextCase(ctx=>worksheet(ctx,[
 {mistake:{change:"-2;1",why:"all"},answer:{change:"-2",why:"odd"}}
]),{mistake:{turn:"-3;2",dir:"rise"},answer:{turn:"2",dir:"fall"}});
