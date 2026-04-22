import {db} from "../db/connection.js";

export class TagRepository{

    async GetAllTag(){
        const [rows] = await db.execute("SELECT *FROM Tags");
        return rows;
    }

    async GetTagById(id:number){
        const [rows] = await db.execute("SELECT *FROM Tags WHERE idTags =?",[id]
        );
        return rows;
    }

    async CreateTag(name1:string){
        const [result] = await db.execute(
            `INSERT INTO Tags (name)VALUES(?)`
            ,[name1]
        );
        return result;
    }

    async DeleteTag(id:number){
        const [result] = await db.execute(
            `DELETE INTO Tags WHERE idTags=?`,[id]
        );
        return result;
    }
} 
