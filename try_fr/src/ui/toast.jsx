import  * as Toast from "@radix-ui/react-toast";
import { useEffect, useState } from "react";

export default function Tst({children, active}){
    const [arr,setarr]=useState([]);
    const [tr,settr]=useState(false);
    const add=()=>{
        setarr(prev=>[...prev,{
            id:Date.now(),
            state:active,
            describe:children
        }])
    }
    
    
    const rm=(id)=>{
        setarr((prev)=>{
            return prev.filter((t)=>{t.id!==id})
        
        });
        settr(false);
    }
    useEffect(()=>{
        
        if(tr){
            add();
        }
    },[tr])
    return(
    <>
    <Toast.Provider duration={5000}>
        <Toast.Viewport >
            {arr.map((id_num)=>(
                <Toast.Root
                key={id_num.id}
                open={id_num.state}
                onOpenChange={()=>rm(id_num.id)}>
                <Toast.Description>
                    {id_num.describe}
                </Toast.Description>
                <Toast.Close/>
            </Toast.Root>
            ))}
            
        </Toast.Viewport>
    </Toast.Provider>
    </>)
}


