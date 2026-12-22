import React from 'react'
import { useParams } from 'react-router-dom'

const UseParamsHook = () => {

    const params = useParams()
  return (
    <div>UseParamsHook
        <p>{params.id}</p>
      
    </div>
  )
}

export default UseParamsHook
