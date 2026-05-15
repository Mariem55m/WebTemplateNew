import type { RowDataPacket } from "mysql2";
export interface User extends RowDataPacket{
    idUser:number;
    nameUser:string;
    emailUser:string;
    passwordUser:string,
    role:string
}