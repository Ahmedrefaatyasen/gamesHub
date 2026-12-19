import React, { useState } from "react";
import TicTac from "./gamesComponents/ticTac";
import MemoryCardMatch from "./gamesComponents/memoryCardMatch";
import RockPaperScissors from "./gamesComponents/rockPaperScissors";
import NumberGuess from "./gamesComponents/numberGuess";
import ReactionTime from "./gamesComponents/reactionTime";
import WordScramble from "./gamesComponents/wordScramble";
import CoinFlip from "./gamesComponents/coinFlip";
import DiceRoll from "./gamesComponents/diceRoll";
import HigherLower from "./gamesComponents/higherLower";

const gameOptions = [
  {
    id: "tic-tac",
    name: "Tic Tac Toe",
    detail: "Two-player strategy",
    image:
      "https://images.unsplash.com/photo-1611996575749-79a3a250f948?auto=format&fit=crop&w=900&q=80",
    component: <TicTac />,
  },
  {
    id: "memory",
    name: "Memory Match",
    detail: "Match every pair",
    image:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=80",
    component: <MemoryCardMatch />,
  },
  {
    id: "rps",
    name: "Rock Paper Scissors",
    detail: "Beat the computer",
    image:
      "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=900&q=80",
    component: <RockPaperScissors />,
  },
  {
    id: "number",
    name: "Number Guess",
    detail: "Find the secret number",
    image:
      "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=900&q=80",
    component: <NumberGuess />,
  },
  {
    id: "reaction",
    name: "Reaction Time",
    detail: "Test your reflexes",
    image:
      "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?auto=format&fit=crop&w=900&q=80",
    component: <ReactionTime />,
  },
  {
    id: "scramble",
    name: "Word Scramble",
    detail: "Unscramble the word",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80",
    component: <WordScramble />,
  },
  {
    id: "coin",
    name: "Coin Flip",
    detail: "Guess heads or tails",
    image:
      "https://images.unsplash.com/photo-1621621268237-e9be4dbda6f2?auto=format&fit=crop&w=900&q=80",
    component: <CoinFlip />,
  },
  {
    id: "dice",
    name: "Dice Roller",
    detail: "Roll and add two dice",
    image:
      "https://images.unsplash.com/photo-1605870445919-838d190e8e1b?auto=format&fit=crop&w=900&q=80",
    component: <DiceRoll />,
  },
  {
    id: "higher-lower",
    name: "Higher or Lower",
    detail: "Predict the next number",
    image:
      "https://images.unsplash.com/photo-1596495578065-6e0763fa1178?auto=format&fit=crop&w=900&q=80",
    component: <HigherLower />,
  },
];

const Games = () => {
  const [selectedGame, setSelectedGame] = useState(null);
  const activeGame = gameOptions.find((game) => game.id === selectedGame);

  return (
    <main className="min-h-[calc(100vh-5rem)] bg-slate-100 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-5xl">
        {!activeGame ? (
          <>
            <div>
              <p className="text-sm font-bold uppercase text-cyan-700">
                Game library
              </p>
              <h1 className="mt-1 text-3xl font-black text-slate-950">
                Choose a game
              </h1>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {gameOptions.map((game) => (
                <button
                  key={game.id}
                  type="button"
                  onClick={() => setSelectedGame(game.id)}
                  className="overflow-hidden rounded-lg border border-slate-200 bg-white text-left shadow-sm transition hover:-translate-y-0.5 hover:border-cyan-500 hover:shadow-md"
                >
                  <img
                    src={game.image}
                    alt={`Illustration for ${game.name}`}
                    className="h-44 w-full object-cover"
                    loading="lazy"
                  />
                  <span className="block px-5 pt-5 text-xl font-black text-slate-950">
                    {game.name}
                  </span>
                  <span className="mt-2 block px-5 text-sm text-slate-600">
                    {game.detail}
                  </span>
                  <span className="mt-4 block px-5 pb-5 font-bold text-cyan-700">
                    Play now
                  </span>
                </button>
              ))}
            </div>
          </>
        ) : (
          <>
            <div className="mb-4 flex items-center justify-between gap-4">
              <h1 className="text-2xl font-black text-slate-950">
                {activeGame.name}
              </h1>
              <button
                type="button"
                onClick={() => setSelectedGame(null)}
                className="rounded-md border border-slate-300 bg-white px-4 py-2 font-bold text-slate-700 hover:bg-slate-50"
              >
                All games
              </button>
            </div>
            <div className="mx-auto max-w-2xl">{activeGame.component}</div>
          </>
        )}
      </div>
    </main>
  );
};

export default Games;
