import app from "./app.js";

function start(){
try{
app.listen(3001);
console.log("listening");

}catch(error){
    console.log(error);
}
}
start();