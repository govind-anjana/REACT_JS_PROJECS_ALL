import React from 'react'
import YearButton from './YearButton'
function Sub({subject}) {
   const su={
    'BCA-1':["Computer Fundamentals,Organization","DAS",'Operating System',"Mathematices"],
    'BCA-2':["Data Communication and Network",'DBMS using PL/SQL','E-Commerce',"Java"],
    'BCA-3':["Computer Graphics","Cloud Computing","C#",,'Python'],
   }
  return (
    <div>
      <p>{su[subject]}</p>
      {su[subject].map(e=><button>{e}</button>)}
      <YearButton/>
    </div>
  )
}
export default Sub
