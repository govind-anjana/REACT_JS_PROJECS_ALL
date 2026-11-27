import React from 'react'
// import "./NewClass";
function YearButton({year}) {
  const ye=["2020","2021","2022","2023"];
  return (
    <div className='Yearbtn'>
      <div className='years'>
    {ye.map(e=><button key={e} onClick={()=>alert(e)}>{e}</button>)}
      </div>
    </div>
  )
}

export default YearButton
