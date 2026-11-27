
import React from "react";
import Login from './Pages/LoginPage/LoginPageUi'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Signup from './Pages/SignUp/SignUpPage'

function App() {

  return (
   <>
     <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
   </>
  )
}

export default App
