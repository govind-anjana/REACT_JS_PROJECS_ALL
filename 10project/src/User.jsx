import React from 'react';
export function User(go){
    return(
        <>
            <h2>User Commanded</h2>
            <button onClick={go.data}>Click</button>
            
        </>
         
    )
}