import { useState,Link } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import User from './component/User'
import About from './component/About'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Home from './component/Home'
import Card from './component/Card'
import Data from './component/Data'
import Footer from './component/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
    <User/>
      <Routes>
        <Route path="/" element={<Home/>}/> 
        <Route path="/card" element={<Card/>}/>
        {/* <Route path="/Card/:id" element={<Card data={Data}/>}/> */}
      </Routes>
         <Footer/>
    </BrowserRouter> 
    
    </>
  )
}

export default App
