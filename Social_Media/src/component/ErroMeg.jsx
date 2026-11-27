import React, { useContext, useState } from 'react'
import { Providercon } from '../store/Createcontests'

function ErroMeg() {
    const {postlist}=useContext(Providercon);
    
  return (
    <center>
      {postlist.length==0 && <h2>Message is empty<br/>
            <button >Click</button>
      </h2>}
    </center>
  )

}

export default ErroMeg
