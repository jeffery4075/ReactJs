
import React, { useState } from 'react'

const Change_back = () => {

    const [colour, setColour] = useState("green")
    //when ever we change something in setColor it will be automatically get updated in colour 

    // const changeColour = () => {
    //     if (colour === "green") {
    //         setColour("red")
    //     } 
    //     else if (colour === "red") {
    //         setColour("blue")
    //     } 
    //     else if (colour === "blue") {
    //         setColour("yellow")
    //     } 
    //     else {
    //         setColour("green")
    //     }

    // }

    const changeColour = () =>{
        setColour(
            colour === "green" ? "red" : colour === "red" ? "yellow" : colour === "yellow" ? "blue" : "green"
        )
    }

  return (
    <div style={{background: colour}}>

      <p>Background color: {colour}</p>
      <button onClick={changeColour}>Change</button>

    </div>
  )
}

export default Change_back
