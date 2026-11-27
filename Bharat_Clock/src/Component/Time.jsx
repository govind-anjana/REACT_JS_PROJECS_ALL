import React, { useEffect, useState } from 'react'

function Time() {
  const [times ,setTime]=useState(new Date());
  // useEffect(()=>{
  //       const timeid=setInterval(()=>{       
  //         setTime(new Date());
          
  //       },1000);
  //       console.log(times.toLocaleString("default",{month:'long'}));
  //       return ()=>{
  //         clearInterval(timeid);
        
  //       }
  // },[times]);
    // let time=new Date();
  return (
    <p className='text-end'>
      This is Current time {times.toDateString()} - {times .toLocaleTimeString()}
    </p>
  )
}

export default Time
