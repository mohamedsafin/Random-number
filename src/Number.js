import { useState } from "react";
function Number() {

  // null means no number generated yet
  const [number, setNumber] = useState(null);

  function generateRandom() {
    const random = Math.floor(Math.random() * 100) + 1;
    setNumber(random);
  }

  return (
    <div className="app">
      <div className="card">
        <p className="label">Random Number Generator</p>

        {/* Conditional Rendering */}
        <h1 className="count">
          {number === null ? "Generate Number" : number}
        </h1>

        <div className="controls">
          <button className="btn_rand" onClick={generateRandom}>
            Generate Random Number
          </button>
        </div>
      </div>
    </div>
  );
}
export default Number;