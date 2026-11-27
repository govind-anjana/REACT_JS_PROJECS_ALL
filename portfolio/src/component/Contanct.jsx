import React from 'react'
// import { FaWhatsapp,  } from 'react-icons/fa6'
import { FaHome,FaPhone } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
function Contanct() {
  return (
    <>
      <section>
      <h1 id="About" className='bg-black text-3xl text-white text-center p-5'>Contact Us</h1>
        <div className='rows md:flex justify-around p-6 bg-black '>
        <div className='contact-info '>
        <div className='p-3'>
            <h1 className='text-2xl mt-2 bg-white float-left rounded-full p-3'><FaHome /></h1>
            <div className='inline-block pl-4'>
            <p className='text-2xl text-emerald-500'>Address</p>
            <span className='text-white'>4671 Sugar Rood,<br/>Mandsaur,Madhy Predesh<br/>458990</span>
            </div>
        </div>
        <div className=' p-3'>
        <h1 className='text-2xl mt-2 bg-white float-left rounded-full p-3'><FaPhone /></h1>
            <div className='inline-block px-4'>
            <p className='text-2xl text-emerald-500'>Phone</p>
            <span class="text-white">91+8871100502</span>
            </div>
        </div><br/>
        <div className='p-2'>
        <h1 className='text-2xl mt-2 bg-white float-left rounded-full p-3'><MdEmail /></h1>
            <div className='inline-block px-2'>
            <p className='text-2xl text-emerald-500'>Email</p>
            <span class="text-white">govindanjana2004@gmail.com</span>
            </div>
        </div><br/>
        </div>
        <div className=' bg-slate-500 p-10 rounded-2xl md:w-96'>
          <h1 className='text-2xl font-bold'>Send Message</h1>
          <input type="text" required className='min-w-full outline-none text-white capitalize border-b-2 border-b-black p-1 bg-transparent mt-5' placeholder='Full Name'/> <br/>
          <input type="text" required className='min-w-full outline-none text-white capitalize  border-b-2  border-b-black p-1 bg-transparent mt-5' placeholder='Email'/> <br/>
          <input type="text" required className='min-w-full outline-none text-white capitalize  border-b-2 h-16  border-b-black p-1 bg-transparent mt-5' placeholder='Type Your Message'/><br/><br/>
          <button className='py-2 min-w-full text-2xl text-white rounded-xl bg-cyan-300'>Send</button> 
        </div>
        </div>
      </section>
    </>
  )
}

export default Contanct
