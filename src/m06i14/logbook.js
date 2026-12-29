import {shoreSurvey} from "../../shared/math/models/shore-survey.js";

export const coarse=shoreSurvey([[0,0],[4,4],[8,6],[12,4],[16,0]]);
export const inlet=coarse.insert(6,7);
export const spit=inlet.survey.insert(10,3);
export const fine=spit.survey.insert(2,2).survey.insert(14,2).survey;
