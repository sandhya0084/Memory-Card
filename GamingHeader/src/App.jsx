import { useEffect, useState } from "react";
import GameHeader from "./components/GameHeader";
import Card from "./components/Card"; 
import { WinMessage } from "./components/WinMessage";
import AuthForm from "./components/AuthForm";

const cardValues = [
  "🐶",
  "🐱",
  "🦁",
  "🐼",
  "🐶",
  "🐱",
  "🦁",
  "🐼"
];

function App() {
  // ✅ Move auth state INSIDE component
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  // Shuffle function
  const shuffledArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  // Initialize game
  const initializeGame = () => {
    const shuffled = shuffledArray(cardValues);

    const finalCards = shuffled.map((value, index) => ({
      id: index,
      value,
      isFlipped: false,
      isMatched: false
    }));

    setCards(finalCards);
    setIsLocked(false);
    setMoves(0);
    setScore(0);
    setMatchedCards([]);
    setFlippedCards([]);
  };

  useEffect(() => {
    const user = localStorage.getItem("memoryUser");
    if (user) setIsAuthenticated(true);
    initializeGame();
  }, []);

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
  };

  // Card click handler
  const handleCardClick = (clickedCard) => {
    if (isLocked) return;
    if (clickedCard.isFlipped || clickedCard.isMatched) return;

    const updatedCards = cards.map((card) =>
      card.id === clickedCard.id
        ? { ...card, isFlipped: true }
        : card
    );

    const newFlipped = [...flippedCards, clickedCard];

    setCards(updatedCards);
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setIsLocked(true);
      setMoves((prev) => prev + 1);

      const [first, second] = newFlipped;

      if (first.value === second.value) {
        setCards((prevCards) =>
          prevCards.map((card) =>
            card.value === first.value
              ? { ...card, isMatched: true }
              : card
          )
        );
        setMatchedCards((prev) => [...prev, first.value]);
        setScore((prev) => prev + 1);
        setFlippedCards([]);
        setIsLocked(false);
      } else {
        setTimeout(() => {
          setCards((prevCards) =>
            prevCards.map((card) =>
              card.isMatched ? card : { ...card, isFlipped: false }
            )
          );
          setFlippedCards([]);
          setIsLocked(false);
        }, 1000);
      }
    }
  };

  return (
    <div className="app">
      {!isAuthenticated ? (
        <AuthForm onAuthSuccess={handleAuthSuccess} />
      ) : (
        <>
          <GameHeader
            score={score}
            moves={moves}
            onReset={initializeGame}
          />

          <div className="card-grid">
            {cards.map((card) => (
              <Card
                key={card.id}
                card={card}
                handleClick={handleCardClick}
              />
            ))}
          </div>

          {matchedCards.length === cardValues.length / 2 && (
            <WinMessage moves={moves} score={score} />
          )}
        </>
      )}
    </div>
  );
}

export default App;
