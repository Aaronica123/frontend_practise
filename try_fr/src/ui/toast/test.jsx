import Btn from "./bt.jsx";
import { useCallback, useEffect, useState } from "react";
export default function Test(){
   const [count, setCount] = useState(0);

  // ❌ NO useCallback - creates a NEW function every render
  const handleClick = useCallback(()=>{
    console.log("Button clicked!");
  },[]);

  useEffect(() => {
    console.log("🔵 useEffect ran!");
  });

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <Btn click={handleClick} />
    </div>
  );
}