import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './component/Header';
import Footer from './component/Footer';
import Sidebar from './component/Sidebar';
import Form from './component/Form';
import AllItem from './component/AllItem';
import ContextProvider from './store/Createcontests';
// import ErroMeg from './component/ErroMeg';
function App() {
  const [Show,setshow]=useState("Home")
  return (
    <ContextProvider>

    <div className='main'>
    <Sidebar Show={Show} setshow={setshow}></Sidebar>
    <div className='inner'>
      <Header></Header>
      {(Show=="Home")? <AllItem></AllItem> : <Form></Form>}
      <Footer></Footer>
    </div>
    </div>
    </ContextProvider>
  )
}

export default App
