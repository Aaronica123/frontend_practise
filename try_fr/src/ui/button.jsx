import { Button } from "@radix-ui/themes";
import { Spinner } from "@radix-ui/themes";
export default function Btn({children,btn1,type}){
    return(<>
    <Button size={"2"} highContrast color={btn1?"amber":"sky"} variant="classic" 
    style={{display:"flex", width:"50%"}} type={type}>{children}</Button>
    </>)
}
export function Load(){
    return(<>
    <Button size={"2"} disabled highContrast color="white" variant="ghost" style={{display:"flex",width:"50%"}}><Spinner loading></Spinner>Login</Button>
    </>)
}