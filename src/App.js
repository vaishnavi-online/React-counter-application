import React, { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="page">
      <div className="card">
        <h1>Counter App</h1>

        <div className="counter">{count}</div>

        {count === 0 && (
          <p className="warning">Minimum limit reached</p>
        )}

        <div className="buttons">
          <button onClick={() => setCount(count + 1)}>
            + Increment
          </button>

          <button
            onClick={() => count > 0 && setCount(count - 1)}
            disabled={count === 0}
          >
            − Decrement
          </button>

          <button className="reset" onClick={() => setCount(0)}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
