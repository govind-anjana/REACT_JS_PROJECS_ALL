import Input from "./component/input"
import styles from './App.module.css'
import AllButton from "./component/AllButton"
import { useState } from "react"
function App() {
  const [num, setnum] = useState("")
const btn=(e)=>{
  if(e=="C"){
    setnum("");
  }
  else if(e=="="){
  const res= eval(num);
      setnum(res);
  }
  else{
   const nums=num+e;
    setnum(nums);
  }

}
  return (
    <div className={styles.main}>
     <Input values={num}></Input>
     <AllButton clicks={btn}></AllButton> 
  
    </div>
  )
}
export default App
