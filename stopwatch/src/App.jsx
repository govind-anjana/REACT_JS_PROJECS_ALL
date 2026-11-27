import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [time, setime] = useState(0)
  const [runing, setruning] = useState(false)

  useEffect(() => {
    let interval;
    if (runing) {
      interval = setInterval(() => { setime((prev) => prev + 10) }, 100);
    }
    else if (!runing) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [runing])

  return (
    <div className='max-h-xl flex flex-col items-center justify-center py-6'>
      <h1 className='text-3xl mt-20 space-y-4'>Stop Watch</h1>
      <span className='text-3xl text-white'>
        {("0" + Math.floor((time / 60000) % 60)).slice(-2)}:
        {("0" + Math.floor(time / 1000) % 60).slice(-2)}:
        {("0" + (time / 10) % 100).slice(-2)}

      </span>

      <div className='w-1/4 flex flex-row justify-between mt-10'>
        {runing ?
          <button className='bg-black  text-white text-4xl px-2 py-1 rounded-2xl' onClick={() => { setruning(false) }}>Stop</button> :
          <button className='bg-black   text-white text-4xl px-2 py-1 rounded-2xl' onClick={() => { setruning(true) }}>Start</button>}
        <button className='bg-black text-white text-4xl px-2 py-1 rounded-2xl' onClick={() => { setime(0) }}>Reset</button>
      </div>
    </div>
  )
}

export default App
