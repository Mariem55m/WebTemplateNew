import { Router } from "express"; 
import {UserController} from "../controller/user.controller.js";

export const UserRoute = Router();

UserRoute.route(("/register"))
.get((req,res)=>{
    res.render("register");
})
.post((UserController.RegisterUser));



UserRoute.route(("/login"))
.get((req,res)=>{
    res.render("login");
})
.post((UserController.LoginUser));





