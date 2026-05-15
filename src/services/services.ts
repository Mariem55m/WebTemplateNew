import jwt from "jsonwebtoken";
import  {env} from "../config/env.config.js";

export const generateToken=(payload:string|object)=>{
    return jwt.sign(payload , env.access_token , {expiresIn:"1h"})
};

export const Veriyfy=(token:string)=>{
    return jwt.verify(token,env.access_token);
};

