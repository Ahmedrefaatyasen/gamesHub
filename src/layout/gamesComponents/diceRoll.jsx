import React, { useState } from "react";

const DiceRoll = () => {
  const [dice, setDice] = useState([1, 1]);
  const [rolls, setRolls] = useState(0);
  const total = dice[0] + dice[1];

  const roll = () => {
    setDice([
      Math.floor(Math.random() * 6) + 1,
      Math.floor(Math.random() * 6) + 1,
    ]);
    setRolls((current) => current + 1);
  };

  return (
    <article className="flex min-h-96 flex-col items-center justify-center rounded-lg border border-slate-200 bg-white p-6 shadow-lg">
      <h2 className="text-2xl font-black text-slate-950">Dice Roller</h2>
      <div
        className="mt-6 flex gap-4"
        role="status"
        aria-label={`Dice total ${total}`}
      >
        {dice.map((value, index) => (
          <div
            key={index}
            className="flex aspect-square w-28 items-center justify-center rounded-xl border-4 border-slate-900 bg-white text-5xl font-black text-slate-950 shadow-md"
          >
            {value}
          </div>
        ))}
      </div>
      <p className="mt-5 text-xl font-black text-cyan-700">Total: {total}</p>
      <button
        type="button"
        onClick={roll}
        className="mt-5 rounded-md bg-orange-500 px-6 py-3 font-bold text-white hover:bg-orange-600"
      >
        Roll dice
      </button>
      <p className="mt-4 text-sm text-slate-600">Rolls: {rolls}</p>
    </article>
  );
};

export default DiceRoll;
