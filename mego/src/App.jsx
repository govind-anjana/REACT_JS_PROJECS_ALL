import { useState } from 'react'
import './App.css'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Navbar from './component/Navbar'
 import Home from './component/Home'
 import Card from './component/Card'
function App() {
  
  
  return (
    <>
     {/* <h1 className='text-5xl text-red-700 font-bold'>govind</h1> */}
     <BrowserRouter>
     <Navbar/>
      <Routes>
        <Route path="" element={<Home/>}/>
        <Route path="/Card" element={<Card/>}/>
      </Routes>
     </BrowserRouter>
    </>
  )
}

export default App
