// type Props = {
//   onAdd: (text: string) => void
// }

// const TodoForm = ({onAdd} : Props) => {


//   return (
//     <div>
//         <form action={onAdd}>
//             <input type="text" />
//             <button type="submit">Send</button>
//         </form>
//     </div>
//   )
// }

// export default TodoForm;

type Props = {
  onAdd: (text: string) => void
}

const TodoForm = ({ onAdd }: Props) => {

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()

    const formData = new FormData(e.currentTarget)
    console.log('formdata', formData)
    const text = formData.get("todo") as string

    
    if (!text) return

    onAdd(text)
    e.currentTarget.reset()
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" name="todo" />
        <button type="submit">Send</button>
      </form>
    </div>
  )
}

export default TodoForm