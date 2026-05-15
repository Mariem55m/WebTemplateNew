import { Router } from "express"; 
import {AnswerController} from "../controller/answer.controller.js";
import {Veriyfy} from "../services/services.js";
export const AnswerRoute = Router();

AnswerRoute.route(("/:id"))
.get(AnswerController.getAnswer)

.post(Veriyfy,AnswerController.AddAnswer)





