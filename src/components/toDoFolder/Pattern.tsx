type Props = {
    deleteTodo: (id : number) => void
    id : number
}

const TodoItem = ({ children }: { children: React.ReactNode }) => {
  return <div>{children}</div>
}

const Delete = ({ deleteTodo, id }: Props) => {
  return <button onClick={() => deleteTodo(id)}>Delete</button>
}

const Edit = () => {
  return <button>Edit</button>
}

export { TodoItem, Delete, Edit }