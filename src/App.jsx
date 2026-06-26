import { useState, useEffect, useRef } from "react";
import "./App.css";
import Card from "./components/Card";
import symbols from "./data";

function App() {
  const [cards, setCards] = useState([]);
  const [firstChoice, setFirstChoice] = useState(null);
  const [secondChoice, setSecondChoice] = useState(null);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [disabled, setDisabled] = useState(false);

  const timerRef = useRef(null);

  // Shuffle & start game
  function shuffleCards() {
    const shuffledCards = [...symbols, ...symbols]
      .sort(() => Math.random() - 0.5)
      .map((symbol, index) => ({
        id: index,
        symbol,
        matched: false,
      }));

    setCards(shuffledCards);
    setFirstChoice(null);
    setSecondChoice(null);
    setMoves(0);
    setWon(false);
    setTime(0);
    setIsRunning(true);
  }

  function handleCardClick(card) {
    if (disabled) return;

    if (!firstChoice) {
      setFirstChoice(card);
    } else if (!secondChoice && card !== firstChoice) {
      setSecondChoice(card);
      setMoves((prev) => prev + 1);
    }
  }

  function resetTurn() {
    setFirstChoice(null);
    setSecondChoice(null);
  }

  // Match logic
  useEffect(() => {
    if (firstChoice && secondChoice) {
      setDisabled(true);

      if (firstChoice.symbol === secondChoice.symbol) {
        setCards((prev) =>
          prev.map((card) =>
            card.symbol === firstChoice.symbol
              ? { ...card, matched: true }
              : card
          )
        );
        resetTurn();
        setDisabled(false);
      } else {
        setTimeout(() => {
          resetTurn();
          setDisabled(false);
        }, 1000);
      }
    }
  }, [firstChoice, secondChoice]);

  // Win check
  useEffect(() => {
    if (cards.length && cards.every((card) => card.matched)) {
      setWon(true);
      setIsRunning(false);
      clearInterval(timerRef.current);
    }
  }, [cards]);

  // Timer
  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(timerRef.current);
  }, [isRunning]);

  // HUD
  const hud = (
    <div className="hud">
      <div>Moves: {moves}</div>
      <div>Time: {time}s</div>
    </div>
  );

  if (won) {
    return (
      <div className="win-screen">
        <div className="win-card">
          <h1>🎉 You Won!</h1>
          <p>Moves: {moves}</p>
          <p>Time: {time}s</p>
          <button onClick={shuffleCards}>Play Again</button>
        </div>
      </div>
    );
  }

  return (
    <div className="game-container">
      <h1>Memory Card Game</h1>

      <button onClick={shuffleCards}>Start Game</button>

      {hud}

      <div className="card-grid">
        {cards.map((card) => (
          <Card
            key={card.id}
            symbol={card.symbol}
            isFlipped={
              card.matched ||
              card === firstChoice ||
              card === secondChoice
            }
            handleClick={() => handleCardClick(card)}
            disabled={disabled}
          />
        ))}
      </div>
    </div>
  );
}

export default App;