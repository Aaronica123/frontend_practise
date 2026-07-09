import * as Toast from "@radix-ui/react-toast";
import { useCallback,  useState } from "react";
import { useContext,createContext } from "react";
const Cnt=createContext(null)
export default function Tost({children}){
     const [st,setstate]=useState([]);
     const cr=useCallback((state,child)=>{
        setstate((v)=>{
            return [...v,{
                id:Date.now(),
                message:child,
                state:state
            }]
        })
     },[])
     const rm=useCallback((id)=>{
        setstate((val)=>{
            return val.filter((i)=>i.id!==id)
        })
     },[])
    
    return(
        <>
    <Cnt.Provider value={cr}>
            {children}
       <Toast.Provider duration={3000}>
        {
            st.map((item)=>(
                <Toast.Root key={item.id} open={item.state} onOpenChange={(open)=>(!open?rm(item.id):"")}>
                    <Toast.Description>
                        {item.message}
                    </Toast.Description>
                    <Toast.Close/>
                </Toast.Root>
                
            ))
        }
            <Toast.Viewport style={{
        position: "fixed",
        top: 0,
        right: 20,
        background:"linear-gradient(135deg,blue,black)",
        width:"fit-content",
        margin:"10px",
        
        color:"gray",
        fontSize:"larger",
        display: "flex",
        flexDirection: "column",
        gap: 8,
        // listStyle: "none",
        zIndex: 9999,
    }} />

       </Toast.Provider>
       </Cnt.Provider>
        </>
    )
}
export function Enc(){
    const tr=useContext(Cnt);
    if(!tr){
        return console.log("should be within provider ");
    }
    return tr;
}