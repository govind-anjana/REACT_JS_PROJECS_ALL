import { NavLink } from 'react-router-dom'
import React from 'react'
function Header(){
    return(
        <>
            <div className='bg-gray-500 w-full text-white flex justify-between px-10 text-3xl py-2 font-serif font-bold'>
        <div>Govind Logo</div>
        <div><ul className='flex '>
            <li className='px-4'>
            <NavLink to='/'>Home
            </NavLink> 
            </li>
            <li className='px-4'>
            <NavLink to='About'>About
            </NavLink> 
            </li>
            <li className='px-4'>
            <NavLink to='Content'>Content
            </NavLink> 
            </li>
        </ul></div>
        <div>
            <NavLink to='Login'><button >
                Login
            </button></NavLink>
        </div>
            </div>
        </>
    )
}
export default Header