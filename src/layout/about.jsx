import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <main className="min-h-[calc(100vh-5rem)] bg-slate-100 px-4 py-10 sm:px-6">
      <section className="mx-auto max-w-5xl">
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-lg sm:p-10">
          <p className="text-sm font-bold uppercase text-cyan-700">
            About the arcade
          </p>
          <h1 className="mt-2 text-4xl font-black text-slate-950">
            Small games. Real focus.
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            GamesHub brings classic puzzles and quick challenges into one place.
            Play a full round alone or share the screen with a friend.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-md border border-cyan-200 bg-cyan-50 p-5">
              <strong className="text-3xl font-black text-cyan-800">6</strong>
              <p className="mt-1 font-bold text-slate-700">Playable games</p>
            </div>
            <div className="rounded-md border border-emerald-200 bg-emerald-50 p-5">
              <strong className="text-3xl font-black text-emerald-800">2</strong>
              <p className="mt-1 font-bold text-slate-700">Player modes</p>
            </div>
            <div className="rounded-md border border-orange-200 bg-orange-50 p-5">
              <strong className="text-3xl font-black text-orange-800">0</strong>
              <p className="mt-1 font-bold text-slate-700">Downloads needed</p>
            </div>
          </div>
          <Link
            to="/games"
            className="mt-8 inline-block rounded-md bg-slate-900 px-5 py-3 font-black text-white hover:bg-slate-800"
          >
            Open the arcade
          </Link>
        </div>
      </section>
    </main>
  );
};

export default About;
