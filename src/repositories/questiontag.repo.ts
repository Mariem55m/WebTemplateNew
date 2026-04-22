import {db} from "../db/connection.js";

export class questiontag{
    async  GetQuestionTagLeft(){
        const [result] = await db.execute(
            `SELECT q.id as Qusetion_idQusetion , 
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
             `
        );
        return result;
    }
} 
