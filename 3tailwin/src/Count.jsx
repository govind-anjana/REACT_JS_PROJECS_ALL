import React, { useState } from 'react'
function Count(){
    const [count,setCount]=useState(5);
    const add=()=>{
        if(count<10){
            setCount(count+1);
        }
    }
    const remove=()=>{
        if(count>0){
            setCount(count-1);
        }
    }
    return(
        <>
            <h1 className="text-red-500 text-xl">Count :{count}</h1>
                <button onClick={add}>Add Value {count}</button><br/>
                <button onClick={remove}>Remove Value {count}</button><br/>
        </>
    )
}
export default Count