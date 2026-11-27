import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import "bootstrap/dist/css/bootstrap.min.css";
import Header from './Component/Header';
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import Home from './Component/Home';
import Product from './Component/Product'
import Card from './Component/Card';
import Login from './Component/Login';
import Footer from './Component/Footer';

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
    <Header></Header>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/product" element={<Product/>}/>
      <Route path="/card" element={<Card/>} />
      <Route path="/login" element={<Login />} />
    </Routes>
    <Footer/>
    </BrowserRouter>
     {/* <h1>govdin</h1> */}
    </>
  )
}

export default App
