import {db} from "../config/db.js";
import type {questiontag} from "../models/questiontag.model.js";
export class questiontags{
    static async  GetQuestionTagLeft(){
        const sql=   `SELECT q.id as Qusetion_idQusetion , 
            q.title as title,
            q.content as content ,
            q.user_id as User_idUser ,
            t.name as name,
            t.idTag as idTags 
            FROM Qusetion q 
            LEFT JOIN Tags_has_Qusetion qt
            ON q.id = qt.Qusetion_idQusetion
            LEFT JOIN tags t
            ON qt.Tags_idTags = t.idTags
             `;
        const [result] = await db.execute(sql);
        return (result as questiontag[]).length>0?(result as questiontag[]):null;
    }
} 
