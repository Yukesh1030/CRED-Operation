import React,{useEffect,useState} from 'react'

export const APIInte = () => {
    const [user,setUser] = useState([]);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState(false);


    useEffect(()=>{
        async function fetchUser(){
            try{
                setLoading(true);
                const response = await fetch('https://jsonplaceholder.typicode.com/users');
                if(!response){
                    throw new Error('Failed to fetch data');
                }
                const data = await response.json();
                setUser(data);
                setLoading(false);
            }
            catch(error){
                setError(error.message);
            }
            finally{
                setLoading(false);
            }
        }
        fetchUser();
    },[])

    if(loading)
        return <p style={{textAlign:"center",margin:"20px",fontSize:"20px",fontWeight:"bold"}}>Loading....</p>
    if(error)
        return <p style={{textAlign:"center",margin:"20px",fontSize:"20px",fontWeight:"bold"}}>{error}</p>


  return (
    <div>
        <h1 style={{textAlign:"center",margin:"20px"}}>Proper API Integration</h1>
        <ul style={{display:"flex",justifyContent:"center",flexWrap:"wrap"}}>
            {user.map((item)=>(
                <li key={item.id} style={{border:"1px solid black",margin:"10px",padding:"10px",width:"200px",listStyle:"none",textAlign:"center",borderRadius:"10px",boxShadow:"0 0 10px rgba(0,0,0,0.1)",cursor:"pointer",transition:"all 0.3s ease-in-out",boxSizing:"border-box"}}>{item.name}</li>
            ))}
        </ul>
    </div>
  )
}
