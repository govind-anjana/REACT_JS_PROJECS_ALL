import React from 'react'
import { useReducer } from 'react'
import { createContext } from 'react'
import CardReducer from './CardReducer'


export const Cardcontext=createContext()
function ContextProvider({children}) {
    const [cart,dispatch]=useReducer(CardReducer,[])
  return (
    <div>
      <Cardcontext.Provider value={{cart,dispatch}}>
    {children}
      </Cardcontext.Provider>
    </div>
  )
}

export default ContextProvider
