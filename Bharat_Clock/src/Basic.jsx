import React, { useRef, useState } from 'react'
import { useEffect } from 'react';

function Basic() {
    const [count,setCount]=useState(0);
    const [name,setname]=useState("");
    const [show,setshow]=useState(true);
    const [xx,setxx]=useState([]);
    const [color,setColor]=useState("");
    const [search,setSerch]=useState("");
    const [text,setText]=useState("");
    const [word,setWord]=useState();
    const [time,setTime]=useState(new Date());
    
    const ele=useRef();
    function handle(){
      let xx1=ele.current.value;
      setxx([...xx,xx1]);
      ele.current.value="";  
    }
    function deletes(x){
        let ss=xx.filter((item,i)=>i!=x);
        setxx(ss);
    }
    const arra=["Apple","Banna","Car","Pink"];
    const item=arra.filter(it=>it.toLowerCase().includes(search.toLowerCase()))

    function demo(e){
      let c=e.target.value;
      setText(c);
      if(c==""){
        setWord(0);
      } 
      else {
       setWord(c.split(" ").length)

     }
    }
     
    setInterval(()=>{
          setTime(new Date());
        },1000)
         
    
      
      const r=time.getDate()  ;
      return (
    <div>
      <h1>govind</h1>
      <p>Count :{count}</p>
      <button onClick={()=>setCount(count+1)}>Increment</button>
      <button onClick={()=>setCount(count-1)}>Decrement</button>
      <hr/>
      <input type="text" onChange={(e)=>setname(e.target.value)}/>
      <p>Name:{name}</p>
        <p>Character Count:{name.length}</p>
        <hr/>
        <input type="button" value="Show/Hide text" onClick={()=>setshow(!show)}/>
        {show && <p>Show</p>}
        <hr/>
        <input type="text" ref={ele}/><button onClick={handle}>Add</button>

         {xx.map((e,i)=><p>{e}<button onClick={()=>deletes(i)}>Delete</button></p>)}
         <hr/>
         <select onChange={(e)=>setColor(e.target.value)}>
          <option value="red">Red</option>
          <option value="black">black</option>
          <option value="pink">Pink</option>
          <option value="blue">Blue</option>
         </select>
         {color &&<div style={{width:'50px',height:'50px',backgroundColor:color}}></div> }
         <hr/>
         <input type="text" onChange={(e)=>setSerch(e.target.value)}/>
         {item.map(e=><p>{e}</p>)}
         <hr/>
         <input type="text" value={text} onChange={demo}/>
         <h2>Name:{text}</h2>
         <h2>Letter Count:{text.length}</h2>
         <h2>Word Count:{word}</h2>
    <hr/>
    <h1>Date:{r} {time.toLocaleDateString("default",{month:'long'})} {time.getFullYear()} {time.toLocaleDateString("default",{weekday:'long'})}</h1>
      <h2>{time.toLocaleTimeString()}</h2>
    </div>
  )
}

export default Basic
