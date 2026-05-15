import type { ResultSetHeader } from "mysql2";
import {db} from "../config/db.js";
import type {tag} from "../models/tag.model.js";

export class TagRepository{

    static async GetAllTag(){
        const sql = "SELECT *FROM Tags";
        const [rows] = await db.execute(sql);
        return (rows as tag[]).length>0?(rows as tag[]):null;
    }

    static async GetTagById(id:number){
        const sql="SELECT *FROM Tags WHERE idTags =?"
        const [rows] = await db.execute(sql,[id]
        );
        return (rows as tag[]).length>0?(rows as tag[])[0]:null;
    };

    static async CreateTag(name1:string){
        const sql=`INSERT INTO Tags (name)VALUES(?)`
        const [result] = await db.execute(sql ,[name1]);
        if((result as ResultSetHeader).affectedRows===1){
            return true;
        }
        else{
            return false;
        }
    }

    static async DeleteTag(id:number){
        const sql=`DELETE FROM Tags WHERE idTags=?`;
        const [result] = await db.execute(sql,[id]);
        return result;
    }
} 
