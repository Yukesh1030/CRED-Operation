import './FormReg.css';
import React, { useState } from 'react'

const FormReg = () => {
    const [userData, setUserDate] = useState({
        name: "",
        email: "",
        password: "",
        age: "",
        gender: "",
        course: "",
        country: "",
        state: "",
        city: "",
        pincode: "",
    })
    function setValues(e) {
        setUserDate({ ...userData, [e.target.name]: e.target.value })
    }
    function showData() {
        console.log(userData);
    }
    return (
        <>
            <div className='container'>
                <div className='form'>
                    <label htmlFor="name" >Name :</label>
                    <input type="text" name="name" id="name" autoComplete="name" onChange={setValues} />
                    <label htmlFor="email" >Email :</label>
                    <input type="email" name="email" id="email" autoComplete="email" onChange={setValues} />
                    <label htmlFor="password">Password :</label>
                    <input type="password" name="password" id="password" autoComplete="new-password" onChange={setValues} />
                    <label htmlFor="age">Age :</label>
                    <input type="number" name="age" id="age" autoComplete="off" onChange={setValues} />
                    <label>Gender :</label>
                    <div className='radio'>
                        <input type="radio" name="gender" id="gender-male" onChange={setValues} value={"Male"} />
                        <label htmlFor="gender-male">Male</label>
                        <input type="radio" name="gender" id="gender-female" onChange={setValues} value={"Female"} />
                        <label htmlFor="gender-female">Female</label>
                    </div>
                    <label htmlFor="course">Course :</label>
                    <input type="text" name="course" id="course" autoComplete="off" onChange={setValues} />
                    <label htmlFor="country">Country :</label>
                    <input type="text" name="country" id="country" autoComplete="country-name" onChange={setValues} />
                    <label htmlFor="state">State :</label>
                    <input type="text" name="state" id="state" autoComplete="address-level1" onChange={setValues} />
                    <label htmlFor="city">City :</label>
                    <input type="text" name="city" id="city" autoComplete="address-level2" onChange={setValues} />
                    <label htmlFor="pincode">Pincode :</label>
                    <input type="number" name="pincode" id="pincode" autoComplete="postal-code" onChange={setValues} />
                    <button className="btn btn-success p-2 mt-3" onClick={showData}>Submit</button>
                </div>

            </div>
        </>
    )
}

export default FormReg