import React, { useEffect } from 'react'
import {Link} from 'react-router-dom'
import About from './About';
import Skill from './Skill'
import Project from './Project'
import Contanct from './Contanct';
// import footer from './Footer'
import {FaWhatsapp,FaInstagram,FaGithub} from 'react-icons/fa6'
import { CiLinkedin } from "react-icons/ci";
function Home() {
  return (
  <>
    <div id="Home" className='w-full h-screen bg-slate-600 pt-12'>
    <div className='h-96 flex flex-col justify-center flex-wrap text-xl md:pl-10 p-3' >
        <p className='text-white font-sans text-3xl p-2'>Hello,I Am</p>
        <h1 className='text-5xl text-white let py-2'>Govind Anjana</h1>
        <h2 className='md:text-5xl text-2xl my-4'>And I,am a Web Development</h2>
        <div className='md:my-4 my-4'>
      
          <button class="button"><Link to="https://web.whatsapp.com/6267471021
          "><FaWhatsapp /></Link></button>
          <button class="button"><Link to="https://www.instagram.com/patel_govind_aanjana/"><FaInstagram /></Link></button>
          <button class="button"><Link to="https//:www.linkedin/govind anjana"><CiLinkedin /></Link></button>
          <button class="button"><Link to=""><FaGithub /></Link></button>
        </div><br/>
        <button className='w-44 px-4 py-2 text-4xl font-bold text-white bg-orange-500'>Resum</button>
    </div>
    </div>
    <About/>
    <Skill/>
    <Project/>
    <Contanct/>
       </>
  )
}

export default Home
