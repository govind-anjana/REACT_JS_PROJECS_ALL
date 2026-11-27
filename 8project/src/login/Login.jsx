import React, { useState } from 'react'
import { Form } from 'react-router-dom';
function Login(){
    const [number,setNumber]=useState();
    const [numerr,setNumerr]=useState(true);
    const [name,setName]=useState();
    const [nameerr,setnameerr]=useState(true);
    function data(e){
        
        setNumber(e.target.value);
        const len=number.length
        if(len<5)
        {
            setNumerr(false)
        }
        else{
         setNumerr(true)
        }}

        function datas(e){
        setName(e.target.value);
        const names=name.length
        if(names<5)
        {
            setnameerr(false)
        }
        else{
         setnameerr(true)
        }
    }
    function demo(e){
        e.preventDefault();
        if(number.length>5) console.log('data Submit');
        else 
        { alert("not data Submit");
        
        }
    }
    return(
        <div className='h-screen flex justify-center items-center '>
            <div className='bg-gray-400 text-3xl p-3 w-[25%]'>
            <form onSubmit={demo}>
                <h1 className='text-center'>Login Page</h1>
                <label htmlFor='name'>Enter The Name</label><br/>
                <input id='name' type="text" onChange={datas} placeholder="Enter Name" className='text-2xl p-1 outline-none'/><br/>
                   <span className='text-red-500'>{
                        nameerr?"":"Enter 5 Letter"
                    }</span>
                <br/>
                <label htmlFor='name'>Enter The Password</label><br/>
                <input id='name' type="number" onChange={data} placeholder="Enter Name" className='text-2xl p-1 outline-none'/><br/>
                   <span className='text-red-500'>{
                        numerr?"":"Enter 5 Password"
                    }</span>
                <br/>
                <button>Submit</button>
           </form> </div>
        </div>
    )
}
export default Login