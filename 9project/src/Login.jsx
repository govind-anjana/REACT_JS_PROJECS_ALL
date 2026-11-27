import React, { useState } from 'react';
function Login(){
    const [user,setuser]=useState("");
    const [pass,setpass]=useState("");
    const [usererr,setusererr]=useState(false);
    const [passerr,setpasserr]=useState(false);
    function submit(){
        if(user.length<3 || pass.length<3){
            alert("Not Valid");
        }
    }
    function username(e){
        let item= e.target.value;
       setuser(item);
       if(item.length<3){
            setusererr(true);
       }
       else{
        setusererr(false);
       }
    }
    function passwords(e){
     let items=e.target.value;
     setpass(items)
      if(items.length<3){
        setpasserr(true);
      }
      else{
        setpasserr(false)
      }
    }
    return(
        <>
        <form onSubmit={submit}>
        <h2>govind Anjana</h2>
        <input type="text" placeholder='Enter Your name' onChange={username}/>
        <br/><br/>
         {
            usererr?<span>User Not Login</span>:""
         }
         <br/><br/>
        <input type="password" placeholder='Enter Your password' onChange={passwords}/>
        <br/><br/>
         {
            passerr?<span>Password Not</span>:""
         } 
         <br/><br/>
        <button>Click</button>
        </form>
</>
    )
}
export default Login