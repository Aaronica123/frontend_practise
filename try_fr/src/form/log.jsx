import { Card } from "@radix-ui/themes";
// import { useContext } from "react";
import { Enc } from "../ui/toast/new_toast";
export default function Log_crd_main(){
const cr=Enc();

return(
<>
<p>James</p>
<button onClick={()=>{cr(true,"Logging in")}} type="button" style={{border:"solid 1px" }}>Log In</button>
<button onClick={()=>{cr(true,"Logging Out")}} type="button" style={{border:"solid 1px" }}>Log Out</button>
<button onClick={()=>{cr(true,"Logging State")}} type="button" style={{border:"solid 1px" }}>State</button>
</>
)
}