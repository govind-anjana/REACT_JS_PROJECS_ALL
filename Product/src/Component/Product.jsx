import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import Empty from './Empty';

function Product() {
  const card=useSelector(state=>state.card.card);
let count=0;
let to=0;
  return (
    card.length==0 ?<Empty/>:<div>
    <table className='table'>
    <thead>
      <tr>
        <th>Sr</th>
        <th>Product Name</th>
        <th>Product Price</th>
        <th>Quntity</th>
        <th>Total Price</th>
      </tr>
    </thead>

    {card.map((item)=>{
     to +=+((item.price*item.qnty)-(((item.price*item.qnty)*item.discount)/100)).toFixed(2);
      return ( 
    <tbody key={item.id}>
      <tr>
        <td>{++count}</td>
        <td>{item.title}</td>
        <td>{((item.price)-(((item.price)*item.discount)/100)).toFixed(2)}</td>
        <td>{item.qnty}</td>
        <td>{((item.price*item.qnty)-(((item.price*item.qnty)*item.discount)/100)).toFixed(2)}</td>
      </tr>
    </tbody>
      )
    })}
    <tbody>
      <tr>
        <th colSpan='4' className='text-center'>Net Amount</th>
        <th>{(to).toFixed(2)}</th>
      </tr>
    </tbody>
    </table>
    </div>
    
  )
}

export default Product
