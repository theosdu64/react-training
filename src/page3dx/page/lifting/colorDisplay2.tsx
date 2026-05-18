import { useState } from "react"
import ColorButton2 from "./colorButton2"

const ColorDisplay2 = () => {
    const [color , setColor] = useState("")
    const colors = ["red","brown","blue", "green"]

  return (
    <div>
        <div style={{background : color || "black", width : 100, height : 100}}></div>
        <ColorButton2 setColor={setColor}  colors={colors}/>
    </div>
  )
}

export default ColorDisplay2