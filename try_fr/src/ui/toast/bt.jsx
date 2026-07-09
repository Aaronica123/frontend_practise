export default function Btn({click}){
     console.log("🟢 Child component RENDERED!");
    return(
        <>
        
 <button onClick={click}>Click me</button>;
        </>
    )

}