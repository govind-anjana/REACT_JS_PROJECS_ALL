import React, { useState } from "react";
import {useDispatch} from 'react-redux'
import { addTodo } from "../features/todo/todoSlice";
function AddTodo(){
    const [input,setInput]=useState('')
    const dispatch=useDispatch()

    const addTodoHender=(e)=>{
        e.preventDefault()
        dispatch(addTodo(input))
        setInput('')
    }
    return(
        <form onSubmit={addTodoHender}>
        <input type="text" placeholder='Enter The Todo' onChange={(e)=>setInput(e.target.value)}/>
        <button>Click</button>
        </form>
    )
}
export default AddTodo