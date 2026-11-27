import { useState } from "react"
import Page from './Page'
import Login from './Login'
function App(){
  const [color,setColor]=useState("Hellow User ")
  return (
    <> 
      <Page/> 
{/* //     <div className="w-full max-w-xl mx-auto bg-gray-500 mt-40 p-4 text-center rounded-2xl" style={{backgroundColor:color}}>
// <h1 className="text-3xl text-white m-4">{color}</h1>
// <div className="gap-4">
// <button onClick={()=>setColor("red")}>red</button>
// <button onClick={()=>setColor("pink")}>Pink</button>
// <button onClick={()=>setColor("orange")} >Orange</button>

// </div>
// </div> */}
    </>
  )
}
export default App