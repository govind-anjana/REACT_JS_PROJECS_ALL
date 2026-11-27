import React from 'react'
const mystyle={
  width:"100%"
}
function TextAdd({it}) {
   
  return <input type="text" style={mystyle} onKeyUp={it}/>
}

export default TextAdd
