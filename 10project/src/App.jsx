import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {User} from './User';
import Api from './Api'
import Form from './Form'
import ClassComponent from './ClassComponet';
import Profile from './Profile';
function App() {
  const [count, setCount] = useState(0)

  function getdate(){
   alert("User");
  }
  return (
     <div>
      <h1>Form</h1>
      <User data={getdate}/>
      <Profile />
      {/* <Form></Form> */}
      {/* <Api/> */}
      {/* <Mains/> */}
      {/* <ClassComponent /> */}
     </div>
  )
}
  function Mains(){
    return (
      <h1>Function Component</h1>
    )
  }
export default App