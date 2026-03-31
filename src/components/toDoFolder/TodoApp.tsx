import { useState } from "react"
import type { ToDoTypes } from "../../types/ToDo"
import TodoForm from "./TodoForm"
import TodoItem from "./TodoItem"

const TodoApp = () => {
    const [toDo,setToDo] = useState<ToDoTypes[]>([])

    const addTodo = (data : string) => {
        const formated = {'id' : Date.now(), 'text' : data, 'done' : false} 
        setToDo((prev) => [...prev, formated])
    }

    const deleteDate = (id : number) => {
        setToDo((prev) => prev.filter((el) => el.id !== id))
    }

  return (
    <div>
        <h1>TodoList</h1>
        <TodoForm onAdd={addTodo}/>
        {toDo.map((el : ToDoTypes) => (
            <div key={el.id} >
            <p>{el.text}</p>
            <p>{el.done ? "✅" : "❌"}</p>               
            <TodoItem deleteTodo={deleteDate} id={el.id}/>
            </div>
        ))}
    </div>
  )
}

export default TodoApp