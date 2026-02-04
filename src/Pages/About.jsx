import React from 'react'
import useCounter from '../components/useCounter'
const About = () => {
    const [count,increment,decrement,reset] = useCounter(0);
    return (
        <>
            <div>
                <h1>This is an About Page</h1>
                <div className="container" style={{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",margin:"20px"}}>
                    <h1>{count}</h1>
                    <button onClick={increment} style={{margin:"10px",padding:"10px",border:"none",borderRadius:"5px",backgroundColor:"green",color:"white"}}>Increment</button>
                    <button onClick={decrement} style={{margin:"10px",padding:"10px",border:"none",borderRadius:"5px",backgroundColor:"red",color:"white"}}>Decrement</button>
                    <button onClick={reset} style={{margin:"10px",padding:"10px",border:"none",borderRadius:"5px",backgroundColor:"blue",color:"white"}}>Reset</button>
                </div>
            </div>
        </>
    )
}

export default About