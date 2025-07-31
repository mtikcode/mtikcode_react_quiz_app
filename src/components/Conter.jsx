import { useState } from "react";

export default function CounterDemo() {
  const [counter, setCounter] = useState(0);

  // Cách 1: Dễ bị stale state
  const increaseStale = () => {
    setCounter(counter + 1); // Sử dụng trực tiếp counter hiện tại
  };

  // Cách 2: Không bị stale state
  const increaseSafe = () => {
    setCounter((prev) => prev + 1); // Luôn dùng giá trị mới nhất
  };

  // Giảm cũng tương tự
  const decreaseStale = () => {
    setCounter(counter - 1);
  };

  const decreaseSafe = () => {
    setCounter((prev) => prev - 1);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Counter: {counter}</h1>

      <div style={{ marginBottom: "20px" }}>
        <button onClick={increaseStale}>+</button>
        <button
          onClick={decreaseStale}
          style={{ marginLeft: "10px" }}
        >
          -
        </button>
      </div>
    </div>
  );
}
