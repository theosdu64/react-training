import { useState } from "react";

const Count = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1 < 0 ? 0 : count - 1);
  };

  const callbackdecrement = () => {
    setCount((prev) => prev - 1 < 0 ? 0 : prev - 1)
  }

  const test = () => {
    setCount((prev) => prev + 1);
  };

  const reset = () => {
    setCount(() => 0);
  };

  return (
    <div>
      <button onClick={increment}>Increment</button>
      <button onClick={reset}>reset</button> 
      <button onClick={test}>Test</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={callbackdecrement}>CallDecrement</button>
      <p>
        <span>valeur de count : </span>
        <span style={{ color: count >= 10 ? "red" : "" }}>{count}</span>
      </p>{" "}
    </div>
  );
};

export default Count;
