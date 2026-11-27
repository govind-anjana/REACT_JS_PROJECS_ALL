import PropTypes from 'prop-types'
import { useState } from 'react'
 
function TodoForm(){
    const [todo,setTodos]=useState([])
    const {addTodo}=useTodo()
    const add=(e)=>{
        e.preventDefault()

        if(!todo)return

        addTodo({todo,completed:false})
        setTodos("")
    }
    return (
        <>
      <form onSubmit={add}>
        <h2>TodoForm</h2>
        <input type="text" value={todo}
    onChange={(e)=>setTodos(e.target.value)}

        />
        <button>Add</button>
      </form>
      </>
    )
  
}

export default TodoForm