import { useState } from "react"
import './App.css'
 

function App() {
  const [color,setColor]=useState('black');
   return(
    <>
    <div className="h-screen w-full flex justify-center " style={{backgroundColor:color}}>
      <div><h1 className="text-white text-5xl mt-10 capitalize">background color : {color}</h1></div>
      <div className="block bg-white rounded-xl absolute bottom-10 border-2 p-3 border-white font-semibold">
      <button className="text-white bg-red-500 py-1 rounded-3xl text-xl mr-3 px-4 " onClick={()=>setColor('red')}>Red</button>
      <button className="text-white bg-green-500 py-1 rounded-3xl text-xl mr-3 px-4" onClick={()=>setColor('green')}>Green</button>
      <button className="text-white bg-yellow-500 py-1 rounded-3xl text-xl mr-3 px-4" onClick={()=>setColor('yellow')}>silver</button>
      <button className="text-white bg-pink-500 py-1 rounded-3xl text-xl mr-3 px-4" onClick={()=>setColor('pink')}>Pink</button>
      <button className="text-white bg-blue-500 py-1 rounded-3xl text-xl mr-3 px-4" onClick={()=>setColor('blue')}>Blue</button>
      <button className="text-white bg-orange-500 py-1 rounded-3xl text-xl mr-3 px-4" onClick={()=>setColor('orange')}>Orange</button>
      </div>
    </div>
    </>
   )
}

export default App
