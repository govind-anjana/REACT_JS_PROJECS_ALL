import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Chai from './Chai.jsx'
import Count from './Count.jsx'

function App() {
  const [count, setCount] = useState(0)
let my={
  user:"Anjana",
  aad:"Mahuwi"
} 
let gov={
  user:"govind",
  aad:"Mahuwi"
}
  return (
    <>
   <h1 className='bg-red-400 p-4 text-white rounded-xl'>Tailwin govind</h1>
    <h2>Hellow Govind Anjana</h2>
   <Chai username="hariom" neww={gov}/>
   <Count />
    </>
  )
}

export default App
