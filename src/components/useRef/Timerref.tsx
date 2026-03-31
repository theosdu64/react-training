import { useState, useRef, useEffect } from "react"

export const Stopwatch = () => {
  const [time, setTime] = useState(0)
  const timerRef = useRef<number | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
  inputRef.current?.focus()
}, [])

//   useEffect(() => {
//     timerRef.current = setInterval(() => {
//         setTime((prev) => prev + 1)

//     }, 1000)
//     return () => clearInterval(timerRef.current!)
//   }, [time])

    const start = () => {
    if (timerRef.current) return // évite de lancer 2 timers
    timerRef.current = setInterval(() => {
      setTime((prev) => prev + 1)
    }, 1000)
    }

    const stop = () => {
        if (timerRef.current) {
            clearInterval(timerRef.current)
            timerRef.current = null
        }
    }

    const reset = () => {
        stop()
        setTime(0)
    }

  return (
      <div>
      <input ref={inputRef} placeholder="Chrono" />
      <p>{time}s</p>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
      <button onClick={reset}>Reset</button>
    </div>
  )


}