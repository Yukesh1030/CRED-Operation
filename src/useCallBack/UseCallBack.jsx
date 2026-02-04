import React, { useCallback, useState } from 'react'
import UseCallBackList from './UseCallBackList'

const UseCallBack = () => {
    const [number, setNumber] = useState(1)
    const [dark, setDark] = useState(false);
    const theme ={
        backgroundColor: dark ? '#333' : '#FFF',
        color: dark ? '#FFF' : '#333',
        padding:"20px",
        margin:"20px",
        borderRadius:"20px"
    }

    // const getItems=()=>{
    //     return [number,number+1,number+2,number+3,number+4];
    // }

    const getItems=useCallback(()=>{
        return [number,number+1,number+2,number+3,number+4];
    },[number])
    console.log("Parent rendered");
    return (
        <div style={theme}>
            <input type="number"
            value={number}
            onChange={(e) => setNumber(Number(e.target.value))}
             />    
             <button onClick={() => setDark(!dark)}>Toggle Theme</button>
             <UseCallBackList getItems={getItems}/>
        </div>
    )
}

export default UseCallBack