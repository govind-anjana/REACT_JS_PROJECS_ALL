import React from 'react'
import Moviedetails from './Moviedetails';
function Movie({data}){
    
    
    return(
        <>
         <div className='bg-red-500  sm:py-10 p-5'>
       { data.map((items,index)=>
       <Moviedetails key={index} data={items}/>
       )}
       </div>
        </>
    )
}
export default Movie