import Btn from "../ui/button";
import Load  from "../ui/button";
import { Button, Card, Spinner, TextField } from "@radix-ui/themes";
import Head, { Txt } from "../ui/text";
import { useEffect, useState } from "react";
import Tst from "../ui/toast";
import To from "../ui/toast/toast_1";
export default function Log2(){
    const [st,setst]=useState(true);
    const cl=()=>{
        setst(!st);

    }
    useEffect(()=>{
        if(!st){
            setTimeout(()=>{setst(true)},2000)
        }
    },[st])
    
    return(
        <>
        <div style={{background:"linear-gradient(135deg,lightblue,blue,black)",display:"flex"
            ,flexDirection:"column",justifyContent:"center",alignItems:"center",height:"100vh",minwidth:"100vh"}}>
        <Card size={"3"} style={{
            padding:"30px", justifyContent:"center",alignItems:"center",gap:"20px",background:"linear-gradient(90deg , #060706, #262c02, #042e27)",
            display:"flex",flexDirection:"column",minWidth:"fit-content",width:"30vw",minHeight:"fit-content",
           
        }}>
            <div style={{width:"100%", display:"flex", flexGrow:0,flexShrink:0,flexWrap:"nowrap"}}>
                {!st?<To state={true}>Logging in</To>:""}
            </div>
            <div style={{width:"100%", display:"flex",height:"fit-content",cursor:"default"}}>
            <Head>Login</Head>
            </div>
            <div style={{width:"100%", display:"flex", height:"fit-content",flexDirection:"column", 
                flexShrink:"inherit", flexWrap:"wrap",cursor:"default",gap:"10px"}}>
                    <Txt>UserName</Txt>
                    <TextField.Root style={{width:"80%",display:"flex"}}></TextField.Root>
            </div>
            <div style={{width:"100%", display:"flex", height:"fit-content",flexDirection:"column", 
                flexShrink:"inherit", flexWrap:"wrap",cursor:"default",gap:"10px"}}>
                    <Txt>Password</Txt>
                    <TextField.Root style={{width:"80%",display:"flex"}} type="password"></TextField.Root>
            </div>
            <div style={{width:"100%",display:"flex",height:"fit-content", flexShrink:0}} onClick={cl}>
                {st?
                <Btn btn1={false}>Login</Btn>:<Button loading highContrast variant="soft" style={{display:"flex", width:"50%", background:"linear-gradient(90deg,whitesmoke, grey"}}></Button>
                }
                
            </div>
        </Card>
        </div>
        </>
    )
}