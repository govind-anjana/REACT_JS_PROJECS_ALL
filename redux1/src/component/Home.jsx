import React from 'react'
// import {addCard} from '../'
// import {  } from "";
// import { addCart } from "../feature/createSlice";
import { addCard } from '../feature/CreateStorejs';
import { useSelector,useDispatch} from 'react-redux'
function Home() {

  const selecter=useSelector((item)=>item.card.item);
  const dispatch=useDispatch();

  console.log(selecter);
  
     const mystyle={
        width:'80%',
        margin:'auto',
        border:'2px solid red',
        display:'grid',
        gridTemplateColumns:'repeat(3,auto)',
        gap:'20px',
        boxSizing:'border-box'
     }
    const img={
        width:'80%',
        height:'300px',
        
     }
  return ( 
    <>
      <section>
     <h1>ff</h1>
        <div style={mystyle}>
    {selecter.map((item,index)=>{
        return(
        <div key={index} style={{border:'2px solid black',padding:'10px'}}>
        <img src={item.img} style={img}/><br/>
        <span>{item.company}</span>
        <span style={{float:'right'}}>{item.price}</span>
        <br/>
        <button style={{backgroundColor:'black',width:'100%',color:'white',padding:'5px', textAlign:'center'}} onClick={()=>dispatch(addCard(item))}> Buy</button>
            </div>
        )
    })}
        </div>
      </section>
    </>
  )
}

export default Home
