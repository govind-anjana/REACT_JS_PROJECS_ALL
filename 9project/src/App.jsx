import React from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import Login from './Login';
import Todolist from './todo/Todolist';
function App() {
   
  return( 
    <React.Fragment > 
     <div className='bg-indigo-600 w-full h-screen flex flex-wrap justify-center items-center'>
     <Todolist/>
     {/* <Login/> */}
     </div>
    </React.Fragment>
  )
}
export default App
