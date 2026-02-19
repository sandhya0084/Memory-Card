// const GameHeader = ({ score, moves, time, resetGame }) => {
//   return (
//     <div className="card-header">
//       <h1>Memory Card Game</h1>

//       <div className="stats">
//         <span>Score: {score}</span>
//         <span>Moves: {moves}</span>
//         <span>Time: {time}</span>
//       </div>

//       <button className="reset-btn" onClick={resetGame}>
//         New Game
//       </button>
//     </div>
//   );
// };


// export default GameHeader;

const GameHeader = ({ score, moves, onReset }) => {
  return (
    <div className="card-header">
      <h1>Memory Card Game</h1>

      <div className="stats">
        <span>Score: {score}</span>
        <span>Moves: {moves}</span>
      </div>

      <button className="reset-btn" onClick={onReset}>
        New Game
      </button>
    </div>
  );
};

export default GameHeader;