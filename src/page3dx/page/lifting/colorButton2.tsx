type Props = {
    colors: string[]
    setColor: (color: string) => void
}

const ColorButton2 = ({colors , setColor} : Props )  => {
  return (
    <div>
        {colors.map((c : string) => (
            <button key={c} onClick={() => setColor(c)}>{c}</button>
        ))}
    </div>
  )
}

export default ColorButton2