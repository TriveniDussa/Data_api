
import React, { useEffect, useState } from 'react'

function Practice() {
    const[count,setcount]=useState(0);
    useEffect(()=>{
        return ()=>{ 
            console.log('hi');
        }
    },[]);
  return (
    <div>
        <h1>Hello</h1>
        <h1>{count}</h1>
        <button onClick={()=>setcount(count+1)}>+</button>
    </div>

  )
}

export default Practice