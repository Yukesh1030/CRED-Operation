import React from 'react'
import { useParams } from 'react-router-dom'
import useFetch from '../components/useFetch';
import Skeleton from '../SkeletonCard/Skeleton';
const User1 = () => {
    const {id} = useParams();
    const { data, loading, error } = useFetch(`https://dummyjson.com/products/${id}`);
    if(loading)
        return <Skeleton />
    if(error)
        return <h1>Error: {error}</h1>
    return (
        <div>
             <h1>This is an ID {id} Page </h1>
            {data && (
                <>
                    <h3>Product Name is : {data.title}</h3>
                    <h3>Product Price is : {data.price}</h3>
                    <h3>Product Description is : {data.description}</h3>
                </>
            )}
        </div>
    )
}

export default User1