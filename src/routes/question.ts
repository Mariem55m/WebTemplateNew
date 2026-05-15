import { Router } from "express"; 
import {QuestionController} from "../controller/ques.controllet.js";
import {Veriyfy} from "../services/services.js";
export const QuestionRoute = Router();

QuestionRoute.route(("/"))
.get(QuestionController.Getall)

.post(Veriyfy,QuestionController.Createquestins)





