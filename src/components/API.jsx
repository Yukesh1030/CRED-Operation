import React from 'react'
import useApiIntergration from './customHook/useApiIntergration';

export const API = () => {
    const [data,loading,error] = useApiIntergration('https://jsonplaceholder.typicode.com/users');
    if(loading)
        return <p>Loading...</p>
    if(error)
        return <p>Error: {error}</p>
  return (
    <div>
        <h1 style={{textAlign:"center",margin:"20px"}}>API Integration using Axios and Custom Hook</h1>
        <ul style={{display:"flex",justifyContent:"center",flexWrap:"wrap",listStyle:"none"}}>
            {data.map((item)=>(
                <li key={item.id} style={{border:"1px solid black",margin:"10px",padding:"10px",width:"200px",listStyle:"none",textAlign:"center",borderRadius:"10px",boxShadow:"0 0 10px rgba(0,0,0,0.1)",cursor:"pointer",transition:"all 0.3s ease-in-out",boxSizing:"border-box"}}>{item.name}</li>
            ))}
        </ul>
    </div>
  )
}
