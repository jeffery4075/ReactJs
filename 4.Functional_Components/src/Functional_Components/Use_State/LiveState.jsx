
import React, { useState } from 'react'
import "./LiveState.css"



const LiveState = () => {

    const [initial_data, setData] = useState('')

  return (
    <div>
      <h1>LiveState</h1>
      <input type="text" value={initial_data} 
        onChange={(event) => setData(event.target.value)}/>
      <p>{initial_data}</p>
    </div>
  )
}

export default LiveState
