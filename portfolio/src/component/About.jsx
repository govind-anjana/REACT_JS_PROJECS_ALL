import React from 'react'
import { Link } from 'react-router-dom'
import myImage from '../govind4.jpg'
function About() {
  return (
  <>
    <div>
      <h1 id="About" className='bg-black text-3xl text-white text-center p-5'>About</h1>
      <div className='grid grid-cols-12 gap-10 p-6'>
        <div className='shadow-red-200  md:my-3 md:col-span-5 col-span-9 text-center'><img className=' bg-cover border-4 w-[100%] h-[100%]' src={myImage} alt="govind" /></div>
        <div className='shadow-md md:my-3 md:col-span-7 col-span-9 md:px-10 p-2'>
            <h3 className='text-3xl font-medium mb-3'>About Us</h3>
            <p className='md:text-xl indent-24 leading-[25px] text-justify md:font-serif '>
            Hello! I’m [Govind Anjana], a passionate web developer with a Bachelor’s degree in Computer Applications (BCA). Over the past few years, I’ve honed my skills in front-end development, specializing in technologies such as HTML, CSS, JavaScript, Bootstrap, and React.
            </p><br/>
            <p className='md:text-xl indent-24 leading-[25px] text-justify md:font-serif '>I’m excited to continue my learning journey in web development, exploring new frameworks and technologies. My goal is to create innovative and impactful web applications that enhance user experience.</p><br/>
            <p className='md:text-xl indent-24 leading-[25px] text-justify md:font-serif '>Thank you for visiting my portfolio! Feel free to connect with me on LinkedIn or Email.</p> <br/><br/> 
            <Link to="https://www.javatpoint.com/reactjs-tutorial"><button class="button">More Details</button></Link>
        </div>
      </div>
    </div>
    </>
  )
}

export default About
