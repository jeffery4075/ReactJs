import { Component } from "react";


class Component_remove extends Component {


    componentWillUnmount() {
        console.log("componentWillUnmount is called")
    }

    render() {
        console.log("render is called")
        return (
            <>
                <h1>Hello</h1>
            </>
        )
    }
}

export default Component_remove;