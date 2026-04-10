import React, { useState } from "react";

function Random() {
  const [randomNumber, setRandomNumber] = useState(null);

  const generateRandomNumber = () => {
    const min = 1;
    const max = 100;
    const number = Math.floor(Math.random() * (max - min + 1)) + min;
    setRandomNumber(number);
  };

  return (
    <div className="container1">
      <h3>Random Number Generator (1–100)</h3>
    <div className="buttons">
      <button onClick={generateRandomNumber} className="checkGuessBtn">
        Generate Random Number
      </button>
    </div>
      {randomNumber === null ? (
        <p>No number generated yet</p>
      ) : (
        <p>Random Number: {randomNumber}</p>
      )}
    </div>
  );
}

export default Random;