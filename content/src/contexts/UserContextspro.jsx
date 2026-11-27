import React from 'react'
import UserContexts from './UserContexts'
const UserContextspro=({children})=>{
    const [user,setUser]=React.useState()
    return(
        <UserContexts.Provider value={{user,setUser}}>
            {children}
        </UserContexts.Provider>
    )
}
export default UserContextspro