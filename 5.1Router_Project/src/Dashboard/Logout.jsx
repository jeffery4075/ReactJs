import React from 'react'
import { Link } from "react-router-dom";

const Logout = () => {
    return (
        <div className="logout-page">

            <h1>Successfully Logged Out</h1>
            <Link to="/">Back to Dashboard</Link>

        </div>
    )
}

export default Logout
