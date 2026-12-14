//Updating Phase in ReactJS
//when we do changes inside the component, it is called updating phase
// Methods used in updating phase are:
//1. shouldComponentUpdate()
//2. render()
//3. componentDidUpdate()

//1.=> decided whether the component should be re-rendered or not

import { Component } from "react";

class Updating extends Component {
    constructor(props) {
        super(props);
        this.state = { count: 0 }
        console.log("constructor is called");
        //In the console we can seethis statment only once, 
        // because constructor is called only once when the component is mounted or initialized
    }

    componentDidUpdate() {
        console.log("componentDidMount is called");
    }

    render() {
        console.log("render is called");
        return (
            <>
                <h1>Count {this.state.count}</h1>
                <button onClick={() => this.setState({ count: this.state.count + 1 })}>
                    Increment</button>
            </>
        )
    }

}

export default Updating;