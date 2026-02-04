import { useEffect, useState } from "react";
import axios from "axios";
function useApiIntergration(url){
    const [data,setData] = useState([]);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState("");
    
    //Axios Method
    useEffect(()=>{
        const fetchApi =async()=>{
            try{
                const response = await axios.get(url);
                setData(response.data); //
                setLoading(false);
            }
            catch(error){
                setError(error.message);
            }
            finally{
                setLoading(false);
            }
        }
        fetchApi();
    },[])
    return [data,loading,error];
}
export default useApiIntergration;