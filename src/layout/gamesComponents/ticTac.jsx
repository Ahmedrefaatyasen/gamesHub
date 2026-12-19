import React, { useState } from "react";

const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function getResult(board) {
  for (const [a, b, c] of WINNING_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line: [a, b, c] };
    }
  }

  return board.every(Boolean)
    ? { winner: "Draw", line: [] }
    : { winner: null, line: [] };
}

const TicTac = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState("X");
  const [scores, setScores] = useState({ X: 0, O: 0, Draw: 0 });
  const result = getResult(board);

  const playSquare = (index) => {
    if (board[index] || result.winner) return;

    const nextBoard = board.map((square, squareIndex) =>
      squareIndex === index ? currentPlayer : square,
    );
    const nextResult = getResult(nextBoard);

    setBoard(nextBoard);

    if (nextResult.winner) {
      setScores((previousScores) => ({
        ...previousScores,
        [nextResult.winner]: previousScores[nextResult.winner] + 1,
      }));
    } else {
      setCurrentPlayer((player) => (player === "X" ? "O" : "X"));
    }
  };

  const restartRound = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer("X");
  };

  const resetGame = () => {
    restartRound();
    setScores({ X: 0, O: 0, Draw: 0 });
  };

  const status = result.winner
    ? result.winner === "Draw"
      ? "It's a draw!"
      : `Player ${result.winner} wins!`
    : `Player ${currentPlayer}'s turn`;

  return (
    <main className="flex min-h-[calc(100vh-6rem)] items-center justify-center bg-linear-to-br from-amber-50 via-cyan-50 to-emerald-100 p-4 text-slate-900">
      <section className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-5 shadow-xl sm:p-7">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-cyan-700">
              Two players
            </p>
            <h1 className="mt-1 text-3xl font-black text-slate-950">
              Tic Tac Toe
            </h1>
          </div>
          <button
            type="button"
            onClick={resetGame}
            className="rounded-md border border-slate-300 px-3 py-2 text-sm font-bold text-slate-700 hover:bg-slate-100"
          >
            Reset game
          </button>
        </div>

        <div className="mb-5 grid grid-cols-3 overflow-hidden rounded-md border border-slate-200 text-center">
          <div className="border-r border-slate-200 py-2">
            <span className="block text-xs font-bold text-slate-500">
              PLAYER X
            </span>
            <strong className="text-xl text-cyan-700">{scores.X}</strong>
          </div>
          <div className="border-r border-slate-200 py-2">
            <span className="block text-xs font-bold text-slate-500">
              DRAWS
            </span>
            <strong className="text-xl text-slate-700">{scores.Draw}</strong>
          </div>
          <div className="py-2">
            <span className="block text-xs font-bold text-slate-500">
              PLAYER O
            </span>
            <strong className="text-xl text-orange-600">{scores.O}</strong>
          </div>
        </div>

        <p
          className="mb-3 min-h-7 text-center text-lg font-extrabold"
          role="status"
          aria-live="polite"
        >
          {status}
        </p>

        <div className="grid aspect-square grid-cols-3 gap-2 rounded-md bg-slate-900 p-2">
          {board.map((square, index) => {
            const isWinningSquare = result.line.includes(index);

            return (
              <button
                key={index}
                type="button"
                aria-label={
                  square
                    ? `Square ${index + 1}: ${square}`
                    : `Square ${index + 1}: empty`
                }
                onClick={() => playSquare(index)}
                disabled={Boolean(square) || Boolean(result.winner)}
                className={`flex items-center justify-center rounded-sm text-5xl font-black transition-colors sm:text-6xl ${
                  isWinningSquare
                    ? "bg-emerald-300 text-emerald-950"
                    : square
                      ? "bg-white"
                      : "bg-slate-100 hover:bg-cyan-50"
                } ${square === "X" ? "text-cyan-700" : "text-orange-600"}`}
              >
                {square}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={restartRound}
          className="mt-5 w-full rounded-md bg-slate-900 px-4 py-3 font-bold text-white hover:bg-slate-800"
        >
          New round
        </button>
      </section>
    </main>
  );
};

export default TicTac;
