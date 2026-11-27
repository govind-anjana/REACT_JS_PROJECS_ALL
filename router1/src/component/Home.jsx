import React, { useContext } from 'react'
import Data from './Data'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import ContextProvider, { Cardcontext } from '../Features/ContextProvider'
function Home(){
   const {dispatch}= useContext(Cardcontext)
    return(
        <>
            <div className='w-full bg-black p-10 grid md:grid-cols-5 gap-7'>
            {Data.map((item,index)=>{
                return(
            <div key={index} className='border-[2px] bg-white border-black shadow-md shadow-red-500 p-4 font-bold rounded-2xl'>
                <img src={item.img} className='md:w-[20vw] w-full h-[30vh] rounded-xl'/>
                <p>{item.company}</p>
                <h2 className='text-3xl'>{item.price}</h2>
                <button onClick={()=>dispatch({type:"Add",data:item})} className='px-5 py-1 text-2xl bg-gray-400 rounded-lg float-right hover:text-red-500'>Add to Card</button> 
            </div>
           ) })}
            
            
            </div>
        </>
    )
}
export default Home