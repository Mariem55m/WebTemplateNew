import type {Request , Response} from "express";
import {QuestionsRepository} from "../repositories/question.repo.js";


export class QuestionController{
    static async Getall(req:Request,res:Response){
        try{
            const questions= await QuestionsRepository.GetAllQuestions();

            if(questions){
                return res.status(200).json(questions);
            }
            else{
                return res.status(404).json({msg:"No Question Found"});
            }
        }
        catch(e){
            return res.status(500).json({msg:"Server Error"});  
        }
    };

    static async Createquestins(req:Request,res:Response){
        try{
        const currUser = (req as any).user;
        if(currUser.role!=="admin"){
            return res.status(400).json({msg:"The User Not Admin"});
        }

        const {title,content}=req.body;
        const questions = await QuestionsRepository.CreateQuestion(
            title , content ,currUser.idUser
        );
        return res.status(201).json({ msg: "Question added successfully", data: questions });
    }
    catch(e){
        return res.status(500).json({msg:"Server Error"});
    }

};

    static async DeleteQuestions(req:Request,res:Response){
    try{
        const currUser = (req as any).user
        if(currUser.role!=="admin"){
            return res.status(400).json({msg:"The User Not Admin"});
        }
        const {id} = req.body;
        const delquestions = await QuestionsRepository.DeleteQuestion(id);
        return res.status(200).json({msg:"Question Is Deleted Succsefully"});
    }
    catch(e){
        return res.status(500).json({msg:"Server Error"});
    }
};

}
