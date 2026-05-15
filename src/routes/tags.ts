import { Router } from "express";
import {tagsController} from "../controller/tags.controller.js";
import { Veriyfy } from "../services/services.js";

const TagsRoute = Router();

TagsRoute.get("/",tagsController.GetallTags);

TagsRoute.post("/add",Veriyfy,tagsController.AddTags);


