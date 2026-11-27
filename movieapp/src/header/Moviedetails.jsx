import React, { useState } from 'react'

function Moviedetails({data}){
    const [count,setcount]=useState(0);
    const [cart,setcart]=useState(0);
    const [btn,setbtn]=useState(false)
    function incree(){
         if(count<5) {
            setcount(count+0.5)
         }
    }
    function dre(){
         if(count>0) {
            setcount(count-1)
         }
    }
     
    return(
        <>
      
         <div className='relative bg-pink-300 md:flex my-20 m-auto md:w-[50%] p-4 rounded-lg' >
         <div  className='md:mr-10 overflow:hidden '>
            <img src={data.img} className='md:w-[220px] h-[290px] hover:duration-700 hover:scale-105 rounded-3xl'/>
         </div>
            <div className='font-bold md:pt-5'>
            <p className='sm:text-xl'>{data.name}</p>
            <p className='md:mt-10 text-lg text-white'>{data.fname}</p>
            <p className='md:mt-4 text-xl font-mono'> {data.rs}</p>
            <div className='absolute bottom-8 md:flex justify-between sm:w-[66%] w-full p-2' >
                <div>{data.share}</div>
                <div className='cursor-pointer'><span className='text-2xl text-white' onClick={()=>dre()}>-</span> <i class="fa fa-star" style={{color:'orange',fontSize:'30px'}}></i>
                <span onClick={()=>incree()} className='text-2xl text-white'>+</span>
                </div>
                <div>{count}</div> 
                <div>{ btn ? <button onClick={()=>setbtn(false)} className='bg-black px-3 py-1 text-white mr-5'>Unfavorite-btn</button>: <button onClick={()=>setbtn(true)} className='bg-white px-3 py-1 mr-5'>Favorite-btn</button> }
                <button onClick={()=>setcart(cart+1)} className='bg-red-600 px-3 py-1 text-white'>Add to Cart</button></div>
            </div>
            </div>
         </div>
       
        </>
    )
}
export default Moviedetails