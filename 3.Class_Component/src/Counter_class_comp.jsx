import { Component } from "react";
import "./Counter_class_comp.css"
// Q.what is constructor
// it is a special method  used to initialize a object
//props =>data taken from parents componets to child component

// super()=> it sis function to call the parent 
//compnent own data called state ,to call it we use this keyword
//This keyword it use to get data inside the function, basically object

//constructor is to do initial setup 
//why super is used in constructor => it is used to call the parent class constructor
//Counter_class_comp is the patrent class


class Counter_class_comp extends Component {

    constructor(props) {
        super(props);
        this.state = {
            count: 0
        }
        console.log("dfg");
    }
    //why count:  => here we assign the value to count
    increment = () => {
        this.setState({ count: this.state.count + 1 })
    }

    decrement = () => {
        this.setState({ count: this.state.count - 1 })
    }

    reset = ()=>{
        this.setState({count: this.state = 0})
    }
    render() {
        return (
            <>
                <h1>Counter App</h1>
                <div className="main">
                    <p>Count: {this.state.count}</p>

                    <button className="button" onClick={this.increment}>+</button>

                    <button className="button" onClick={this.decrement}>-</button>
                    <button className="button" onClick={this.reset}>Reset</button>
                </div>
            </>
        )
    }
}


export default Counter_class_comp;