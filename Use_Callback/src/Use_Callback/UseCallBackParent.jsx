import { useCallback } from "react"
import { useState } from "react"
import Child from "./Child";

const UseCallBackParent = () => {

const [count, setCount] = useState(0);

    const Increase_Count = () => {setCount(count + 1)}

    const handleClick = useCallback( () => {
        console.log("Button Clicked");
    }, []);

  return (
    <div>
        <p>Count: {count}</p>
        <button onClick={Increase_Count}>Increase Count</button>
        <Child  name="Jeffery" ClickOnMe = {handleClick}/>
    </div>
  )
}

export default UseCallBackParent