import React from 'react';
import { useSelector } from 'react-redux';
 function Navbar() {
  const {card}=useSelector((state)=>state.card)
  // console.log(selecter);
  
 const  mystyle={
    color:'red',
    fontSize:'25px',
    cursor:'pointer'
   }
  return (
    <>
      <header style={{backgroundColor:'black',display:'flex',justifyContent:'space-between', padding:'10px'}}>
        <div style={mystyle}>Home</div>
        <div style={mystyle}>Card({card.length})</div>
      </header>
    </>
  )
}
export default Navbar