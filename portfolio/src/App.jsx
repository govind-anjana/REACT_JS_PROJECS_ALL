import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter,Routes,Route} from 'react-router-dom'
import Navbar from './component/Navbar'
import Home from './component/Home'
import About from './component/About'
import Skill from './component/Skill'
import Project from './component/Project'
import Footer from './component/Footer'
import Contanct from './component/Contanct'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
    <Navbar/>
    {/* <Home/>
    <About/> */}
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/About" element={<About/>}/>
        <Route path="/Skill" element={<Skill/>}/>
        <Route path="/Project" element={<Project/>}/>
        <Route path="/Contanct" element={<Contanct/>}/>
      </Routes>
      <Footer/>
    </BrowserRouter>
    </>
  )
}
export default App
