import { Card, TextField } from "@radix-ui/themes";

import Head from "../ui/text.jsx";
import  Txt  from "../ui/text.jsx";
import  In  from "../ui/text.jsx";
import Btn from "../ui/button";
// import  In  from "../ui/text.jsx";

export default function Log_crd(){
    return(<>
    <div style={{display:"flex",backgroundColor:"black",height:"100vh",justifyContent:"center",alignItems:"center" }}>
        
        <Card style={{display:"flex",flexDirection:"column", width:"fit-content", gap:"5px", height:"50%", backgroundColor:"coral",justifyContent:"center"}}>
            <div style={{display:"flex",width:"100%",height:"fit-content",justifyContent:"center",alignItems:"center"}}>
                <Head>Login</Head>
            </div>
            <div className="flex w-100% h-100% justify-left flex-col g-4">
                <Txt>Username</Txt>
               <TextField.Root type="number"></TextField.Root>
            </div>
            <div className="flex w-100% h-100% justify-center items-center">
                <Btn type={"button"} btn1={true}>Login</Btn>
            </div>
         </Card>
    </div>
    </>)
}