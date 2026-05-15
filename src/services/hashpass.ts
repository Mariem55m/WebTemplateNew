import bcrypt from "bcrypt";

export const hashpassword=async(pass:string)=>{
    const saltRounds=10;
    return await bcrypt.hash(pass,saltRounds);
};

export const comparepassword=async(pass:string,hashpass:string)=>{
    return await bcrypt.compare(pass,hashpass);
}
