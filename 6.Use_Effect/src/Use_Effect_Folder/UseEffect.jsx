import React, { useEffect } from 'react'

const UseEffectHook = () => {

    useEffect(() => {
        console.log("Component Mounting");
    }, [])

  return (
    <div>
      UseEffectHook
    </div>
  )
}

export default UseEffectHook
