import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { addCart, getCartTotal, removecard, removeitem } from '../feature/Storeslice';

function Card() {
  const [price,setPrice]=useState(0)
  const [quntity,setQuntity]=useState(0)
  const dispatch=useDispatch()
  const {card}=useSelector((state)=>state.card)

  const handinc=(e)=>{
    dispatch(addCart(e))
  }
const total=()=>{
  let totalprice=0;
  let qn=0;
  card.map((ele)=>{
    qn+=ele.qnty;
    totalprice=ele.price * ele.qnty +totalprice;
  });
  setPrice(totalprice);
  setQuntity(qn);
}
  // console.log(price);
  
  useEffect(()=>{
    total()
  },[total])

  return (
    <>

         <div className=" grid md:grid-cols-12 gap-3 md:m-2">
            <div className="md:col-span-7 col-span-12 border-2 border-slate-900">
            {card.map((p,index)=>{
      {/* console.log(card.qunti) */}
                return(
                    <div key={index} className="bg-gray-500 md:p-3 " >   
                    <table cellspacing='4px' cellPadding='4px' width="100%" bgcolor="white"  border="3px" align="center" className="text-2xl border-8 border-black">
                        <tbody>
                            <tr>
                                <td rowSpan='4'><img src={p.img} className="w-[150px] h-[150px]"/></td>
                                <td><p className="text-3xl">{p.company}</p></td>
                            </tr>
                        <tr>
                        <td>{p.title}</td>
                        </tr>
                        <tr>
                        <td>{p.price*p.qnty}</td>
                        </tr>
                        <tr>
                        <td><div className="inline"><button onClick={p.qnty <=1? ()=>dispatch(removecard(p.id)) : ()=>dispatch(removeitem(p))} className="mx-3" >Dicrement</button>{p.qnty}<button onClick={()=>handinc(p)} className="mx-3">Add</button></div><div className="float-right">
                        <button className="mx-7 py-1 px-4 bg-indigo-500 text-white rounded-xl" onClick={()=>dispatch(removecard(p.id))}>Remove</button></div>
                        </td>
                        </tr>
                      </tbody>
                    </table>
                 </div>
                )    
            })}
            </div>
            <div className="md:col-span-5 col-span-12 border-2 border-white text-white bg-black text-2xl">
                <table width="100%" cellpadding="10px"  cellSpacing='10px'>
                    <tbody>
                    <tr>
                    <th>Total Quntity</th>
                    <th>{quntity}</th>
                    </tr>
                        <tr className="text-green-500">
                            <th>Total Price</th>
                            <th>{price}</th>
                        </tr>
                    </tbody>
                </table>
            </div>
            </div>
    </>
  )
}

export default Card
