import React, { useState ,useEffect} from "react";
function From(){
    const [name,setname]=useState("");
    const [option,setoption]=useState(false);
    const [check,setcheck]=useState("");
    
    function demo(e){
        e.preventDefault();
        console.log(name);
        console.log(option);
        console.log(check);
    }
    return(
        <div className="bg-silver">
        <form onSubmit={demo}>
            <input type="text"  placeholder="Enter The Name" value={name} onChange={(e)=>setname(e.target.value)}/><br/>
            <select onChange={(e)=>setoption(e.target.value)}>
                <option>Select Option</option>
                <option>India</option>
                <option>Gavaliyar</option>
                <option>Pakishtan</option>
            </select>
            <br/><br/>
            <input type="checkbox" onChange={(e)=>setcheck(e.target.checked)} /><span>Accept terms Conditions</span>
            <button>Submit</button>
        </form>
        </div>
    )
}
export default From