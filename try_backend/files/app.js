import express from "express";
import session from "express-session";
import {configDotenv} from "dotenv";
import {Client} from "pg";
import pgSession from "connect-pg-simple";
import cors from "cors";
import { create } from "./actions.js";
import Login from "./actions.js";
import { logout } from "./actions.js";
import { status } from "./actions.js";

const con={
    methods:["GET","POST","PUT","DELETE"],
    cridentials:true,
    origin:"https://localhost:3001/",
    allowedHeaders:["Authorization","Content-Type"]
}
configDotenv();
const conn=new Client({
    host:"localhost",
    database:"frt",
    password:process.env.DB_PASSWORD,
    port:5432,
    user:"postgres"
})
var st=null;
async function crn(){
if(!st){
    st=await conn.connect()
}
else{
    console.log("connected already")
}
}
crn();
const app=express();
app.use(cors(con));

const pd=pgSession(session);
const conf={
    saveUninitialized:false,
    resave:false,
    secret:process.env.secret,
    store:new pd({
        createTableIfMissing:true,
        tableName:"sessions",
        pool:conn,
        pruneSessionInterval:60
    })
}
app.use(session(conf));
app.use(express.json());
app.post("/create",create);
app.post("/login",Login);
app.post("/logout",logout);
app.post("/status",status);
export default app;