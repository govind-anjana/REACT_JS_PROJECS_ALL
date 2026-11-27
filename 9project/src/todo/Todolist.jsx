import React  from 'react'
import { useState } from 'react'
 
function Todolist(){
    const [text,settext]=useState()
    function submit(e){
       e.preventDefault()
        const len=text.length;
       if(len>=1){
       const mains=document.getElementById("main")
      const divs=document.createElement('div');
        divs.innerHTML='<input type="checkbox"/>  <input type="text" value=text />';
        divs.className="class1"
        mains.appendChild(divs);
        settext('')
    }
    else{
        alert("Enter The value")
    }
}

    return(
        <>
    
    <main className='  text-3xl p-4 w-[80%]'>
        <h1 className='capitalize text-center p-5'>manage your Todo</h1>
        <input type='text' placeholder='Write Todo' value={text} onChange={(e)=>settext(e.target.value)} className='w-[90%] border-black border-5 p-2 outline-none'/>
        <button className='bg-red-500 px-5 py-2 rounded-xl' onClick={submit}>Add</button>
        <div className='border-3 border-pink-500 m-4' id='main'>

        </div>
    </main>

        </>
    )
}
export default Todolist