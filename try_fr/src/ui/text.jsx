import { Heading } from "@radix-ui/themes";
import { Text } from "@radix-ui/themes";
import { TextField } from "@radix-ui/themes";
export default function Head({children}){
return (
    <>
    <Heading size={"6"} weight={"medium"} as="h1" trim={"start"} align={"center"}
    style={{display:"flex", width:"100%"}}>{children}</Heading>
    </>
)
}
export function Txt({children}){
    return(
        <>
        <Text size={"4"} weight={"light"} trim={"start"} align={"left"} as="div"  >{children}</Text>
        </>
    )
}
export function In({type,placeholder}){
    return(
        <>
        <TextField.Root type={type} required placeholder={placeholder} style={{width:"100%", padding:"5px"}}>
        </TextField.Root>
        </>
    )
}
