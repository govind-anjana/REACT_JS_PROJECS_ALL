import { Fragment, useCallback, useEffect, useRef, useState } from "react";
function Anjana(){
    const [range,setrange]=useState(5)
    const [num,setnum]=useState(false)
    const [pass,setpass]=useState()
   const  uses=useRef('');
    const passwordgenrtor=useCallback(()=>{
       let pass="";
       let str='QWERTYUIOPSDFGHJKLZXCVNM';
        if(num) str+='1234567890';
       for(let i=0;i<range;i++){
       let char=Math.floor(Math.random()*str.length+1);
        pass +=str.charAt(char)
       }  
        setpass(pass)
       
    },[range,num,pass])
    const demo=()=>{  
        //useEffect.current.value='govind'
        // uses.current.focus();
      //   use.current?.setSelctionRange(1,5);
        window.navigator.clipboard.writeText(pass);
  } 
    useEffect(()=>{
        passwordgenrtor()
    },[range,num])
 return(
    <>
    <div className="bg-green-500 w-full h-screen flex justify-center items-center">
        <div className="bg-gray-600 p-4 w-[40%] rounded-xl">
            <input type="text" value={pass}  refs={uses} className="w-[80%] text-3xl outline-none px-4 py-1 rounded-lg"/><button className="bg-blue-500 text-white text-3xl px-4  rounded-lg active:text-red-500 transition  duration-100" onClick={demo}>Copy</button>
            <div className='text-2xl text-white font-bold mt-2 flex'>
                <input type='range' onChange={(e)=>setrange(e.target.value)}/> Length ({range})
                  <div className='ml-6'><input type="checkbox" className='w-[20px] h-[20px] ' onClick={()=>setnum((prew)=>!prew)}/> Number</div>
                  <div className='ml-6'><input type="checkbox" className='w-[20px] h-[20px] '/> Charactor</div>
            </div>
        </div>
    </div>
    </>
 )   
}
export default Anjana