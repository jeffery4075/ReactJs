import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import './NestedRouting.css'
const NestedRouting = () => {
    return (
        <div>
            <div className='first-div'>
                <Link to={'/navbar'}>Home</Link>
                <Link to={'About'}>About</Link>
            </div>
            <Outlet />
        </div>
    )
}

export default NestedRouting
