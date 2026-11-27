import React from "react"
import { useDispatch, useSelector } from "react-redux"
import { addCart } from "../feature/Storeslice";
function Home(){
    const items=useSelector((state)=>state.card.item);
    const dispatch=useDispatch();
    console.log(items);   
    return(
        <>
            <div className='flex justify-around p-14 flex-wrap flex-1'>
            {
                items.map((item,index)=>{
                    return( 
                    
                            <div key={index} className='border-4 shadow-2xl rounded-2xl shadow-silver-500 cursor-pointer p-4 flex-2'> 
                            <img src={item.img} className='w-[230px] h-[250px] rounded-3xl  px-3 hover:scale-105 hover:duration-700'/>
                <p className='font-bold text-2xl float-left'>{item.company}</p>
                <p className='font-bold text-md float-right  mr-10'>&#8377;{item.price}</p><br/><br/>
                <button className='border p-1 min-w-full bg-cyan-900 text-white rounded-2xl font-bold cursor-pointer  text-xl' onClick={()=>dispatch(addCart(item))}>Add to Card</button>
             </div>   
                    ) 
                })
            }
             </div>
        </>
    )
}
export default Home