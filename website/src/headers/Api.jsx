import React, { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

function Api({data}){
    
    //const [price,setprice]=useState(1)
    const [count,setCount]=useState(1);
    const {id}=useParams()
    function order(){
         alert("Order Confirem The Place :name");
         window.location.href='/';
      //  <Meta http-equiv="Refresh" Content='0 URL=http/google'/>
    }
   // console.log(price);
    
    return (
        <div> 
   { data.filter( (items )=> items.id === id ).map((items,index) =>{
      return(
        <div className='flex bg-gray-400 justify-center items-center container h-screen sm:mx-12 absolute top-16 bg-black-500'>
        <div className='bg-black text-white rounded-2xl shadow-lg hover:shadow-red-500 w-auto sm:w-[50%] sm:h-[40%] p-6' >
            <h1 className='text-center text-xl font-bold text-white'>Order Summary</h1>
           
        {/* <p>Deliver To:{items.id}</p> */}
        <div className='sm:flex text-center sm:mt-5'>
            <div>
             <img src={items.img} className='w-[110px] h-[110px] my-3 m-auto rounded-xl shadow-lg' /> 
             
             
            <select className='datalist' onChange={(e)=>setCount(e.target.value)}>
        <option value='1' >Qty: 1</option>
        <option value='2' >Qut: 2</option>
        <option value='3' >Qut: 3</option>
        <option value='4' >Qut: 4</option>
        <option value='5' >Qut: 5</option>
        </select>
        </div>  
        <div className='sm:mx-10 md:text-3xl font-semibold'>
        <p className='leading-10'>{items.company}&nbsp;<span className='text-gray-300'>{items.title}</span></p>
        <p className='text-red-500'> { count*(items.price-((items.price*items.discount)/100).toFixed(0) )  } &nbsp;<span className='text-gray-500 line-through'>{count*items.price}</span>&nbsp;<span className='text-green-500'>{items.discount}% off</span></p>
        <p className='text-blue-500'>Free Dilivery</p>
        </div>

        </div>
        <div className="text-center">
        <button className='uppercase   bg-yellow-300 px-4 py-2 text-lg font-bold  rounded-lg shadow-3xl active:bg-white  active:text-yellow-400' onClick={order}>Order </button>
        </div>
    </div>
    </div>
    ) } ) }
    </div> 
    ) }

export default Api