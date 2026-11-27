import { useState } from 'react';
import Paper from './Paper/Paper';
import './NewClass.css'
const News=()=>
    {
    const [cource,setCource]=useState("bca");
            const subs=["bca","bba","bsc",'bcom',"ba"];
    function handleclick(x){
    setCource(x);
    }
    return(
        <div className='header'>
        <h1 className='h1'>Jai Shree Ram</h1>
        <header>
         {subs.map(e=><button onClick={()=>handleclick(e)}>{e}</button>)}
        </header>
        <Paper name={cource}></Paper>
        
        {/* <div className={style.noactive}>
        <button>BCA-1 Year</button>
        <button>BCA-2 Year</button>
        <button>BCA-3 Year</button>
        </div> */}
        </div>
    )
}
export default News