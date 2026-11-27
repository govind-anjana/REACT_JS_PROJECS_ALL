import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Component/Header'
import Name from './Component/Name'
import Time from './Component/Time'
import Basic from './Basic'
import Name1 from './Component/Name1'
function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
     <center >
     <Name1/>
     {/* <Header></Header>
     <Name></Name>
     <Time></Time>
     <hr/>
     <Basic/> */}
     </center>
    </>
  )
}

export default App
