import React from "react"

const Child = ({ name, ClickOnMe }) => {
    console.log("Child rendering")
  return (
    <div>
        
        <p>Name: {name}</p>
        <button onClick={ClickOnMe}>Click Me</button>
    </div>
  )
}

export default React.memo(Child)