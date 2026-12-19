import React, { useEffect, useState } from "react";
const SYMBOLS = [
  "🍎",
  "🚗",
  "⭐",
  "🐶",
  "🎈",
  "⚽",
  "🎵",
  "🌙",
  "🍉",
  "🦋",
  "🌻",
  "🍩",
  "🎸",
  "🐢",
  "🧩",
  "🍓",
  "🚀",
  "🐳",
];
const LEVELS = {
  easy: { pairCount: 8, gridClass: "grid-cols-4", label: "Easy 4×4" },
  hard: { pairCount: 18, gridClass: "grid-cols-6", label: "Hard 6×6" },
};

function makeCards(pairCount) {
  const selectedSymbols = SYMBOLS.slice(0, pairCount);

  return [...selectedSymbols, ...selectedSymbols]
    .sort(() => Math.random() - 0.5)
    .map((symbol, index) => ({
      id: index,
      symbol: symbol,
      isFlipped: false,
      isMatched: false,
    }));
}

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
}

const MemoryCardMatch = () => {
  const [level, setLevel] = useState("easy");
  const [cardsArray, setCardsArray] = useState(() =>
    makeCards(LEVELS.easy.pairCount),
  );
  const [moves, setMoves] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [timerStarted, setTimerStarted] = useState(false);
  const hasWon = cardsArray.every((card) => card.isMatched);
  const matchedPairs = cardsArray.filter((card) => card.isMatched).length / 2;

  const changeLevel = (nextLevel) => {
    setLevel(nextLevel);
    setCardsArray(makeCards(LEVELS[nextLevel].pairCount));
    setMoves(0);
    setElapsedSeconds(0);
    setTimerStarted(false);
  };

  const restartGame = () => {
    setCardsArray(makeCards(LEVELS[level].pairCount));
    setMoves(0);
    setElapsedSeconds(0);
    setTimerStarted(false);
  };

  useEffect(() => {
    if (!timerStarted || hasWon) return;

    const intervalId = setInterval(() => {
      setElapsedSeconds((seconds) => seconds + 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [timerStarted, hasWon]);

  useEffect(() => {
    const flippedCards = cardsArray.filter(
      (card) => card.isFlipped && !card.isMatched,
    );

    if (flippedCards.length !== 2) return;

    if (flippedCards[0].symbol === flippedCards[1].symbol) {
      setCardsArray((prev) =>
        prev.map((card) =>
          flippedCards.some((flippedCard) => flippedCard.id === card.id)
            ? { ...card, isMatched: true }
            : card,
        ),
      );
      return;
    }

    const timeoutId = setTimeout(() => {
      setCardsArray((prev) =>
        prev.map((card) =>
          flippedCards.some((flippedCard) => flippedCard.id === card.id)
            ? { ...card, isFlipped: false }
            : card,
        ),
      );
    }, 900);

    return () => clearTimeout(timeoutId);
  }, [cardsArray]);

  const flipCard = (id) => {
    const clickedCard = cardsArray.find((card) => card.id === id);
    const flippedCount = cardsArray.filter(
      (card) => card.isFlipped && !card.isMatched,
    ).length;

    if (
      !clickedCard ||
      clickedCard.isMatched ||
      clickedCard.isFlipped ||
      flippedCount >= 2
    )
      return;

    if (flippedCount === 0) {
      setTimerStarted(true);
    } else {
      setMoves((currentMoves) => currentMoves + 1);
    }

    setCardsArray((prev) =>
      prev.map((card) =>
        card.id === id ? { ...card, isFlipped: true } : card,
      ),
    );
  };

  return (
    <div className="flex min-h-96 w-full flex-col items-center justify-center gap-4 bg-linear-to-br from-cyan-100 via-emerald-50 to-amber-100 p-3 text-slate-800 sm:p-6">
      <h1 className="font-extrabold text-teal-950">Memory Card Match Game</h1>
      <p className="text-slate-600">flip cards to find matches</p>
      {hasWon && (
        <p
          className="rounded-md bg-emerald-100 px-4 py-2 font-bold text-emerald-800"
          role="status"
        >
          You won! You matched every pair.
        </p>
      )}
      <dl className="grid w-full max-w-sm grid-cols-3 gap-2 rounded-lg border border-teal-200 bg-white/80 px-3 py-3 text-center text-slate-700 shadow-md sm:gap-6 sm:px-5">
        <div>
          <dt className="text-sm">Moves</dt>
          <dd className="font-bold text-teal-950">{moves}</dd>
        </div>
        <div>
          <dt className="text-sm">Pairs</dt>
          <dd className="font-bold text-teal-950">
            {matchedPairs}/{LEVELS[level].pairCount}
          </dd>
        </div>
        <div>
          <dt className="text-sm">Time</dt>
          <dd className="font-bold text-teal-950">
            {formatTime(elapsedSeconds)}
          </dd>
        </div>
      </dl>
      <div className="w-full max-w-lg">
        <div className={`grid ${LEVELS[level].gridClass} gap-1.5 sm:gap-4`}>
          {cardsArray.map((card) => (
            <button
              key={card.id}
              type="button"
              disabled={card.isMatched}
              className={`aspect-square rounded-md p-1 text-base shadow-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-900 sm:rounded-lg sm:p-4 sm:text-2xl ${
                card.isMatched
                  ? "cursor-default bg-emerald-500 text-white"
                  : card.isFlipped
                    ? "bg-white text-teal-900"
                    : "bg-cyan-700 text-white hover:bg-cyan-600"
              }`}
              onClick={() => flipCard(card.id)}
            >
              {card.isFlipped ? card.symbol : "?"}
            </button>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {Object.entries(LEVELS).map(([levelName, levelInfo]) => (
            <button
              key={levelName}
              type="button"
              aria-pressed={level === levelName}
              className={`rounded px-3 py-2 text-white ${
                level === levelName
                  ? "bg-teal-800"
                  : "bg-white text-teal-900 hover:bg-teal-50"
              }`}
              onClick={() => changeLevel(levelName)}
            >
              {levelInfo.label}
            </button>
          ))}
          <button
            type="button"
            className="rounded bg-orange-500 px-3 py-2 text-white hover:bg-orange-600"
            onClick={restartGame}
          >
            Restart
          </button>
        </div>
      </div>
    </div>
  );
};

export default MemoryCardMatch;
