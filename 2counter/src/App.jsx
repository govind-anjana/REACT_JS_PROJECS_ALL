
import { useEffect, useState } from "react";
import { Todoprovider } from "./context/TodoContext";
function App(){
    const [todos,setTodos]=useState({});
    const addTodo=(todo)=>{
        setTodos((prew)=>[{id: Date.now(),...todo},...prew])
    }
    const updateTodo=(id,todo)=>{
        setTodos((prew)=>prew.map((prevTodo)=>(prevTodo.id===id?todo:prevTodo)))
    }
    const delateTodo=(id)=>{
        setTodos((prew)=>prew.filter((todo)=>todo.id !==id))
    }
    const toggleComplete=(id)=>{
        setTodos((prew)=>prew.map((prevTodo)=>prevTodo===id?{...prevTodo,complete:!prevTodo.complete}:prevTodo))
    }
    useEffect(()=>{
      const todos=JSON.parse(localStorage.getItem("todos"))
      if(todos && todos.length>0){
        setTodos(todos)
      }
    },[])
    useEffect(()=>{
        localStorage.setItem("todos",JSON.stringify(todos))
    },[todos])
    return(
        <Todoprovider value={{todos,addTodo,updateTodo,delateTodo,toggleComplete}}>
        <div>
            <h2>Manage Your Todos</h2>
        </div>
        </Todoprovider>
    )
}
export default App


// import {useState} from 'react';
// function App(){
//   let [counter,setCounter]=useState(1);
//   if(counter<=0 ){
//     exit();
//   }
//   // let counter=20;
//   const adds=()=>{ 
//     // setCounter(counter+1);
//     // setCounter(counter+1);
//     setCounter((preco)=>preco+1)
//     setCounter((preco)=>preco+1)
//     setCounter((preco)=>{return preco+1})
//   }
//     const remo=()=>{
//     setCounter(counter-1);
//    }
//   return(
//     <>
//     <h2>Return value :{counter}</h2>
//     <button onClick={adds}>Add Value {counter}</button>
//     <button onClick={remo}>Remove Value {counter}</button>
//     </>
//   )
// }
// export default App
