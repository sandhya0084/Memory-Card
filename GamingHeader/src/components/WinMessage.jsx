export const WinMessage = ({ moves, score ,time}) => {
  return (
    <div className="win-message">
      <h2>🎉 You Win!</h2>
      <p>Total Moves: {moves}</p>
      <p>Score: {score}</p>
      <p>Time: {time}</p>
    </div>
  );
};
