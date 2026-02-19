import { useEffect, useState } from "react";

export const useGameLogic = (values) => {

  const createCards = () =>
    values
      .map((value) => ({
        id: crypto.randomUUID(),
        value,
        isFlipped: false,
        isMatched: false,
      }))
      .sort(() => Math.random() - 0.5);

  const [cards, setCards] = useState(createCards());
  const [selected, setSelected] = useState([]);
  const [moves, setMoves] = useState(0);
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(0);

  const handleCardClick = (card) => {
    if (selected.length === 2 || card.isFlipped || card.isMatched) return;

    setCards((prev) =>
      prev.map((c) =>
        c.id === card.id ? { ...c, isFlipped: true } : c
      )
    );

    setSelected((prev) => [...prev, card]);
  };

  useEffect(() => {
    if (selected.length === 2) {
      setMoves((m) => m + 1);

      if (selected[0].value === selected[1].value) {
        setScore((s) => s + 1);

        setCards((prev) =>
          prev.map((c) =>
            c.value === selected[0].value
              ? { ...c, isMatched: true }
              : c
          )
        );

        setSelected([]);
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.isMatched ? c : { ...c, isFlipped: false }
            )
          );
          setSelected([]);
        }, 800);
      }
    }
  }, [selected]);

  useEffect(() => {
    const timer = setInterval(() => setTime((t) => t + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const initializeGame = () => {
    setCards(createCards());
    setSelected([]);
    setMoves(0);
    setScore(0);
    setTime(0);
  };

  const isGameComplete = cards.every((c) => c.isMatched);

  return {
    cards,
    moves,
    score,
    time,
    handleCardClick,
    initializeGame,
    isGameComplete,
  };
};
