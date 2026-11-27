import React from 'react'
import { Link } from 'react-router-dom'
function Navlink(){
    
    
    return(
        <>
        <header className='bg-gradient-to-r from-purple-500 text-white flex text-4xl py-2 justify-between px-10'>
            <Link to='/'>MovieApp</Link>
            <Link to='/Card'>Card</Link>
        </header>
        </>
    )
}
export default Navlink