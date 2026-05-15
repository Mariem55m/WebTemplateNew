import dotenv from "dotenv";
dotenv.config();
export const env={
    port:Number(process.env.PORT??""),
    host_db:process.env.mysql_host??"",
    user_db:process.env.mysql_user??"",
    password_db:process.env.mysql_password??"",
    database_db:process.env.mysql_database??"",
    access_token:process.env.access_token??""
};
