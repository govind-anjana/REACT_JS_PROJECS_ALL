import { useState } from "react"
import Item from "./Item"
function Allitem({item}){
    const [color,setColor]=useState([]);
    const clickevent =(e,event)=>{
    let newa=[...color,e];
     setColor(newa);         
    }
    return (  
        <ul className="list-group p">
        {item.map(e =><Item key={e} data={e} boll={color.includes(e)} addClick={(event)=>clickevent(e,event)}></Item>)}
      </ul> 
    )
}
export default Allitem