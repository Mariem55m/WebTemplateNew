import type { RowDataPacket } from "mysql2";
export interface answer extends RowDataPacket{
    idAnswer:number;
    contentAnswer:string;
    Qusetion_idQusetion:number;
    User_idUser:number;
};

 
