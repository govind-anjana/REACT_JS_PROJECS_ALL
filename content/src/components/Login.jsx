import { useContext, useState } from "react"
import UserContexts from "../contexts/UserContexts";

function Login(){
    const [text,settext]=useState();
    const [pass,setpass]=useState();
    const {setUser}=useContext(UserContexts)
    function data(e){
        e.preventDefault()
        setUser({text,pass})
        
    }
    return(
        <div>
            <h1>Login</h1>
            <input type="text" onChange={(e)=>settext(e.target.value)}/>
            <input type="text" onChange={(e)=>setpass(e.target.value)}/>
            <button onClick={data}>Submit</button>
        </div>
    )
}
export default Login