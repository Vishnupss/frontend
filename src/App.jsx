import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="app-container">
      <h1>React + Vite Sample 🚀</h1>
      <p>Counter: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

export default App;
