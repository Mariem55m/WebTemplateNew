import {db} from "../db/connection.js";

export class AnswerRepository{

    async GetAllAnswer(){
        const [rows] = await db.execute("SELECT *FROM Answer");
        return rows;
    }

    async GetAnswerById(id:number){
        const [rows] = await db.execute("SELECT *FROM Answer WHERE idAnswer =?",[id]
        );
        return rows;
    }

    async CreateAnswer(contentAnswer:string,Qusetion_idQusetion:number,User_idUser:number){
        const [result] = await db.execute(
            `INSERT INTO Answer (contentAnswer,Qusetion_idQusetion,User_idUser)VALUES(?,?,?)`
            ,[contentAnswer,Qusetion_idQusetion,User_idUser]
        );
        return result;
    }

    async DeleteAnswer(id:number){
        const [result] = await db.execute(
            `DELETE INTO User WHERE idAnswer=?`,[id]
        );
        return result;
    }
} 
