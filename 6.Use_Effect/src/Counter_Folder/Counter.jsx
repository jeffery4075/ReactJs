import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'
import './Counter.css'
const Counter = () => {
    const [count, setCount] = useState(0);

    const increment = () => { setCount(count + 1) }
    const decrement = () => { setCount(count - 1) }
    const reset = () => { setCount(0) }

    useEffect(() => {
        // console.log(`Incremented count value,current count ${setCount} `)
        console.log(count);

    }, [count])

    return (
        <div className='Main-div'>
            <h1>Counter</h1>
            <p>{count}</p>
            <div className='Main-button'>
                <button onClick={increment}>+</button>
                <button onClick={reset}>reset</button>
                <button onClick={decrement}>-</button>
            </div>
        </div>
    )
}

export default Counter
