import React, { useState } from 'react';
function Login(){
    const [name,setname]=useState('');
    
    function submit(e){
        e.preventDefault();
        console.log(name);
        
    }

return(
    <>
        <div className='h-screen flex justify-center items-center'>
    <div className='bg-gray-400'>
        <h1>Jai Shree Ram</h1>
        <form onSubmit={submit}>
        <input type="text"  onChange={(e)=>setname(e.target.value)}/><br/>        
        
        <h1>{name}</h1>
        <button>Click</button>
        </form>
    </div>
    </div>
    </>
)
}
export default Login