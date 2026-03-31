import { useState, useEffect } from "react";

export const FinalTest = () => {
  const [color, setColor] = useState("");
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Useeffect color:", color);
  }, [color]);

  // Se lance UNIQUEMENT au montage
    useEffect(() => {
    console.log("monté")
    }, [])

    // Se lance quand color OU count change (tout re-render)
    useEffect(() => {
    console.log("Useeffect color re-render:", color)
    console.log("Useeffect count re-render", count);
    })

    // useEffect(() => {
    // console.log("Useeffect count:", count);
    // }, [count]);

  return (
    <div>finalTest
    <div>
        <button onClick={() => setColor("red")}>Red</button>
        <button onClick={() => setColor("Yellow")} >Jaune</button>
        <button onClick={() => setColor("Orange")} >Orange</button>
        <button onClick={() => setCount((prev) => prev + 1)} >Count</button>
    </div>
    </div>
    );
};
