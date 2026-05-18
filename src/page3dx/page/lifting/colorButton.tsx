// import { useState } from "react"

// type Props = {}

type Props = {
    setColor: (color: string) => void
}

const ColorButton = ({ setColor }: Props) => {
    return (
        <div>
            <button onClick={() => setColor("red")}>red</button>
            <button onClick={() => setColor("blue")}>blue</button>
            <button onClick={() => setColor("brown")}>brown</button>
            <button onClick={() => setColor("green")}>green</button>
        </div>
    )
}

export default ColorButton