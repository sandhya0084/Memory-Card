const Card = ({ card, handleClick }) => {
  const onCardClick = () => {
    if (card.isFlipped || card.isMatched) return;
    handleClick(card);
  };

  return (
    <div
      className={`card ${card.isFlipped ? "flipped" : ""} ${
        card.isMatched ? "matched" : ""
      }`}
      onClick={onCardClick}
    >
      <div className="card-front">?</div>
      <div className="card-back">{card.value}</div>
    </div>
  );
};

export default Card;
