import type {Request , Response} from "express";
import  {AnswerRepository} from "../repositories/answer.repo.js";

export class AnswerController{
    
    static async getAnswer(req:Request , res:Response){
        try{
        const {id} = req.body;
        const answer = await AnswerRepository.GetAnswerById(id);
        if(answer){
            res.status(200).json({msg:"The Answer Send Sucessfully"});
        }
        else{
           return res.status(404).json({msg:"No Answer Found"});
        }
        }
        catch(e){
            return res.status(500).json({msg:"Server Error"});
        }
    }

    static async AddAnswer(req:Request , res:Response){
        try{
            const currUser = (req as any).user
            if(!currUser){
                return res.status(401).json({ msg: "Unauthorized" });
            }
        const {contentAnswer} = req.body;
        const {id}=req.params;
        const answer = await AnswerRepository.CreateAnswer(contentAnswer,Number(id),currUser.User_idUser);
        if(answer){
            return res.status(200).json({msg:"The Answer Add Sucessfully"});
        }
        else{
           return res.status(404).json({msg:"No Answer added"});
        }
        }
        catch(e){
            return res.status(500).json({msg:"Server Error"});
        }
    }

}







