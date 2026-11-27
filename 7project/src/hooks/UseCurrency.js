import react, { createContext, useContext } from 'react'
export const UserContext=createContext({
    themmode:'light',
    darkmode: ()=>{},
    lightmode: ()=>{},    
})
export const UserContextspro=UserContext.Provider
export default usethem=()=>{
    return(
        useContext(UserContext)
    )
}