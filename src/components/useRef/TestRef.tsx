import { useRef } from "react"

export const TestRef = () => {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleClick = () => {
    inputRef.current?.focus()
  }

  return (
    <div>
      <input ref={inputRef} placeholder="clique le bouton..." />
      <button onClick={handleClick}>Focus sur l'input</button>
    </div>
  )
}

