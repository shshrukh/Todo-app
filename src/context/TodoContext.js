import { useContext, createContext } from "react";

export const TodoContext = createContext(
    {
        todos: [
            {
                title : "learn React",
                id : Date.now(),
                isCompleted : false,
            }  
        ],
        addTodo : ()=>{},
        deleteTodo : ()=>{},
        updateTodo: ()=>{},
        completeTodo : () =>{}
    }
);


export const useTodo = ()=>{
    return (useContext(TodoContext))
}

export const TodoProvider = TodoContext.Provider

