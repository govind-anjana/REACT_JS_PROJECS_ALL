import { useState } from 'react'
import {BrowserRouter,Route,Routes} from 'react-router-dom'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navlink from './header/Navlink'
import Movie from './header/Movie'
import Data from './header/Data'
import Card from './header/Card'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div>
       <BrowserRouter>
      <Navlink/>
       
       <Routes>
      <Route path='/' element={<Movie data={Data}/>}/>
      <Route path='/Card' element={<Card/>}/>
      
    </Routes>
    </BrowserRouter>
    </div>
    </>
  )
 }
export default App
