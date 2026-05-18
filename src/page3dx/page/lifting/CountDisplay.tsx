import { useState } from "react"
import CountButton from "./CountButton"

const CountDisplay = () => {
    const [count , setCount] = useState(0)
    const increment = () => setCount(count + 1)
    const decrement = () => setCount(count - 1)

  return (
    <div>
        <p>{count}</p>
        <CountButton increment={increment} decrement={decrement}/>
    </div>
  )
}

export default CountDisplay