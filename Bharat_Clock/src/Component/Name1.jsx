import { useEffect, useRef } from "react";
import { useState } from "react"

function Name1(){
    
    const [name,setName]=useState("");
    const [name11,setName1]=useState("");
    const [name2,setName2]=useState("");
    const [name3,setName3]=useState("");
    const [name4,setName4]=useState("");
    const c1=useRef();
    const c22=useRef();
    // const c2=useRef();
    // const c3=useRef();


    useEffect(() => {  
        setName3(name+" "+name11+" "+name2);
    },[name,name11,name2]);
    function demo(){
        let c2=c1.current.value;
        let c3=c22.current.value;
        setName4(c2+"-"+c3);
    //     // setName3(name+" "+name1+" "+name2);
    }
    return(
        <>
         
        <input type="text"  onChange={(e)=>setName(e.target.value)}/>
        <input type="text" onChange={(e)=>setName1(e.target.value)}/>
        <input type="text" onChange={(e)=>setName2(e.target.value)}/>
        {/* <button onClick={Demo}>Click</button> */}
        <h1>Name :{name3}</h1>
        <input type="text" ref={c1} onKeyUp={demo}/>
        <input type="text" ref={c22} onKeyUp={demo}/>
        {/* <button onClick={demo}>Click</button> */}
        <h1>Name :{name4}</h1>
        </>
    )
}
export default Name1