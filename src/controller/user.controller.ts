import type { Request,Response } from "express";
import {UserRepository} from "../repositories/user.repo.js";
import {hashpassword , comparepassword} from "../services/hashpass.js";
import {generateToken , Veriyfy} from "../services/services.js";
export class UserController{
    static async RegisterUser(req:Request,res:Response){
        try{
            const {name,email,password,role}=req.body;
            if(!name||!email||!password||!role){
                return res.status(400).json({msg:"Bad Request Of Users"});
            }
            if(await UserRepository.GetUserByemail(email)){
                res.redirect("/login");
            }
            else{
                const hashed=await hashpassword(password);
                await UserRepository.CreateUser(name,email,hashed,role);
                return res.redirect("/login");
            }
        }
        catch(e){
            return res.status(500).json({msg:"Error Server Of User"});
        }
    }
    static async LoginUser(req:Request,res:Response){
        try{
        const {email,password} = req.body;
        if(!email ||!password){
            return res.status(401).json({msg:"Unauthorized User"});
        }
        const user = await UserRepository.GetUserByemail(email);
        if(user){
            const isMatch = await comparepassword(password,user.passwordUser);
            if(isMatch){
                const token=generateToken({id:user.idUser , role:user.role});
                res.cookie("token",token);
                return res.redirect("/");
            }
            else{
                return res.status(400).json({msg:"Error Login User"});
            }
        }
        
    }
    catch(e){
        return res.status(500).json({msg:"Server Error To Login User"});
    }
}
}


