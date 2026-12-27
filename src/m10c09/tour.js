import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";

export default nextCase(ctx=>worksheet(ctx,[
 {mistake:{middle:8,amp:8,freq:"12",start:"mid"},answer:{middle:12,amp:4,freq:"2pi/12",start:"no"}}
]),{mistake:{middle:2,amp:8,freq:"π/8",high:8},answer:{middle:-2,amp:4,freq:"π/4",high:4}});
