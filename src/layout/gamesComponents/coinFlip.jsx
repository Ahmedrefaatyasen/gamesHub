import React, { useState } from "react";

const CoinFlip = () => {
  const [choice, setChoice] = useState("Heads");
  const [result, setResult] = useState("Choose heads or tails, then flip.");
  const [score, setScore] = useState({ win: 0, loss: 0 });
  const [coin, setCoin] = useState("?");

  const flip = () => {
    const outcome = Math.random() < 0.5 ? "Heads" : "Tails";
    const won = outcome === choice;
    setCoin(outcome === "Heads" ? "H" : "T");
    setResult(
      won ? `You guessed ${choice} and won!` : `It was ${outcome}. Try again!`,
    );
    setScore((current) => ({
      win: current.win + (won ? 1 : 0),
      loss: current.loss + (won ? 0 : 1),
    }));
  };

  return (
    <article className="flex min-h-96 flex-col items-center justify-center rounded-lg border border-slate-200 bg-white p-6 shadow-lg">
      <h2 className="text-2xl font-black text-slate-950">Coin Flip</h2>
      <div className="mt-5 flex h-32 w-32 items-center justify-center rounded-full border-8 border-amber-300 bg-amber-400 text-5xl font-black text-amber-950 shadow-lg">
        {coin}
      </div>
      <p
        className="mt-5 min-h-6 text-center font-bold text-slate-700"
        role="status"
      >
        {result}
      </p>
      <div className="mt-4 flex gap-2">
        {["Heads", "Tails"].map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setChoice(option)}
            aria-pressed={choice === option}
            className={`rounded-md px-4 py-2 font-bold ${choice === option ? "bg-cyan-700 text-white" : "border border-slate-300 text-slate-700"}`}
          >
            {option}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={flip}
        className="mt-4 rounded-md bg-slate-900 px-6 py-3 font-bold text-white hover:bg-slate-800"
      >
        Flip coin
      </button>
      <p className="mt-4 text-sm text-slate-600">
        Wins: {score.win} | Losses: {score.loss}
      </p>
    </article>
  );
};

export default CoinFlip;
