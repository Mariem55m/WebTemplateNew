import {db} from "../config/db.js";
import type {Question} from "../models/question.model.js";
import type { ResultSetHeader } from "mysql2";
export class QuestionsRepository{
    // GETQuestion
    static async GetAllQuestions(){
        const sql = "SELECT*FROM Qusetion";
        const [rows] = await db.execute(sql);
        return (rows as Question[]).length>0?(rows as Question[]):null;
    }

    // CreateQuestion
    static async CreateQuestion(
        title:string,
        content:string,
        User_idUser:number
    ){
        const sql=`INSERT INTO Qusetion (title,
            content,User_idUser)VALUES(?,?,?)`;
        const [result] = await db.execute(sql,
            [title,content,User_idUser]
        );
        if((result as ResultSetHeader).affectedRows===1){
            return true;
        }
        else{
            return false;
        }
    }

    static async GetQuestionById(id:number){
        const sql =  `SELECT *FROM Qusetion WHERE idQusetion=?`;
        const [rows] = await db.execute(sql,[id]);
        return (rows as Question[]).length>0?(rows as Question[])[0]:null;
    }

    static async DeleteQuestion(id:number){
        const sql = `DELETE FROM Qusetion WHERE idQusetion=?`;
        const [result] = await db.execute(sql,[id]);
        return result;
    }
}

