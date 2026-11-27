import react from 'react'
import { useSelector } from 'react-redux'
import {Link} from 'react-router-dom'
function Navbar(){
    const {card}=useSelector((state)=>state.card)
    // console.log(card.length);
    
    return(
        <>
            <div className='p-5 bg-black text-white flex justify-between text-3xl'>
        <div><Link to="">Home</Link></div>
        <div><Link to="Card">Card({card.length})</Link></div>
               
        </div>

        </>
    )
}
export default Navbar