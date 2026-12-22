import { useState } from 'react'

const Button_task = () => {
    const [show, setShow] = useState(false)
    const result = ()=>{
        setShow(!show)
    } 

  return (
    <div>
      <button onClick={result}>{show ? "Hide" : "show"}</button>
    </div>
  )
}

export default Button_task
