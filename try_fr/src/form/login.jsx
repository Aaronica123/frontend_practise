import { Load } from "../ui/button.jsx";
import Btn from "../ui/button.jsx";
import Head from "../ui/text.jsx";
import { Txt } from "../ui/text.jsx";
import { Box, Flex } from "@radix-ui/themes";
export default function Login(){
    //flex flex-col gap-3 justify-center items-center bg-whitesmoke-500"
    return(
        <>
        
        <div className="bg-blue-500">
        <Flex direction="column" justify={'center'} gap={"3"} display={"flex"} width={"fit-content"}>
            <Box className="flex flex-row w-full">
                <Head>Login</Head>
            </Box>
            <Box className="flex flex-row w-full">
                <Txt>UserName</Txt>
            </Box>
            <Btn btn1={true}>Login</Btn>
        </Flex>
        </div>
        </>
    )
}