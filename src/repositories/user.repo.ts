import {db} from "../db/connection.js";

export class UserRepository{
    
    async GetAllUser(){
        const [rows] = await db.execute("SELECT *FROM User");
        return rows;
    }

    async GetUserById(id:number){
        const [rows] = await db.execute("SELECT *FROM User WHERE idUser =?",[id]
        );
        return rows;
    }

    async CreateUser(name:string,email:string){
        const [result] = await db.execute(
            `INSERT INTO User (name,email)VALUES(?,?)`,[name,email]
        );
        return result;
    }

    async DeleteUser(id:number){
        const [result] = await db.execute(
            `DELETE INTO User WHERE idUser=?`,[id]
        );
        return result;
    }
} 
