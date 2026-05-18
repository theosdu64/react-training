
type Props = {
    increment : () => void
    decrement : () => void
}

const CountButton = ({increment, decrement} : Props) => {
  return (
    <div>
        <button onClick={increment}>+1</button>
        <button onClick={decrement}>-1</button>
    </div>
  )
}

export default CountButton