import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes,Route, Outlet } from 'react-router-dom'
import Header from './navlink/Header'
import Home from './navlink/Home' 
import About from './navlink/About'
import Content from './navlink/Content/'
import Fouter from './Fouter/Fouter'
import Login from './login/Login'
 
function App() {
return (
  <>
  <BrowserRouter>
    <Header/>
    <Routes>
      <Route path="/*" element={<Home/>} />
      <Route path="/About" element={<About/>} />
      <Route path="/Content/:id" element={<Content/>} />
      <Route path="Login" element={<Login/>} />
    </Routes>
    <Outlet/>
    <Fouter/>
  </BrowserRouter>
  </>
)
}
export default App
