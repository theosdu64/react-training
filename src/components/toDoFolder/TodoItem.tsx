type Props = {
    deleteTodo: (id : number) => void
    id : number
}

const TodoItem = ({deleteTodo, id} : Props) => {
  return (
    <button onClick={() => deleteTodo(id)} >Delete</button>
  )
}

export default TodoItem;