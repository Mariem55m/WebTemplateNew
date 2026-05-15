import type { RowDataPacket } from "mysql2";
export interface Question extends RowDataPacket{
    idQusetion:number;
    title:string;
    content:string;
    User_idUser:number;
}