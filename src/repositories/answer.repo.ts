import {db} from "../config/db.js";
import type {answer} from "../models/answer.model.js";
import type { ResultSetHeader } from "mysql2";
export class AnswerRepository{

    static async GetAllAnswer(){
        const sql = "SELECT *FROM Answer";
        const [rows] = await db.execute(sql);
        return (rows as answer[]).length>0?(rows as answer[]):null;
    }

    static async GetAnswerById(id:number){
        const sql = "SELECT *FROM Answer WHERE idAnswer =?";
        const [rows] = await db.execute(sql,[id]);
        return (rows as answer[]).length>0?(rows as answer[])[0]:null;;
    }

    static async CreateAnswer(contentAnswer:string,Qusetion_idQusetion:number,User_idUser:number){
        const sql = `INSERT INTO Answer (contentAnswer,Qusetion_idQusetion,User_idUser)VALUES(?,?,?)`;
        const [result] = await db.execute(
            sql,[contentAnswer,Qusetion_idQusetion,User_idUser]
        );
        if((result as ResultSetHeader).affectedRows===1){
            return true;
        }
        else{
            return false;
        }
    }

    static async DeleteAnswer(id:number){
        const sql = `DELETE FROM User WHERE idAnswer=?`;
        const [result] = await db.execute(sql,[id]);
        return result;
    }
} 
