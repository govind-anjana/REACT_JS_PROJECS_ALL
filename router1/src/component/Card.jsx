import React, { useContext, useState } from "react";
import { useParams } from "react-router-dom";
import { Cardcontext } from "../Features/ContextProvider";
function Card(){
    let [count,setcount]=useState(1)  
    let [pri,setpri]=useState('')  
    let s=0;
    const {cart}=useContext(Cardcontext) 
    // const {id}=useParams()
    let pr;
    return(
        <>
            <div className="bg-red-400 grid md:grid-cols-12 gap-3 m-2">
            <div className="col-span-7 border-4 border-slate-900">
            <h1>logo</h1>
            {cart.map((p,index)=>{
                function add(){
            if(count>=0  && count<10)setcount(count+1)
                else alert('Stock Not Available');
    }
    function dic(){
            if(count>1  && count<10+1)setcount(count-1)
    }
    let [count,setcount]=useState(1)  
                return(
                    <div key={index} className="bg-gray-500 text-red-600 p-3" >   
                    <table cellspacing='4px' cellPadding='4px' width="90%" bgcolor="pink"  border="3px" align="center" className="text-2xl border-8 border-orange-500">
                        <tbody>
                            <tr>
                                <td rowSpan='4'><img src={p.img} className="w-[150px] h-[150px]"/></td>
                                <td><p className="text-3xl">{p.company}</p></td>
                            </tr>
                        <tr>
                        <td>{p.title}</td>
                        </tr>
                        <tr>
                        <td>{pr=p.price*count}</td>
                        </tr>
                        <tr>
                        <td><div className="inline"><button className="mx-3" onClick={dic}>Dicrement</button>{count}<button className="mx-3" onClick={add}>Add</button></div><div className="float-right"><button className="py-1 px-4 bg-indigo-500 text-white rounded-xl">Card</button>
                        <button className="mx-7 py-1 px-4 bg-indigo-500 text-white rounded-xl">Remove</button></div>
                        </td>
                        </tr>
                      </tbody>
                    </table>
                 </div>
                )    
            })}
            </div>
            <div className="col-span-5 border-2 border-white text-white bg-black text-2xl">
                <table width="100%" cellpadding="2px"  cellSpacing='3px'>
                    <tbody>
                    <tr>
                    <th>Sr.no</th>
                    <th>Product Name</th>
                    <th>Product Price</th>
                    </tr>
                    {cart.map((p,index) =>{               
                        s+=pr;
                        return(
                        <tr key={index}>
                            <th>{index+1}</th>
                            <th>{p.company}</th>
                            <th>{pr}</th>
                        </tr>
                    )})}
                        <tr className="text-green-500">
                            <th colSpan={2}>Total</th>
                            <th>{s}</th>
                        </tr>
                    </tbody>
                </table>
            </div>
            </div>
        </>
    )
    
    
}
export default Card