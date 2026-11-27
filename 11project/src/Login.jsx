import { useState } from "react"

function Login(){
    const [name,setname]=useState("");
    const [nameErr,setnameErr]=useState(false);
    const [pass,setpass]=useState("");
    const [passErr,setpassErr]=useState(false);
    function check(e){
        if(name.length<3 || pass.length<3){
            alert("Wrong");
        }
        else {
            alert("yes")
        }
         e.preventDefault();

    }
    function getvalue(e){
        let item=e.target.value;
         if(item.length<3){
            setnameErr(true);
         }
         else {
            setnameErr(false);
         }
         setname(item);
    }
    function getpass(e){
        let item=e.target.value;
         if(item.length<3){
            setpassErr(true);
         }
         else {
            setpassErr(false);
         }
         setpass(item);
    }
    return(
        <div>
            <form onSubmit={check}>
                <input type="text" placeholder="Enter The User name" onChange={getvalue}/>{nameErr?'User Not valid':''}<br/>
                <input type="password" placeholder="Enter The password" onChange={getpass}/>{passErr?'password Not valid':''}<br/>
                <button>Click</button>
            </form>
        </div>
    )
}
export default Login