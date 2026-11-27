import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'
import "bootstrap/dist/css/bootstrap.min.css";
import styles from './App.module.css';
import Allitem from './component/Allitem';
import TextAdd from './component/TextAdd';
function App() {
  const [arr, setarr] = useState([]);
  const item =(e)=>{   
 if(e.key=="Enter"){ 
   let newitem=e.target.value;
   e.target.value="";
    setarr([...arr,newitem]);
 }
}
  // const arr=["Apple","Orange","Banana","Kiwi","xyz"];
  return (
    <div className={styles.header}>
    <h3>Govind Anjana</h3> 
     <TextAdd it={item}></TextAdd>
    <Allitem item={arr}></Allitem>
    </div>
  )
}
export default App