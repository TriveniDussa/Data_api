import React, { useEffect, useState } from 'react';
import axios from 'axios';


function Data() {
    const[products,setProducts]=useState([]);
    
    async function getData(){
        let api="https://fakestoreapi.com/products";
        let res=await axios.get(api);
        // console.log(res.data);
        setProducts(res.data);
    }

    let result=products.map((item,id)=>{
        return(
            <div className='card'>
                <img src={item.image} alt="" className='image'/>
                <h1>{item.title}</h1>
                <p>{item.description}</p>
                <h4>{item.price}</h4>
            </div>
        )

    })

    useEffect(()=>{
        getData();
    },[]);
  return (
    <div className='container'>
        {result}

    </div>
  )
}

export default Data
