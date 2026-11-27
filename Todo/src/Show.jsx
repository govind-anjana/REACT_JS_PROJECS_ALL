import React, { useEffect } from 'react'

function Show({xyz,handle}) {
    
    console.log({xyz}); 
  return (
    <>
    <div className=''>
     {xyz.map((e)=><div key={e.id} className='border border-primary mt-1 p-1'>&nbsp;  <span className='float-start fs-5'>{e.name}</span><button className='float-end' onClick={()=>handle(e.id)}>Remove</button></div> )} 
     </div>
    </>
  )
}

export default Show
