import {createContext,useContext} from 'react';
export const TodoContext=createContext({
    todos:[
        {
            id:1,
            todo:"Todo",
            completed:false,
        }
    ],
    addTodo:(todo)=>{},
    updateTodo:(id,todo)=>{},
    delateTodo:(id)=>{},
    toggleComplete:(id)=>{}
});


export const useTodo=()=>{
    return useContext(TodoContext)
}
export const Todoprovider=TodoContext.Provider;