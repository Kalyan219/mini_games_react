import React, { useState, useEffect, useRef } from 'react';
import Card from './Card';
import { getPokemons } from './helper';
import './index.css';

const MAX_CARDS = 6;
const GAME_TIME = 60; // 2 minutes in seconds

const FlipGame = () => {
  const [cardsData, setCardsData] = useState([]);
  const [flippedCard, setFlippedCard] = useState(-1);
  const [flipCount, setFlipCount] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_TIME);
  const [gameOver, setGameOver] = useState(false);
  const [message, setMessage] = useState('');

  const timerRef = useRef(null);

  // Initialize game
  const startGame = () => {
    setCardsData(getPokemons(MAX_CARDS));
    setFlippedCard(-1);
    setFlipCount(0);
    setScore(0);
    setTimeLeft(GAME_TIME);
    setGameOver(false);
    setMessage('');

    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleGameOver(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  useEffect(() => {
    startGame();
    return () => clearInterval(timerRef.current);
  }, []);

  // Handle game over
  const handleGameOver = (won) => {
    setGameOver(true);
    clearInterval(timerRef.current);
    if (won) {
      setMessage(`Congratulations! You won!`);
    } else {
      setMessage(`Better luck next time!`);
    }
  };

  // Check for match
  const checkForMatch = (currentCardId) => {
    if (cardsData[flippedCard].name === cardsData[currentCardId].name) {
      cardsData[flippedCard].status = 'match';
      cardsData[currentCardId].status = 'match';
      setCardsData([...cardsData]);
      setScore((prev) => prev + 10);

      // Check win condition
      const allMatched = cardsData.every((card) => card.status === 'match');
      if (allMatched) {
        handleGameOver(true);
      }
    } else {
      cardsData[currentCardId].status = 'mismatch';
      cardsData[flippedCard].status = 'mismatch';
      setCardsData([...cardsData]);
      setTimeout(() => {
        cardsData[currentCardId].status = '';
        cardsData[flippedCard].status = '';
        setCardsData([...cardsData]);
      }, 1000);
    }
    setFlippedCard(-1);
  };

  // Handle card flip
  const onCardFlip = (id) => {
    if (gameOver || cardsData[id].status === 'match') return;

    setFlipCount((prev) => prev + 1);

    if (flippedCard === -1) {
      setFlippedCard(id);
      cardsData[id].status = 'flipped';
      setCardsData([...cardsData]);
    } else {
      checkForMatch(id);
    }
  };

  return (
    <div>
      <h1 className="flip-heading">Card Flip Memory Game</h1>

      {/* ✅ Only show res-container when game is active */}
      {!gameOver && (
        <div className="res-container">
          <p>Card Flips: {flipCount}</p>
          <p>Time Left: {timeLeft}s</p>
          
          <p>Score: {score}</p>
        </div>
      )}

      {gameOver ? (
        <div className="game-over">
          <p>{message}</p>
          <p>Final Score: {score}</p>
          <p>Total Flips: {flipCount}</p>
          <button className="reset-btn" onClick={startGame}>
            Play Again
          </button>
        </div>
      ) : (
        <div className="flip-game">
          <div className="cards-flip">
            {cardsData?.map((cardData, index) => (
              <Card
                key={index}
                id={index}
                cardData={cardData}
                onCardFlip={onCardFlip}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FlipGame;
