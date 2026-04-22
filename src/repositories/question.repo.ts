import {db} from "../db/connection.js";

export class QuestionsRepository{
    // GETQuestion
    async GetAllQuestions(){
        const [rows] = await db.execute("SELECT*FROM Qusetion");
         return rows;
    }

    // CreateQuestion
    async CreateQuestion(
        title:string,
        content:string,
        User_idUser:number
    ){
        const [result] = await db.execute(
            `INSERT INTO Qusetion (title,
            content,user_id)VALUES(?,?,?)`,
            [title,content,User_idUser]
        );
        return result;
    }

    async GetQuestionById(id:number){
        const [rows] = await db.execute(
            `SELECT *FROM Qusetion WHERE idQusetion=?`,[id]
        );
        return rows;
    }

    async DeletQuestion(id:number){
        const [result] = await db.execute(
            `DELETE FROM Qusetion WHERE idQusetion=?`,[id]
        );
        return result;
    }
}

