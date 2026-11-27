import { useState } from "react"

function Profile(){
    const [name,setname]=useState("");
    const [pass,setpass]=useState("");
    const [nameErr,setsnameErr]=useState(false);
    const [passErr,setpassErr]=useState(false);
    function demo(e){
         e.preventDefault();
          if(name.length<3 || pass.length<3){
            alert("Type of Wrong value");
          }
          else {
            alert("Good value");
          }
    }
    function gettext(e){
       let go=e.target.value;
        if(go.length<3){
            setsnameErr(true);
        }
        else {
            setsnameErr(false);
        }
        setname(go);
    }
    function getpass(e){
       let go=e.target.value;
        if(go.length<3){
            setpassErr(true);
        }
        else {
            setpassErr(false);
        }
        setpass(go);
    }
         
    return(
        <div>
        
            <form onSubmit={demo}>
            <input type="text" onChange={gettext} />{nameErr?"User Not Valid":""}
            <br/>
            <input type="text" onChange={getpass}/>{passErr?"User Not Valid":""}
            <br/>
            <button>Submit</button>
        </form>
        </div>
    )
}
export default Profile
