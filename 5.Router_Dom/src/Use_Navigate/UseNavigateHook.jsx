import React from 'react'
import { useNavigate } from 'react-router-dom'


const UseNavigateHook = () => {
    const navigate = useNavigate()

    const goToHome = () =>{
        navigate('/Home')
    }

  return (
    <div>
      <div>UseNavigateHook</div>
      <button onClick={goToHome}>Go to The HomePage</button>
    </div>
  )
}

export default UseNavigateHook
