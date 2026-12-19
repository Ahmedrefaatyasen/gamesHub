import React, { useRef, useState } from "react";

const ReactionTime = () => {
  const [phase, setPhase] = useState("idle");
  const [result, setResult] = useState(null);
  const [best, setBest] = useState(null);
  const startTime = useRef(0);
  const timeoutId = useRef(null);

  const start = () => {
    if (timeoutId.current) clearTimeout(timeoutId.current);
    setResult(null);
    setPhase("waiting");
    timeoutId.current = setTimeout(
      () => {
        startTime.current = performance.now();
        setPhase("ready");
      },
      1200 + Math.random() * 2500,
    );
  };

  const respond = () => {
    if (phase === "waiting") {
      clearTimeout(timeoutId.current);
      setPhase("idle");
      setResult("Too soon! Wait for green.");
      return;
    }

    if (phase === "ready") {
      const reaction = Math.round(performance.now() - startTime.current);
      setResult(`${reaction} ms`);
      setBest((current) =>
        current === null ? reaction : Math.min(current, reaction),
      );
      setPhase("idle");
    }
  };

  const panelClass =
    phase === "waiting"
      ? "bg-rose-500"
      : phase === "ready"
        ? "bg-emerald-500"
        : "bg-slate-900";

  return (
    <article className="flex min-h-96 flex-col items-center justify-center rounded-lg border border-slate-200 bg-white p-6 shadow-lg">
      <h2 className="text-2xl font-black text-slate-950">Reaction Time</h2>
      <p className="mt-2 min-h-6 text-sm font-bold text-slate-600">
        Best: {best === null ? "--" : `${best} ms`}
      </p>
      <button
        type="button"
        onClick={phase === "idle" ? start : respond}
        className={`mt-5 flex aspect-square w-52 items-center justify-center rounded-full text-xl font-black text-white shadow-xl transition-colors ${panelClass}`}
      >
        {phase === "waiting"
          ? "Wait..."
          : phase === "ready"
            ? "CLICK!"
            : result || "Start"}
      </button>
      <p className="mt-4 text-center text-sm text-slate-500" role="status">
        {phase === "idle"
          ? "Press Start, then wait for green."
          : phase === "waiting"
            ? "Do not click yet."
            : "Click now!"}
      </p>
    </article>
  );
};

export default ReactionTime;
