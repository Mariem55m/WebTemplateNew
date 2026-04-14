import express from "express";
import dotenv from "dotenv";

const app=express();
dotenv.config();
const PORT = Number(process.env.PORT)||5000;

app.get("/",(req,res)=>{
    res.send("Hello World");
});

app.listen(PORT,()=>{
    console.log(`Server Is Running http://localhost:${PORT} `)
    console.log(Number(process.env.PORT));
})



