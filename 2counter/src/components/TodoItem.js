import { useState } from "react";
import { useTodo } from "../context/TodoContext"
function Todoltem({todo}){
   const {isTdoe,setIsTdoe}=useState(false);
   const [todomsg,setTodomsg]=useState(todo.todo)
   const {updateTodo,delateTodo,toggleComplete}=useTodo({});
    return (
      <div>TodoForm</div>
    )
  
}

export default Todoltem