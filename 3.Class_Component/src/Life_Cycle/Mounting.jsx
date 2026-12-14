//First the compnents is loaded ,with the help of constructor value is loaded
//the ui is rendered with the help of render method

import { Component } from "react";

class Mounting extends Component{
    constructor(props){
        super(props);
        this.state = {
            count: 0
        }
        console.log("constructor is called");
    }

    componentDidMount(){
        console.log("componentDidMount is called");
    }

    render(){
        console.log("render is called");
        return(
            <>
                <h1>Count {this.state.count}</h1>
            </>
        )
    }
}
export default Mounting;