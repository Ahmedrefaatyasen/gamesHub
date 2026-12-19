import React, { useState } from "react";

const choices = ["Rock", "Paper", "Scissors"];

function getWinner(player, computer) {
  if (player === computer) return "Draw";
  if (
    (player === "Rock" && computer === "Scissors") ||
    (player === "Paper" && computer === "Rock") ||
    (player === "Scissors" && computer === "Paper")
  )
    return "You win!";
  return "Computer wins!";
}

const RockPaperScissors = () => {
  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [score, setScore] = useState({ player: 0, computer: 0, draw: 0 });

  const play = (choice) => {
    const computer = choices[Math.floor(Math.random() * choices.length)];
    const result = getWinner(choice, computer);

    setPlayerChoice(choice);
    setComputerChoice(computer);
    setScore((current) => ({
      player: current.player + (result === "You win!" ? 1 : 0),
      computer: current.computer + (result === "Computer wins!" ? 1 : 0),
      draw: current.draw + (result === "Draw" ? 1 : 0),
    }));
  };

  const reset = () => {
    setPlayerChoice(null);
    setComputerChoice(null);
    setScore({ player: 0, computer: 0, draw: 0 });
  };

  const result = playerChoice
    ? getWinner(playerChoice, computerChoice)
    : "Choose a move";

  return (
    <article className="flex min-h-96 flex-col items-center justify-center rounded-lg border border-slate-200 bg-white p-6 shadow-lg">
      <h2 className="text-2xl font-black text-slate-950">
        Rock Paper Scissors
      </h2>
      <div className="mt-5 grid w-full grid-cols-3 gap-2 text-center">
        <div className="rounded-md bg-cyan-100 p-3">
          <span className="block text-xs">You</span>
          <strong className="text-xl">{score.player}</strong>
        </div>
        <div className="rounded-md bg-slate-100 p-3">
          <span className="block text-xs">Draw</span>
          <strong className="text-xl">{score.draw}</strong>
        </div>
        <div className="rounded-md bg-orange-100 p-3">
          <span className="block text-xs">Computer</span>
          <strong className="text-xl">{score.computer}</strong>
        </div>
      </div>
      <p
        className="mt-6 min-h-7 text-lg font-bold text-slate-800"
        role="status"
      >
        {result}
      </p>
      {playerChoice && (
        <p className="text-sm text-slate-500">
          You: {playerChoice} | Computer: {computerChoice}
        </p>
      )}
      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {choices.map((choice) => (
          <button
            key={choice}
            type="button"
            onClick={() => play(choice)}
            className="rounded-md bg-cyan-700 px-4 py-3 font-bold text-white hover:bg-cyan-600"
          >
            {choice}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={reset}
        className="mt-5 text-sm font-bold text-slate-600 hover:text-slate-950"
      >
        Reset score
      </button>
    </article>
  );
};

export default RockPaperScissors;
