import React, { Component, useState } from "react";
function Api(){
    const [data,setdata]=useState(true);
     
    return(
        <>
        {
            data ? "Hello World":null
        }
        
       <button onClick={()=>setdata(!data)}>Toggle</button>
       
        </>
    )
}
export default Api
// class Api extends Component{
//     render() {
//         return(
//             <>
//                 Class 
//             </>
//         )
//     }
    
// }