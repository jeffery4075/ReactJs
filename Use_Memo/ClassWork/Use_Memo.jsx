import { useState } from "react";
import { useMemo } from "react";



const Use_Memo = () => {

    const [number, setNumber] = useState(0)
    const [count, setCount] = useState(0);

    const incrememt = () => { setNumber(number + 1) };
    const decrement = () => { setNumber(number - 1) };

    const count_increase = () => {setCount(count + 1)}

    const square = useMemo(() => {
        console.log("Calculatimg square");
        return number * number
    },[number]);

    return (
        <div>
            <h2>Number: {number}</h2>
            <button onClick={incrememt}>Increment Number</button>
            <button onClick={decrement}>Drcrement Number</button>
        
            <h3>Square: {square}</h3>
            <br />
            <h2>Count: {count}</h2>
            <button onClick={count_increase}>Increase Count</button>

        </div>
    )
}

export default Use_Memo;







