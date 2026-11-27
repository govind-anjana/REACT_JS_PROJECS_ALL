import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <>
    <header className='bg-orange-200 w-full flex flex-wrap justify-between px-4 py-3 ' >
    
        <h1 className='text-red-500 font-bold text-4xl cursor-pointer'  >Portfolio</h1>
        <input type="checkbox" className='hidden' id="check"/>
        <label for="check" title="open site menu" className='md:hidden block'><i class="fa fa-bars"></i></label>
        <div id="go" className='text-3xl flex'>
      <Link className='mr-12' to="/">Home</Link> <span class="hide"><label for="check" class="checkbtn"><i style={{fontSize:'24px'}} class='fa'>&#xf057;</i></label></span>
    <Link className='mr-12' to="/About">About</Link>
        <Link className='mr-12' to="/Skill">Skill</Link>
        <Link className='mr-12' to="/Project">Project</Link>
        <Link className='mr-12' to="/Contanct">Contact</Link>
        </div>
        {/* <div className='md:hidden block'>
        <span className='w-8 border-4 bg-black'></span><br/>
        <span className='border-4 bg-black'></span><br/>
        <span className='border-4 bg-black'></span><br/>
        </div> */}
        </header>
    </>
  )
}

export default Navbar
