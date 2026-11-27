import React, { useEffect, useState } from 'react'
function Page(){
    const [cur1,setcur1]=useState('Usa');  
    const [num1,setnum1]=useState()
    const [num2,setnum2]=useState()
    const [cur2,setcur2]=useState('Ind');  
    const [add,setadd]=useState();
    
    function Submit(e){
        e.preventDefault()
        window.localStorage.setItem("user",num1*num2)
        setadd(num1*num2);     
    }
    useEffect(()=>{
       
    },[num1])
    const users= window.localStorage.getItem('user');
    return(
        <>
           <div className='h-screen bg-blue-300 flex justify-center items-center'>
           <div className='w-[45%] rounded-2xl  border-lg border-white border-4 p-8 text-4xl'>
            <h1 className='text-white text-center'>Jai Shree Ram</h1>
            <form onSubmit={Submit}>
            <div className='bg-white text-3xl font-sans font-semibold text-black rounded-xl shadow-md shadow-black'>
        <table width='95%' align='center'  cellPadding='6' border={4}>
            <tbody>
                <tr className='text-gray-400'>
                    <td width='67%'>From</td>
                    <td style={{textAlign:'end'}}>Currency Type</td>
                </tr>
                <tr className='text-black'>
                <td><input type="number" onChange={(e)=>setnum1(e.target.value)}  placeholder='0'/></td>
                <td style={{textAlign:'end'}}>
                <select  className="w-2/4 bg-slate-200 rounded-xl" onClick={(e)=>setcur1(e.target.value)}>
                    <option>Ind</option>
                    <option>Pak</option>
                    <option>Ban</option>
                    <option>Jan</option>
                    <option selected>Usa</option>
                </select>
            </td>
                </tr>
            </tbody>
        </table>
            </div>
        
            <div className='bg-white text-3xl font-sans font-semibold text-black rounded-xl mt-8 shadow-md shadow-black'>
        <table width='95%' align='center'  cellPadding='6' border={4}>
            <tbody>
                <tr className='text-gray-400'>
                    <td width='67%'>To:</td>
                    <td style={{textAlign:'end'}}>Currency Type</td>
                </tr>
                <tr className='text-black'>
                <td><input type="number"  placeholder='0' onChange={(e)=>setnum2(e.target.value)}/></td>
                <td style={{textAlign:'end'}}>
                <select  className="w-2/4 bg-slate-200 rounded-xl" onChange={(e)=>setcur2(e.target.value)}>
                    <option selected>Ind</option>
                    <option>Pak</option>
                    <option>Ban</option>
                    <option>Jan</option>
                    <option>Usa</option>
                </select>
            </td>
                </tr>
            </tbody>
        </table>
            </div>
        
            <div className='cursor-pointer bg-blue-500 text-3xl font-sans font-semibold text-black rounded-xl mt-8 shadow-md shadow-black'>
                <p className='text-center py-7'><button className='border-none'>Convert {cur1} to {cur2}</button></p>
               {add},{users}
            </div> 
            </form>
           </div>
           </div>
        </>
    )
}
export default Page