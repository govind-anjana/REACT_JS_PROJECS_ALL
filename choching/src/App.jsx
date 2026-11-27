import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [name,setName]=useState("govind")

return(
  <>
  <header className='w-full bg-slate-600 p-5 flex justify-between' >
    <h1 className='text-5xl'>Input Device</h1>
    <input type='checkbox' className='hidden' id='g1'/>
     <div className='cursor-pointer'>
     <label for="g1">
      <h1 className='w-10 border-2 m-3'></h1>
      <h1 className='w-10 border-2 m-3'></h1>
      <h1 className='w-10 border-2 m-3'></h1>
      </label>
     </div>
  </header>

   </>
)
}

export default App
