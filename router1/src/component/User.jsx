import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { Cardcontext } from '../Features/ContextProvider'
function User(){
    const {cart}=useContext(Cardcontext)
    return(
        <header className='p-5 text-3xl bg-gray-400 font-bold text-white flex justify-between'>
            <div><Link to="/">Shop</Link></div>
            <div><Link to="/Card">Card{cart.length}</Link></div>
        </header>
    )
}
export default User