import React, { useState } from "react";

function makeSecret() {
  return Math.floor(Math.random() * 100) + 1;
}

const NumberGuess = () => {
  const [secret, setSecret] = useState(makeSecret);
  const [guess, setGuess] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [message, setMessage] = useState("Guess a number from 1 to 100.");

  const submitGuess = (event) => {
    event.preventDefault();
    const number = Number(guess);

    if (!Number.isInteger(number) || number < 1 || number > 100) {
      setMessage("Enter a whole number from 1 to 100.");
      return;
    }

    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);

    if (number === secret) {
      setMessage(`Correct! You found ${secret} in ${nextAttempts} attempts.`);
    } else if (number < secret) {
      setMessage("Too low. Try a bigger number.");
    } else {
      setMessage("Too high. Try a smaller number.");
    }
  };

  const restart = () => {
    setSecret(makeSecret());
    setGuess("");
    setAttempts(0);
    setMessage("Guess a number from 1 to 100.");
  };

  return (
    <article className="flex min-h-96 flex-col items-center justify-center rounded-lg border border-slate-200 bg-white p-6 shadow-lg">
      <h2 className="text-2xl font-black text-slate-950">Number Guess</h2>
      <p className="mt-2 rounded-md bg-amber-100 px-3 py-1 text-sm font-bold text-amber-900">
        Attempts: {attempts}
      </p>
      <p
        className="mt-6 min-h-12 text-center text-lg font-bold text-slate-800"
        role="status"
      >
        {message}
      </p>
      <form onSubmit={submitGuess} className="mt-4 flex w-full max-w-xs gap-2">
        <input
          type="number"
          min="1"
          max="100"
          value={guess}
          onChange={(event) => setGuess(event.target.value)}
          placeholder="1-100"
          aria-label="Your guess"
          className="min-w-0 flex-1 rounded-md border border-slate-300 px-3 py-3 text-slate-950 outline-none focus:border-cyan-700"
        />
        <button
          type="submit"
          className="rounded-md bg-orange-500 px-4 py-3 font-bold text-white hover:bg-orange-600"
        >
          Guess
        </button>
      </form>
      <button
        type="button"
        onClick={restart}
        className="mt-5 text-sm font-bold text-slate-600 hover:text-slate-950"
      >
        New number
      </button>
    </article>
  );
};

export default NumberGuess;
