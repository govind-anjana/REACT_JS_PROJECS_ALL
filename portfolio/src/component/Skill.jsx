import React from 'react'
function Skill() {
  return (
    <>
     <h1 id="About" className='bg-black text-3xl text-white text-center p-5'>Skill</h1>
    <div className='flex gap-6 justify-between sm:flex-row flex-col flex-wrap md:p-10 p-4'>
      <div className='border-4 bg-slate-800 flex-1 p-4 rounded-2xl'>
        <h1 className='text-white text-4xl '>Fronted</h1>
        <ul className='text-3xl text-amber-100 '>
          <li className='bg-slate-900'>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>React js</li>
        </ul>

      </div>
      <div className='border-4 bg-slate-800 flex-1 p-4 rounded-2xl'>
      <h1 className='text-white text-3xl '>Backed</h1>
      <ul className='text-3xl text-amber-100'>
          <li>PHP</li>
          <li>Node Js</li>
          <li>Java</li>
        </ul>

      </div>
      <div className='border-4 bg-slate-800 flex-1 p-4 rounded-2xl'>
      <h1 className='text-white text-3xl p-2'>DataBase</h1>
      <ul className='text-3xl text-amber-100'>
          <li>MySql</li>
          <li>MongoDB</li>
         
        </ul>
      </div>
    </div>
    </>
  )
}

export default Skill
