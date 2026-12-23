import React from 'react'
import "./Dashboard.css";
import { Link, Outlet, useNavigate } from "react-router-dom";


const Dashboard = () => {
    const navigate = useNavigate();
    
    const handleLogout = () => {
        navigate("/logout");
    }
    return (
        <div className="dashboard-container">

            <div className="dashboard-sidebar">

                <h2><Link to="/">My Dashboard</Link></h2>

                <div className="dashboard-links">
                    <Link to="users">Users</Link>
                    <Link to="products">Products</Link>
                </div>

                <button onClick={handleLogout}>Logout</button>

            </div>

            <div className="dashboard-content">
                <Outlet />
            </div>

        </div>
    )
}

export default Dashboard
