import axios from "axios";

axios.create({
    url:"",   
    headers:{
        "Content-Type":"application/json",
        "Authorization":"global_token"
    },
    withCredentials:"include",
    Authorization:"global_token"
})
axios.interceptors.request(
    axios.AxiosHeaders({"Authorization":"global_token"})
)