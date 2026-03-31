// type Props = {}

import { useEffect, useState } from "react";

export const Timer = () => {
  const [timer, setTimer] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [resizeval, setresize] = useState(0);

  const resizetest = () => {
    const width = window.innerWidth;
    console.log(width);
    setresize(width);
  };

  useEffect(() => {
    if (isPaused) return

    const id = setInterval(() => {
      setTimer((prev) => {
        const newVal = prev + 1
        console.log(newVal);
        return newVal
      })
    }, 1000)

    return () => clearInterval(id)
  }, [isPaused])

  useEffect(() => {
    window.addEventListener("resize", resizetest);
    return () => {
      window.removeEventListener("resize", resizetest);
    };
  }, []);

  return (
    <div>
      <div>
        <p>{resizeval}px</p>
        <p>
          {resizeval < 600
            ? "Mobile"
            : resizeval < 1024
              ? "Tablette"
              : "Desktop"}
        </p>
      </div>

      <hr />
      <p>{timer}s</p>
      <button onClick={() => setIsPaused(!isPaused)}>
        {isPaused ? "Reprendre" : "Pause"}
      </button>
    </div>
  );
};
