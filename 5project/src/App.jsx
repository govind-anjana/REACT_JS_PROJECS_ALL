import { useCallback, useEffect, useState ,useRef } from "react"
import Anjana from './Anjana'
function App(){
    const [length,setlength]=useState(8);
    const [numbers,setnumber]=useState(false);
    const [chara,setchara]=useState(false)
    const [password,setpassword]=useState("")
    // const passwordref=useRef(null)
    const grnrad=useCallback(()=>{
        let pass="";
        let str="qwertyuiopasdfghjklzxcvnmQWERTYUIOPASDFGHJKLZXCVNM";
        if(numbers) str +="1234567890";
        if(chara) str+="!@#$%^&*()_+{}|:";
        for(let i=1;i<=length;i++){
          let  char=Math.floor(Math.random()*str.length+1)
         
          pass +=str.charAt(char);
         
        }
        setpassword(pass)
    },[length,numbers,chara,setpassword]);
    
    const govind=useCallback(()=>{
        window.navigator.clipboard.writeText(password)
    },[password])
    useEffect(()=>{
        grnrad()
    },[length,numbers,chara,grnrad])
    return(
        <>
        <Anjana />
        {/* <div className="w-full max-w-xl  mx-auto shadow-md rounded-3xl px-4 py-5 my-20 bg-gray-800 text-orange-500">
        <h2 className="text-3xl text-white text-center">Parsonal Password</h2>
        <div className="flex shadow rounded-lg overflow-hidden  mb-4">
            <input className="outline-none  w-full rounded-lg p-2 text-2xl" type="text" value={password}  readOnly placeholder="Password" />
            <button onClick={govind} className="p-2 bg-blue-500 text-white rounded-xl">Add</button>
        </div>
        <div className="flex text-sm gap-x-3">
        <div className="flex items-center gap-x-1">
            <input className="cursor-pointer" min={3} max={100} value={length} type="range" onChange={(e)=>setlength(e.target.value)} />
            <label>Length{length}</label>
            <input type="checkbox" 
                onChange={()=>{
                    setnumber((prew)=>!prew)
                }}
            /><label>Number</label>
            <input type="checkbox" defaultChecked={numbers}
                onChange={()=>{
                    setchara((prew)=>!prew)
                }}/><label>Charactor</label>
        </div>
        </div>
        </div> */}
    </>
    )
}
export default App