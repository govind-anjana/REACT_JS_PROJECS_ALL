import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './headers/Home'
import About from './headers/About'
import Card from './headers/Card'
import Api from './headers/Api'
import Content from './headers/Content'
import Navlink from './headers/Navlink'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Data from './headers/Data'
function App() {
  
  return (
    <>
    <div className='bg-amber-500  h-full w-full  top-10'>
        <BrowserRouter>
        
          <Navlink/>
          <Routes>
            <Route path="/" element={<Content/>}/>
            <Route path="/About" element={<About/>}/>
            <Route path="/Card/:id" element={<Card data={Data}/>}/>
            <Route path="/Api/:id" element={<Api data={Data}/> }/>
            <Route path="/Home" element={<Home/>}/>
            
          </Routes>
        </BrowserRouter>
        </div>
    </>
  )
}

export default App
