import { useEffect, useState } from "react";
function UseFeth(url){
 
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => 
    {
        setTimeout(() => {
            fetch(url)
            .then(res => res.json())
            .then(data => setData(data))
            .catch(error => setError(error.message))
            .finally(() => setLoading(false))
        },1000)
       
        
    },[])
    (loading ? <h1>Loading...</h1> : error ? <h1>{error}</h1> : <h1>{data}</h1>)
    
    return {data,loading,error}
}