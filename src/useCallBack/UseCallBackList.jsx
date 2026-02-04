import React, { useCallback, useEffect, useState } from 'react'

const UseCallBackList = ({getItems}) => {
    const [items,setItems]=useState([])
    useEffect(()=>{
        setItems(getItems())
    },[getItems])
    console.log("List rendered");
  return (
    <div>
        <h3>UseCallBack List</h3>
        {items.map((item,index)=>{
            return <p key={index}>{item}</p>
        })}
    </div>
  )
}



export default UseCallBackList