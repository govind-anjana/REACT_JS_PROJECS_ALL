import { useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Show from './Show';

function App() {
  const myclass={
    width:'30%',
    margin:'10% auto',
  }
  const [count, setCount] = useState([]);
  const [name,setName]=useState("");
 const element= useRef();
 function hello(e){
  if(e.key=="Enter"){
    let val=element.current.value;
    setCount([...count,{id:new Date(), name:val}]);
    element.current.value=""; 
  }
 }
// const handleClick =()=>{
//  let val=element.current.value;
//   setCount([...count,{id:new Date(),name:val}]);
//   element.current.value="";
// }
function click(x){
let se=count.filter((item)=>item.id !=x);
//  console.log(se);
 
 setCount(se);
}
  return (
    <div className='border border-primary border-1 p-4' style={myclass} >
    <h1 className='text-center'>Todo List</h1>
    <input type="text" className='w-100' ref={element} onChange={(e)=>{setName(e.target.value)}} onKeyDown={hello}/>
    {/* <button className='btn btn-primary' onClick={handleClick}>Add</button> */}
    <Show xyz={count} handle={click}/>
    </div>
  )
}

export default App
