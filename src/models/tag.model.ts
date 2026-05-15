import type { RowDataPacket } from "mysql2";
export interface tag extends RowDataPacket{
    idTags:number;
    name:string;
}