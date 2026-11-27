import React, { useState } from 'react'
import YearButton from '../YearButton';
import Sub from '../Sub';
function Paper({name}) {
    const [cource,setCource]=useState('BCA-1');
   const arr={
            bca:['BCA-1','BCA-2','BCA-3'],
            bba:['BBA-1','BBA-2','BCA-3'],
            bsc:['BSC-1','BSC-2','BSC-3'],
            ba:['BA-1','BA-2','BA-3'],
            bcom:['BCom-1','BCom-2','BCom-3']
   }
   function handlebutton(e){
   setCource(e);
   }
  return (
     <div className='cource'>
          {/* <h1>{arr[name]} </h1> */}
          {arr[name].map(e=><button key={e} onClick={()=>handlebutton(e)}>{e}</button>)}
          <Sub subject={cource}/> 
      </div>
  )
}
export default Paper
