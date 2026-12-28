import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";

export default nextCase(ctx=>worksheet(ctx,[
  {"answer":{"change":-4,"temp":"1,5","distance":"3/2"},"mistake":{"change":4,"temp":"−6,5","distance":"-6,5"}}
]),{"answer":{"change":"3,5","temp":"-2,5","distance":"2,5"},"mistake":{"change":"-3,5","temp":"4,5","distance":"-2,5"}});
