import React, { useState, useEffect } from "react";

const MAX_LEVEL = 15;

const Game = () => {
  const [level, setLevel] = useState(1);
  const [gridSize, setGridSize] = useState(3); // N x N
  const [highlightedCells, setHighlightedCells] = useState([]);
  const [userGuesses, setUserGuesses] = useState([]);
  const [wrongGuesses, setWrongGuesses] = useState([]);
  const [phase, setPhase] = useState("show"); // show | guess | result
  const [result, setResult] = useState("");

  const N = gridSize; // Number of highlighted cells = grid size

  // Generate random highlighted cells
  useEffect(() => {
    if (phase === "show") {
      const totalCells = gridSize * gridSize;
      const chosen = [];
      while (chosen.length < N) {
        const rand = Math.floor(Math.random() * totalCells);
        if (!chosen.includes(rand)) chosen.push(rand);
      }
      setHighlightedCells(chosen);
      setUserGuesses([]);
      setWrongGuesses([]);
      // Show for N seconds
      const timer = setTimeout(() => setPhase("guess"), N * 1000);
      return () => clearTimeout(timer);
    }
  }, [phase, gridSize]);

  const handleCellClick = (index) => {
    if (phase !== "guess") return;

    if (highlightedCells.includes(index)) {
      if (!userGuesses.includes(index)) {
        const newGuesses = [...userGuesses, index];
        setUserGuesses(newGuesses);

        // Check win condition
        if (newGuesses.length === highlightedCells.length) {
          if (level === MAX_LEVEL) {
            // Completed all levels
            setTimeout(() => {
              setPhase("result");
              setResult(`🎉 Congratulations! You have completed all ${MAX_LEVEL} levels!`);
            }, 1000);
          } else {
            setTimeout(() => {
              setLevel((prev) => prev + 1);
              setGridSize((prev) => prev + 1);
              setPhase("show");
            }, 1000);
          }
        }
      }
    } else {
      // Wrong cell clicked → turn red & end game
      setWrongGuesses([...wrongGuesses, index]);
      setTimeout(() => {
        setPhase("result");
        setResult(`👏 Congratulations! You have reached Level ${level}`);
      }, 1000);
    }
  };

  const resetGame = () => {
    setLevel(1);
    setGridSize(3);
    setPhase("show");
    setResult("");
  };

  // Render grid
  const renderGrid = () => {
    const cells = [];
    for (let i = 0; i < gridSize * gridSize; i++) {
      let color = "#ddd"; // default gray

      if (phase === "show" && highlightedCells.includes(i)) {
        color = "blue"; // show phase
      } else if (phase === "guess" && userGuesses.includes(i)) {
        color = "blue"; // correct guess
      } else if (phase === "guess" && wrongGuesses.includes(i)) {
        color = "red"; // wrong guess
      } else if (phase === "result" && highlightedCells.includes(i)) {
        color = "blue"; // reveal correct after result
      } else if (phase === "result" && wrongGuesses.includes(i)) {
        color = "red"; // keep wrong red
      }

      cells.push(
        <div
          key={i}
          onClick={() => handleCellClick(i)}
          style={{
            width: 50,
            height: 50,
            backgroundColor: color,
            border: "1px solid #333",
            display: "inline-block",
            margin: 2,
            cursor: phase === "guess" ? "pointer" : "default",
          }}
        ></div>
      );
    }
    return cells;
  };

  return (
    <div style={{ textAlign: "center", padding: 20 }}>
      <h1 className="matrix-heading">Memory Matrix</h1>
      {phase !== "result" && <h2 className="level-heading">Level: {level} / {MAX_LEVEL}</h2>}

      {phase !== "result" ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${gridSize}, 50px)`,
            justifyContent: "center",
            margin: "20px auto",
          }}
        >
          {renderGrid()}
        </div>
      ) : (
        <div>
          <h2 className="result-heading">{result}</h2>
          <button className="again-button" onClick={resetGame}>Play Again</button>
        </div>
      )}
    </div>
  );
};

export default Game;
