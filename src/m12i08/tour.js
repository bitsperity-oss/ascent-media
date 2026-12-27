import { worksheet } from "../../tools/math/worksheet.js";
import { nextCase } from "../../tools/math/next-case.js";

export default nextCase(ctx=>worksheet(ctx,[{
  mistake:{fixed:"xz",foot:"1|2|0",d:8,image:"1|2|-5"},
  answer:{fixed:"xy",foot:"1|2|1",d:4,image:"1|2|−3"}}]),
  {mistake:{fixed:"xy",foot:"-1|0|4",d:-3,image:"−1|5|4"},
    answer:{fixed:"xz",foot:"-1|-2|4",d:3,image:"-1|1|4"}});
