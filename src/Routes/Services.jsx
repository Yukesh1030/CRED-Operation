import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import './Services.css'

const Services = () => {
    return (
        <div>
            <h1>Services</h1>
            <div className='serviceMenu'>
                <Link to="webdev" >Web Development</Link>
                <Link to="appdev" >App Development</Link>
            </div>
            <div className="serviceContent">
                <Outlet />
            </div>
        </div>
    )
}

export default Services
