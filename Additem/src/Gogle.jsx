import React, { useState } from 'react'
import { GoChevronDown,GoChevronUp } from "react-icons/go";
import "./Gogle.css"
function Gogle() {
    const [a1,seta1]=useState(false);
    const [a2,seta2]=useState(false);
  
  return (
    <div className='header'>
    <div>
      <h5>People also ask</h5>
      <p className='span2'> <span>How Are You?</span><button onClick={()=>seta1(!a1)}> {(a1==true)?<GoChevronUp/>:<GoChevronDown />}</button></p>
      {a1 && <span className='sp'>I am Fine.</span>}
      <hr/>
      <p className='span2'> <span>When rain start in Indore ?</span><button onClick={()=>seta2(!a2)}>{(a2==true)?<GoChevronUp/>:<GoChevronDown />}</button></p>
      {a2 && <span className='sp'>The Monsoon in indore start in July Temperature Plumments to around 26 C and from July till September the place would have received more thanv 900 mm of rainfall.</span>}
      </div>
    </div>
  )
}

export default Gogle
