import { useState } from "react";
import type { ToDoTypes } from "../types/ToDo";

const ToDoList = () => {
  const [toDo, setToDo] = useState<ToDoTypes[]>([]);
  const [toDoInput, SetToDoInput] = useState<string>("");

  const handlechange = (e: React.ChangeEvent<HTMLInputElement>) => {
    SetToDoInput(e.target.value);
  };

  const changeValue = () => {
    const formatedToDo = {id : 1, text : toDoInput, done : true} 
    setToDo((prev) => [...prev,formatedToDo])
    SetToDoInput("")
  }

  const deleteData = (text : string) => {
    setToDo((prev) => prev.filter((el) => el.text !== text))
  }

  // Pas Ouf 
  const changeDone = (el : ToDoTypes) => {
    deleteData(el.text)
    setToDo((prev) => [...prev, { ...el, done: !el.done }])
  }
  // Bien 
//   const changeDones = (id: number) => {
//   setToDo((prev) =>
//     prev.map((el) =>
//       el.id === id ? { ...el, done: !el.done } : el
//     )
//   )
// }
  return (
    <div>
      <label>
        todo :
        <input type="text" onChange={handlechange} value={toDoInput} />
      </label>
      {toDo.length === 0 ? (
        <p>Rien</p>
      ) : (
        <div>
          {toDo.map((el: ToDoTypes) => (
            <div key={el.id}>
            <p >{el.text}, {el.id}</p>
            <button onClick={() => deleteData(el.text)}>supprimer</button>
            <div>
                <input type="checkbox" checked={el.done} onChange={() => changeDone(el)}/>
                <span>{el.done ? "C fait" : "C pas fait"}</span>
            </div>

            </div>
          ))}
        </div>
      )}
      <div>
        <button onClick={changeValue}>Add Value</button>
      </div>
    </div>
  );
};

export default ToDoList;
