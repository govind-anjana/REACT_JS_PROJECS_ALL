import React from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { increment ,decrement, removeitem} from '../Store/Coslice';
import Empty from './Empty';
// import data from './Data';
function Card() {

    const card=useSelector((state)=>state.card.card);
    const dispatch=useDispatch();
    const my_class={ 
        padding:'20px',
        width:"80%",
        margin:'auto', 
    }
    const img={
      width:'150px',
      height:'150px',
      backgrounSize:'cover',
    }
  return (
    <>
        <div style={my_class}>
        {card.length==0?<Empty/>:
        card.map(e => <div key={e.id} >
        
        <table className='table table-dark table-hover'>
        <tbody>
          <tr>
            <td rowSpan='3' style={{width:'20%'}}><img src={e.img} style={img}/></td>
            <td><h2>{e.title}</h2></td>
          </tr>
          <tr>
            <td><span style={{textDecoration:'line-through',color:'red',fontSize:'19px'}}>{e.price*e.qnty}</span> {e.discount}% &nbsp;<span className='fs-4'>{((e.price*e.qnty)-(((e.price*e.qnty)*e.discount)/100)).toFixed(2)} &#8377;</span></td>
          </tr>
          <tr>
         <td><button type="button" className='btn btn-success fw-bolder' onClick={e.qnty>=1?()=>dispatch(decrement(e)):dispatch(removeitem(e.id))}>-</button> <span className='fs-4 m-3'>{e.qnty} </span> <button type="button" className='btn btn-success fw-bolder' onClick={()=>dispatch(increment(e))}>+</button></td>
          </tr>
          </tbody>
        </table>
        </div>
        )}
        </div>
    </>
  )
}

export default Card
