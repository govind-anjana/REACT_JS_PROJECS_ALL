import { Fragment, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import User from './User'
function App() {
  const [count, setCount] = useState(0)

   
  const aa={name:'govind',
    ad:'mahuwi'
  }
  const ai={name:'hariom',
    ad:'mahuwi'
  }

  return (
    <>
       <h1>Govind anjana</h1>
       <User users='govind' an={aa}/>
       <User users='Hariom' an={aa}/>
    </>
  )
}
export default App
