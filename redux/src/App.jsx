import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {useDispatch,useSelector } from 'react-redux'
import { decrement, increment ,num10,rem10} from './feature/counter/CounterSlice'
function App() {
  const count=useSelector((state)=>state.go)
  const dispatch=useDispatch()

  return (
    
    <>
    <header className='text-red-500 text-3xl uppercase'>govind anjana</header>
    <div className='mt-20 text-3xl capitalize border-8 p-10 rounded-3xl' >
    count is : <span className='text-blue-500'>{count}</span><br/><br/><br/>
   <button className='px-3 border-2 border-slate-950 mx-10' onClick={()=>dispatch(increment())}>Add + 1</button>
   <button className='px-3 border-2 border-slate-950 mr-10' onClick={()=>dispatch(decrement())}>Remove - 1  </button>
   <button className='px-3 border-2 border-slate-950 mr-10' onClick={()=>dispatch(num10())}> Add + 10</button>
   <button className='px-3 border-2 border-slate-950 mr-10' onClick={()=>dispatch(rem10())}>Remove -10</button>
</div>
    </>
  )
}
export default App
