import { useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { useDispatch, useSelector } from 'react-redux';
import { decrement, incerement,addbtn ,subbtn,hi} from './store/CounterSlice';

function App() {
  const [count, setCount] = useState(0)
  const value=useRef();
  const actions=useSelector(state=>state.value);
  const actionss=useSelector(state=>state.privecy);
  console.log(actionss)
  const dispatchs=useDispatch();
  function handleadd(){
   let xx=value.current.value;
   dispatchs(addbtn(xx))
   value.current.value="";
  }
  function handlesub(){
   let xx=value.current.value;
   dispatchs(subbtn(xx))
   value.current.value="";
  }
  function toggle(){
    dispatchs(hi())
  }
  return (
    <div className="main">
      {actionss?<h1>Hidden value</h1>:<h1>Counter:{actions}</h1>}
      <div>
      <button className='btn btn-primary' onClick={()=>dispatchs(incerement())}>+1</button><button className='btn btn-success' onClick={()=>dispatchs(decrement())}>-1</button><button className='btn btn-info' onClick={toggle}>Toggle Button</button>
      </div><br/>
      <div className='x'>
      <input type="text" ref={value}/><button className='btn btn-primary' onClick={handleadd}>Add</button>
      <button className='btn btn-danger' onClick={handlesub}>Subbtn</button>
      </div>
       
    </div>
  )
}

export default App
