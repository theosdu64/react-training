import { useState } from "react"
import ColorButton from "./colorButton"

const ColorDisplay = () => {
    const [color, setColor] = useState("")
  return (
    <div>
        <div
            style={{
                    width: 200,
                    height: 200,
                    backgroundColor: color || "lightgray",
                    border: "1px solid black",
            }}
            />
        <ColorButton setColor={setColor}/>
    </div>
  )
}

export default ColorDisplay