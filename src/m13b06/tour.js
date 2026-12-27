import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";

export default nextCase(ctx=>worksheet(ctx,[{mistake:{a:"pi/3",z:"R",v:"0",test:"infinite"},
  answer:{a:"π/3²",z:"2R-(R+1)",v:"pi",test:"flat"}}]),
  {mistake:{limit:"4pi",tail:"2pi",n:40},answer:{limit:"2π",tail:"pi/2",n:41}});
