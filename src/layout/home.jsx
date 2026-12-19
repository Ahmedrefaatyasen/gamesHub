import React from "react";
import { Link } from "react-router-dom";

const featuredGames = [
  {
    name: "Tic Tac Toe",
    detail: "Classic two-player strategy",
    color: "bg-cyan-700",
  },
  {
    name: "Memory Match",
    detail: "Find every matching pair",
    color: "bg-emerald-700",
  },
  {
    name: "Word Scramble",
    detail: "Race to rebuild words",
    color: "bg-violet-700",
  },
];

const Home = ({ isAuthenticated }) => {
  return (
    <main className="min-h-[calc(100vh-5rem)] bg-slate-100 px-4 py-10 sm:px-6">
      <section className="mx-auto max-w-6xl">
        <div className="grid items-center gap-8 rounded-lg bg-slate-900 px-6 py-10 text-white md:grid-cols-[1.2fr_0.8fr] md:px-10">
          <div>
            <p className="text-sm font-bold uppercase text-cyan-400">
              Play, practice, improve
            </p>
            <h1 className="mt-3 max-w-xl text-4xl font-black sm:text-5xl">
              A quick game for every kind of break.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-300">
              Challenge a friend, test your memory, or sharpen your reflexes
              across six simple games.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to={isAuthenticated ? "/games" : "/signup"}
                className="rounded-md bg-cyan-400 px-5 py-3 font-black text-slate-950 hover:bg-cyan-300"
              >
                Play games
              </Link>
              <Link
                to="/about"
                className="rounded-md border border-slate-500 px-5 py-3 font-bold text-white hover:bg-slate-800"
              >
                About GamesHub
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3" aria-label="Game symbols">
            {["X", "O", "?"].map((symbol, index) => (
              <div
                key={symbol}
                className={`flex aspect-square items-center justify-center rounded-lg text-4xl font-black ${index === 1 ? "bg-orange-500" : "bg-cyan-500 text-slate-950"}`}
              >
                {symbol}
              </div>
            ))}
          </div>
        </div>

        <section className="mt-10">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-sm font-bold text-cyan-700">START HERE</p>
              <h2 className="mt-1 text-3xl font-black text-slate-950">
                Featured games
              </h2>
            </div>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {featuredGames.map((game) => (
              <Link
                key={game.name}
                to={isAuthenticated ? "/games" : "/signup"}
                className="group rounded-lg border border-slate-200 bg-white p-5 shadow-sm hover:border-cyan-500"
              >
                <div className={`h-2 w-12 rounded-full ${game.color}`} />
                <h3 className="mt-5 text-xl font-black text-slate-950 group-hover:text-cyan-700">
                  {game.name}
                </h3>
                <p className="mt-2 text-slate-600">{game.detail}</p>
              </Link>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
};

export default Home;
