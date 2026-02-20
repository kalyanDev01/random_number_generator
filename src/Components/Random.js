import React, { useState } from "react";


function Random() {
  const [randomNumber, setRandomNumber] = useState(null); // null instead of 0
  const [guessValue, setGuessValue] = useState("");
  const [feedback, setFeedback] = useState("");

  // Generate ONCE when component mounts
  React.useEffect(() => {
    const min = 1;
    const max = 100;
    const randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
    setRandomNumber(randomNum);
  }, []);

  const handleGuess = () => {
    const userGuess = parseInt(guessValue);

    if (isNaN(userGuess)) {
      setFeedback("Please enter a valid number!");
      return;
    }

    if (userGuess === randomNumber) {
      setFeedback("Congratulations! You guessed the number!");
    } else if (userGuess < randomNumber) {
      setFeedback("Too low! Try again.");
    } else {
      setFeedback("Too high! Try again.");
    }
  };

  const resetGame = () => {
    setRandomNumber(null);
    setGuessValue("");
    setFeedback("");
    const min = 1;
    const max = 100;
    const randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
    setRandomNumber(randomNum);
  };

  return (
    <div className="container1">
      <h3>Guess the number between 1 and 100</h3>
      <input
        type="number"
        min="1"
        max="100"
        value={guessValue}
        onChange={(e) => setGuessValue(e.target.value)}
        placeholder="Enter your guess"
      />
      <div className="buttons">
        <button onClick={handleGuess} className="checkGuessBtn">
          Check Guess
        </button>
        <button onClick={resetGame} className="newGame">
          New Game
        </button>
      </div>

      {randomNumber !== null && !feedback.includes("Congratulations") && (
        <p>Random Number: {randomNumber}</p>
      )}

      {feedback && <p>{feedback}</p>}
    </div>
  );
}

export default Random;
