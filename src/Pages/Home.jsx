import React, { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Home.css'
const Home = () => {
    const userName = "Yukesh";
    const password = "123";
    const Uname = useRef();
    const Pwd = useRef();
    const navigate = useNavigate();
    const [loginError, setLoginError] = useState(false);

    const DataValidation = () => {
        if (Uname.current.value === userName && Pwd.current.value === password) {
            setLoginError(false);
            navigate("/welcome")
            return true;
        } else {
            setLoginError(true);
            return false;
        }
    }
    return (
        <>
            <div>
                <h1>This is an Home Page</h1>
                <label htmlFor="name">Name</label>
                <input type="text" id="name" ref={Uname} />
                <label htmlFor="password">Password</label>
                <input type="password" id="password" ref={Pwd} /><br />
                <button onClick={DataValidation} className='btn btn-primary ml-2 mt-2'>Login</button>
                <br />
                {/* {DataValidation ? <p>Login</p> : <p className='color-red'>Login Failed</p>} */}
                {loginError && <p className='color-red'>Login Failed</p>}

            </div>
        </>
    )
}

export default Home