import { useContext,createContext,useState,useEffect, useCallback } from "react";
import cn from "../connect/axios.jsx";
// import { Enc } from "../ui/toast/new_toast.jsx";
const App_cont=createContext(null);

export default function Context(children){
    const [auth,setauth]=useState(null);
    // const [t,sett]=useState(null);
    // const [load,setload]=useState(null);
    useEffect(()=>{
        async function fetch(){
            await cn.get("/status").then((data)=>{
                // if(!data.data.auth){
                //    sett(false);
                // }
                // else{
                //     sett(true);
                // }
                setauth(data.data.auth);
            })
        }
        fetch();
    })
   const set_log=useCallback((auth)=>{
    setauth(auth);
   },[])
    async function logout() {
            await cn.post("/logout").then((data)=>{
                if(!data.data.auth){
                    setauth(false)
                }
            })
        }

    return(
    <>
    {/* {t?Enc(true,"logging in"):Enc(true,"Logging out")} */}
    <App_cont.Provider value={{set_log,logout}}>
    {auth?children:"Cannot log in"
    }
    </App_cont.Provider>
    </>)
} 
export function Check_auth(){
    const c=useContext(App_cont);
    if(!c){
        return console.log("must be auth parent");
    }
    return c;
}