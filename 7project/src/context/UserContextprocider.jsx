import React, { createContext, useContext, useState } from "react";
import UserContext from "./UserContext";
const UserContextprocider=({children})=>{
    const [user,setUser]=React.useState(null)
    return(
        <UserContext.Provider value={{user,setUser}}>
    {children}
        </UserContext.Provider>
    )
}
export default UserContextprocider
// $_REQUEST['name']="govind";

// export const todoContent=createContext({});

// export const useToDo=()=>{
//     return useContext(todoContent)
// }
// export const Todoprovider=todoContent.Provider
