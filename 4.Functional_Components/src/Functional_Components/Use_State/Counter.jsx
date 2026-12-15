// 1. useState() :-  it is a react hooks use to create and manage state inside functional components.
//                 syntax: const [current value, updatedvalue] = useState(initial value)
//rafc

import React, { useState } from 'react'
// import "./Counter.css"


const Counter = () => {
    const [initial_count_value, setCount] = useState(0);
    const increment = ()=>{
        setCount(initial_count_value + 1)
    }

  return (
    <div className='main-div'>
      <h1>Counter</h1>
      <p>Count: {initial_count_value}</p>
      <button onClick={increment}>Add</button>
    </div>
  )
}

export default Counter




