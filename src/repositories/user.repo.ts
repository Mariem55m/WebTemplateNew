import type { ResultSetHeader } from "mysql2";
import {db} from "../config/db.js";
import type {User} from "../models/user.model.js";
export class UserRepository{
    
    static async GetAllUser(){
        const sql = "SELECT idUser, nameUser, emailUser, role FROM User";
        const [rows] = await db.execute(sql);
        return (rows as User[]).length>0?(rows as User[]):null;
    }

    static async GetUserByemail(email1:string){
        const sql = "SELECT *FROM User WHERE emailUser=?";
        const [rows] = await db.execute(sql,[email1]);
        return (rows as User[]).length>0?(rows as User[])[0]:null;
    }

    static async CreateUser(name:string,email:string,password:string,role:string){
        const sql = `INSERT INTO User (nameUser,emailUser
        ,passwordUser,role)
        VALUES(?,?,?,?)`;
        const [result] = await db.execute(sql,
            [name,email,password,role]);
            if((result as ResultSetHeader).affectedRows===1){
                return true;
            }
            else{
                return false;
            }
    }

    static async DeleteUser(id:number){
        const sql=`DELETE FROM User WHERE idUser=?`;
        const [result] = await db.execute(sql,[id]);
        return result;
    }
} 
