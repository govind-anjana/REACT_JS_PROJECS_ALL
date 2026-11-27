import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Button,Table } from 'react-bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css';
import User from './User'
function App() {
  const user=["govind",'anjana'];
  const student=[
    {name:'govind',email:'govindanjana@gmail.com',address:[{city:"indian",soon:2021},{city:"indian",soon:2021},{city:"indian",soon:2021}]},
    
    {name:'govind',email:'govindanjana@gmail.com',address:[{city:"indian",soon:2021},{city:"indian",soon:2021},{city:"indian",soon:2021}]},
    
     
  ]
  const users=[
    {name:'Hovind',email:'govindanjana2006@gmail.com'},
    {name:'Hariom',email:'govindanjana2006@gmail.com'},
    {name:'Arjun',email:'govindanjana2006@gmail.com'},
  ]
  const [count, setCount] = useState(0)

  return (
    <>
    <h1 >bootstrap</h1>
    {
      users.map((item)=>
      <User data={item}/>
      )
    }
  
    </>
  )
}

export default App
