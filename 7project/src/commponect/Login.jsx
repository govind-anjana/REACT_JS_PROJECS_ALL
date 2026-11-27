import React, { useContext, useState } from "react";
import UserConext from "../context/UserContext";
function Login(){
    const [username,setUsername]=useState("");
    const [pass,setPass]=useState("")
    const {setUser}=useContext(UserConext)
    const handleSubmit=(e)=>{
        e.preventDefault()
        setUser({username,pass})
    }
    return(
        <div>
            <h2>Login</h2>
            <input type="text"
            value={username}
            onChange={(e)=>setUsername(e.target.value)} placeholder="UserName"/>
            <input type="text"
             value={pass}
            onChange={(e)=>setPass(e.target.value)} placeholder="Password"/>
            <br/><br/>
            <button onClick={handleSubmit}>Submit</button><br/><br/>
        </div>
    )
}
export default Login;