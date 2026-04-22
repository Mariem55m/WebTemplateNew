import dotenv from "dotenv";
dotenv.config();
export const getEnv=(key:string):string=>{
    const result = process.env[key];
    if(!result){
        if(key==="PORT") return "5000";
        throw new Error(`Environment Variable${key} is Missing`);
    }
    return result;
};


