import { useState } from "react";
import Chai from "./Govind.js"
function App() {
  let user="Govind Anjana"
  let [count,setCount]=useState(0);
  function addclick(){
    if(count>=0 && count<20){
    setCount(count+1);
    }
    else{
     
    }  
  }
   function removeclick(){
    if(count>0 && count<=20){
      setCount(count-1);
      }
      else{ 
      }  
    }  
  return (
    <>
    <div style={{color:'red ',display:'grid',placeItems:'center',placeContent:'center',width:'20%'}}>
   <h1> Java Script {user}</h1>
   <h2>Count : {count>0 ? count :0}</h2>
     <button onClick={addclick}>Add Value</button><br/>
     <button onClick={removeclick}>Remove Value</button><br/>
   </div>
   </>
  )
}

export default App;
 <UserContextspro>

       <h1>React With Chai and Share is importent</h1>
      <Login />
      <Profile/>
    </UserContextspro>
