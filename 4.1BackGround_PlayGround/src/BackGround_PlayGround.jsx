import React from 'react'
import { useState } from 'react'
import "./BackGround_PlayGround.css"
const BackGround_PlayGround = () => {
    const [initialValue, setValue] = useState(0)
    const [colour, setColour] = useState("black")
    const [addCount, setAddCount] = useState(0)
    const [subCount, setSubCount] = useState(0)

    const decrement = () => {
        setValue(initialValue - 1)
        setSubCount(subCount + 1)
    }

    const increment = () => {
        setValue(initialValue + 1)
        setAddCount(addCount + 1)
    }

    const reset = () => {
        if (initialValue > 0) {
            setColour("green")
        } else if (initialValue < 0) {
            setColour("red")
        } else {
            setColour("black")
        }
        setValue(0)
        setSubCount(0)
        setAddCount(0)
    }
    const StepOne = () => {
        setValue(initialValue + 1)
    }
    const StepFive = () => {
        setValue(initialValue + 5)
    }
    const StepTen = () => {
        setValue(initialValue + 10)
    }

    return (
        <div className='outer-div'>
            <h1>Counter Playground</h1>

            <div className="Main-div">

                <div className="First-div">
                    <div className='First-innerDiv'>
                        <p style={{ color: colour }}>{initialValue}</p>
                        <button onClick={decrement} >-</button>
                        <button onClick={reset} className='Reset_button'>Reset</button>
                        <button onClick={increment} className='Add_button'>+</button>
                    </div>
                </div>

                <div className='Second-div'>
                    <h4>Step size</h4>
                    <button onClick={StepOne}>1</button>
                    <button onClick={StepFive}>5</button>
                    <button onClick={StepTen}>10</button>

                </div>

                <div className='Third-div'>
                    <h4>History</h4>
                    <button>Hide History</button>
                    <div className='Third-div-para'>
                        <p>You clicked + {addCount} and - {subCount}</p>
                    </div>
                </div>

            </div>

            <div className='second-div'>
                <div className='second-div-box'>
                    <h4>Counter</h4>
                    <p></p>
                    <button>-</button>
                    <button className='second-div-box-plus'>+</button>
                </div>

                <div className='second-div-box'>
                    <h4>Counter</h4>
                    <p></p>
                    <button>-</button>
                    <button className='second-div-box-plus'>+</button>
                </div>

                <div className='second-div-box'>
                    <h4>Counter</h4>
                    <p></p>
                    <button>-</button>
                    <button className='second-div-box-plus'>+</button>
                </div>


            </div>
        </div>
    )
}

export default BackGround_PlayGround
