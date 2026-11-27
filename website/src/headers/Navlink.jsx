import React, { useState } from 'react'
import { Link } from 'react-router-dom'
 
function Header(){
    const [count ,setcount]=useState('')
    const [dates ,setdate]=useState('')
function nows(){

   const date=new Date();
     setcount(date.toLocaleTimeString()); 
     setdate(date.toLocaleDateString())
    
    
}
    setInterval(nows,100)

    return (
        <>
    <header> 
        <div className='footer fixed p-1 w-full z-20 bg-white text-black text-2xl bolded block' >
        
             <h1 className='text-center'>{count}&nbsp;&nbsp;&nbsp;&nbsp;{dates}</h1>
        </div>
        </header>
        <div className='flex justify-between w-full bg-black text-white fixed
         text-2xl p-2 rounded-lg z-10 top-10'>
        <div className='pl-20'> 
        <Link to="/" className='active:text-purple-500'>Home</Link>
        </div>
        <div className='justify-between mr-20 hidden sm:block'>
        <Link to="/About" className='pr-20 active:text-purple-500 transition hover:duration-700'>About</Link>
        <Link to="/Card" className='pr-20 active:text-purple-500'>Card</Link>
        <Link to="/Api" className='pr-20 active:text-purple-500'>API</Link>
        <Link to="/Home" className='pr-20 active:text-purple-500'>Content</Link>
         
        </div>
        </div>
         
        </>
    )
}
export default Header