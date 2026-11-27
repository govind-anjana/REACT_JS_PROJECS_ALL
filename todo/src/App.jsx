import { useState } from 'react'
import './App.css'
import AddTodo from './component/AddTodo'
import Todos from './component/Todos'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
      <h1>Mange The Doto List in react js</h1>
    <AddTodo/>
    <Todos/>
      </div>
    </>
  )
}

export default App
