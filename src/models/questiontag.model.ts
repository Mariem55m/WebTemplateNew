import type { RowDataPacket } from "mysql2";
export interface questiontag extends RowDataPacket{
    Qusetion_idQusetion :number;
    Tags_idTags:number;
}