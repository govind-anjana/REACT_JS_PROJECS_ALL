import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Data from './Data'
function Content(){
  
    return (
        
        <div className='p-10'>
            <div className='grid gap-4 sm:grid-cols-3 direction-colums bg-pink-200 py-20 px-20 border-white relative'>

        {
            Data.map((item) => 
                

            <div className='ml-14 mb-10 bg-white shadow-2xl rounded-2xl shadow-silver-500 w-[300px] h-[400px] cursor-pointer p-1 block'>
            <Link to={`Card/${item.id}`}> 
                <img src={item.img} className='mx-auto bg-cover w-[220px] h-[300px] rounded-3xl  p-3 hover:scale-105 hover:duration-700'/>
                </Link>
                <div className='ml-2' >
                <p className='font-bold-lg text-xl inline'>{item.company}</p>  <span className='ml-2'> {item.title}</span>
                <hr className='bg-black'/>
                <p className='font-bold text-2xl'><span className='text-green-500'>{item.discount}% off</span> <span className='line-through text-gray-500'>{item.price}</span>
                &nbsp;&nbsp;&#8377;{
                 item.price-((item.price*item.discount)/100).toFixed(0)
                }
                
                 </p></div>
                  <Link to={`Card/${item.id}`}>   
                  <button className='w-full bg-yellow-500 text-white font-bold text-2xl px-3 rounded-3xl'>Details</button></Link>
                {/* <Link to='/Card/1/20000' ><button className='border p-2 bg-black text-white rounded-2xl font-bold cursor-pointer absolute left-0 bottom-0 text-2xl'>But Now</button></Link> */}
             </div>
             
            ) }

            </div>
        </div>
    )
}
export default Content