import React, { useState } from "react";

const makeNumber = () => Math.floor(Math.random() * 20) + 1;

const HigherLower = () => {
  const [current, setCurrent] = useState(makeNumber);
  const [last, setLast] = useState(null);
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState(
    "Will the next number be higher or lower?",
  );

  const guess = (direction) => {
    const next = makeNumber();
    const correct = direction === "higher" ? next > current : next < current;

    setLast(next);
    setScore((value) => value + (correct ? 1 : 0));
    setMessage(
      correct
        ? `Correct! ${next} came ${direction}.`
        : `Not this time. ${next} came ${direction === "higher" ? "lower or equal" : "higher or equal"}.`,
    );
    setCurrent(next);
  };

  const reset = () => {
    setCurrent(makeNumber());
    setLast(null);
    setScore(0);
    setMessage("Will the next number be higher or lower?");
  };

  return (
    <article className="flex min-h-96 flex-col items-center justify-center rounded-lg border border-slate-200 bg-white p-6 shadow-lg">
      <h2 className="text-2xl font-black text-slate-950">Higher or Lower</h2>
      <p className="mt-4 text-sm font-bold text-slate-600">Score: {score}</p>
      <div className="mt-5 flex h-32 w-32 items-center justify-center rounded-lg bg-slate-900 text-5xl font-black text-white">
        {last === null ? current : last}
      </div>
      <p
        className="mt-5 min-h-12 text-center font-bold text-slate-700"
        role="status"
      >
        {message}
      </p>
      <div className="mt-2 flex gap-3">
        <button
          type="button"
          onClick={() => guess("lower")}
          className="rounded-md bg-violet-700 px-5 py-3 font-bold text-white hover:bg-violet-600"
        >
          Lower
        </button>
        <button
          type="button"
          onClick={() => guess("higher")}
          className="rounded-md bg-emerald-700 px-5 py-3 font-bold text-white hover:bg-emerald-600"
        >
          Higher
        </button>
      </div>
      <button
        type="button"
        onClick={reset}
        className="mt-5 text-sm font-bold text-slate-600 hover:text-slate-950"
      >
        Reset
      </button>
    </article>
  );
};

export default HigherLower;
