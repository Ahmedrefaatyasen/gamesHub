import React, { useState } from "react";

const words = [
  "REACT",
  "PIXEL",
  "MOUSE",
  "TURBO",
  "NINJA",
  "LOGIC",
  "ROBOT",
  "LEVEL",
];

function shuffle(word) {
  const letters = word.split("");
  do {
    letters.sort(() => Math.random() - 0.5);
  } while (letters.join("") === word);
  return letters.join("");
}

function makeRound() {
  const word = words[Math.floor(Math.random() * words.length)];
  return { word, scrambled: shuffle(word) };
}

const WordScramble = () => {
  const [round, setRound] = useState(makeRound);
  const [answer, setAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState("Unscramble the letters.");

  const nextRound = () => {
    setRound(makeRound());
    setAnswer("");
  };

  const submitAnswer = (event) => {
    event.preventDefault();
    if (answer.trim().toUpperCase() === round.word) {
      setScore((current) => current + 1);
      setMessage("Correct!");
      window.setTimeout(nextRound, 500);
    } else {
      setMessage(`Not quite. Try again.`);
    }
  };

  return (
    <article className="flex min-h-96 flex-col items-center justify-center rounded-lg border border-slate-200 bg-white p-6 shadow-lg">
      <h2 className="text-2xl font-black text-slate-950">Word Scramble</h2>
      <p className="mt-2 rounded-md bg-violet-100 px-3 py-1 text-sm font-bold text-violet-900">
        Score: {score}
      </p>
      <p className="mt-7 text-4xl font-black tracking-widest text-cyan-700">
        {round.scrambled}
      </p>
      <p
        className="mt-4 min-h-6 text-sm font-bold text-slate-600"
        role="status"
      >
        {message}
      </p>
      <form onSubmit={submitAnswer} className="mt-4 flex w-full max-w-xs gap-2">
        <input
          value={answer}
          onChange={(event) => setAnswer(event.target.value)}
          placeholder="Type the word"
          aria-label="Scrambled word answer"
          className="min-w-0 flex-1 rounded-md border border-slate-300 px-3 py-3 uppercase text-slate-950 outline-none focus:border-cyan-700"
        />
        <button
          type="submit"
          className="rounded-md bg-violet-700 px-4 py-3 font-bold text-white hover:bg-violet-600"
        >
          Check
        </button>
      </form>
      <button
        type="button"
        onClick={nextRound}
        className="mt-5 text-sm font-bold text-slate-600 hover:text-slate-950"
      >
        Skip word
      </button>
    </article>
  );
};

export default WordScramble;
