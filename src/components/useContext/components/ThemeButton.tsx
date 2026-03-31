import { useContext } from "react"
import { ThemeContext } from "../ThemeContent"

const ThemeButton = () => {
    const {theme, toggleTheme} = useContext(ThemeContext)
  return (
    <div>
    <p>Thème actuel : {theme}</p>
      <button onClick={toggleTheme}>Switch</button>
    </div>
  )
}

export default ThemeButton