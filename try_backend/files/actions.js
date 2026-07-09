import { Client } from "pg";
import { configDotenv } from "dotenv";
import bcrypt from "bcrypt";
configDotenv();
const cr=new Client({
    host:"localhost",
    database:"frt",
    port:5432,
    user:"postgres",
    password:process.env.DB_PASSWORD
})
var c=null;
export default async function Login(req,res){
    try{
        if(!c){
            c=await cr.connect();
        }
        const{user_id,password}=req.body;
        if(!user_id||!password){
            return res.status(400).json({"message":"all fields should be filled",auth:false})
        }
        const p=await cr.query(`select*from users where user_id=($1)`,[user_id]);
        if(p.rows.length==0||p.rows.length<0){
            return res.status(404).json({"message":"User not found",auth:false})
        }
        await bcrypt.compare(password,p.rows[0].password).then((data)=>{
            if(!data){
                return res.status(409).json({"message":"password do not match",auth:false});
            }
            req.session.user={
                user_id:user_id,
                name:p.rows[0].user_name
            }
            new Promise((resolve,reject)=>{
                req.session.save((error)=>{
                    if(error){
                        reject(error);
                        console.log(error);
                    }
                    else{
                        resolve();
                        return res.status(201).json({"message":"User is logged in",auth:true})
                    }
                })

            })
        }).catch((error)=>{
            console.log(error);
        })
    }catch(error){
        console.log(error.message)
    }
}

export async function create(req,res){
    try{
         if(!c){
            c=await cr.connect();
        }
        const{user_name,user_id,password}=req.body;
        if(!user_name||!user_id||!password){
            return res.status(400).json({"message":"all fields must be filled"})
        }
        const enc=await bcrypt.hash(password,10);
        await cr.query("create table if not exists users(user_name varchar(100), user_id int primary key, password varchar(255));");
        await cr.query(`insert into users values($1,$2,$3);`,[user_name,user_id,enc]).then(()=>{
            return res.status(201).json({"message":"user created"})
        }).catch((error)=>console.log(error));

    }catch(error){
        console.log(error.message);
        return res.status(500).json({"message":"server error"});
    }
}

export function logout(req,res){
    try{
        if(!req.session.user){
            return res.status(200).json({"message":"Already logged out",auth:false})
        }
        new Promise((resolve,reject)=>{
            req.session.destroy((error)=>{
                if(error){
                    reject(error);

                }
                else{
                    resolve();
                    
                }
            })
        }).then(()=>{
            return res.status(200).json({"message":"deleted session successfully",auth:false})
        }).catch((error)=>{
            console.log(error);
        })
    }catch(error){
        return res.status(500).json({"message":"server error",auth:false})
    }
}

export function status(req,res){
    try{
        if(req.session.user){
            return res.status(200).json({"message":"Logged in", auth:true})
        }
        else{
            return res.status(409).json({"message":"Logged out",auth:false})
        }
    }catch(error){
        console.log(error);
        return res.status(500).json({"message":"server error"})
    }
}