import axios from "axios";

const cn=axios.create({
    url:"http://localhost:3001/",   
    headers:{
        "Content-Type":"application/json",
        "Authorization":"global_token"
    },
    withCredentials:"include"
})

export default cn;
