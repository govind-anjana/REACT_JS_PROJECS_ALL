import React,{useCallback, useEffect, useState} from 'react'

function Govind(){
    const [pass,setpass]=useState()
    const [range,setrange]=useState(8)
    const [num,setnum]=useState(false)
   // console.log(range);
    function copy(){
        window.navigator.clipboard.writeText(pass);
    }
    const passwodgenetor=useCallback(()=>{
        
        let pass=""
        let str="QWERTYUIOPASDFGHJKLZXCVNMqwertyuiopsdfghjklxcvnm";
        if(num) str+='1234567890'; 
        for(let i=0;i<range;i++){
           let char=Math.floor(Math.random()*str.length+1);
             pass+=str.charAt(char);
            }
            setpass(pass)
         
        

    },[range,num,setpass])
    useEffect(()=>{
        passwodgenetor()
    },[range,num])
    return(
        <>
            <div className="h-screen bg-green-500 flex justify-center items-center">
        <div className="p-4 bg-gray-600 w-[40%] rounded-2xl shadow-xl shadow-red-500">
            <input type="text" readOnly value={pass} className="w-[80%] text-3xl p-1 outline-none rounded"/>
            <button onClick={copy} className="bg-blue-500 text-white text-3xl p-1 rounded" >Copy</button> 
            <div className='text-2xl text-white font-bold mt-2 flex'>
                <input type='range' onChange={(e)=>setrange(e.target.value)}/> Length ({range})
                  <div className='ml-6'><input type="checkbox" onClick={()=>setnum((prew)=>!prew)}className='w-[20px] h-[20px] '/> Number</div>
                  <div className='ml-6'><input type="checkbox" className='w-[20px] h-[20px] '/> Charactor</div>
            </div>
        </div>
            </div>
        </>

    )
}
export default Govind