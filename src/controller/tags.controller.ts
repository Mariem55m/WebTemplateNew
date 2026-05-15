import type { Request,Response } from "express";
import {TagRepository} from "../repositories/tag.repo.js";

export class tagsController{
    static async GetallTags(req:Request,res:Response){
        try{
        const Tags = await TagRepository.GetAllTag();
        if(Tags){
            return res.status(200).json({msg:`SuccessFully Getall Tags: ${Tags}`});
        }
        else{
            return res.status(400).json({msg:"Failed Getall Tags"});
        }
    }
    catch(e){
        return res.status(500).json({mgs:"Error Getall Tags"});
    }
}

    static async AddTags(req:Request,res:Response){
        try{
            const {name1} = req.body;
            const currUser = (req as any).user;
            if(currUser.role!=="admin"){
                return res.status(401).json({msg:"Sorry You are Not Admin"});
            }
            const Tags = await TagRepository.CreateTag(name1)
            if(Tags){
                return res.status(201).json({msg:"Created Tags Succssefully"});
            }
            else{
                return res.status(400).json({msg:"Created Tags Falid"});
            }
        }
        catch(e){
            return res.status(500).json({msg:"Server Error AddTags"});
        }
}

}

